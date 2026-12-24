import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { ApprovalActor, ApprovalRequestStatus } from '@mfe/design-system/types/approval';
import type {
  DecidePolicyApprovalArgs,
  PolicyChangeApproval,
} from '../../entities/endpoint-policy-approval/types';
import { readErrorDetail, readErrorStatus } from '../../entities/endpoint-uninstall/types';
import { useEndpointAdminI18n } from '../../i18n';
import { useManageGate } from '../../pages/compliance-policies/useManageGate';
import { useDecidePolicyApprovalMutation } from './endpointAdminApi';
import { readManageGate } from './manage-gate';
import { buildEndpointPolicyEligibilityResolver } from './policyApprovalEligibility';
import {
  endProgress,
  readInProgress,
  startProgress,
  useInProgress,
} from './policyDecisionsInProgress';
import { useEndpointAdminStore } from './redux-context';
import { readSessionKey, recheckSession, useSessionKey } from './session-context';
import { useCurrentApprovalActor } from './useCurrentApprovalActor';

const UNRESOLVED_USER: ApprovalActor = { id: '', name: '' };

const ERROR_KIND: Record<number, string> = {
  400: 'rejectedInput',
  403: 'forbidden',
  404: 'notFound',
  409: 'conflict',
};

const IN_PROGRESS = 'endpointAdmin.policyApproval.blocked.inProgress';

/** Backend limit of every decision reason. */
export const DECISION_REASON_MAX = 2048;

export type PolicyDecision = Omit<DecidePolicyApprovalArgs, 'actor'>;

/** A request that was not decided, and why. */
export interface DecisionIssue {
  id: string;
  title: string;
  message: string;
}

/**
 * Requests closed from here, per store: the server confirmed the decision
 * and never reopens a closed request, so a list or record that still says
 * "open" was read before it. `request-changes` leaves a request open.
 */
const closedByStore = new WeakMap<object, Map<string, ApprovalRequestStatus>>();
const CLOSED_BY: Partial<Record<PolicyDecision['decision'], ApprovalRequestStatus>> = {
  approve: 'approved',
  reject: 'rejected',
};

/**
 * Real actor + backend decisions shared by the approval inbox and case page.
 *
 * `requests` holds what the page can vouch for (loaded, not failed, matching
 * id); `settled` is false while that is being reloaded, and nothing new starts.
 * The returned `requests` include the decisions already confirmed here. One with
 * a decision still on its way, sent from any page, is not decidable; `reload`
 * reads what the page shows again once that has its answer. Target, session,
 * permission and eligibility are compared again for each request right before
 * it is sent; what the buttons looked like when the decision was opened does
 * not count.
 */
