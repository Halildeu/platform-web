import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';

/**
 * platform-web #922 slice S4a — capability-state migration coverage for the
 * catalog-items list-load error branch. The page previously rendered a flat
 * `catalog-items-error` <p>; it now delegates status interpretation to the
 * shared `classifyCapabilityError(error, FLEET_CAPABILITY_POLICY)` classifier
 * and renders `<CapabilityState testId="catalog-items-state">`. These specs
 * assert the classifier verdict surfaced via `data-capability-kind`.
 */

const okResult = {
  data: {
    content: [],
    number: 0,
    size: 20,
    totalElements: 0,
    totalPages: 0,
    first: true,
    last: true,
    empty: true,
  },
  error: undefined as unknown,
  isLoading: false,
  isFetching: false,
  refetch: vi.fn(),
};

const h = vi.hoisted(() => ({
  // Mutable list-query result the mock reads on every render; error specs
  // reassign it, and afterEach resets it back to a benign default.
  listResult: {
    data: undefined,
    error: undefined,
    isLoading: false,
    isFetching: false,
    refetch: vi.fn(),
  } as Record<string, unknown>,
  // Mutable MANAGE gate; the S4b hint specs flip it false, afterEach resets true.
  canManage: true,
}));

vi.mock('../../../app/services/endpointAdminApi', () => ({
  // As the real hook: `currentData` is `data` of the current argument.
  useListCatalogItemsQuery: () => ({ currentData: h.listResult.data, ...h.listResult }),
}));
vi.mock('../../compliance-policies/useManageGate', () => ({ useManageGate: () => h.canManage }));

vi.mock('../../../widgets/catalog-item-drawer/CatalogItemDrawer', () => ({
  CatalogItemDrawer: (props: { uninstallSupported?: boolean }) => (
    <div data-testid="drawer" data-uninstall-supported={String(props.uninstallSupported)} />
  ),
}));

import { EndpointCatalogItemsPage } from '../EndpointCatalogItemsPage';

afterEach(() => {
  cleanup();
  h.listResult = { ...okResult, refetch: vi.fn() };
  h.canManage = true;
});

describe('EndpointCatalogItemsPage capability-state error branch', () => {
  it('list-load 404 → catalog-items-state capability kind=notEnabled (fleet policy)', () => {
    h.listResult = {
      data: undefined,
      error: { status: 404 },
      isLoading: false,
      isFetching: false,
      refetch: vi.fn(),
    };
    render(<EndpointCatalogItemsPage />);
    const state = screen.getByTestId('catalog-items-state');
    expect(state).toBeInTheDocument();
    expect(state.getAttribute('data-capability-kind')).toBe('notEnabled');
    // the old flat error surface is gone
    expect(screen.queryByTestId('catalog-items-error')).toBeNull();
  });

  it('list-load 403 → catalog-items-state capability kind=forbidden', () => {
    h.listResult = {
      data: undefined,
      error: { status: 403 },
      isLoading: false,
      isFetching: false,
      refetch: vi.fn(),
    };
    render(<EndpointCatalogItemsPage />);
    expect(screen.getByTestId('catalog-items-state').getAttribute('data-capability-kind')).toBe(
      'forbidden',
    );
  });

  it('list-load transport failure (string status) → catalog-items-state kind=error', () => {
    h.listResult = {
      data: undefined,
      error: { status: 'FETCH_ERROR', error: 'network down' },
      isLoading: false,
      isFetching: false,
      refetch: vi.fn(),
    };
    render(<EndpointCatalogItemsPage />);
    expect(screen.getByTestId('catalog-items-state').getAttribute('data-capability-kind')).toBe(
      'error',
    );
  });
});

// S4b — shared accessible manage-hint wiring (Codex 019f67ba a11y spec).
describe('EndpointCatalogItemsPage manage-gate hint', () => {
  it('renders the manage-hint + wires create button aria-describedby/title when canManage=false', () => {
    h.canManage = false;
    h.listResult = { ...okResult, refetch: vi.fn() };
    render(<EndpointCatalogItemsPage />);
    const hint = screen.getByTestId('catalog-items-manage-hint');
    expect(hint.id).toBeTruthy();
    const createBtn = screen.getByTestId('catalog-items-new-button');
    expect(createBtn.getAttribute('aria-describedby')).toBe(hint.id);
    expect(createBtn.getAttribute('title')).toBeTruthy();
  });

  it('omits the manage-hint and create button aria-describedby when canManage=true', () => {
    h.listResult = { ...okResult, refetch: vi.fn() };
    render(<EndpointCatalogItemsPage />);
    expect(screen.queryByTestId('catalog-items-manage-hint')).toBeNull();
    expect(
      screen.getByTestId('catalog-items-new-button').getAttribute('aria-describedby'),
    ).toBeNull();
  });
});

// platform-web #922 — the flag is only on the list row, so the page has to hand
// the live row value to the drawer (an approval refetches the list).
describe('EndpointCatalogItemsPage uninstall-support hand-off', () => {
  const row = (uninstallSupported?: boolean) => ({
    ...okResult,
    data: {
      ...okResult.data,
      content: [
        {
          id: 'uuid',
          catalogItemId: 'app-x',
          status: 'APPROVED',
          provider: 'WINGET',
          packageId: 'Vendor.AppX',
          displayName: 'App X',
          publisher: null,
          riskTier: 'LOW',
          enabled: true,
          lastUpdatedAt: '2026-06-02T18:00:00Z',
          uninstallSupported,
        },
      ],
    },
  });

  it('follows the row value while the drawer stays open', () => {
    h.listResult = row(false);
    const { rerender } = render(<EndpointCatalogItemsPage />);
    fireEvent.click(screen.getByTestId('catalog-items-row-app-x'));
    expect(screen.getByTestId('drawer').dataset.uninstallSupported).toBe('false');
    h.listResult = row(true);
    rerender(<EndpointCatalogItemsPage />);
    expect(screen.getByTestId('drawer').dataset.uninstallSupported).toBe('true');
  });
});
