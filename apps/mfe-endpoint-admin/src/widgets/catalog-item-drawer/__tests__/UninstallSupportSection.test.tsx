/**
 * platform-web #922 — "edit form exposes no removal-support settings".
 *
 * The backend applies the flag through a maker-checker change request
 * (proposer ≠ approver, server-enforced), so the section has to offer both
 * halves; the client guards asserted here are UX only.
 */

import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const h = vi.hoisted(() => ({
  list: {} as Record<string, unknown>,
  listArgs: [] as unknown[][],
  propose: vi.fn(),
  approve: vi.fn(),
  reject: vi.fn(),
  subject: 'admin-b' as string | null,
}));

vi.mock('../../../app/services/endpointAdminApi', () => ({
  useListCatalogUninstallSettingsChangesQuery: (...args: unknown[]) => {
    h.listArgs.push(args);
    // As the real hook: `currentData` is `data` of the current argument.
    return { currentData: h.list.data, ...h.list };
  },
  useProposeCatalogUninstallSupportMutation: () => [h.propose, { isLoading: false }],
  useApproveCatalogUninstallSettingsChangeMutation: () => [h.approve, { isLoading: false }],
  useRejectCatalogUninstallSettingsChangeMutation: () => [h.reject, { isLoading: false }],
}));
vi.mock('../../../app/services/useCurrentEndpointAdminActor', () => ({
  useCurrentEndpointAdminActor: () => ({ subject: h.subject }),
}));
vi.mock('../../../i18n', () => ({ useEndpointAdminI18n: () => ({ t: (k: string) => k }) }));

import { tokenFor } from '../../../app/services/__tests__/support/token';
import { UninstallSupportSection } from '../UninstallSupportSection';

const ITEM = '11111111-1111-4111-8111-111111111111';
const P = 'endpointAdmin.catalog.uninstallSupport';

const openRequest = {
  id: 'req-1',
  tenantId: 'tenant-1',
  catalogItemId: ITEM,
  field: 'UNINSTALL_SUPPORTED',
  newValue: true,
  proposedBy: 'admin-a',
  proposedAt: '2026-12-23T06:00:00Z',
  approvedBy: null,
  approvedAt: null,
  appliedAt: null,
  state: 'PROPOSED',
  rejectReason: null,
  reason: 'verified removable',
  version: 0,
  createdAt: '2026-12-23T06:00:00Z',
};

const ok = () => ({ unwrap: vi.fn().mockResolvedValue({}) });
const fail = (error: unknown) => ({ unwrap: vi.fn().mockRejectedValue(error) });

function renderSection(props: Partial<React.ComponentProps<typeof UninstallSupportSection>> = {}) {
  return render(
    <UninstallSupportSection
      catalogItemUuid={ITEM}
      status="APPROVED"
      uninstallSupported={false}
      canManage
      {...props}
    />,
  );
}

const button = (id: string) => screen.getByTestId(id) as HTMLButtonElement;
async function click(id: string) {
  await act(async () => {
    fireEvent.click(screen.getByTestId(id));
  });
}

beforeEach(() => {
  h.list = { data: [], isLoading: false, isError: false };
  h.listArgs = [];
  h.subject = 'admin-b';
  h.propose.mockReset().mockReturnValue(ok());
  h.approve.mockReset().mockReturnValue(ok());
  h.reject.mockReset().mockReturnValue(ok());
});
afterEach(() => vi.clearAllMocks());

describe('UninstallSupportSection — current value + propose', () => {
  it('treats an explicit null flag as unknown, not as OFF', () => {
    renderSection({ uninstallSupported: null as never });
    expect(screen.getByTestId('uninstall-support-value').textContent).toBe(`${P}.value.unknown`);
    expect(screen.queryByTestId('uninstall-support-propose')).toBeNull();
  });

  it('shows OFF and proposes turning it on with a trimmed reason', async () => {
    renderSection();
    expect(screen.getByTestId('uninstall-support-value').textContent).toBe(`${P}.value.off`);
    fireEvent.change(screen.getByTestId('uninstall-support-reason'), {
      target: { value: '  verified removable  ' },
    });
    await click('uninstall-support-propose');
    expect(h.propose).toHaveBeenCalledWith({
      catalogItemUuid: ITEM,
      newValue: true,
      reason: 'verified removable',
    });
    expect(screen.getByTestId('uninstall-support-done').textContent).toBe(`${P}.done.proposed`);
  });

  it('shows ON and proposes turning it off without a blank reason', async () => {
    renderSection({ uninstallSupported: true });
    expect(screen.getByTestId('uninstall-support-value').textContent).toBe(`${P}.value.on`);
    await click('uninstall-support-propose');
    expect(h.propose).toHaveBeenCalledWith({ catalogItemUuid: ITEM, newValue: false });
  });

  it('does not guess a value the server did not send', () => {
    renderSection({ uninstallSupported: undefined });
    expect(screen.getByTestId('uninstall-support-value').textContent).toBe(`${P}.value.unknown`);
    expect(screen.queryByTestId('uninstall-support-propose')).toBeNull();
  });

  it.each(['DRAFT', 'REVOKED'] as const)(
    'explains instead of offering it on %s items',
    (status) => {
      renderSection({ status });
      expect(screen.getByTestId('uninstall-support-not-approved')).toBeInTheDocument();
      expect(screen.queryByTestId('uninstall-support-propose')).toBeNull();
    },
  );

  it('VIEW-only users see the value but cannot propose', () => {
    renderSection({ canManage: false });
    expect(screen.getByTestId('uninstall-support-value')).toBeInTheDocument();
    expect(button('uninstall-support-propose').disabled).toBe(true);
  });

  it('withholds actions while pending requests are unknown', () => {
    h.list = { data: undefined, isLoading: false, isError: true };
    renderSection();
    expect(screen.getByTestId('uninstall-support-load-error')).toBeInTheDocument();
    expect(screen.queryByTestId('uninstall-support-propose')).toBeNull();
  });

  it('surfaces the server sentence when the proposal conflicts', async () => {
    h.propose.mockReturnValue(
      fail({ status: 409, data: { message: 'An open change-request already exists.' } }),
    );
    renderSection();
    await click('uninstall-support-propose');
    const alert = screen.getByTestId('uninstall-support-error');
    expect(alert.textContent).toContain(`${P}.error.conflict`);
    expect(alert.textContent).toContain('An open change-request already exists.');
    expect(screen.queryByTestId('uninstall-support-done')).toBeNull();
  });
});

