import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
// WEB-014D perf follow-up: deep imports — see ApprovalInboxPage.tsx
// rationale.
import { ApprovalCaseView } from '@mfe/design-system/components/approval-case-view';
import { DecisionRecordPanel } from '@mfe/design-system/components/decision-record-panel';
import { useGetPolicyApprovalQuery } from '../../app/services/endpointAdminApi';
import { useSessionKey } from '../../app/services/session-context';
import { usePolicyApprovalDecisions } from '../../app/services/usePolicyApprovalDecisions';
import { useEndpointAdminI18n } from '../../i18n';
import {
  CapabilityState,
  classifyCapabilityError,
  httpStatusOf,
  RESOURCE_DETAIL_POLICY,
} from '../../widgets/capability-state';
import { useManageGate } from '../compliance-policies/useManageGate';
import { DecisionIssues } from './DecisionIssues';

/**
 * Decision-maker detail surface for a single policy approval request.
 * Composes `ApprovalCaseView` (header + reason + diff + history + sticky
 * action footer) with `DecisionRecordPanel` (immutable audit record).
 * The diff panel is fed from the before/after JSON snapshots.
 *
 * Delegate and attest are not offered: there is no source of real delegate
 * candidates, and the backend records an attestation without approving.
 *
 * An open decision dialog lives inside `ApprovalCaseView`, so the whole case is
 * keyed by what the decision belongs to: request, user + tenant, permission.
 */
export const ApprovalCasePage: React.FC = () => {
  const { requestId = '' } = useParams<{ requestId: string }>();
  const context = JSON.stringify([requestId, useSessionKey(), useManageGate()]);
  return <ApprovalCase key={context} requestId={requestId} />;
};

const ApprovalCase: React.FC<{ requestId: string }> = ({ requestId }) => {
  const navigate = useNavigate();
  const { t } = useEndpointAdminI18n();
  const {
    currentData,
    error: loadError,
    isFetching,
    fulfilledTimeStamp,
    requestId: readId,
    refetch,
  } = useGetPolicyApprovalQuery(requestId, { skip: !requestId, refetchOnMountOrArgChange: true });
  // The addressed request or nothing — not the last one that loaded, nor one
  // whose reload is running or was refused.
  const loaded =
    !isFetching && !loadError && currentData?.id === requestId ? currentData : undefined;
  const { requests, currentUser, getEligibilityReasons, decide, busy, outcome } =
    usePolicyApprovalDecisions(loaded && [loaded], Boolean(loaded), readId, refetch);
  const request = requests?.[0];

  if (isFetching) {
    return (
      <div className="p-6">
        <DecisionIssues {...outcome} />
        <p className="text-sm text-text-secondary">{t('endpointAdmin.policyApproval.loading')}</p>
      </div>
    );
  }

  if (loadError && httpStatusOf(loadError) !== 404) {
    return (
      <div className="p-6">
        <CapabilityState
          kind={classifyCapabilityError(loadError, RESOURCE_DETAIL_POLICY)}
          onRetry={refetch}
          testId="policy-approval-state"
        />
      </div>
    );
  }

  if (!request) {
    return (
      <div className="p-6">
        <h1 className="text-xl font-semibold">Talep bulunamadi</h1>
        <button
          type="button"
          className="mt-4 rounded-lg border border-border-subtle px-3 py-1.5 text-sm"
          onClick={() => navigate('..')}
        >
          Listeye don
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 p-6 lg:grid-cols-[1fr_400px]">
      <div>
        <DecisionIssues {...outcome} />
        <ApprovalCaseView
          // A reload may finish without a visible loading state; what an open
          // dialog was looking at is superseded all the same.
          key={fulfilledTimeStamp}
          request={request}
          currentUser={currentUser}
          getEligibilityReasons={getEligibilityReasons}
          busy={busy}
          diff={
            request.before || request.after
              ? {
                  before: request.before,
                  after: request.after,
                  beforeLabel: 'Onceki policy',
                  afterLabel: 'Onerilen policy',
                }
              : undefined
          }
          onApprove={({ reason }) => decide([{ id: request.id, decision: 'approve', reason }])}
          onReject={({ reason }) => decide([{ id: request.id, decision: 'reject', reason }])}
          onRequestChanges={({ reason }) =>
            decide([{ id: request.id, decision: 'request-changes', reason }])
          }
        />
      </div>
      <aside className="lg:sticky lg:top-4 lg:self-start">
        <DecisionRecordPanel
          history={request.history}
          request={{
            id: request.id,
            title: request.title,
            type: request.type,
            target: request.target,
          }}
          exportFormats={['json']}
          onExport={({ records }) => {
            // PR-4 pilot ships JSON-only audit export — CSV serializer
            // lives in PR-5 alongside the backend audit-log endpoint
            // (Codex 019e6e76 post-impl: don't ship a JSON payload under
            // a CSV mime type).
            const blob = new Blob([JSON.stringify(records, null, 2)], {
              type: 'application/json',
            });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `approval-${request.id}.json`;
            a.click();
            URL.revokeObjectURL(url);
          }}
        />
      </aside>
    </div>
  );
};

export default ApprovalCasePage;
