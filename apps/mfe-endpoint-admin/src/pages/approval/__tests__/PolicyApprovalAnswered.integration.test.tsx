/**
 * platform-web #922, review finding B-04 — once a decision has its answer,
 * nothing that was read before it may be decided on: whatever page is open at
 * that moment, whichever store it was read into, whatever the answer says.
 */
import React from 'react';
import { act, cleanup, fireEvent, render, renderHook, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useNavigate } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import {
  flush,
  installNetwork,
  makeStore,
  session,
  WithStore,
} from '../../../app/services/__tests__/support/session-harness';
import { startSession } from '../../../app/services/__tests__/support/own-company';

vi.mock('../../../i18n', () => ({ useEndpointAdminI18n: () => ({ t: (k: string) => k }) }));

import { usePolicyApprovalDecisions } from '../../../app/services/usePolicyApprovalDecisions';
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
let go: ReturnType<typeof useNavigate>;
/** What the server holds; every read answers with it at once. */
let server: Record<string, string>;
const Nav = () => {
  go = useNavigate();
  return null;
};
const visit = async (path: string) => {
  act(() => go(path));
  await flush();
};
const back = async () => {
  act(() => go(-1));
  await flush();
};
const buttons = (root: ParentNode, name: string) =>
  [...root.querySelectorAll('button')].filter((el) => el.textContent?.trim() === name);
const dialog = () => document.querySelector('[role=dialog],dialog');
const press = async (find: () => HTMLButtonElement | null | undefined) => {
  const el = find();
  if (!el || el.disabled) return;
  fireEvent.click(el);
  await flush();
};
const button = (name: string) => () =>
  buttons(document, name).find((el) => !el.closest('[role=dialog],dialog'));
const inDialog = (name: string) => () => {
  const d = dialog();
  return d && buttons(d, name).pop();
};
const checkbox = (id: string) =>
  document.querySelector<HTMLInputElement>(`input[aria-label="Title ${id} sec"]`);
const quick = (id: string) => () => {
  const row = checkbox(id)?.closest('[data-slot=row]');
  return row && buttons(row, 'Hizli onayla')[0];
};
const typeReason = (value: string) => {
  const box = dialog()?.querySelector('textarea');
  if (box) fireEvent.change(box, { target: { value } });
};
const sent = () => net.posts().map((c) => c.path.replace('policy-approvals/', ''));
const post = (path: string, nth = 0) =>
  net.posts().filter((c) => c.path === `policy-approvals/${path}`)[nth];
const reads = (path = 'policy-approvals') =>
  net.calls.filter((c) => c.method === 'GET' && c.path === path).length;

/** Every way the inbox offers to decide row `id`. */
async function tryInList(id: string) {
  await press(quick(id));
  for (const bulk of ['Toplu onayla', 'Toplu reddet']) {
    const box = checkbox(id);
    if (box && !box.disabled) fireEvent.click(box);
    await press(button(bulk));
    typeReason('again');
    await press(inDialog('Reddet'));
  }
}

function mount(path = '/approvals') {
  return render(
    <WithStore store={makeStore()}>
      <MemoryRouter initialEntries={[path]}>
        <Nav />
        <Routes>
          <Route path="approvals" element={<ApprovalInboxPage />} />
          <Route path="approvals/:requestId" element={<ApprovalCasePage />} />
          <Route path="devices" element={<p>devices</p>} />
        </Routes>
      </MemoryRouter>
    </WithStore>,
  );
}
const serveList = () =>
  net.on(LIST, () => [200, Object.entries(server).map(([id, status]) => dto(id, status))]);
async function open(...ids: string[]) {
  server = Object.fromEntries(ids.map((id) => [id, 'pending']));
  serveList();
  for (const id of ids) {
    net.on(`GET policy-approvals/${id}`, () => [200, dto(id, server[id])]);
  }
  mount();
  await flush();
}
/** The module left and opened again: its pages and its store are new ones. */
async function reopen(path?: string) {
  cleanup();
  mount(path);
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
});
afterEach(async () => {
  for (let i = 0; i < net.posts().length; i += 1) await net.posts()[i].reply(503);
  cleanup();
  vi.unstubAllGlobals();
});

