// Type-only deep imports: see the WEB-014D note in ApprovalInboxPage.
import type {
  ApprovalActor,
  ApprovalRequest,
  EligibilityReason,
} from '@mfe/design-system/types/approval';
import type { PolicyChangeApproval } from '../../entities/endpoint-policy-approval/types';

/**
 * Domain eligibility resolver for ApprovalInbox / ApprovalCaseView. UX only:
 * the backend enforces identity, MANAGE, 4-eyes and open state itself.
 *
 *   - `custom`            identity unresolved, or the request is closed (409)
 *   - `proposer_self`     4-eyes — proposer cannot decide their own request
 *   - `role_insufficient` caller lacks MANAGE on the endpoint-admin module
 *   - `tier_mismatch`     high-risk requests need an extra permission. No such
 *                         permission exists in OpenFGA yet, so they stay
 *                         blocked here, as they were in the pilot, until the
 *                         owner defines who may approve them.
 */
export function buildEndpointPolicyEligibilityResolver(opts: {
  canManage: boolean;
  actorResolved: boolean;
  t: (key: string) => string;
}) {
  return (request: ApprovalRequest, currentUser: ApprovalActor): EligibilityReason[] => {
    const reasons: EligibilityReason[] = [];
    if (!opts.actorResolved) {
      reasons.push({
        code: 'custom',
        message: opts.t('endpointAdmin.policyApproval.blocked.identity'),
      });
    }
    if (request.status !== 'pending' && request.status !== 'in_review') {
      reasons.push({
        code: 'custom',
        message: opts.t('endpointAdmin.policyApproval.blocked.closed'),
      });
    }
    if (request.proposer.id === currentUser.id) {
      reasons.push({
        code: 'proposer_self',
        message: 'Kendi olusturdugun talebi onaylayamazsin (4-eyes).',
      });
    }
    if (!opts.canManage) {
      reasons.push({
        code: 'role_insufficient',
        message: 'Bu talebi onaylamak icin yetkin yok.',
      });
    }
    if ((request as PolicyChangeApproval).riskTier === 'high') {
      reasons.push({
        code: 'tier_mismatch',
        message: 'Yuksek riskli talep ek yetki gerektirir.',
      });
    }
    return reasons;
  };
}
