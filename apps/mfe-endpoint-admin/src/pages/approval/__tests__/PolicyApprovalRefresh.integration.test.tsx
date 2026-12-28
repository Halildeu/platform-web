/**
 * platform-web #922, review finding B-04 — between a decision and a list that
 * already contains it, the old rows must not be decided a second time.
 */
import React from 'react';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useNavigate } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { endpointAdminApi } from '../../../app/services/endpointAdminApi';
import {
  flush,
  installNetwork,
  makeStore,
  press,
  WithStore,
} from '../../../app/services/__tests__/support/session-harness';
import { startSession } from '../../../app/services/__tests__/support/own-company';

vi.mock('../../../i18n', () => ({ useEndpointAdminI18n: () => ({ t: (k: string) => k }) }));

import { ApprovalCasePage } from '../ApprovalCasePage';
import { ApprovalInboxPage } from '../ApprovalInboxPage';

const LIST = 'GET policy-approvals';
const dto = (id: string, status = 'pending') => ({
  id,
  type: 'policy_change',
  title: `Title ${id}`,
  target: `policy-${id}`,
  proposer: { id: 'admin-a', name: 'Admin A', role: 'ADMIN' },
  reason: `why ${id}`,
  createdAt: '2026-12-23T06:00:00Z',
  status,
  changeKind: 'update',
  riskTier: 'low',
});

let net: ReturnType<typeof installNetwork>;
let store: ReturnType<typeof makeStore>;
let go: (path: string) => void;
const Nav = () => {
  go = useNavigate();
  return null;
};
const visit = async (path: string) => {
  act(() => go(path));
  await flush();
};
const dialog = () => screen.queryByRole('dialog');
const inDialog = (name: string) => () => {
  const d = dialog();
  return d && within(d).queryAllByRole('button', { name }).pop();
};
const button =
  (name: string, index = 0) =>
  () =>
    screen.queryAllByRole('button', { name }).filter((el) => !el.closest('[role=dialog],dialog'))[
      index
    ];
const select = (...ids: string[]) =>
  ids.forEach((id) => {
    const box = screen.queryByLabelText(`Title ${id} sec`) as HTMLInputElement | null;
    if (box && !box.disabled) fireEvent.click(box);
  });
const typeReason = (value: string) => {
  const box = dialog()?.querySelector('textarea');
  if (box) fireEvent.change(box, { target: { value } });
};
const sent = () => net.posts().map((c) => c.path.replace('policy-approvals/', ''));
const decided = (id: string, decision: string, status: string) =>
  net.on(`POST policy-approvals/${id}/${decision}`, () => [200, dto(id, status)]);
/** Every way the inbox offers to decide row `id`. */
async function tryToDecide(id: string) {
  await press(button('Hizli onayla'));
  for (const bulk of ['Toplu onayla', 'Toplu reddet']) {
    select(id);
    await press(button(bulk));
    typeReason('again');
    await press(inDialog('Reddet'));
  }
}
const reloadList = async () => {
  store.dispatch(
    endpointAdminApi.util.invalidateTags([{ type: 'EndpointPolicyApproval', id: 'LIST' }]),
  );
  await flush();
};

async function open(path: string, ...ids: string[]) {
  net.on(LIST, () => [200, ids.map((id) => dto(id))]);
  render(
    <WithStore store={store}>
      <MemoryRouter initialEntries={[path]}>
        <Nav />
        <Routes>
          <Route path="approvals" element={<ApprovalInboxPage />} />
          <Route path="approvals/:requestId" element={<ApprovalCasePage />} />
        </Routes>
      </MemoryRouter>
    </WithStore>,
  );
  await flush();
}

beforeEach(() => {
  HTMLDialogElement.prototype.showModal = function showModal() {
    this.open = true;
  };
  HTMLDialogElement.prototype.close = function close() {
    this.open = false;
  };
  startSession();
  net = installNetwork();
  store = makeStore();
});
afterEach(async () => {
  // A decision without an answer outlives its page, so it would reach the next test.
  for (let i = 0; i < net.posts().length; i += 1) await net.posts()[i].reply(503);
  cleanup();
  vi.unstubAllGlobals();
});

