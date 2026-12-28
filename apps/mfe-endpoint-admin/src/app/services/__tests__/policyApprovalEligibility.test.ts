import { describe, expect, it } from 'vitest';
import type { PolicyChangeApproval } from '../../../entities/endpoint-policy-approval/types';
import { buildEndpointPolicyEligibilityResolver } from '../policyApprovalEligibility';

const user = { id: 'admin-b', name: 'Admin B', role: 'ADMIN' };
const request = {
  id: 'r1',
  type: 'policy_change',
  title: 'T',
  target: 'p',
  proposer: { id: 'admin-a', name: 'Admin A' },
  reason: 'r',
  createdAt: '',
  status: 'pending',
  currentApprovers: [],
  history: [],
  changeKind: 'update',
  riskTier: 'low',
} as PolicyChangeApproval;

const codes = (
  over: Partial<PolicyChangeApproval> = {},
  opts: { canManage?: boolean; actorResolved?: boolean } = {},
) =>
  buildEndpointPolicyEligibilityResolver({
    canManage: true,
    actorResolved: true,
    t: (k) => k,
    ...opts,
  })({ ...request, ...over }, user).map((r) => r.code);

describe('buildEndpointPolicyEligibilityResolver', () => {
  it('allows a different manager on an open low / medium-risk request', () => {
    expect(codes()).toEqual([]);
    expect(codes({ status: 'in_review', riskTier: 'medium' })).toEqual([]);
  });

  it('flags proposer_self when current user equals proposer', () => {
    expect(codes({ proposer: user })).toEqual(['proposer_self']);
  });

  it('flags role_insufficient without MANAGE', () => {
    expect(codes({}, { canManage: false })).toEqual(['role_insufficient']);
  });

  it('flags tier_mismatch on a high-risk request', () => {
    expect(codes({ riskTier: 'high' })).toEqual(['tier_mismatch']);
  });

  it('blocks an unresolved identity and closed requests', () => {
    expect(codes({}, { actorResolved: false })).toEqual(['custom']);
    for (const status of ['approved', 'rejected', 'withdrawn', 'expired'] as const) {
      expect(codes({ status })).toEqual(['custom']);
    }
  });
});
