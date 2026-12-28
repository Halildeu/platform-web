/**
 * platform-web #922, review finding A-01 — the removal-support actions must
 * target the row the user selected, never the last one that happened to load.
 * Real page, drawer, section, store and API slice; only the network is fake.
 */
import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { endpointAdminApi } from '../../../app/services/endpointAdminApi';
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

const LIST = 'GET endpoint-software-catalog?page=0&size=20';
const detailKey = (slug: string) => `GET endpoint-software-catalog/${slug}`;
const changesKey = (slug: string) => `GET catalog-items/uuid-${slug}/uninstall-settings-change`;

const item = (slug: string) => ({
  id: `uuid-${slug}`,
  catalogItemId: slug,
  provider: 'WINGET',
  packageId: `pkg.${slug}`,
  displayName: `App ${slug}`,
  publisher: 'P',
  riskTier: 'LOW',
  status: 'APPROVED',
  enabled: true,
  uninstallSupported: false,
  detectionRule: { type: 'WINGET_PACKAGE', packageId: `pkg.${slug}` },
});
const listOf = (...slugs: string[]) => ({
  content: slugs.map(item),
  number: 0,
  size: 20,
  totalElements: slugs.length,
  totalPages: 1,
});
const openRequest = (slug: string) => ({
  id: `req-${slug}`,
  catalogItemId: `uuid-${slug}`,
  field: 'UNINSTALL_SUPPORTED',
  newValue: true,
  proposedBy: 'admin-a',
  state: 'PROPOSED',
});

let net: ReturnType<typeof installNetwork>;
let store: ReturnType<typeof makeStore>;

const q = (id: string) => screen.queryByTestId(id);
const select = async (slug: string) => {
  fireEvent.click(screen.getByTestId(`catalog-items-row-${slug}`));
  await flush();
};
/** Everything that writes from the drawer, tried the way a user could. */
async function tryEveryAction() {
  const reason = q('uninstall-support-reason') as HTMLTextAreaElement | null;
  if (reason) fireEvent.change(reason, { target: { value: 'typed reason' } });
  await press(() => q('uninstall-support-propose'));
  await press(() => q('uninstall-support-approve'));
  await press(() => q('uninstall-support-reject'));
  await press(() => q('catalog-item-drawer-save'));
}

