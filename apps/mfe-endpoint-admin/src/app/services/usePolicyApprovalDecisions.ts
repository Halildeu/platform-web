import { useMemo, useState } from 'react';
import type { ApprovalActor } from '@mfe/design-system/types/approval';
import type { DecidePolicyApprovalArgs } from '../../entities/endpoint-policy-approval/types';
import { readErrorDetail, readErrorStatus } from '../../entities/endpoint-uninstall/types';
import { useEndpointAdminI18n } from '../../i18n';
import { useManageGate } from '../../pages/compliance-policies/useManageGate';
import { useDecidePolicyApprovalMutation } from './endpointAdminApi';
import { buildEndpointPolicyEligibilityResolver } from './policyApprovalEligibility';
import { useCurrentApprovalActor } from './useCurrentApprovalActor';

const UNRESOLVED_USER: ApprovalActor = { id: '', name: '' };

const ERROR_KIND: Record<number, string> = {
  400: 'rejectedInput',
  403: 'forbidden',
  404: 'notFound',
  409: 'conflict',
};

/** Real actor + backend decisions shared by the approval inbox and case page. */
export function usePolicyApprovalDecisions() {
  const { t } = useEndpointAdminI18n();
  const actor = useCurrentApprovalActor();
  const canManage = useManageGate();
  const [mutate, { isLoading }] = useDecidePolicyApprovalMutation();
  const [error, setError] = useState<string | null>(null);

  const actorResolved = actor !== null;
  const getEligibilityReasons = useMemo(
    () => buildEndpointPolicyEligibilityResolver({ canManage, actorResolved, t }),
    [canManage, actorResolved, t],
  );

  /** One at a time, so every failure is attributable to its request. */
  const decide = async (decisions: Array<Omit<DecidePolicyApprovalArgs, 'actor'>>) => {
    if (!actor) return;
    setError(null);
    const failures: string[] = [];
    for (const args of decisions) {
      try {
        await mutate({ ...args, actor }).unwrap();
      } catch (err: unknown) {
        const kind = ERROR_KIND[readErrorStatus(err) ?? 0] ?? 'generic';
        const detail = readErrorDetail(err);
        const message = t(`endpointAdmin.policyApproval.error.${kind}`);
        failures.push(detail ? `${message} ${detail}` : message);
      }
    }
    if (failures.length > 0) {
      const unique = Array.from(new Set(failures)).join(' ');
      setError(decisions.length > 1 ? `${failures.length}/${decisions.length}: ${unique}` : unique);
    }
  };

  return {
    currentUser: actor ?? UNRESOLVED_USER,
    getEligibilityReasons,
    decide,
    busy: isLoading,
    error,
  };
}
