/**
 * platform-web #922, review finding B-04 — a decision that is still on its way
 * belongs to the request, not to the page it was sent from.
 */
import React from 'react';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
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
let go: (path: string) => void;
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
// Plain DOM lookups: role queries on these pages take most of a test's time.
const buttons = (root: ParentNode, name: string) =>
  [...root.querySelectorAll('button')].filter((el) => el.textContent?.trim() === name);
const dialog = () => document.querySelector('[role=dialog],dialog');
const inDialog = (name: string) => () => {
  const d = dialog();
  return d && buttons(d, name).pop();
};
/** Only a control that is there and enabled does anything, and needs waiting for. */
const press = async (find: () => HTMLButtonElement | null | undefined) => {
  const el = find();
  if (!el || el.disabled) return;
  fireEvent.click(el);
  await flush();
};
const button = (name: string) => () =>
  buttons(document, name).find((el) => !el.closest('[role=dialog],dialog'));
const checkbox = (id: string) =>
  document.querySelector<HTMLInputElement>(`input[aria-label="Title ${id} sec"]`);
const quick = (id: string) => () => {
  const row = checkbox(id)?.closest('[data-slot=row]');
  return row && buttons(row, 'Hizli onayla')[0];
};
const select = (...ids: string[]) =>
  ids.forEach((id) => {
    const box = checkbox(id);
    if (box && !box.disabled) fireEvent.click(box);
  });
const typeReason = (value: string) => {
  const box = dialog()?.querySelector('textarea');
  if (box) fireEvent.change(box, { target: { value } });
};
const sent = () => net.posts().map((c) => c.path.replace('policy-approvals/', ''));
const post = (path: string, nth = 0) =>
  net.posts().filter((c) => c.path === `policy-approvals/${path}`)[nth];

async function approveOnItsPage(id: string) {
  await visit(`/approvals/${id}`);
  await press(button('Onayla'));
  await press(inDialog('Onayla'));
}
/** Every way the inbox offers to decide row `id`. */
async function tryInList(id: string) {
  await press(quick(id));
  for (const bulk of ['Toplu onayla', 'Toplu reddet']) {
    select(id);
    await press(button(bulk));
    typeReason('again');
    await press(inDialog('Reddet'));
  }
}
/** Every way the request's own page offers. */
async function tryOnItsPage() {
  for (const [name, confirm] of [
    ['Onayla', 'Onayla'],
    ['Reddet', 'Reddet'],
    ['Duzeltme iste', 'Duzeltme Iste'],
  ]) {
    await press(button(name));
    typeReason('again');
    await press(inDialog(confirm));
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
  // Nothing a test left on its way may reach the next one.
  for (let i = 0; i < net.posts().length; i += 1) await net.posts()[i].reply(503);
  cleanup();
  vi.unstubAllGlobals();
});

describe('B-04 — one decision on its way per request, whatever the page', () => {
  it('sent from its page, then the list', async () => {
    await open('a');
    await approveOnItsPage('a');
    await visit('/approvals');
    await tryInList('a');
    expect(sent()).toEqual(['a/approve']);
  });

  it('sent from the list, then its page', async () => {
    await open('a');
    await press(quick('a'));
    await visit('/approvals/a');
    await tryOnItsPage();
    expect(sent()).toEqual(['a/approve']);
  });

  it('there and back several times, quickly', async () => {
    await open('a');
    await approveOnItsPage('a');
    for (const path of ['/approvals', '/approvals/a', '/approvals']) {
      act(() => go(path));
      await press(quick('a'));
      await press(button('Onayla'));
      await press(inDialog('Onayla'));
    }
    expect(sent()).toEqual(['a/approve']);
  });

  it('another kind of decision for the same request', async () => {
    await open('a');
    await visit('/approvals/a');
    await press(button('Duzeltme iste'));
    typeReason('more detail');
    await press(inDialog('Duzeltme Iste'));
    await visit('/approvals');
    await tryInList('a');
    await visit('/approvals/a');
    await tryOnItsPage();
    expect(sent()).toEqual(['a/request-changes']);
  });

  it('a row of a running group that has not been sent yet', async () => {
    await open('a', 'b');
    select('a', 'b');
    await press(button('Toplu onayla'));
    expect(sent()).toEqual(['a/approve']);
    await visit('/approvals/b');
    await tryOnItsPage();
    expect(sent()).toEqual(['a/approve']);
    await post('a/approve').reply(200, dto('a', 'approved'));
    expect(sent()).toEqual(['a/approve', 'b/approve']);
    await visit('/approvals');
    await tryInList('b');
    expect(sent()).toEqual(['a/approve', 'b/approve']);
  });

  it('a permission that is withdrawn and given back', async () => {
    await open('a');
    await press(quick('a'));
    for (const level of ['VIEW', 'MANAGE'] as const) {
      session.level = level;
      session.switchTo({ sub: 'admin-b', org_id: 'o-1' });
      await flush();
    }
    await tryInList('a');
    expect(sent()).toEqual(['a/approve']);
  });

  it('the module left and opened again', async () => {
    await open('a');
    await press(quick('a'));
    cleanup();
    mount();
    await flush();
    expect(screen.getAllByText('Title a').length).toBeGreaterThan(0);
    await tryInList('a');
    expect(sent()).toEqual(['a/approve']);
  });

  it('says why the row cannot be decided, and leaves other rows alone', async () => {
    await open('a', 'b');
    await approveOnItsPage('a');
    await visit('/approvals');
    expect(document.body.innerHTML).toContain('endpointAdmin.policyApproval.blocked.inProgress');
    await tryInList('a');
    await press(quick('b'));
    expect(sent()).toEqual(['a/approve', 'b/approve']);
  });
});

