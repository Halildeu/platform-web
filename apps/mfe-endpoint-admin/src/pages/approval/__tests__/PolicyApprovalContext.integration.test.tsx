/**
 * platform-web #922, review findings B-01, B-02, B-03 — a decision belongs to
 * the request, user, tenant and permissions it was opened under, and carries
 * the reason that user typed. Real pages, dialogs, store and API slice; only
 * the network and the shell session are fake.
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
  session,
  WithStore,
} from '../../../app/services/__tests__/support/session-harness';
import { startSession } from '../../../app/services/__tests__/support/own-company';
import { tokenFor } from '../../../app/services/__tests__/support/token';

vi.mock('../../../i18n', () => ({ useEndpointAdminI18n: () => ({ t: (k: string) => k }) }));

import { ApprovalCasePage } from '../ApprovalCasePage';
import { ApprovalInboxPage } from '../ApprovalInboxPage';

const LIST = 'GET policy-approvals';
const one = (id: string) => `GET policy-approvals/${id}`;
const dto = (id: string, extra: Record<string, unknown> = {}) => ({
  id,
  type: 'policy_change',
  title: `Title ${id}`,
  target: `policy-${id}`,
  proposer: { id: 'admin-a', name: 'Admin A', role: 'ADMIN' },
  reason: `why ${id}`,
  createdAt: '2026-12-23T06:00:00Z',
  status: 'pending',
  currentApprovers: [],
  history: [
    {
      id: `h-${id}`,
      requestId: id,
      action: 'request_changes',
      actor: { id: 'admin-c', name: `Reviewer of ${id}` },
      decidedAt: '2026-12-23T07:00:00Z',
      reason: `history ${id}`,
    },
  ],
  changeKind: 'update',
  riskTier: 'low',
  before: { v: 1 },
  after: { v: 2 },
  ...extra,
});

let net: ReturnType<typeof installNetwork>;
let store: ReturnType<typeof makeStore>;
let go: (path: string) => void;
const Nav = () => {
  go = useNavigate();
  return null;
};
async function open(path: string) {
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
const visit = async (path: string) => {
  act(() => go(path));
  await flush();
};
const reload = async (id: string) => {
  store.dispatch(endpointAdminApi.util.invalidateTags([{ type: 'EndpointPolicyApproval', id }]));
  await flush();
};

const dialog = () => screen.queryByRole('dialog');
const inDialog = (name: string) => () => {
  const d = dialog();
  return d && within(d).queryAllByRole('button', { name }).pop();
};
/** Footer / row button outside any dialog. */
const button = (name: string) => () =>
  screen.queryAllByRole('button', { name }).find((el) => !el.closest('[role=dialog],dialog'));
const typeReason = (value: string) => {
  const box = dialog()?.querySelector('textarea');
  if (box) fireEvent.change(box, { target: { value } });
};
/** Confirm whatever dialog is open, then try every footer action afresh. */
async function tryToDecide() {
  typeReason('typed');
  await press(inDialog('Onayla'));
  await press(inDialog('Reddet'));
  for (const name of ['Onayla', 'Reddet', 'Duzeltme iste']) {
    await press(button(name));
    typeReason('typed');
    await press(inDialog(name === 'Duzeltme iste' ? 'Duzeltme Iste' : name));
  }
}
const sent = () => net.posts().map((c) => c.path.replace('policy-approvals/', ''));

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
  net.on(one('first'), () => [200, dto('first')]);
});
afterEach(async () => {
  // A decision without an answer outlives its page, so it would reach the next test.
  for (let i = 0; i < net.posts().length; i += 1) await net.posts()[i].reply(503);
  cleanup();
  vi.unstubAllGlobals();
});

