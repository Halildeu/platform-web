/**
 * platform-web #922, review findings A-01 / B-02 — the API cache is not keyed by
 * user or tenant, so the module drops it when the session identity changes.
 * Rendered through the real app root and router.
 */
import React from 'react';
import { act, cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import {
  flush,
  installNetwork,
  session,
  startSession,
} from '../services/__tests__/support/session-harness';
// Navigation chrome only; it needs browser APIs jsdom does not have.
vi.mock('../layout/EndpointAdminLayout', () => ({
  default: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

import { EndpointAdminApp } from '../EndpointAdminApp.ui';

const REQUEST = 'GET endpoint-software-catalog?page=0&size=20';
const answer = (name: string) => ({
  content: [
    {
      id: 'u-1',
      catalogItemId: 'app-x',
      displayName: name,
      provider: 'WINGET',
      packageId: 'p',
      riskTier: 'LOW',
      status: 'APPROVED',
      enabled: true,
    },
  ],
  number: 0,
  size: 20,
  totalElements: 1,
  totalPages: 1,
});

let net: ReturnType<typeof installNetwork>;
beforeEach(() => {
  startSession();
  net = installNetwork();
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

async function open() {
  render(
    <MemoryRouter initialEntries={['/catalog/items']}>
      <EndpointAdminApp />
    </MemoryRouter>,
  );
  await vi.waitFor(() => net.last(REQUEST), { timeout: 20_000 });
}

describe('catalog list — session change', () => {
  it('hides what the previous user loaded until the new user has an answer', async () => {
    await open();
    await net.last(REQUEST).reply(200, answer('Seen by B'));
    expect(screen.getAllByText('Seen by B').length).toBeGreaterThan(0);
    session.switchTo({ sub: 'admin-a', org_id: 'o-1' });
    await flush();
    expect(screen.queryByText('Seen by B')).toBeNull();
    expect(net.last(REQUEST).auth).toBe(`Bearer ${session.token}`);
    await net.last(REQUEST).reply(403, {});
    expect(screen.queryByText('Seen by B')).toBeNull();
  }, 30_000);

  it('ignores an answer requested by the previous user', async () => {
    await open();
    const old = net.last(REQUEST);
    session.switchTo({ sub: 'admin-b', org_id: 'o-2' });
    await flush();
    await old.reply(200, answer('Late for o-1'));
    expect(screen.queryByText('Late for o-1')).toBeNull();
    await net.last(REQUEST).reply(200, answer('Own answer'));
    expect(screen.getAllByText('Own answer').length).toBeGreaterThan(0);
  }, 30_000);

  it('follows a stored token changed by another tab', async () => {
    session.store({ sub: 'admin-b', org_id: 'o-1' });
    await open();
    await net.last(REQUEST).reply(200, answer('Seen by o-1'));
    const asked = net.calls.length;
    session.storeElsewhere({ sub: 'admin-b', org_id: 'o-1', exp: 99 });
    await flush();
    expect(screen.getAllByText('Seen by o-1').length).toBeGreaterThan(0);
    expect(net.calls).toHaveLength(asked);
    session.storeElsewhere({ sub: 'admin-b', org_id: 'o-2' });
    await flush();
    expect(screen.queryByText('Seen by o-1')).toBeNull();
    expect(net.last(REQUEST).auth).toBe(`Bearer ${window.localStorage.getItem('token')}`);
    await net.last(REQUEST).reply(200, answer('Seen by o-2'));
    expect(screen.getAllByText('Seen by o-2').length).toBeGreaterThan(0);
  }, 30_000);

  it('does not show an answer that arrives after a silent change', async () => {
    await open();
    const old = net.last(REQUEST);
    session.silently({ sub: 'admin-b', org_id: 'o-2' });
    await old.reply(200, answer('Late for o-1'));
    expect(screen.queryByText('Late for o-1')).toBeNull();
    expect(net.last(REQUEST)).not.toBe(old);
    expect(net.last(REQUEST).auth).toBe(`Bearer ${session.token}`);
  }, 30_000);

  it('drops what is on screen when a silent change is noticed on return', async () => {
    await open();
    await net.last(REQUEST).reply(200, answer('Seen by o-1'));
    session.silently({ sub: 'admin-z', org_id: 'o-1' });
    act(() => void window.dispatchEvent(new Event('focus')));
    await flush();
    expect(screen.queryByText('Seen by o-1')).toBeNull();
    expect(net.last(REQUEST).auth).toBe(`Bearer ${session.token}`);
  }, 30_000);
});