describe('B-04 — the page the decision was sent from', () => {
  it('and another one, in the same moment, before either can re-render', async () => {
    server = { a: 'pending' };
    serveList();
    net.on('GET policy-approvals/a', () => [200, dto('a')]);
    render(
      <WithStore store={makeStore()}>
        <MemoryRouter initialEntries={['/approvals/a']}>
          <ApprovalInboxPage />
          <Routes>
            <Route path="approvals/:requestId" element={<ApprovalCasePage />} />
          </Routes>
        </MemoryRouter>
      </WithStore>,
    );
    await flush();
    await press(button('Onayla'));
    act(() => {
      inDialog('Onayla')()!.click();
      quick('a')()!.click();
    });
    await flush();
    expect(sent()).toEqual(['a/approve']);
  });

  it('holds nothing when the decision was refused before it was sent', async () => {
    await open('a');
    session.level = 'VIEW';
    await press(quick('a'));
    expect(sent()).toEqual([]);
    session.level = 'MANAGE';
    await approveOnItsPage('a');
    expect(sent()).toEqual(['a/approve']);
  });

  it('a double click is one decision, not one and a problem', async () => {
    await open('a');
    act(() => {
      quick('a')()!.click();
      quick('a')()!.click();
    });
    await flush();
    expect(sent()).toEqual(['a/approve']);
    expect(document.querySelector('[data-testid="policy-approval-error"]')).toBeNull();
    expect(quick('a')()?.disabled ?? true).toBe(true);
  });

  it('is busy, and does not say the user may not decide', async () => {
    await open('a');
    await approveOnItsPage('a');
    expect(button('Onayla')()?.disabled).toBe(true);
    expect(document.body.innerHTML).not.toContain('blocked.inProgress');
  });
});

