/**
 * platform-web #922, review finding B-05 — whatever a page of the module holds
 * (typed text, open dialog, stream) goes with the identity it was opened for.
 */
import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';

import {
  flush,
  installNetwork,
  session,
  startSession,
} from '../services/__tests__/support/session-harness';

vi.mock('../layout/EndpointAdminLayout', () => ({
  default: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));
// Any page that does not look at the session itself.
vi.mock('../router/EndpointAdminRouter', async () => {
  const { useListEndpointDevicesQuery } = await import('../services/endpointAdminApi');
  const Page = () => {
    const { data, isLoading } = useListEndpointDevicesQuery();
    return (
      <>
        <input aria-label="note" />
        <output>{isLoading ? 'loading' : data ? data.map(({ id }) => id).join() : 'failed'}</output>
      </>
    );
  };
  return { default: Page, EndpointAdminRouter: Page };
});

import { EndpointAdminApp } from '../EndpointAdminApp.ui';

const DEVICES = 'GET endpoint-devices';
const X = { sub: 'admin-b', org_id: 'o-1' };
const note = () => screen.getByLabelText('note') as HTMLInputElement;

let net: ReturnType<typeof installNetwork>;
beforeEach(() => {
  startSession(X);
  net = installNetwork();
  render(
    <MemoryRouter>
      <EndpointAdminApp />
    </MemoryRouter>,
  );
  fireEvent.change(note(), { target: { value: 'typed by B for o-1' } });
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it.each([
  ['user', { sub: 'admin-z', org_id: 'o-1' }],
  ['organization', { sub: 'admin-b', org_id: 'o-2' }],
])('another %s starts with a fresh page', (_label, claims) => {
  session.switchTo(claims);
  expect(note().value).toBe('');
});

it('a renewed token keeps the page', () => {
  session.switchTo({ ...X, exp: 99, jti: 'n2' });
  expect(note().value).toBe('typed by B for o-1');
});

it('the next user sees neither the previous rows nor an error while waiting', async () => {
  const shown = () => screen.getByRole('status').textContent;
  await flush();
  await net.last(DEVICES).reply(200, [{ id: 'read-by-B' }]);
  expect(shown()).toBe('read-by-B');
  session.switchTo({ sub: 'admin-z', org_id: 'o-1' });
  await flush();
  expect(shown()).toBe('loading');
  await net.last(DEVICES).reply(200, [{ id: 'read-by-Z' }]);
  expect(shown()).toBe('read-by-Z');
});
