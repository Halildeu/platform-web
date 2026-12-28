import { useSyncExternalStore } from 'react';
import type { ApprovalRequestStatus } from '@mfe/design-system/types/approval';

/**
 * What this tab knows about the decisions it sent. A request stays on its way
 * when the user leaves the page, or the module, it was sent from, and a module
 * opened again has a new store. So this belongs to neither, but to the session:
 * another user or tenant is not held by it, and does not learn of it.
 */
interface Decisions {
  /** Started here, no answer yet. */
  inProgress: ReadonlySet<string>;
  /**
   * Closed from here. The server never reopens a closed request, so whatever
   * still says "open" was read before.
   */
  closed: ReadonlyMap<string, ApprovalRequestStatus>;
}

const NONE: Decisions = { inProgress: new Set(), closed: new Map() };
const bySession = new Map<string, Decisions>();
const watchers = new Set<() => void>();
const changed = () => [...watchers].forEach((watcher) => watcher());

export const readDecisions = (sessionKey: string): Decisions => bySession.get(sessionKey) ?? NONE;

export function startProgress(sessionKey: string, ids: string[]) {
  const { inProgress, closed } = readDecisions(sessionKey);
  bySession.set(sessionKey, { inProgress: new Set([...inProgress, ...ids]), closed });
  changed();
}

/** Not on its way any more; `answer` unless it was never sent. */
export function endProgress(
  sessionKey: string,
  id: string,
  answer?: { closedAs?: ApprovalRequestStatus },
) {
  const { inProgress, closed } = readDecisions(sessionKey);
  bySession.set(sessionKey, {
    inProgress: new Set([...inProgress].filter((other) => other !== id)),
    closed: answer?.closedAs ? new Map(closed).set(id, answer.closedAs) : closed,
  });
  if (answer) readsSinceAnswer = new Set();
  changed();
}

/**
 * Reads of requests started since the last answer, of any session; null before
 * the first one. An answer, also a failed one, outdates every earlier read: in
 * every store, shown or kept, arrived or still on its way. A page notices when
 * it shows one, so nobody has to be there when the answer comes.
 */
let readsSinceAnswer: Set<string> | null = null;

export const noteRead = (readId: string) => void readsSinceAnswer?.add(readId);
const isOutdated = (readId: string | undefined) =>
  readId !== undefined && readsSinceAnswer !== null && !readsSinceAnswer.has(readId);

function subscribe(onChange: () => void) {
  watchers.add(onChange);
  return () => void watchers.delete(onChange);
}

/** `readId`: the query's `requestId`, of the read behind what the page shows. */
export function useDecisions(sessionKey: string, readId: string | undefined) {
  const read = () => readDecisions(sessionKey);
  const { inProgress, closed } = useSyncExternalStore(subscribe, read, read);
  const stale = () => isOutdated(readId);
  const outdated = useSyncExternalStore(subscribe, stale, stale);
  return { inProgress, closed, outdated };
}
