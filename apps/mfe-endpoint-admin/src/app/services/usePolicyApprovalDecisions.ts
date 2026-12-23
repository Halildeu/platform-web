import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { ApprovalActor } from '@mfe/design-system/types/approval';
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
import { readSessionKey } from './session-context';
import { useCurrentApprovalActor } from './useCurrentApprovalActor';

const UNRESOLVED_USER: ApprovalActor = { id: '', name: '' };

const ERROR_KIND: Record<number, string> = {
  400: 'rejectedInput',
  403: 'forbidden',
  404: 'notFound',
  409: 'conflict',
};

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
 * Real actor + backend decisions shared by the approval inbox and case page.
 *
 * `findRequest` returns a request only while the page can vouch for it (loaded,
 * not failed, matching id). Target, session, permission and eligibility are
 * compared again for each request right before it is sent; what the buttons
 * looked like when the decision was opened does not count.
 */
export function usePolicyApprovalDecisions(
  findRequest: (id: string) => PolicyChangeApproval | undefined,
) {
  const { t } = useEndpointAdminI18n();
  const actor = useCurrentApprovalActor();
  const canManage = useManageGate();
  const [mutate] = useDecidePolicyApprovalMutation();
  const [openedFor] = useState(readSessionKey);
  const [busy, setBusy] = useState(false);
  const running = useRef(false);
  const [outcome, setOutcome] = useState<{ total: number; issues: DecisionIssue[] }>({
    total: 0,
    issues: [],
  });

  const actorResolved = actor !== null;
  const getEligibilityReasons = useMemo(
    () => buildEndpointPolicyEligibilityResolver({ canManage, actorResolved, t }),
    [canManage, actorResolved, t],
  );

  const latest = useRef({ actor, findRequest });
  useLayoutEffect(() => {
    latest.current = { actor, findRequest };
  });

  const text = (kind: string) => t(`endpointAdmin.policyApproval.error.${kind}`);

  /** Null when the decision may be sent now. */
  const refusal = ({ id, decision, reason }: PolicyDecision): string | null => {
    const now = latest.current;
    const request = now.findRequest(id);
    if (!now.actor || !request || readSessionKey() !== openedFor) return text('changed');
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
    if (running.current) return;
    running.current = true;
    setBusy(true);
    const issues = [...skipped];
    setOutcome({ total: 0, issues: [] });
    for (const { id, decision, reason: raw, evidenceRefs } of decisions) {
      const title = latest.current.findRequest(id)?.title ?? id;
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
        continue;
      }
      try {
        await mutate({ ...args, actor: latest.current.actor! }).unwrap();
      } catch (err: unknown) {
        const message = text(ERROR_KIND[readErrorStatus(err) ?? 0] ?? 'generic');
        const detail = readErrorDetail(err);
        issues.push({ id, title, message: detail ? `${message} ${detail}` : message });
      }
    }
    running.current = false;
    setBusy(false);
    setOutcome({ total: decisions.length + skipped.length, issues });
  };

  return {
    currentUser: actor ?? UNRESOLVED_USER,
    getEligibilityReasons,
    decide,
    busy,
    outcome,
  };
}
