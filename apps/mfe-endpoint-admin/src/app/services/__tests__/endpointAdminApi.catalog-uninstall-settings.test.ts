/**
 * platform-web #922 — catalog uninstall-support setting, wire contract.
 *
 * Backend: `AdminCatalogUninstallSettingsController`
 *   gateway /api/v1/endpoint-admin/catalog-items/{id}/uninstall-settings-change
 *   → service /api/v1/admin/catalog-items/{id}/uninstall-settings-change
 *
 * `{id}` is the catalog row UUID, NOT the `catalogItemId` slug the other
 * catalog endpoints take, so the path is asserted through a real store.
 */

import { afterEach, describe, expect, it, vi } from 'vitest';
import { configureStore } from '@reduxjs/toolkit';
import { endpointAdminApi } from '../endpointAdminApi';

type Captured = { path: string; method: string; body: unknown };

const ITEM = '11111111-1111-4111-8111-111111111111';
const REQUEST = '22222222-2222-4222-8222-222222222222';
const BASE = `/api/v1/endpoint-admin/catalog-items/${ITEM}/uninstall-settings-change`;

function freshStore() {
  return configureStore({
    reducer: { [endpointAdminApi.reducerPath]: endpointAdminApi.reducer },
    middleware: (gdm) => gdm().concat(endpointAdminApi.middleware),
  });
}

function spyFetch(calls: Captured[]) {
  return vi
    .spyOn(globalThis, 'fetch')
    .mockImplementation(async (input: RequestInfo | URL, init?: RequestInit) => {
      const req = input instanceof Request ? input : new Request(String(input), init);
      const text = req.method === 'GET' ? '' : await req.clone().text();
      calls.push({
        path: new URL(req.url).pathname,
        method: req.method,
        body: text ? JSON.parse(text) : undefined,
      });
      return new Response('[]', {
        status: 200,
        headers: { 'content-type': 'application/json' },
      });
    });
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe('endpointAdminApi catalog uninstall-settings — wire contract', () => {
  it('lists change requests by catalog row UUID', async () => {
    const calls: Captured[] = [];
    spyFetch(calls);
    await freshStore().dispatch(
      endpointAdminApi.endpoints.listCatalogUninstallSettingsChanges.initiate(ITEM),
    );
    expect(calls).toEqual([{ path: BASE, method: 'GET', body: undefined }]);
  });

  it('proposes an UNINSTALL_SUPPORTED change', async () => {
    const calls: Captured[] = [];
    spyFetch(calls);
    await freshStore().dispatch(
      endpointAdminApi.endpoints.proposeCatalogUninstallSupport.initiate({
        catalogItemUuid: ITEM,
        newValue: true,
        reason: 'verified removable',
      }),
    );
    expect(calls).toEqual([
      {
        path: BASE,
        method: 'POST',
        body: { field: 'UNINSTALL_SUPPORTED', newValue: true, reason: 'verified removable' },
      },
    ]);
  });

  it('omits an absent reason instead of sending a blank one', async () => {
    const calls: Captured[] = [];
    spyFetch(calls);
    await freshStore().dispatch(
      endpointAdminApi.endpoints.proposeCatalogUninstallSupport.initiate({
        catalogItemUuid: ITEM,
        newValue: false,
      }),
    );
    expect(calls[0].body).toEqual({ field: 'UNINSTALL_SUPPORTED', newValue: false });
  });

  it('approves and rejects the named request', async () => {
    const calls: Captured[] = [];
    spyFetch(calls);
    const store = freshStore();
    await store.dispatch(
      endpointAdminApi.endpoints.approveCatalogUninstallSettingsChange.initiate({
        catalogItemUuid: ITEM,
        requestId: REQUEST,
      }),
    );
    await store.dispatch(
      endpointAdminApi.endpoints.rejectCatalogUninstallSettingsChange.initiate({
        catalogItemUuid: ITEM,
        requestId: REQUEST,
        rejectReason: 'no detection rule',
      }),
    );
    expect(calls).toEqual([
      { path: `${BASE}/${REQUEST}/approve`, method: 'POST', body: {} },
      {
        path: `${BASE}/${REQUEST}/reject`,
        method: 'POST',
        body: { rejectReason: 'no detection rule' },
      },
    ]);
  });

  it('an approval refetches the catalog list that carries uninstallSupported', async () => {
    const calls: Captured[] = [];
    spyFetch(calls);
    const store = freshStore();
    const sub = store.dispatch(endpointAdminApi.endpoints.listCatalogItems.initiate({}));
    await sub;
    await store.dispatch(
      endpointAdminApi.endpoints.approveCatalogUninstallSettingsChange.initiate({
        catalogItemUuid: ITEM,
        requestId: REQUEST,
      }),
    );
    await vi.waitFor(() =>
      expect(
        calls.filter((c) => c.path === '/api/v1/endpoint-admin/endpoint-software-catalog'),
      ).toHaveLength(2),
    );
    sub.unsubscribe();
  });
});
