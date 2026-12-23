import type { ApprovalRequest } from '@mfe/design-system/types/approval';

/**
 * Policy-change approval request (backend `PolicyChangeApprovalDto`).
 *
 * The DTO was built to match the design-system `ApprovalRequest`; the extra
 * fields are the endpoint-admin domain facts the diff panel and the
 * eligibility resolver need.
 */
export interface PolicyChangeApproval extends ApprovalRequest {
  updatedAt?: string;
  changeKind: 'create' | 'update' | 'delete';
  riskTier: 'low' | 'medium' | 'high';
  before?: Record<string, unknown>;
  after?: Record<string, unknown>;
}

/**
 * Backend `ApprovalActorDto`. `id` must equal the authenticated subject (else
 * 400 `actor_mismatch`); `name` and `role` are required display-only echoes.
 */
export interface PolicyApprovalActor {
  id: string;
  name: string;
  role: string;
}

export interface DecidePolicyApprovalArgs {
  id: string;
  /** Path segment of the decision endpoint. */
  decision: 'approve' | 'reject' | 'request-changes';
  actor: PolicyApprovalActor;
  /** Server-required for `reject` and `request-changes`. */
  reason?: string;
  evidenceRefs?: string[];
}