describe('B-04 — the module was opened again before the answer', () => {
  // The answer finds a page that does not show the list, or no approval page.
  describe.each(['/approvals/b', '/devices'])('and it arrives on %s', (elsewhere) => {
    const answerElsewhere = async (status: number, state: string) => {
      await open('a', 'b');
      await press(quick('a'));
      await reopen();
      expect(quick('a')()?.disabled).toBe(true);
      await visit(elsewhere);
      server.a = state;
      await post('a/approve').reply(status, dto('a', state));
    };

    it('approved: the list is read again and offers nothing for it', async () => {
      await answerElsewhere(200, 'approved');
      const before = reads();
      await back();
      await tryInList('a');
      expect(sent()).toEqual(['a/approve']);
      expect(reads()).toBe(before + 1);
    });

    it('approved, and the list cannot be read, or is still the old one', async () => {
      await answerElsewhere(200, 'approved');
      net.on(LIST, () => [500, {}]);
      await back();
      await tryInList('a');
      net.off(LIST);
      await press(() =>
        document.querySelector<HTMLButtonElement>('[data-testid="policy-approvals-state"] button'),
      );
      await net.last(LIST).reply(200, [dto('a'), dto('b')]);
      await tryInList('a');
      expect(sent()).toEqual(['a/approve']);
    });

    it.each([409, 503])('%i, though it was decided: nothing is sent again', async (status) => {
      await answerElsewhere(status, 'approved');
      await back();
      await tryInList('a');
      expect(sent()).toEqual(['a/approve']);
    });

    it('failed: waits for the list, and can then be tried again once', async () => {
      await answerElsewhere(503, 'pending');
      net.off(LIST);
      await back();
      await tryInList('a');
      expect(sent()).toEqual(['a/approve']);
      await net.last(LIST).reply(200, [dto('a'), dto('b')]);
      await press(quick('a'));
      await tryInList('a');
      expect(sent()).toEqual(['a/approve', 'a/approve']);
    });
  });

  it('a rejection counts like an approval', async () => {
    await open('a', 'b');
    fireEvent.click(checkbox('a')!);
    await press(button('Toplu reddet'));
    typeReason('no');
    await press(inDialog('Reddet'));
    await reopen();
    await visit('/approvals/b');
    net.off(LIST);
    await post('a/reject').reply(200, dto('a', 'rejected'));
    await back();
    await net.last(LIST).reply(200, [dto('a'), dto('b')]);
    await tryInList('a');
    expect(sent()).toEqual(['a/reject']);
  });

  it('changes asked for: the request can be approved after the list is read', async () => {
    await open('a', 'b');
    await visit('/approvals/a');
    await press(button('Duzeltme iste'));
    typeReason('more detail');
    await press(inDialog('Duzeltme Iste'));
    await reopen();
    await visit('/approvals/b');
    server.a = 'in_review';
    await post('a/request-changes').reply(200, dto('a', 'in_review'));
    await back();
    await press(quick('a'));
    expect(sent()).toEqual(['a/request-changes', 'a/approve']);
  });

  it.each([
    [200, 'approved', 1],
    [503, 'approved', 1],
    [503, 'pending', 2],
  ])('it arrives (%i, %s) on the page of the request itself', async (status, state, posts) => {
    await open('a', 'b');
    await press(quick('a'));
    await reopen('/approvals/a');
    expect(button('Onayla')()?.disabled).toBe(true);
    server.a = state;
    await post('a/approve').reply(status, dto('a', state));
    expect(reads('policy-approvals/a')).toBe(2);
    await press(button('Onayla'));
    await press(inDialog('Onayla'));
    expect(sent()).toEqual(Array(posts).fill('a/approve'));
    await visit('/approvals');
    await tryInList('a');
    expect(sent()).toEqual(Array(posts).fill('a/approve'));
  });

  it('left and opened twice, the answer in between', async () => {
    await open('a', 'b');
    await press(quick('a'));
    await reopen();
    cleanup();
    await post('a/approve').reply(200, dto('a', 'approved'));
    net.on(LIST, () => [200, [dto('a'), dto('b')]]);
    await reopen();
    expect(screen.getAllByText('Title a').length).toBeGreaterThan(0);
    await tryInList('a');
    expect(sent()).toEqual(['a/approve']);
  });

  it('a group goes on: every row answered elsewhere stays decided', async () => {
    await open('a', 'b', 'c');
    fireEvent.click(checkbox('a')!);
    fireEvent.click(checkbox('b')!);
    await press(button('Toplu onayla'));
    await reopen();
    await visit('/approvals/c');
    server.a = 'approved';
    await post('a/approve').reply(200, dto('a', 'approved'));
    await back();
    await tryInList('a');
    await tryInList('b');
    await visit('/approvals/c');
    server.b = 'approved';
    await post('b/approve').reply(200, dto('b', 'approved'));
    await back();
    await tryInList('b');
    expect(sent()).toEqual(['a/approve', 'b/approve']);
  });

  it('a list still on its way since before the answer does not count', async () => {
    await open('a', 'b');
    await press(quick('a'));
    net.off(LIST);
    await reopen();
    const early = net.last(LIST);
    await visit('/approvals/b');
    server.a = 'approved';
    await post('a/approve').reply(503);
    await back();
    serveList();
    await early.reply(200, [dto('a'), dto('b')]);
    await tryInList('a');
    expect(net.last(LIST)).not.toBe(early);
    expect(sent()).toEqual(['a/approve']);
  });
});

