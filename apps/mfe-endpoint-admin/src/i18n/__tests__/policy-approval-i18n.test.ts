import { describe, expect, it } from 'vitest';
import { createEndpointAdminT } from '../index';

/** platform-web #922 S3 — TR + EN parity for the policy-approval pages. */
const KEYS = [
  'loading',
  'blocked.identity',
  'blocked.closed',
  'blocked.inProgress',
  'error.rejectedInput',
  'error.forbidden',
  'error.notFound',
  'error.conflict',
  'error.generic',
  'error.changed',
  'error.reasonRequired',
  'error.reasonTooLong',
  'bulkReject',
  'proposeUnavailable',
].map((k) => `endpointAdmin.policyApproval.${k}`);

describe('policy approval i18n', () => {
  const tr = createEndpointAdminT('tr');
  const en = createEndpointAdminT('en');
  it.each(KEYS)('%s resolves in TR and EN', (key) => {
    expect(tr(key)).not.toBe(key);
    expect(en(key)).not.toBe(key);
    expect(tr(key)).not.toBe(en(key));
  });
});