export function usePolicyApprovalDecisions(
  loaded: PolicyChangeApproval[] | undefined,
  settled: boolean,
  reload: () => unknown,
) {
  const { t } = useEndpointAdminI18n();
  const actor = useCurrentApprovalActor();
  const canManage = useManageGate();
  const [mutate] = useDecidePolicyApprovalMutation();
  const sessionKey = useSessionKey();
  const [openedFor] = useState(sessionKey);
  const store = useEndpointAdminStore();
  let closed = closedByStore.get(store);
  if (!closed) closedByStore.set(store, (closed = new Map()));
  const requests = loaded?.map((request) => {
    const status = closed.get(request.id);
    const open = request.status === 'pending' || request.status === 'in_review';
    return status && open ? { ...request, status } : request;
  });
  const findRequest = (id: string) => requests?.find((request) => request.id === id);
  const [busy, setBusy] = useState(false);
  const running = useRef(false);
  const [outcome, setOutcome] = useState<{ total: number; issues: DecisionIssue[] }>({
    total: 0,
    issues: [],
  });

  const inProgress = useInProgress(openedFor);
  const actorResolved = actor !== null;
  // While `busy`, everything here is off anyway: that is the page's own decision.
  const getEligibilityReasons = useMemo(() => {
    const resolve = buildEndpointPolicyEligibilityResolver({ canManage, actorResolved, t });
    return (...[request, user]: Parameters<typeof resolve>): ReturnType<typeof resolve> => [
      ...resolve(request, user),
      ...(!busy && inProgress.has(request.id)
        ? [{ code: 'custom' as const, message: t(IN_PROGRESS) }]
        : []),
    ];
  }, [canManage, actorResolved, t, inProgress, busy]);

  const latest = useRef({ actor, findRequest, settled });
  useLayoutEffect(() => {
    latest.current = { actor, findRequest, settled };
  });

  // Once a decision has its answer, what was read before it does not count. The
  // store it was sent through reloads by itself, though not while it has other
  // requests open; a store created since (module left and opened) does not.
  const awaited = useRef(inProgress);
  const outdated = useRef(false);
  useLayoutEffect(() => {
    const ended = [...awaited.current].filter(([id]) => !inProgress.has(id));
    awaited.current = inProgress;
    if (ended.some(([, sentThrough]) => settled || sentThrough !== store)) outdated.current = true;
    if (!outdated.current || !settled) return;
    outdated.current = false;
    reload();
  }, [inProgress, settled, store, reload]);

  const text = (kind: string) => t(`endpointAdmin.policyApproval.error.${kind}`);

  /** Null when the decision may be sent now. */
  const refusal = ({ id, decision, reason }: PolicyDecision): string | null => {
    const now = latest.current;
    const request = now.findRequest(id);
    if (readSessionKey() !== openedFor) {
      recheckSession();
      return text('changed');
    }
    if (!now.actor || !request) return text('changed');
    const reasons = buildEndpointPolicyEligibilityResolver({
      canManage: readManageGate(),
      actorResolved: true,
      t,
    })(request, now.actor);
    if (reasons.length > 0) return reasons.map((r) => r.message).join(' ');
    if (decision !== 'approve' && !reason) return text('reasonRequired');
    if (reason && reason.length > DECISION_REASON_MAX) return text('reasonTooLong');
    return null;
  };

  /**
   * One at a time, so every failure is attributable to its request. `skipped`
   * are rows the user selected but that were never eligible.
   */
  const decide = async (decisions: PolicyDecision[], skipped: DecisionIssue[] = []) => {
    if (running.current || !latest.current.settled) return;
    running.current = true;
    setBusy(true);
    const issues = [...skipped];
    setOutcome({ total: 0, issues: [] });
    const titleOf = (id: string) => latest.current.findRequest(id)?.title ?? id;
    // Rows waiting for their turn are taken too, not only the one being sent.
    const taken = readInProgress(openedFor);
    const own = decisions.filter(({ id }) => !taken.has(id));
    for (const { id } of decisions) {
      if (taken.has(id)) issues.push({ id, title: titleOf(id), message: t(IN_PROGRESS) });
    }
    startProgress(
      openedFor,
      own.map(({ id }) => id),
      store,
    );
    for (const { id, decision, reason: raw, evidenceRefs } of own) {
      const title = titleOf(id);
      const reason = raw?.trim();
      const args: PolicyDecision = {
        id,
        decision,
        ...(reason ? { reason } : {}),
        ...(evidenceRefs ? { evidenceRefs } : {}),
      };
      const refused = refusal(args);
      if (refused !== null) {
        issues.push({ id, title, message: refused });
        endProgress(openedFor, id);
        continue;
      }
      try {
        await mutate({ ...args, actor: latest.current.actor! }).unwrap();
        const status = CLOSED_BY[decision];
        if (status) closed.set(id, status);
      } catch (err: unknown) {
        const message = text(ERROR_KIND[readErrorStatus(err) ?? 0] ?? 'generic');
        const detail = readErrorDetail(err);
        issues.push({ id, title, message: detail ? `${message} ${detail}` : message });
      }
      endProgress(openedFor, id);
    }
    running.current = false;
    setBusy(false);
    setOutcome({ total: decisions.length + skipped.length, issues });
  };

  return {
    currentUser: actor ?? UNRESOLVED_USER,
    getEligibilityReasons,
    requests,
    decide,
    busy,
    outcome,
  };
}