describe('B-01 — nothing of the previous request remains', () => {
  const expectNoneOfFirst = () => {
    expect(screen.queryByText('Title first')).toBeNull();
    expect(screen.queryByText(/history first/)).toBeNull();
    expect(screen.queryByRole('button', { name: /aktar|export/i })).toBeNull();
  };

  it.each([403, 404, 500])('second request answers %i', async (status) => {
    net.on(one('second'), () => [status, {}]);
    await open('/approvals/first');
    expect(screen.getAllByText('Title first').length).toBeGreaterThan(0);
    await visit('/approvals/second');
    await tryToDecide();
    expect(sent()).toEqual([]);
    expectNoneOfFirst();
  });

  it('second request is still loading', async () => {
    await open('/approvals/first');
    await visit('/approvals/second');
    await tryToDecide();
    expect(sent()).toEqual([]);
    expectNoneOfFirst();
  });

  it.each([403, 404, 500])('the same request is reloaded and answers %i', async (status) => {
    await open('/approvals/first');
    net.on(one('first'), () => [status, {}]);
    await reload('first');
    await tryToDecide();
    expect(sent()).toEqual([]);
    expectNoneOfFirst();
  });

  it('the same request is being reloaded', async () => {
    await open('/approvals/first');
    net.off(one('first'));
    await reload('first');
    await tryToDecide();
    expect(sent()).toEqual([]);
    expectNoneOfFirst();
  });

  it('stays hidden while a failed request is retried', async () => {
    await open('/approvals/first');
    net.on(one('first'), () => [403, {}]);
    await reload('first');
    net.off(one('first'));
    await reload('first');
    await tryToDecide();
    expect(sent()).toEqual([]);
    expectNoneOfFirst();
  });

  it('the answer carries another id than the address', async () => {
    net.on(one('second'), () => [200, dto('first')]);
    await open('/approvals/second');
    await tryToDecide();
    expect(sent()).toEqual([]);
    expectNoneOfFirst();
  });

  it('late answers and rapid switching end on the address only', async () => {
    net.off(one('first'));
    await open('/approvals/first');
    await visit('/approvals/second');
    await visit('/approvals/third');
    await net.last(one('third')).reply(200, dto('third'));
    await net.last(one('second')).reply(200, dto('second'));
    await net.last(one('first')).reply(200, dto('first'));
    expect(screen.queryByText('Title first')).toBeNull();
    expect(screen.queryByText('Title second')).toBeNull();
    await press(button('Onayla'));
    await press(inDialog('Onayla'));
    expect(sent()).toEqual(['third/approve']);
  });
});

describe('B-02 — an open decision is bound to what it was opened for', () => {
  const openDialog = async () => {
    await open('/approvals/first');
    await press(button('Onayla'));
    expect(dialog()).not.toBeNull();
  };

  it.each([
    ['low → high risk', { riskTier: 'high' }],
    ['low → own request', { proposer: { id: 'admin-b', name: 'Admin B' } }],
    ['low → closed request', { status: 'approved' }],
    ['low → another open request', {}],
  ])('another request opens underneath: %s', async (_label, extra) => {
    net.on(one('second'), () => [200, dto('second', extra)]);
    await openDialog();
    await visit('/approvals/second');
    const carriedOver = dialog();
    await press(inDialog('Onayla'));
    expect(sent()).toEqual([]);
    expect(carriedOver).toBeNull();
  });

  it.each([
    ['became high risk', { riskTier: 'high' }],
    ['was closed', { status: 'approved' }],
  ])('the same request %s', async (_label, extra) => {
    await openDialog();
    net.on(one('first'), () => [200, dto('first', extra)]);
    await reload('first');
    const carriedOver = dialog();
    await tryToDecide();
    expect(sent()).toEqual([]);
    expect(carriedOver).toBeNull();
  });

  it.each([
    ['user', { sub: 'admin-z', org_id: 'o-1' }],
    ['organization', { sub: 'admin-b', org_id: 'o-2' }],
    ['session (signed out)', null],
  ])('the %s changed', async (_label, claims) => {
    await openDialog();
    session.switchTo(claims);
    await flush();
    const carriedOver = dialog();
    await press(inDialog('Onayla'));
    expect(sent()).toEqual([]);
    expect(carriedOver).toBeNull();
  });

  it('access dropped to VIEW with the dialog open', async () => {
    await openDialog();
    session.level = 'VIEW';
    await press(inDialog('Onayla'));
    expect(sent()).toEqual([]);
    expect(screen.getByTestId('policy-approval-error')).toBeInTheDocument();
  });

  it('a permission change that has been rendered closes the dialog', async () => {
    await openDialog();
    session.level = 'VIEW';
    await visit('/approvals/first?again');
    expect(dialog()).toBeNull();
    await tryToDecide();
    expect(sent()).toEqual([]);
  });

  it('a session change that has not been rendered yet still stops the send', async () => {
    await openDialog();
    session.token = tokenFor({ sub: 'admin-z', org_id: 'o-1' });
    await press(inDialog('Onayla'));
    expect(sent()).toEqual([]);
  });

  it('a routine token refresh keeps the dialog and sends once to its own request', async () => {
    await openDialog();
    typeReason('checked');
    session.switchTo({ sub: 'admin-b', org_id: 'o-1', exp: 99, jti: 'n2' });
    await flush();
    await press(inDialog('Onayla'));
    expect(sent()).toEqual(['first/approve']);
    expect(net.posts()[0].body).toMatchObject({ reason: 'checked', actor: { id: 'admin-b' } });
  });
});

