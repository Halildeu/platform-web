/**
 * platform-web #922 S3 — policy approvals read from and decide against the
 * real backend (`AdminPolicyChangeApprovalController`), not localStorage.
 *   gateway /api/v1/endpoint-admin/policy-approvals
 *   → service /api/v1/admin/policy-approvals
 */

import { afterEach, describe, expect, it, vi } from 'vitest';
import { configureStore } from '@reduxjs/toolkit';
import { endpointAdminApi } from '../endpointAdminApi';

const BASE = '/api/v1/endpoint-admin/policy-approvals';
const ID = '33333333-3333-4333-8333-333333333333';
const actor = { id: 'admin-b', name: 'Admin B', role: 'ADMIN' };

type Captured = { path: string; method: string; body: unknown };

function setup(response: unknown = []) {
  const calls: Captured[] = [];
  vi.spyOn(globalThis, 'fetch').mockImplementation(
    async (input: RequestInfo | URL, init?: RequestInit) => {
      const req = input instanceof Request ? input : new Request(String(input), init);
      const text = req.method === 'GET' ? '' : await req.clone().text();
      calls.push({
        path: new URL(req.url).pathname,
        method: req.method,
        body: text ? JSON.parse(text) : undefined,
      });
      return new Response(JSON.stringify(response), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      });
    },
  );
  const store = configureStore({
    reducer: { [endpointAdminApi.reducerPath]: endpointAdminApi.reducer },
    middleware: (gdm) => gdm().concat(endpointAdminApi.middleware),
  });
  return { calls, store };
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe('endpointAdminApi policy approvals — wire contract', () => {
  it('lists and reads requests from the server', async () => {
    const { calls, store } = setup();
    await store.dispatch(endpointAdminApi.endpoints.listPolicyApprovals.initiate());
    await store.dispatch(endpointAdminApi.endpoints.getPolicyApproval.initiate(ID));
    expect(calls.map((c) => [c.method, c.path])).toEqual([
      ['GET', BASE],
      ['GET', `${BASE}/${ID}`],
    ]);
  });

  it('fills the lists the backend omits when they are null', async () => {
    const { store } = setup([{ id: ID, type: 'policy_change', status: 'pending' }]);
    const { data } = await store.dispatch(
      endpointAdminApi.endpoints.listPolicyApprovals.initiate(),
    );
    expect(data?.[0].currentApprovers).toEqual([]);
    expect(data?.[0].history).toEqual([]);
  });

  it.each(['approve', 'reject', 'request-changes'] as const)(
    '%s posts the actor and reason to its own endpoint',
    async (decision) => {
      const { calls, store } = setup({});
      await store.dispatch(
        endpointAdminApi.endpoints.decidePolicyApproval.initiate({
          id: ID,
          decision,
          actor,
          reason: 'because',
        }),
      );
      expect(calls).toEqual([
        { path: `${BASE}/${ID}/${decision}`, method: 'POST', body: { actor, reason: 'because' } },
      ]);
    },
  );

  it('a decision does not reread by itself: the open page does, whichever store it has', async () => {
    const { calls, store } = setup([]);
    const sub = store.dispatch(endpointAdminApi.endpoints.listPolicyApprovals.initiate());
    await sub;
    await store.dispatch(
      endpointAdminApi.endpoints.decidePolicyApproval.initiate({
        id: ID,
        decision: 'approve',
        actor,
      }),
    );
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(calls.map((c) => c.method)).toEqual(['GET', 'POST']);
    sub.unsubscribe();
  });
});
