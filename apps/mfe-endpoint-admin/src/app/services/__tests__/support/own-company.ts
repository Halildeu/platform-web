import { session, startSession as start } from './session-harness';

/**
 * What a session decided is remembered for as long as the tab lives, so a test
 * that decides acts in a company of its own; `sub` and `org_id` stay readable.
 */
type Claims = Record<string, unknown>;
let run = 0;
const own = (claims: Claims): Claims => ({ company_uuid: `run-${run}`, ...claims });

for (const name of ['switchTo', 'silently', 'store', 'storeElsewhere'] as const) {
  const original = session[name];
  session[name] = (claims) => original(claims && own(claims));
}

export function startSession(claims: Claims = { sub: 'admin-b', org_id: 'o-1' }) {
  run += 1;
  start(own(claims));
}