describe('B-04 — the same store', () => {
  it('a failure answered elsewhere while other requests are open', async () => {
    await open('a', 'b', 'c');
    await press(quick('a'));
    // Never answered: RTK Query puts its own reload off for as long.
    for (const id of ['b', 'c']) {
      net.off(`GET policy-approvals/${id}`);
      await visit(`/approvals/${id}`);
    }
    server.a = 'approved';
    await post('a/approve').reply(504);
    await visit('/approvals');
    await tryInList('a');
    expect(sent()).toEqual(['a/approve']);
  });

  it('an older read is not acted on, not even before its reload has begun', async () => {
    await open('a');
    await press(quick('a'));
    await post('a/approve').reply(200, dto('a', 'approved'));
    const reload = vi.fn();
    const { result } = renderHook(
      () => usePolicyApprovalDecisions([dto('b') as never], true, 'read-before', reload),
      { wrapper: ({ children }) => <WithStore store={makeStore()}>{children}</WithStore> },
    );
    expect(reload).toHaveBeenCalled();
    act(() => void result.current.decide([{ id: 'b', decision: 'approve' }]));
    await flush();
    expect(sent()).toEqual(['a/approve']);
  });

  // The store may report the start and the end of a quick read as one change.
  it('a reload that is outdated itself is followed by another one', async () => {
    await open('a');
    await press(quick('a'));
    await post('a/approve').reply(200, dto('a', 'approved'));
    const reload = vi.fn();
    const { rerender } = renderHook(
      ({ readId }) => usePolicyApprovalDecisions([dto('b') as never], true, readId, reload),
      {
        initialProps: { readId: 'read-before' },
        wrapper: ({ children }) => <WithStore store={makeStore()}>{children}</WithStore>,
      },
    );
    expect(reload).toHaveBeenCalledTimes(1);
    rerender({ readId: 'outdated-as-well' });
    expect(reload).toHaveBeenCalledTimes(2);
    rerender({ readId: 'outdated-as-well' });
    expect(reload).toHaveBeenCalledTimes(2);
  });

  it('reads the list once per answer, and not for an open page without one', async () => {
    await open('a', 'b');
    await press(quick('a'));
    expect(reads()).toBe(1);
    server.a = 'approved';
    await post('a/approve').reply(200, dto('a', 'approved'));
    expect(reads()).toBe(2);
    await visit('/approvals/b');
    expect(reads('policy-approvals/b')).toBe(1);
    await visit('/approvals');
    expect(reads()).toBe(2);
  });
});

describe('B-04 — another session', () => {
  const otherUser = { sub: 'admin-c', org_id: 'o-1' };
  const otherOrganization = { sub: 'admin-b', org_id: 'o-2' };
  it.each([
    ['user', 'before', otherUser],
    ['user', 'after', otherUser],
    ['organization', 'before', otherOrganization],
    ['organization', 'after', otherOrganization],
  ])('what the previous %s decided, answered %s the change', async (_what, when, claims) => {
    await open('a');
    await press(quick('a'));
    const answer = () => post('a/approve').reply(200, dto('a', 'approved'));
    if (when === 'before') await answer();
    session.switchTo(claims);
    await flush();
    if (when === 'after') await answer();
    // Says nothing here; the server does, and it still has the request open.
    await press(quick('a'));
    expect(sent()).toEqual(['a/approve', 'a/approve']);
    expect(post('a/approve', 1).auth).toBe(`Bearer ${session.token}`);
  });

  it('the first user again, the module opened anew: still decided', async () => {
    await open('a');
    await press(quick('a'));
    await post('a/approve').reply(200, dto('a', 'approved'));
    session.switchTo({ sub: 'admin-c', org_id: 'o-1' });
    await flush();
    session.switchTo({ sub: 'admin-b', org_id: 'o-1', exp: 99 });
    server.a = 'pending';
    await reopen();
    await tryInList('a');
    expect(sent()).toEqual(['a/approve']);
  });
});
