import { useSyncExternalStore } from 'react';
import { decodeJwtPayload } from '@mfe/auth';
import { getShellServices, subscribeToShellAuthToken } from './shell-services';

/**
 * Who the user is acting as: token subject + tenant claims (the ones the
 * service resolves its tenant from). Anything opened, typed or loaded under one
 * session key must not be submitted under another. A routine token refresh
 * keeps the key; `exp`, `iat`, … are deliberately not part of it.
 */
const IDENTITY_CLAIMS = [
  'sub',
  'org_id',
  'orgId',
  'organization_id',
  'organizationId',
  'tenant_id',
  'tenantId',
  'company_uuid',
  'companyUuid',
  'companyId',
  'company_id',
  'endpoint_admin_tenant_id',
] as const;

const usable = (token: string | null | undefined): string | null => {
  const value = token?.trim();
  return value && value !== 'undefined' && value !== 'null' ? value : null;
};

/** Read now, not at the last render — safe to call from event handlers. */
export function readSessionKey(): string {
  let token: string | null = null;
  try {
    // Same precedence as the API slice's bearer token.
    token =
      usable(getShellServices().auth.getToken()) ?? usable(window.localStorage.getItem('token'));
  } catch {
    // shell not configured or storage denied — no session
  }
  if (!token) return 'none';
  const claims = decodeJwtPayload(token);
  return claims ? JSON.stringify(IDENTITY_CLAIMS.map((name) => claims[name] ?? null)) : 'unknown';
}

const subscribe = (onChange: () => void) => subscribeToShellAuthToken(onChange) ?? (() => {});

export function useSessionKey(): string {
  return useSyncExternalStore(subscribe, readSessionKey, readSessionKey);
}