describe('B-04 — the late answer decides', () => {
  const leaveWhileSending = async () => {
    await open('a');
    await approveOnItsPage('a');
    await visit('/approvals');
  };

  it('success: stays decided, also while the list still has the old state', async () => {
    await leaveWhileSending();
    net.off(LIST);
    await post('a/approve').reply(200, dto('a', 'approved'));
    await tryInList('a');
    await net.last(LIST).reply(200, [dto('a')]);
    await tryInList('a');
    expect(sent()).toEqual(['a/approve']);
  });

  it('success, and the list cannot be reloaded', async () => {
    await leaveWhileSending();
    net.on(LIST, () => [500, {}]);
    await post('a/approve').reply(200, dto('a', 'approved'));
    await tryInList('a');
    serveList();
    await visit('/approvals/a');
    await tryOnItsPage();
    await visit('/approvals');
    await tryInList('a');
    expect(sent()).toEqual(['a/approve']);
  });

  it.each([400, 403, 409, 500, 503])(
    'failure %i: can be tried again once, after the list is back',
    async (status) => {
      await leaveWhileSending();
      net.off(LIST);
      await post('a/approve').reply(status);
      await tryInList('a');
      expect(sent()).toEqual(['a/approve']);
      await net.last(LIST).reply(200, [dto('a')]);
      serveList();
      await press(quick('a'));
      await tryInList('a');
      expect(sent()).toEqual(['a/approve', 'a/approve']);
      await post('a/approve', 1).reply(200, dto('a', 'approved'));
      await tryInList('a');
      expect(sent()).toEqual(['a/approve', 'a/approve']);
    },
  );

  it('changes asked for: the request can then be approved', async () => {
    await open('a');
    await visit('/approvals/a');
    await press(button('Duzeltme iste'));
    typeReason('more detail');
    await press(inDialog('Duzeltme Iste'));
    await visit('/approvals');
    server.a = 'in_review';
    await post('a/request-changes').reply(200, dto('a', 'in_review'));
    await press(quick('a'));
    expect(sent()).toEqual(['a/request-changes', 'a/approve']);
  });

  it('a failure waits for the list even if other requests hold the reload back', async () => {
    await open('a', 'b', 'c');
    await approveOnItsPage('a');
    // Two that are never answered: RTK Query takes one off its count of open
    // requests when the list is shown from the cache.
    for (const id of ['b', 'c']) {
      net.off(`GET policy-approvals/${id}`);
      await visit(`/approvals/${id}`);
    }
    await visit('/approvals');
    net.off(LIST);
    server.a = 'approved';
    await post('a/approve').reply(504);
    await tryInList('a');
    expect(sent()).toEqual(['a/approve']);
    serveList();
    await net.last(LIST).reply(200, [dto('a', 'approved'), dto('b'), dto('c')]);
    await tryInList('a');
    expect(sent()).toEqual(['a/approve']);
  });

  it('a failure frees the row on a page that was idle when it arrived', async () => {
    await open('a');
    await press(quick('a'));
    cleanup();
    mount();
    await flush();
    expect(quick('a')()?.disabled).toBe(true);
    await post('a/approve').reply(500);
    expect(quick('a')()?.disabled).toBe(false);
    await press(quick('a'));
    expect(sent()).toEqual(['a/approve', 'a/approve']);
  });

  it('the module opened again: a list asked for before the answer does not count', async () => {
    await open('a');
    await press(quick('a'));
    cleanup();
    net.off(LIST);
    mount();
    await flush();
    const early = net.last(LIST);
    server.a = 'approved';
    await post('a/approve').reply(200, dto('a', 'approved'));
    serveList();
    await early.reply(200, [dto('a')]);
    await tryInList('a');
    expect(net.last(LIST)).not.toBe(early);
    expect(sent()).toEqual(['a/approve']);
  });
});

describe('B-04 — the connection is lost, the outcome unknown', () => {
  const loseAnswer = async () => {
    await open('a');
    const answer = globalThis.fetch;
    let lose: () => void = () => {};
    vi.stubGlobal('fetch', (url: string, init: RequestInit = {}) =>
      init.method === 'POST' && !net.posts().length
        ? new Promise((_resolve, reject) => {
            void answer(url, init);
            lose = () => reject(new TypeError('Failed to fetch'));
          })
        : answer(url, init),
    );
    await approveOnItsPage('a');
    await visit('/approvals');
    await tryInList('a');
    expect(sent()).toEqual(['a/approve']);
    return async () => {
      lose();
      await flush();
    };
  };

  it('nothing is sent again when the server had recorded it', async () => {
    const lose = await loseAnswer();
    server.a = 'approved';
    await lose();
    await tryInList('a');
    expect(sent()).toEqual(['a/approve']);
  });

  it('nothing is sent again while the list cannot be read', async () => {
    const lose = await loseAnswer();
    net.on(LIST, () => [500, {}]);
    await lose();
    await tryInList('a');
    expect(sent()).toEqual(['a/approve']);
  });

  it('can be tried again when the reread request is still open', async () => {
    const lose = await loseAnswer();
    await lose();
    await press(quick('a'));
    await tryInList('a');
    expect(sent()).toEqual(['a/approve', 'a/approve']);
  });
});

describe('B-04 — a decision on its way stays with its session', () => {
  it.each([
    ['user', { sub: 'admin-c', org_id: 'o-1' }],
    ['organization', { sub: 'admin-b', org_id: 'o-2' }],
  ])('another %s is not held by it, before or after the answer', async (_what, claims) => {
    await open('a');
    await approveOnItsPage('a');
    await visit('/approvals');
    session.switchTo(claims);
    await flush();
    expect(document.body.innerHTML).not.toContain('blocked.inProgress');
    await press(quick('a'));
    expect(sent()).toEqual(['a/approve', 'a/approve']);
    expect(post('a/approve', 1).auth).toBe(`Bearer ${session.token}`);
    // The first user's late answer does not free the second one's decision.
    await post('a/approve').reply(503);
    await tryInList('a');
    expect(sent()).toEqual(['a/approve', 'a/approve']);
  });

  it('holds again for the same user coming back before the answer', async () => {
    await open('a');
    await approveOnItsPage('a');
    await visit('/approvals');
    session.switchTo({ sub: 'admin-c', org_id: 'o-1' });
    await flush();
    session.switchTo({ sub: 'admin-b', org_id: 'o-1', exp: 99 });
    await flush();
    await tryInList('a');
    expect(sent()).toEqual(['a/approve']);
  });
});