describe('UninstallSupportSection — second-person decision', () => {
  it('replaces propose with the open request and lets another admin approve', async () => {
    h.list = { data: [openRequest], isLoading: false, isError: false };
    renderSection();
    expect(screen.queryByTestId('uninstall-support-propose')).toBeNull();
    expect(screen.getByTestId('uninstall-support-pending').textContent).toContain('admin-a');
    expect(screen.getByTestId('uninstall-support-pending').textContent).toContain(
      'verified removable',
    );
    await click('uninstall-support-approve');
    expect(h.approve).toHaveBeenCalledWith({ catalogItemUuid: ITEM, requestId: 'req-1' });
    expect(screen.getByTestId('uninstall-support-done').textContent).toBe(`${P}.done.approved`);
  });

  it('the proposer cannot approve their own request', () => {
    h.subject = 'admin-a';
    h.list = { data: [openRequest], isLoading: false, isError: false };
    renderSection();
    expect(screen.getByTestId('uninstall-support-own-request')).toBeInTheDocument();
    expect(button('uninstall-support-approve').disabled).toBe(true);
  });

  it('an unresolved identity cannot approve', () => {
    h.subject = null;
    h.list = { data: [openRequest], isLoading: false, isError: false };
    renderSection();
    expect(button('uninstall-support-approve').disabled).toBe(true);
  });

  it('VIEW-only users can neither approve nor reject', () => {
    h.list = { data: [openRequest], isLoading: false, isError: false };
    renderSection({ canManage: false });
    fireEvent.change(screen.getByTestId('uninstall-support-reason'), { target: { value: 'x' } });
    expect(button('uninstall-support-approve').disabled).toBe(true);
    expect(button('uninstall-support-reject').disabled).toBe(true);
  });

  it('reject needs a non-blank reason', async () => {
    h.list = { data: [openRequest], isLoading: false, isError: false };
    renderSection();
    expect(button('uninstall-support-reject').disabled).toBe(true);
    fireEvent.change(screen.getByTestId('uninstall-support-reason'), { target: { value: '   ' } });
    expect(button('uninstall-support-reject').disabled).toBe(true);
    fireEvent.change(screen.getByTestId('uninstall-support-reason'), {
      target: { value: ' no detection rule ' },
    });
    await click('uninstall-support-reject');
    expect(h.reject).toHaveBeenCalledWith({
      catalogItemUuid: ITEM,
      requestId: 'req-1',
      rejectReason: 'no detection rule',
    });
    expect(screen.getByTestId('uninstall-support-done').textContent).toBe(`${P}.done.rejected`);
  });

  it('a server 403 on approve is shown, never reported as success', async () => {
    h.approve.mockReturnValue(fail({ status: 403 }));
    h.list = { data: [openRequest], isLoading: false, isError: false };
    renderSection();
    await click('uninstall-support-approve');
    expect(screen.getByTestId('uninstall-support-error').textContent).toContain(
      `${P}.error.forbidden`,
    );
    expect(screen.queryByTestId('uninstall-support-done')).toBeNull();
  });

  it.each([
    { ...openRequest, state: 'APPLIED' },
    { ...openRequest, state: 'REJECTED' },
    { ...openRequest, field: 'UNINSTALL_PROTECTED' },
  ])('ignores closed requests and the other flag ($state/$field)', (row) => {
    h.list = { data: [row], isLoading: false, isError: false };
    renderSection();
    expect(screen.queryByTestId('uninstall-support-pending')).toBeNull();
    expect(screen.getByTestId('uninstall-support-propose')).toBeInTheDocument();
  });

  it('queries by the catalog row UUID', () => {
    renderSection();
    expect(h.listArgs[0][0]).toBe(ITEM);
  });
});

describe('UninstallSupportSection — checks repeated when sending', () => {
  afterEach(() => localStorage.clear());

  it('sends nothing when the session changed without a re-render', async () => {
    localStorage.setItem('token', tokenFor({ sub: 'admin-b' }));
    renderSection();
    localStorage.setItem('token', tokenFor({ sub: 'admin-a' }));
    await click('uninstall-support-propose');
    expect(h.propose).not.toHaveBeenCalled();
    expect(screen.getByTestId('uninstall-support-error')).toBeInTheDocument();
  });

  it('ignores an open request that belongs to another item', () => {
    h.list = { data: [{ ...openRequest, catalogItemId: 'other-item' }] };
    renderSection();
    expect(screen.queryByTestId('uninstall-support-approve')).toBeNull();
  });
});