describe('B-04 — a decided request is not decided again', () => {
  it('while the list is still being reloaded', async () => {
    await open('/approvals', 'a');
    decided('a', 'approve', 'approved');
    net.off(LIST);
    await press(button('Hizli onayla'));
    expect(sent()).toEqual(['a/approve']);
    await tryToDecide('a');
    expect(sent()).toEqual(['a/approve']);
    await net.last(LIST).reply(200, [dto('a', 'approved')]);
    await tryToDecide('a');
    expect(sent()).toEqual(['a/approve']);
  });

  it('rejected in bulk, while the list is still being reloaded', async () => {
    await open('/approvals', 'a', 'b');
    decided('a', 'reject', 'rejected');
    decided('b', 'reject', 'rejected');
    net.off(LIST);
    select('a', 'b');
    await press(button('Toplu reddet'));
    typeReason('once');
    await press(inDialog('Reddet'));
    expect(sent()).toEqual(['a/reject', 'b/reject']);
    await tryToDecide('a');
    await tryToDecide('b');
    expect(sent()).toEqual(['a/reject', 'b/reject']);
  });

  it('when the reloaded list still has the old state; other rows stay usable', async () => {
    await open('/approvals', 'a', 'b');
    decided('a', 'approve', 'approved');
    await press(button('Hizli onayla'));
    await tryToDecide('a');
    expect(sent().filter((path) => path.startsWith('a/'))).toEqual(['a/approve']);
    await reloadList();
    select('b');
    await press(button('Toplu onayla'));
    expect(sent()).toContain('b/approve');
  });

  it('when the reload fails and its retry returns the old state', async () => {
    await open('/approvals', 'a');
    decided('a', 'approve', 'approved');
    net.on(LIST, () => [500, {}]);
    await press(button('Hizli onayla'));
    expect(screen.queryByText('Title a')).toBeNull();
    net.on(LIST, () => [200, [dto('a')]]);
    await reloadList();
    expect(screen.getAllByText('Title a').length).toBeGreaterThan(0);
    await tryToDecide('a');
    expect(sent()).toEqual(['a/approve']);
  });

  it('when a list asked for before the decision is answered after it', async () => {
    await open('/approvals', 'a');
    net.off(LIST);
    await press(button('Hizli onayla'));
    const decision = net.posts()[0];
    await reloadList();
    const early = net.last(LIST);
    await decision.reply(200, dto('a', 'approved'));
    await early.reply(200, [dto('a')]);
    await tryToDecide('a');
    expect(sent()).toEqual(['a/approve']);
  });

  it('after leaving the page, on either page', async () => {
    await open('/approvals', 'a');
    decided('a', 'approve', 'approved');
    net.on('GET policy-approvals/a', () => [200, dto('a')]);
    await press(button('Hizli onayla'));
    await visit('/approvals/a');
    await press(button('Onayla'));
    await press(inDialog('Onayla'));
    await visit('/approvals');
    await tryToDecide('a');
    expect(sent()).toEqual(['a/approve']);
  });

  it('from its own page, when the reloaded record is still the old one', async () => {
    net.on('GET policy-approvals/a', () => [200, dto('a')]);
    decided('a', 'reject', 'rejected');
    await open('/approvals/a', 'a');
    for (let round = 0; round < 2; round += 1) {
      await press(button('Reddet'));
      typeReason('no');
      await press(inDialog('Reddet'));
    }
    expect(sent()).toEqual(['a/reject']);
  });
});

describe('B-04 — what is still open can be decided', () => {
  it('after changes were asked for', async () => {
    net.on('GET policy-approvals/a', () => [200, dto('a', 'in_review')]);
    decided('a', 'request-changes', 'in_review');
    await open('/approvals/a', 'a');
    await press(button('Duzeltme iste'));
    typeReason('more detail');
    await press(inDialog('Duzeltme Iste'));
    await press(button('Onayla'));
    await press(inDialog('Onayla'));
    expect(sent()).toEqual(['a/request-changes', 'a/approve']);
  });

  it.each([400, 403, 409, 500, 503])('after %i, once the list is back', async (status) => {
    await open('/approvals', 'a');
    net.on('POST policy-approvals/a/approve', () => [status, {}]);
    net.off(LIST);
    await press(button('Hizli onayla'));
    expect(screen.getByTestId('policy-approval-error').textContent).toContain('Title a');
    await press(button('Hizli onayla'));
    expect(sent()).toEqual(['a/approve']);
    await net.last(LIST).reply(200, [dto('a')]);
    decided('a', 'approve', 'approved');
    await press(button('Hizli onayla'));
    expect(sent()).toEqual(['a/approve', 'a/approve']);
  });

  it('not when the refreshed list shows the lost answer was a success', async () => {
    await open('/approvals', 'a');
    net.on('POST policy-approvals/a/approve', () => [504, {}]);
    net.on(LIST, () => [200, [dto('a', 'approved')]]);
    await press(button('Hizli onayla'));
    await tryToDecide('a');
    expect(sent()).toEqual(['a/approve']);
  });
});

describe('B-04 — open rejection and running group', () => {
  const openRejection = async () => {
    await open('/approvals', 'a', 'b');
    select('a', 'b');
    await press(button('Toplu reddet'));
    typeReason('typed earlier');
    expect(dialog()).not.toBeNull();
  };

  it.each([403, 500])('a rejection closed by a %i reload does not come back', async (status) => {
    await openRejection();
    net.on(LIST, () => [status, {}]);
    await reloadList();
    expect(dialog()).toBeNull();
    net.on(LIST, () => [200, [dto('a'), dto('b')]]);
    await reloadList();
    expect(screen.getAllByText('Title a').length).toBeGreaterThan(0);
    expect(dialog()).toBeNull();
    expect(sent()).toEqual([]);
  });

  it('a rejection is not sent while the list reloads, and keeps its text', async () => {
    await openRejection();
    net.off(LIST);
    await reloadList();
    await press(inDialog('Reddet'));
    expect(sent()).toEqual([]);
    expect(dialog()?.querySelector('textarea')?.value).toBe('typed earlier');
    await net.last(LIST).reply(200, [dto('a'), dto('b')]);
    await press(inDialog('Reddet'));
    expect(sent()[0]).toBe('a/reject');
    expect(net.posts()[0].body?.reason).toBe('typed earlier');
  });

  it('reloads between its own decisions do not make a group skip rows', async () => {
    await open('/approvals', 'a', 'b', 'c');
    net.off(LIST);
    select('a', 'b', 'c');
    await press(button('Toplu onayla'));
    for (const id of ['a', 'b', 'c']) await net.posts().at(-1)!.reply(200, dto(id, 'approved'));
    expect(sent()).toEqual(['a/approve', 'b/approve', 'c/approve']);
    expect(screen.queryByTestId('policy-approval-error')).toBeNull();
  });
});
