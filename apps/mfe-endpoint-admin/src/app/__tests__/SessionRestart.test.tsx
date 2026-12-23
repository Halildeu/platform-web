/**
 * platform-web #922, review finding B-05 — whatever a page of the module holds
 * (typed text, open dialog, stream) goes with the identity it was opened for.
 */
import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';

import { session, startSession } from '../services/__tests__/support/session-harness';

vi.mock('../layout/EndpointAdminLayout', () => ({
  default: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));
// Any page that does not look at the session itself.
vi.mock('../router/EndpointAdminRouter', () => {
  const Page = () => <input aria-label="note" />;
  return { default: Page, EndpointAdminRouter: Page };
});

import { EndpointAdminApp } from '../EndpointAdminApp.ui';

const X = { sub: 'admin-b', org_id: 'o-1' };
const note = () => screen.getByLabelText('note') as HTMLInputElement;

beforeEach(() => {
  startSession(X);
  render(
    <MemoryRouter>
      <EndpointAdminApp />
    </MemoryRouter>,
  );
  fireEvent.change(note(), { target: { value: 'typed by B for o-1' } });
});
afterEach(cleanup);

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
