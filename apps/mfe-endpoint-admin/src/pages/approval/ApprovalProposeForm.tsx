import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useEndpointAdminI18n } from '../../i18n';

/**
 * Proposer entry point for a policy-change approval request.
 *
 * Not available yet (platform-web #922 S3): the pilot form offered hard-coded
 * reviewers and stored the request in the browser, where the backend-driven
 * inbox can never see it. Who may be picked as an approver is not defined, so
 * the page says so instead of accepting a request that goes nowhere.
 */
export const ApprovalProposeForm: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useEndpointAdminI18n();
  return (
    <div className="p-6 max-w-3xl" data-testid="policy-approval-propose-unavailable">
      <h1 className="mb-4 text-2xl font-semibold">Yeni policy onay talebi</h1>
      <p className="mb-6 text-sm text-text-secondary">
        {t('endpointAdmin.policyApproval.proposeUnavailable')}
      </p>
      <button
        type="button"
        className="rounded-lg border border-border-subtle px-3 py-1.5 text-sm"
        onClick={() => navigate(-1)}
      >
        {t('endpointAdmin.modal.cancel')}
      </button>
    </div>
  );
};

export default ApprovalProposeForm;
