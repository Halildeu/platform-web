import React from 'react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { act, fireEvent } from '@testing-library/react';
import { vi } from 'vitest';

import { endpointAdminApi } from '../../endpointAdminApi';
import { endpointAdminReduxContext } from '../../redux-context';
import { configureShellServices, type ShellModuleLevel } from '../../shell-services';
import { tokenFor } from './token';

/** Real RTK Query store + hand-released network + a switchable shell session. */

export const session = {
  token: null as string | null,
  level: 'MANAGE' as ShellModuleLevel,
  listeners: new Set<(token: string | null) => void>(),
  user: { fullName: 'Admin B', role: 'ADMIN' } as unknown,
  /** Same contract as the shell: listeners fire on every token swap. */
  switchTo(claims: Record<string, unknown> | null) {
    session.token = claims ? tokenFor(claims) : null;
    act(() => session.listeners.forEach((listener) => listener(session.token)));
  },
  /** The shell already answers with another token; nobody has been told. */
  silently(claims: Record<string, unknown> | null) {
    session.token = claims ? tokenFor(claims) : null;
  },
  /** The shell has no token, so the stored one counts. Same tab: no event. */
  store(claims: Record<string, unknown> | null) {
    session.token = null;
    if (claims) window.localStorage.setItem('token', tokenFor(claims));
    else window.localStorage.removeItem('token');
  },
  /** The same, written by another tab: the browser announces it here. */
  storeElsewhere(claims: Record<string, unknown> | null) {
    session.store(claims);
    act(() => void window.dispatchEvent(new StorageEvent('storage', { key: 'token' })));
  },
};

export function startSession(claims: Record<string, unknown> = { sub: 'admin-b', org_id: 'o-1' }) {
  session.listeners.clear();
  window.localStorage.removeItem('token');
  session.token = tokenFor(claims);
  session.level = 'MANAGE';
  session.user = { fullName: 'Admin B', role: 'ADMIN' };
  configureShellServices({
    auth: {
      getToken: () => session.token,
      getUser: () => session.user,
      getModuleLevel: () => session.level,
      isSuperAdmin: () => false,
      onTokenChange: (listener) => {
        session.listeners.add(listener);
        listener(session.token);
        return () => session.listeners.delete(listener);
      },
    },
  });
}

export interface Call {
  method: string;
  path: string;
  body: Record<string, unknown> | undefined;
  auth: string | null;
  reply: (status: number, body?: unknown) => Promise<void>;
}

/** The API slice re-issues a request with its body as raw bytes. */
function readBody(body: unknown): Call['body'] {
  if (!body) return undefined;
  const text =
    typeof body === 'string' ? body : new TextDecoder().decode(new Uint8Array(body as ArrayBuffer));
  return text ? JSON.parse(text) : undefined;
}

/** Routes answer immediately; an unrouted call stays pending until `reply`. */
export function installNetwork() {
  const calls: Call[] = [];
  const routes = new Map<string, () => [number, unknown?]>();
  vi.stubGlobal(
    'fetch',
    vi.fn(
      (url: string, init: RequestInit = {}) =>
        new Promise<Response>((resolve) => {
          const path = String(url).replace(/^.*\/endpoint-admin\//, '');
          const method = init.method ?? 'GET';
          const settle = (status: number, body: unknown = {}) =>
            resolve(
              new Response(JSON.stringify(body), {
                status,
                headers: { 'Content-Type': 'application/json' },
              }),
            );
          calls.push({
            method,
            path,
            body: readBody(init.body),
            auth: new Headers(init.headers).get('authorization'),
            reply: async (status, body) => {
              settle(status, body);
              await flush();
            },
          });
          const route = routes.get(`${method} ${path}`);
          if (route) settle(...route());
        }),
    ),
  );
  return {
    calls,
    on: (key: string, answer: () => [number, unknown?]) => routes.set(key, answer),
    off: (key: string) => routes.delete(key),
    posts: () => calls.filter((c) => c.method !== 'GET'),
    last: (key: string) => {
      const found = calls.filter((c) => `${c.method} ${c.path}` === key).pop();
      if (!found) throw new Error(`no request: ${key}`);
      return found;
    },
  };
}

/**
 * Several rounds: a component only mounts (and starts its query) between them.
 * A round lasts a fixed time, not a number of timers: RTK Query tells its hooks
 * about an answer up to a frame later, and a 1 ms timer takes 1 ms on Linux but
 * about 15 ms on Windows.
 */
const ROUND_MS = 40;
export async function flush() {
  for (let round = 0; round < 4; round += 1) {
    await act(async () => {
      const end = performance.now() + ROUND_MS;
      do await new Promise((r) => setTimeout(r, 1));
      while (performance.now() < end);
    });
  }
}

/** What a user can do: press the control if it is on screen and enabled. */
export async function press(find: () => Element | null | undefined) {
  const el = find() as HTMLButtonElement | null | undefined;
  if (el && !el.disabled) fireEvent.click(el);
  await flush();
}

export function makeStore() {
  return configureStore({
    reducer: { [endpointAdminApi.reducerPath]: endpointAdminApi.reducer },
    middleware: (gdm) => gdm().concat(endpointAdminApi.middleware),
  });
}

export const WithStore: React.FC<{
  store: ReturnType<typeof makeStore>;
  children: React.ReactNode;
}> = ({ store, children }) => (
  <Provider store={store} context={endpointAdminReduxContext as never}>
    {children}
  </Provider>
);
