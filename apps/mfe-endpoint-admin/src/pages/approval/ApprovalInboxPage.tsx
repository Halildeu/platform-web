import React from 'react';
import { useNavigate } from 'react-router-dom';
// WEB-014D perf follow-up: deep import to avoid the design-system
// barrel pulling `./charts` / ECharts into the approvals cold path.
import { ApprovalInbox } from '@mfe/design-system/components/approval-inbox';
import { useListPolicyApprovalsQuery } from '../../app/services/endpointAdminApi';
import { usePolicyApprovalDecisions } from '../../app/services/usePolicyApprovalDecisions';
import { useEndpointAdminI18n } from '../../i18n';
import {
  CapabilityState,
  classifyCapabilityError,
  FLEET_CAPABILITY_POLICY,
} from '../../widgets/capability-state';

/**
 * Maintainer inbox for policy-change approval requests. Global — not
 * scoped to a specific policy — because operators triage across the fleet.
 * Per-policy filtered views live at `/policies/:policyId/approvals`
 * (deferred until consumer asks for it).
 *
 * platform-web #922 S3: requests and decisions go to the backend, as the
 * signed-in user.
 */
export const ApprovalInboxPage: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useEndpointAdminI18n();
  const { data, error: loadError, isLoading, refetch } = useListPolicyApprovalsQuery();
  const { currentUser, getEligibilityReasons, decide, error } = usePolicyApprovalDecisions();

  const renderBody = () => {
    if (isLoading) {
      return (
        <p className="text-sm text-text-secondary">{t('endpointAdmin.policyApproval.loading')}</p>
      );
    }
    if (loadError || !data) {
      return (
        <CapabilityState
          kind={classifyCapabilityError(loadError, FLEET_CAPABILITY_POLICY)}
          onRetry={refetch}
          testId="policy-approvals-state"
        />
      );
    }
    return (
      <ApprovalInbox
        requests={data}
        currentUser={currentUser}
        getEligibilityReasons={getEligibilityReasons}
        typeOptions={[{ value: 'policy_change', label: 'Policy degisikligi' }]}
        statusOptions={['pending', 'in_review', 'approved', 'rejected']}
        onRequestOpen={(request) => navigate(`./${request.id}`)}
        onBulkApprove={({ eligibleIds }) =>
          decide(
            eligibleIds.map((id) => ({ id, decision: 'approve' as const, reason: 'Toplu onayla' })),
          )
        }
        onBulkReject={({ eligibleIds }) =>
          decide(
            eligibleIds.map((id) => ({ id, decision: 'reject' as const, reason: 'Toplu reddet' })),
          )
        }
        emptyMessage="Bekleyen policy onayı yok."
      />
    );
  };

  return (
    <div className="p-6 max-w-5xl">
      <h1 className="text-2xl font-semibold mb-4">Endpoint policy onaylari</h1>
      {error && (
        <p
          role="alert"
          className="mb-4 text-sm text-state-danger-text"
          data-testid="policy-approval-error"
        >
          {error}
        </p>
      )}
      {renderBody()}
    </div>
  );
};

export default ApprovalInboxPage;