describe('B-03 — inbox decisions carry a real reason and a true result', () => {
  const rows = (...ids: Array<string | [string, Record<string, unknown>]>) =>
    ids.map((r) => (typeof r === 'string' ? dto(r) : dto(r[0], r[1])));
  const select = (...ids: string[]) =>
    ids.forEach((id) => fireEvent.click(screen.getByLabelText(`Title ${id} sec`)));

  it('bulk reject sends the typed reason, trimmed, for every selected request', async () => {
    net.on(LIST, () => [200, rows('a', 'b')]);
    await open('/approvals');
    select('a', 'b');
    await press(button('Toplu reddet'));
    expect(sent()).toEqual([]);
    typeReason('  wrong scope  ');
    net.on('POST policy-approvals/a/reject', () => [200, dto('a', { status: 'rejected' })]);
    net.on('POST policy-approvals/b/reject', () => [200, dto('b', { status: 'rejected' })]);
    await press(inDialog('Reddet'));
    await flush();
    expect(sent()).toEqual(['a/reject', 'b/reject']);
    expect(net.posts().map((c) => c.body?.reason)).toEqual(['wrong scope', 'wrong scope']);
  });

  it.each([
    ['empty', ''],
    ['blank', '  \n\t '],
    ['longer than the server accepts', 'x'.repeat(2049)],
  ])('bulk reject refuses a reason that is %s', async (_label, value) => {
    net.on(LIST, () => [200, rows('a')]);
    await open('/approvals');
    select('a');
    await press(button('Toplu reddet'));
    typeReason(value);
    await press(inDialog('Reddet'));
    expect(sent()).toEqual([]);
    expect(dialog()?.querySelector('textarea')?.value).toBe(value);
  });

  it('accepts a reason of exactly the server limit', async () => {
    net.on(LIST, () => [200, rows('a')]);
    await open('/approvals');
    select('a');
    await press(button('Toplu reddet'));
    typeReason('x'.repeat(2048));
    await press(inDialog('Reddet'));
    expect(String(net.posts()[0]?.body?.reason)).toHaveLength(2048);
  });

  it.each(['Hizli onayla', 'Toplu onayla'])('%s invents no reason', async (name) => {
    net.on(LIST, () => [200, rows('a')]);
    await open('/approvals');
    if (name === 'Toplu onayla') select('a');
    await press(button(name));
    expect(sent()).toEqual(['a/approve']);
    expect(net.posts()[0].body).not.toHaveProperty('reason');
  });

  it('names the failed and the skipped requests; a retry sends only the failed one', async () => {
    let closed = false;
    net.on(LIST, () => [
      200,
      rows(['a', { status: closed ? 'rejected' : 'pending' }], 'b', ['c', { riskTier: 'high' }]),
    ]);
    net.on('POST policy-approvals/a/reject', () => {
      closed = true;
      return [200, dto('a', { status: 'rejected' })];
    });
    net.on('POST policy-approvals/b/reject', () => [500, {}]);
    await open('/approvals');
    select('a', 'b', 'c');
    await press(button('Toplu reddet'));
    typeReason('first try');
    await press(inDialog('Reddet'));
    await flush();
    expect(sent()).toEqual(['a/reject', 'b/reject']);
    const result = screen.getByTestId('policy-approval-error').textContent ?? '';
    expect(result).toContain('Title b');
    expect(result).toContain('Title c');
    expect(result).not.toContain('Title a');

    net.on('POST policy-approvals/b/reject', () => [200, dto('b', { status: 'rejected' })]);
    select('a', 'b');
    await press(button('Toplu reddet'));
    typeReason('second try');
    await press(inDialog('Reddet'));
    await flush();
    expect(sent().slice(2)).toEqual(['b/reject']);
    expect(net.posts()[2].body?.reason).toBe('second try');
  });

  it('a request that turned high-risk while the reason was typed is not sent', async () => {
    let risk = 'low';
    net.on(LIST, () => [200, rows(['a', { riskTier: risk }], 'b')]);
    await open('/approvals');
    select('a', 'b');
    await press(button('Toplu reddet'));
    typeReason('typed');
    risk = 'high';
    await reload('LIST');
    await press(inDialog('Reddet'));
    await flush();
    expect(sent()).toEqual(['b/reject']);
  });

  it('a request that left the list is not sent', async () => {
    let ids = ['a', 'b'];
    net.on(LIST, () => [200, rows(...ids)]);
    await open('/approvals');
    select('a', 'b');
    ids = ['b'];
    await reload('LIST');
    await press(button('Toplu onayla'));
    await press(inDialog('Onayla'));
    await flush();
    expect(sent()).toEqual(['b/approve']);
  });

  it('stops the remaining requests when the session changes midway', async () => {
    net.on(LIST, () => [200, rows('a', 'b')]);
    await open('/approvals');
    select('a', 'b');
    await press(button('Toplu onayla'));
    const first = net.posts()[0];
    session.switchTo({ sub: 'admin-z', org_id: 'o-1' });
    await first.reply(200, dto('a', { status: 'approved' }));
    await flush();
    expect(sent()).toEqual(['a/approve']);
  });

  it('a list that failed to reload offers nothing, also while it is retried', async () => {
    net.on(LIST, () => [200, rows('a')]);
    await open('/approvals');
    net.on(LIST, () => [403, {}]);
    await reload('LIST');
    expect(screen.queryByText('Title a')).toBeNull();
    net.off(LIST);
    await reload('LIST');
    await press(button('Hizli onayla'));
    expect(sent()).toEqual([]);
    expect(screen.queryByText('Title a')).toBeNull();
  });

  it('a second click while decisions are running sends nothing twice', async () => {
    net.on(LIST, () => [200, rows('a')]);
    await open('/approvals');
    await press(button('Hizli onayla'));
    await press(button('Hizli onayla'));
    expect(sent()).toEqual(['a/approve']);
  });

  it('two clicks before the page can re-render send one decision', async () => {
    net.on(LIST, () => [200, rows('a')]);
    await open('/approvals');
    const approve = button('Hizli onayla')()!;
    act(() => {
      approve.click();
      approve.click();
    });
    await flush();
    expect(sent()).toEqual(['a/approve']);
  });
});

