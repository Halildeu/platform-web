import { describe, expect, it } from 'vitest';
import { createEndpointAdminT } from '../index';

/** platform-web #922 — TR + EN parity for the uninstall-support section. */
const P = 'endpointAdmin.catalog.uninstallSupport';
const KEYS = [
  'heading',
  'help',
  'value.on',
  'value.off',
  'value.unknown',
  'loading',
  'loadError',
  'notApproved',
  'reasonLabel',
  'propose.on',
  'propose.off',
  'pending.on',
  'pending.off',
  'pending.proposedBy',
  'ownRequest',
  'approve',
  'reject',
  'rejectNeedsReason',
  'done.proposed',
  'done.approved',
  'done.rejected',
  'error.forbidden',
  'error.conflict',
  'error.generic',
].map((k) => `${P}.${k}`);

describe('catalog uninstall-support i18n', () => {
  const tr = createEndpointAdminT('tr');
  const en = createEndpointAdminT('en');
  it.each(KEYS)('%s resolves in TR and EN', (key) => {
    expect(tr(key)).not.toBe(key);
    expect(en(key)).not.toBe(key);
    expect(tr(key)).not.toBe(en(key));
  });
});
