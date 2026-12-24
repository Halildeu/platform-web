/**
 * platform-web #922, review finding A-02 — the metadata form belongs to the
 * record, user, tenant and permission it was opened under; that is checked when
 * it is sent, not only when the page happens to re-render.
 */
import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import {
  flush,
  installNetwork,
  makeStore,
  press,
  session,
  startSession,
  WithStore,
} from '../../../app/services/__tests__/support/session-harness';

vi.mock('../../../i18n', () => ({ useEndpointAdminI18n: () => ({ t: (k: string) => k }) }));

import { EndpointCatalogItemsPage } from '../EndpointCatalogItemsPage';

const X = { sub: 'admin-b', org_id: 'o-1' };
const item = {
  id: 'uuid-first',
  catalogItemId: 'first',
  provider: 'WINGET',
  packageId: 'pkg.first',
  displayName: 'App first',
  publisher: 'P',
  riskTier: 'LOW',
  status: 'DRAFT',
  enabled: true,
  uninstallSupported: false,
  detectionRule: { type: 'WINGET_PACKAGE', packageId: 'pkg.first' },
};

let net: ReturnType<typeof installNetwork>;
const q = (id: string) => screen.queryByTestId(id);
const type = (id: string, value: string) =>
  fireEvent.change(screen.getByTestId(id), { target: { value } });
const save = () => press(() => q('catalog-item-drawer-save'));
const openRow = () => press(() => q('catalog-items-row-first'));

async function openPage() {
  render(
    <WithStore store={makeStore()}>
      <EndpointCatalogItemsPage />
    </WithStore>,
  );
  await flush();
}
async function openForm(kind: string) {
  await openPage();
  if (kind === 'edit') await openRow();
  else {
    await press(() => q('catalog-items-new-button'));
    type('catalog-item-id', 'fresh');
    type('catalog-item-packageId', 'pkg.fresh');
  }
  type('catalog-item-displayName', 'Draft of o-1');
  expect((q('catalog-item-drawer-save') as HTMLButtonElement).disabled).toBe(false);
}

beforeEach(() => {
  startSession(X);
  net = installNetwork();
  net.on('GET endpoint-software-catalog?page=0&size=20', () => [
    200,
    { content: [item], number: 0, size: 20, totalElements: 1, totalPages: 1 },
  ]);
  net.on('GET endpoint-software-catalog/first', () => [200, item]);
  net.on('GET catalog-items/uuid-first/uninstall-settings-change', () => [200, []]);
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const CHANGES: Array<[string, Record<string, unknown> | null]> = [
  ['user', { sub: 'admin-z', org_id: 'o-1' }],
  ['organization', { sub: 'admin-b', org_id: 'o-2' }],
  ['tenant', { ...X, tenant_id: 't-2' }],
  ['company', { ...X, companyId: 'c-2' }],
  ['sign-out', null],
];

describe.each(['edit', 'new'])('A-02 — %s form', (kind) => {
  it.each(CHANGES)('silent change in the shell: %s', async (_label, claims) => {
    await openForm(kind);
    session.silently(claims);
    await save();
    expect(net.posts()).toEqual([]);
    expect(screen.queryByDisplayValue('Draft of o-1')).toBeNull();
  });

  it.each(CHANGES)('silent change of the stored token: %s', async (_label, claims) => {
    session.store(X);
    await openForm(kind);
    session.store(claims);
    await save();
    expect(net.posts()).toEqual([]);
    expect(screen.queryByDisplayValue('Draft of o-1')).toBeNull();
  });

  it('a change made in another tab drops the form', async () => {
    session.store(X);
    await openForm(kind);
    session.storeElsewhere({ sub: 'admin-b', org_id: 'o-2' });
    await flush();
    expect(q('catalog-item-drawer')).toBeNull();
    await save();
    expect(net.posts()).toEqual([]);
  });

  it('access reduced to VIEW is refused and the typed text is kept', async () => {
    await openForm(kind);
    session.level = 'VIEW';
    await save();
    expect(net.posts()).toEqual([]);
    expect(q('catalog-item-drawer-error')?.textContent).toContain('error.forbidden');
    expect(screen.getByDisplayValue('Draft of o-1')).toBeInTheDocument();
  });

  it('a renewed token of the same identity still saves, once, with that token', async () => {
    await openForm(kind);
    session.silently({ ...X, exp: 99, jti: 'n2' });
    await save();
    await save();
    expect(net.posts()).toHaveLength(1);
    expect(net.posts()[0]).toMatchObject({
      method: kind === 'edit' ? 'PUT' : 'POST',
      path: kind === 'edit' ? 'endpoint-software-catalog/first' : 'endpoint-software-catalog',
      auth: `Bearer ${session.token}`,
      body: { displayName: 'Draft of o-1' },
    });
  });
});

it('a record cached for the previous organization cannot be saved by the next', async () => {
  await openPage();
  await openRow();
  await press(() => screen.getByLabelText('endpointAdmin.catalog.drawer.close'));
  session.silently({ sub: 'admin-b', org_id: 'o-2' });
  fireEvent.click(screen.getByTestId('catalog-items-row-first'));
  await save();
  expect(net.posts()).toEqual([]);
});

it('a failed save can be tried again', async () => {
  await openForm('edit');
  net.on('PUT endpoint-software-catalog/first', () => [500, {}]);
  await save();
  expect(q('catalog-item-drawer-error')).toBeInTheDocument();
  await save();
  expect(net.posts()).toHaveLength(2);
});