/**
 * Behaviour the removed mock-store tests used to cover, now against the server
 * as the only source of the record.
 */
describe('decision record comes from the server', () => {
  const decided = (id: string, extra = {}) =>
    dto(id, {
      status: 'approved',
      history: [
        ...dto(id).history,
        {
          id: `h2-${id}`,
          requestId: id,
          action: 'approve',
          actor: { id: 'admin-b', name: `Server says B for ${id}` },
          decidedAt: '2026-12-23T08:00:00Z',
        },
      ],
      ...extra,
    });

  it('an approval shows the reloaded history and keeps the earlier entries', async () => {
    await open('/approvals/first');
    await press(button('Onayla'));
    net.on('POST policy-approvals/first/approve', () => [200, decided('first')]);
    net.on(one('first'), () => [200, decided('first')]);
    await press(inDialog('Onayla'));
    await flush();
    expect(screen.getAllByText(/Server says B for first/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Reviewer of first/).length).toBeGreaterThan(0);
    expect((button('Onayla')() as HTMLButtonElement | undefined)?.disabled).not.toBe(false);
  });

  it('a failed approval adds nothing to the history', async () => {
    await open('/approvals/first');
    await press(button('Onayla'));
    net.on('POST policy-approvals/first/approve', () => [409, {}]);
    await press(inDialog('Onayla'));
    await flush();
    expect(screen.getByTestId('policy-approval-error').textContent).toContain('error.conflict');
    expect(screen.queryByText(/Admin B/)).toBeNull();
    expect(screen.getAllByText(/Reviewer of first/).length).toBeGreaterThan(0);
  });

  it('a bulk approval is one request per row and reports only the failed row', async () => {
    let done = false;
    net.on(LIST, () => [200, done ? [decided('a'), dto('b')] : [dto('a'), dto('b')]]);
    net.on('POST policy-approvals/a/approve', () => {
      done = true;
      return [200, decided('a')];
    });
    net.on('POST policy-approvals/b/approve', () => [409, {}]);
    await open('/approvals');
    for (const id of ['a', 'b']) fireEvent.click(screen.getByLabelText(`Title ${id} sec`));
    await press(button('Toplu onayla'));
    await flush();
    expect(sent()).toEqual(['a/approve', 'b/approve']);
    const result = screen.getByTestId('policy-approval-error').textContent;
    expect(result).toContain('Title b');
    expect(result).not.toContain('Title a');
  });

  it('offers no attestation: the backend would record it without approving', async () => {
    net.on(one('first'), () => [200, dto('first', { type: 'attestation' })]);
    await open('/approvals/first');
    expect(screen.queryByRole('button', { name: /beyan/i })).toBeNull();
    await tryToDecide();
    expect(sent().filter((path) => path.endsWith('/attest'))).toEqual([]);
  });
});
