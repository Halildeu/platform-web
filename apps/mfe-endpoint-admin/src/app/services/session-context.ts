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
  // Same sources and precedence as the API slice's bearer token.
  let token: string | null = null;
  try {
    token = usable(getShellServices().auth.getToken());
  } catch {
    // shell not configured — the stored token counts
  }
  try {
    token ??= usable(window.localStorage.getItem('token'));
  } catch {
    // storage denied
  }
  if (!token) return 'none';
  const claims = decodeJwtPayload(token);
  return claims ? JSON.stringify(IDENTITY_CLAIMS.map((name) => claims[name] ?? null)) : 'unknown';
}

const watchers = new Set<() => void>();

/**
 * Let every open page compare its session again. For the moments a change can
 * be noticed without having been announced: a request, a refused action.
 */
export function recheckSession(): void {
  [...watchers].forEach((watcher) => watcher());
}

const onStorage = ({ key }: StorageEvent) => {
  if (key === 'token' || key === null) recheckSession();
};

/**
 * The shell announces its own token; the browser announces a stored one, but
 * only to other tabs. A write in this tab is noticed when the user comes back
 * to it, opens something, or with the next request.
 */
function subscribe(onChange: () => void): () => void {
  if (watchers.size === 0) {
    window.addEventListener('storage', onStorage);
    window.addEventListener('focus', recheckSession);
    document.addEventListener('visibilitychange', recheckSession);
  }
  watchers.add(onChange);
  const stopShell = subscribeToShellAuthToken(onChange);
  recheckSession();
  return () => {
    stopShell?.();
    watchers.delete(onChange);
    if (watchers.size > 0) return;
    window.removeEventListener('storage', onStorage);
    window.removeEventListener('focus', recheckSession);
    document.removeEventListener('visibilitychange', recheckSession);
  };
}

export function useSessionKey(): string {
  return useSyncExternalStore(subscribe, readSessionKey, readSessionKey);
}

/** An answer asked for under one session is never handed on to another. */
export async function withinSession<T>(ask: () => Promise<T>, changed: () => T): Promise<T> {
  const askedAs = readSessionKey();
  recheckSession();
  const answer = await ask();
  if (readSessionKey() === askedAs) return answer;
  recheckSession();
  return changed();
}
