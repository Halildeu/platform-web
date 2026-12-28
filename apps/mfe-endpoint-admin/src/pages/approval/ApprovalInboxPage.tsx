import React from 'react';
import { useNavigate } from 'react-router-dom';
// WEB-014D perf follow-up: deep import to avoid the design-system
// barrel pulling `./charts` / ECharts into the approvals cold path.
import {
  ApprovalInbox,
  type ApprovalInboxBulkPayload,
} from '@mfe/design-system/components/approval-inbox';
import { DecisionActionDialog } from '@mfe/design-system/components/decision-action-dialog';
import { useListPolicyApprovalsQuery } from '../../app/services/endpointAdminApi';
import { useSessionKey } from '../../app/services/session-context';
import {
  DECISION_REASON_MAX,
  usePolicyApprovalDecisions,
  type DecisionIssue,
} from '../../app/services/usePolicyApprovalDecisions';
import { useEndpointAdminI18n } from '../../i18n';
import {
  CapabilityState,
  classifyCapabilityError,
  FLEET_CAPABILITY_POLICY,
} from '../../widgets/capability-state';
import { useManageGate } from '../compliance-policies/useManageGate';
import { DecisionIssues } from './DecisionIssues';

/**
 * Maintainer inbox for policy-change approval requests. Global — not
 * scoped to a specific policy — because operators triage across the fleet.
 * Per-policy filtered views live at `/policies/:policyId/approvals`
 * (deferred until consumer asks for it).
 *
 * platform-web #922 S3: requests and decisions go to the backend, as the
 * signed-in user. Selection and an open rejection belong to that user, tenant
 * and permission, hence the key.
 */
export const ApprovalInboxPage: React.FC = () => {
  const context = JSON.stringify([useSessionKey(), useManageGate()]);
  return <Inbox key={context} />;
};

interface PendingRejection {
  ids: string[];
  skipped: DecisionIssue[];
  tooLong?: boolean;
}

const Inbox: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useEndpointAdminI18n();
  const {
    currentData,
    error: loadError,
    isLoading,
    isFetching,
    requestId,
    refetch,
  } = useListPolicyApprovalsQuery();
  const {
    requests: data,
    currentUser,
    getEligibilityReasons,
    decide,
    busy,
    outcome,
  } = usePolicyApprovalDecisions(
    loadError ? undefined : currentData,
    !isFetching && !loadError,
    requestId,
    refetch,
  );
  const find = (id: string) => data?.find((request) => request.id === id);
  const [rejection, setRejection] = React.useState<PendingRejection | null>(null);
  // The rows it was opened for are gone; it must not come back with later ones.
  React.useEffect(() => {
    if (loadError) setRejection(null);
  }, [loadError]);

  const skippedOf = ({ blockedReasons }: ApprovalInboxBulkPayload): DecisionIssue[] =>
    blockedReasons.map(({ id, reasons }) => ({
      id,
      title: find(id)?.title ?? id,
      message: reasons.map((r) => r.message).join(' '),
    }));

  const confirmRejection = (reason: string) => {
    if (!rejection) return;
    if (reason.length > DECISION_REASON_MAX) {
      // Keep the dialog and the typed text.
      setRejection({ ...rejection, tooLong: true });
      return;
    }
    setRejection(null);
    void decide(
      rejection.ids.map((id) => ({ id, decision: 'reject' as const, reason })),
      rejection.skipped,
    );
  };

  const renderBody = () => {
    if (isLoading) {
      return (
        <p className="text-sm text-text-secondary">{t('endpointAdmin.policyApproval.loading')}</p>
      );
    }
    if (!data) {
      return (
        <CapabilityState
          kind={classifyCapabilityError(loadError, FLEET_CAPABILITY_POLICY)}
          onRetry={refetch}
          testId="policy-approvals-state"
        />
      );
    }
    return (
      <>
        <ApprovalInbox
          requests={data}
          currentUser={currentUser}
          getEligibilityReasons={getEligibilityReasons}
          typeOptions={[{ value: 'policy_change', label: 'Policy degisikligi' }]}
          statusOptions={['pending', 'in_review', 'approved', 'rejected']}
          onRequestOpen={(request) => navigate(`./${request.id}`)}
          // An approval reason is optional and none was typed here, so none is sent.
          onBulkApprove={(payload) =>
            decide(
              payload.eligibleIds.map((id) => ({ id, decision: 'approve' as const })),
              skippedOf(payload),
            )
          }
          onBulkReject={(payload) => {
            const skipped = skippedOf(payload);
            if (payload.eligibleIds.length === 0) void decide([], skipped);
            else setRejection({ ids: payload.eligibleIds, skipped });
          }}
          emptyMessage="Bekleyen policy onayı yok."
          // Old rows stay readable during a reload, but are not decided on.
          access={busy || isFetching ? 'readonly' : 'full'}
        />
        {rejection && (
          <DecisionActionDialog
            open
            mode="reject"
            requestSummary={{
              title: t(
                rejection.tooLong
                  ? 'endpointAdmin.policyApproval.error.reasonTooLong'
                  : 'endpointAdmin.policyApproval.bulkReject',
              ),
              target: rejection.ids.map((id) => find(id)?.title ?? id).join(', '),
              type: `${rejection.ids.length}`,
            }}
            onConfirm={({ reason }) => confirmRejection(reason ?? '')}
            onCancel={() => setRejection(null)}
            busy={busy || isFetching}
          />
        )}
      </>
    );
  };

  return (
    <div className="p-6 max-w-5xl">
      <h1 className="text-2xl font-semibold mb-4">Endpoint policy onaylari</h1>
      <DecisionIssues {...outcome} showTitles />
      {renderBody()}
    </div>
  );
};

export default ApprovalInboxPage;