beforeEach(async () => {
  startSession();
  net = installNetwork();
  store = makeStore();
  net.on(LIST, () => [200, listOf('first', 'second')]);
  net.on(detailKey('first'), () => [200, item('first')]);
  net.on(changesKey('first'), () => [200, []]);
  net.on(changesKey('second'), () => [200, []]);
  render(
    <WithStore store={store}>
      <EndpointCatalogItemsPage />
    </WithStore>,
  );
  await flush();
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe('A-01 — no action while the selected item is not verified', () => {
  it.each([
    ['no open request', []],
    ['an open request by another admin', [openRequest('first')]],
  ])('second item still loading, first had %s', async (_label, changes) => {
    net.on(changesKey('first'), () => [200, changes]);
    await select('first');
    expect(q('uninstall-support-section')).toBeInTheDocument();
    await select('second');
    await tryEveryAction();
    expect(net.posts()).toEqual([]);
    expect(q('uninstall-support-section')).toBeNull();
  });

  it.each([403, 404, 500])('second item fails with %i', async (status) => {
    net.on(changesKey('first'), () => [200, [openRequest('first')]]);
    net.on(detailKey('second'), () => [status, { message: 'x' }]);
    await select('first');
    await select('second');
    await tryEveryAction();
    expect(net.posts()).toEqual([]);
    expect(q('uninstall-support-section')).toBeNull();
    expect((q('catalog-item-id') as HTMLInputElement | null)?.value).not.toBe('first');
  });

  it('the same item is reloaded and access was withdrawn', async () => {
    await select('first');
    net.on(detailKey('first'), () => [403, {}]);
    store.dispatch(
      endpointAdminApi.util.invalidateTags([{ type: 'EndpointSoftwareCatalog', id: 'first' }]),
    );
    await flush();
    await tryEveryAction();
    expect(net.posts()).toEqual([]);
    expect(q('uninstall-support-section')).toBeNull();
  });

  it('the same item is being reloaded', async () => {
    await select('first');
    net.off(detailKey('first'));
    store.dispatch(
      endpointAdminApi.util.invalidateTags([{ type: 'EndpointSoftwareCatalog', id: 'first' }]),
    );
    await flush();
    await tryEveryAction();
    expect(net.posts()).toEqual([]);
  });

  it('the loaded detail carries a different UUID than the selected row', async () => {
    net.on(detailKey('second'), () => [200, { ...item('second'), id: 'uuid-other' }]);
    net.on('GET catalog-items/uuid-other/uninstall-settings-change', () => [200, []]);
    await select('second');
    await press(() => q('uninstall-support-propose'));
    expect(net.posts()).toEqual([]);
    expect(q('uninstall-support-section')).toBeNull();
  });

  it('the list value is unknown once its reload failed', async () => {
    await select('first');
    net.on(LIST, () => [500, {}]);
    store.dispatch(
      endpointAdminApi.util.invalidateTags([{ type: 'EndpointSoftwareCatalog', id: 'LIST' }]),
    );
    await flush();
    await press(() => q('uninstall-support-propose'));
    expect(net.posts()).toEqual([]);
  });
});

describe('A-01 — late answers and switching', () => {
  it('a late answer for the first item does not take over the second', async () => {
    net.off(detailKey('first'));
    net.on(detailKey('second'), () => [200, item('second')]);
    await select('first');
    const late = net.last(detailKey('first'));
    await select('second');
    await late.reply(200, item('first'));
    expect((screen.getByTestId('catalog-item-id') as HTMLInputElement).value).toBe('second');
    await press(() => q('uninstall-support-propose'));
    expect(net.posts().map((c) => c.path)).toEqual([
      'catalog-items/uuid-second/uninstall-settings-change',
    ]);
  });

  it('typed text and results of the first item are gone on the second', async () => {
    net.on(detailKey('second'), () => [200, item('second')]);
    await select('first');
    fireEvent.change(screen.getByTestId('uninstall-support-reason'), {
      target: { value: 'for the first item' },
    });
    await press(() => q('uninstall-support-propose'));
    const inFlight = net.posts()[0];
    await select('second');
    await inFlight.reply(200, openRequest('first'));
    expect(q('uninstall-support-done')).toBeNull();
    expect((q('uninstall-support-reason') as HTMLTextAreaElement).value).toBe('');
    await press(() => q('uninstall-support-propose'));
    expect(net.posts()[1]).toMatchObject({
      path: 'catalog-items/uuid-second/uninstall-settings-change',
      body: { field: 'UNINSTALL_SUPPORTED', newValue: true },
    });
    expect(net.posts()[1].body).not.toHaveProperty('reason');
  });

  it('rapid switching ends on the last selected item only', async () => {
    net.off(detailKey('first'));
    await select('first');
    await select('second');
    await select('first');
    await select('second');
    await net.last(detailKey('second')).reply(200, item('second'));
    await net.last(detailKey('first')).reply(200, item('first'));
    await press(() => q('uninstall-support-propose'));
    expect(net.posts().map((c) => c.path)).toEqual([
      'catalog-items/uuid-second/uninstall-settings-change',
    ]);
  });
});

describe('A-01 — metadata form of the same drawer', () => {
  it('a late save of the first item does not close the second drawer', async () => {
    net.on(detailKey('second'), () => [200, item('second')]);
    await select('first');
    await press(() => q('catalog-item-drawer-save'));
    const save = net.posts()[0];
    expect(save).toMatchObject({ method: 'PUT', path: 'endpoint-software-catalog/first' });
    await select('second');
    await save.reply(200, item('first'));
    expect((q('catalog-item-id') as HTMLInputElement | null)?.value).toBe('second');
  });
});

describe('A-01 — session and access', () => {
  it.each([
    ['another user', { sub: 'admin-a', org_id: 'o-1' }],
    ['another organization', { sub: 'admin-b', org_id: 'o-2' }],
    ['no session', null],
  ])('an open drawer is dropped for %s', async (_label, claims) => {
    net.on(changesKey('first'), () => [200, [openRequest('first')]]);
    await select('first');
    session.switchTo(claims);
    await flush();
    await tryEveryAction();
    expect(net.posts()).toEqual([]);
    expect(q('catalog-item-drawer')).toBeNull();
  });

  it('a routine token refresh keeps the drawer and what was typed', async () => {
    await select('first');
    fireEvent.change(screen.getByTestId('uninstall-support-reason'), { target: { value: 'keep' } });
    session.switchTo({ sub: 'admin-b', org_id: 'o-1', exp: 99, iat: 9, jti: 'n2' });
    await flush();
    expect((q('uninstall-support-reason') as HTMLTextAreaElement).value).toBe('keep');
  });

  it('access reduced to VIEW after rendering stops the send', async () => {
    await select('first');
    session.level = 'VIEW';
    await press(() => q('uninstall-support-propose'));
    expect(net.posts()).toEqual([]);
    expect(q('uninstall-support-error')).toBeInTheDocument();
  });
});
