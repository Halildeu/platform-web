/**
 * platform-web #922, review finding B-05 — every token source the module sends
 * requests with is also a source its open pages must follow.
 */
import React from 'react';
import { act, cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { readSessionKey, useSessionKey } from '../session-context';
import { exportDevices, queryDevices } from '../endpointAdminApi';
import { configureShellServices } from '../shell-services';
import { installNetwork, session, startSession } from './support/session-harness';

const X = { sub: 'admin-b', org_id: 'o-1' };
const Y = { sub: 'admin-b', org_id: 'o-2' };
const Key = () => <output>{useSessionKey()}</output>;
const shown = () => screen.getByRole('status').textContent;

beforeEach(() => startSession(X));
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe('useSessionKey follows the stored token', () => {
  beforeEach(() => {
    session.store(X);
    render(<Key />);
  });

  it.each([
    ['user', { sub: 'admin-z', org_id: 'o-1' }],
    ['organization', Y],
    ['tenant', { ...X, tenant_id: 't-2' }],
    ['company', { ...X, companyId: 'c-2' }],
    ['sign-out', null],
  ])('changed by another tab: %s', (_label, claims) => {
    const before = shown();
    session.storeElsewhere(claims);
    expect(shown()).not.toBe(before);
    expect(shown()).toBe(readSessionKey());
  });

  it('cleared by another tab as a whole', () => {
    window.localStorage.clear();
    act(() => void window.dispatchEvent(new StorageEvent('storage', { key: null })));
    expect(shown()).toBe('none');
  });

  it.each(['focus', 'visibilitychange'])('changed silently, noticed on %s', (type) => {
    session.store(Y);
    const target = type === 'focus' ? window : document;
    act(() => void target.dispatchEvent(new Event(type)));
    expect(shown()).toBe(readSessionKey());
  });

  it('a renewed token of the same identity changes nothing', () => {
    const before = shown();
    session.storeElsewhere({ ...X, exp: 99, jti: 'n2' });
    expect(shown()).toBe(before);
  });
});

it('a page opened after a silent change makes the already open ones follow', () => {
  render(<Key />);
  const first = screen.getByRole('status');
  session.silently(Y);
  render(<Key />);
  expect(first.textContent).toBe(readSessionKey());
});

it('reads the stored token when the shell cannot answer, as requests do', () => {
  session.store(X);
  configureShellServices({
    auth: {
      getToken: () => {
        throw new Error('not ready');
      },
      getUser: () => null,
    },
  });
  expect(readSessionKey()).toContain('o-1');
});

it('stops listening when unmounted', () => {
  const remove = vi.spyOn(window, 'removeEventListener');
  render(<Key />).unmount();
  expect(remove.mock.calls.map(([type]) => type)).toEqual(
    expect.arrayContaining(['storage', 'focus']),
  );
  expect(session.listeners.size).toBe(0);
});

describe('device grid requests outside the API cache', () => {
  it.each([
    ['rows', () => queryDevices({} as never), 'POST endpoint-devices/query'],
    [
      'export',
      () => exportDevices({ format: 'csv', exportMode: 'raw' } as never),
      'POST endpoint-devices/export',
    ],
  ])('%s asked for by the previous identity are not handed on', async (_label, ask, key) => {
    const net = installNetwork();
    const answer = ask().then(
      () => 'handed on',
      (e: { code?: string }) => e.code,
    );
    session.silently(Y);
    await net.last(key).reply(200, { rows: [] });
    expect(await answer).toBe('SESSION_CHANGED');
  });
});
