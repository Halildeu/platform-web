/**
 * platform-web #922 S3 — approval pilot, mock → real actor + backend.
 */

import React from 'react';
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const h = vi.hoisted(() => ({
  list: {} as Record<string, unknown>,
  detail: {} as Record<string, unknown>,
  decide: vi.fn(),
  actor: null as null | { id: string; name: string; role: string },
  canManage: true,
}));

vi.mock('../../../app/services/endpointAdminApi', () => ({
  // As the real hooks: `currentData` is `data` of the current argument.
  useListPolicyApprovalsQuery: () => ({ currentData: h.list.data, ...h.list }),
  useGetPolicyApprovalQuery: () => ({ currentData: h.detail.data, ...h.detail }),
  useDecidePolicyApprovalMutation: () => [h.decide, { isLoading: false }],
}));
vi.mock('../../../app/services/useCurrentApprovalActor', () => ({
  useCurrentApprovalActor: () => h.actor,
}));
vi.mock('../../compliance-policies/useManageGate', () => ({ useManageGate: () => h.canManage }));
vi.mock('../../../i18n', () => ({ useEndpointAdminI18n: () => ({ t: (k: string) => k }) }));

import { endpointAdminReduxContext } from '../../../app/services/redux-context';
import { ApprovalCasePage } from '../ApprovalCasePage';
import { ApprovalInboxPage } from '../ApprovalInboxPage';
import { ApprovalProposeForm } from '../ApprovalProposeForm';

const actor = { id: 'admin-b', name: 'Admin B', role: 'ADMIN' };
const request = {
  id: 'req-1',
  type: 'policy_change',
  title: 'Server-side request',
  target: 'policy-1',
  proposer: { id: 'admin-a', name: 'Admin A', role: 'ADMIN' },
  reason: 'why',
  createdAt: '2026-12-23T06:00:00Z',
  status: 'pending',
  currentApprovers: [],
  history: [],
  changeKind: 'update',
  riskTier: 'low',
};

function renderAt(path: string) {
  return render(
    <Provider
      store={configureStore({ reducer: () => ({}) })}
      context={endpointAdminReduxContext as never}
    >
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path="approvals" element={<ApprovalInboxPage />} />
          <Route path="approvals/:requestId" element={<ApprovalCasePage />} />
          <Route path="policies/:policyId/approval/new" element={<ApprovalProposeForm />} />
        </Routes>
      </MemoryRouter>
    </Provider>,
  );
}

const footerButton = (name: string) => screen.getByRole('button', { name }) as HTMLButtonElement;

beforeEach(() => {
  // jsdom has no modal <dialog> support.
  HTMLDialogElement.prototype.showModal = function showModal() {
    this.open = true;
  };
  HTMLDialogElement.prototype.close = function close() {
    this.open = false;
  };
  localStorage.clear();
  h.actor = actor;
  h.canManage = true;
  h.list = { data: [request], isLoading: false, error: undefined, refetch: vi.fn() };
  h.detail = { data: request, isLoading: false, error: undefined, refetch: vi.fn() };
  h.decide.mockReset().mockReturnValue({ unwrap: vi.fn().mockResolvedValue({}) });
});
afterEach(cleanup);

describe('ApprovalInboxPage', () => {
  it('shows server requests and ignores the old browser-local store', () => {
    localStorage.setItem(
      'endpoint-policy-approvals:v1',
      JSON.stringify({ requests: [{ ...request, id: 'x', title: 'Fake local' }], extras: {} }),
    );
    renderAt('/approvals');
    expect(screen.getByText('Server-side request')).toBeInTheDocument();
    expect(screen.queryByText('Fake local')).toBeNull();
  });

  it('shows a load failure instead of an empty inbox', () => {
    h.list = { data: undefined, isLoading: false, error: { status: 403 }, refetch: vi.fn() };
    renderAt('/approvals');
    expect(screen.getByTestId('policy-approvals-state').getAttribute('data-capability-kind')).toBe(
      'forbidden',
    );
  });

  it('quick approve sends the real actor and reports failures', async () => {
    h.decide.mockReturnValue({ unwrap: vi.fn().mockRejectedValue({ status: 409 }) });
    renderAt('/approvals');
    fireEvent.click(footerButton('Hizli onayla'));
    await waitFor(() =>
      expect(screen.getByTestId('policy-approval-error').textContent).toContain(
        'endpointAdmin.policyApproval.error.conflict',
      ),
    );
    expect(h.decide.mock.calls[0][0]).toMatchObject({ id: 'req-1', decision: 'approve', actor });
  });
});

describe('ApprovalCasePage', () => {
  it('approves as the authenticated actor', async () => {
    renderAt('/approvals/req-1');
    fireEvent.click(footerButton('Onayla'));
    const dialog = await screen.findByRole('dialog');
    const confirm = Array.from(dialog.querySelectorAll('button')).find((b) =>
      /onayla/i.test(b.textContent ?? ''),
    ) as HTMLButtonElement;
    await act(async () => {
      fireEvent.click(confirm);
    });
    expect(h.decide.mock.calls[0][0]).toMatchObject({ id: 'req-1', decision: 'approve', actor });
  });

  it.each([
    ['the proposer', () => (h.actor = request.proposer)],
    ['an unresolved identity', () => (h.actor = null)],
    ['a VIEW-only user', () => (h.canManage = false)],
    ['a high-risk request', () => (h.detail = { data: { ...request, riskTier: 'high' } })],
    ['a closed request', () => (h.detail = { data: { ...request, status: 'approved' } })],
  ])('blocks decisions for %s', (_label, arrange) => {
    arrange();
    renderAt('/approvals/req-1');
    for (const name of ['Onayla', 'Reddet', 'Duzeltme iste']) {
      expect(footerButton(name).disabled).toBe(true);
    }
  });

  it('offers no delegation: there is no real candidate source', () => {
    renderAt('/approvals/req-1');
    expect(screen.queryByRole('button', { name: 'Devret' })).toBeNull();
  });

  it('distinguishes not-found from a failed load', () => {
    h.detail = { data: undefined, error: { status: 404 } };
    const { unmount } = renderAt('/approvals/req-1');
    expect(screen.getByText('Talep bulunamadi')).toBeInTheDocument();
    unmount();
    h.detail = { data: undefined, error: { status: 500 }, refetch: vi.fn() };
    renderAt('/approvals/req-1');
    expect(screen.queryByText('Talep bulunamadi')).toBeNull();
    expect(screen.getByTestId('policy-approval-state')).toBeInTheDocument();
  });
});

describe('ApprovalProposeForm', () => {
  it('offers no fake reviewers and does not pretend to submit', () => {
    renderAt('/policies/p-1/approval/new');
    expect(screen.getByTestId('policy-approval-propose-unavailable')).toBeInTheDocument();
    expect(screen.queryByText(/Reviewer One/)).toBeNull();
    expect(screen.queryByRole('textbox')).toBeNull();
  });
});
