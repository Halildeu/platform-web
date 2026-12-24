import { useSyncExternalStore } from 'react';

/**
 * Decisions that were started here and have no answer yet. A request stays on
 * its way when the user leaves the page, or the module, it was sent from, so
 * this belongs to neither. It does belong to the session: another user or
 * tenant is not held by it, and does not learn of it.
 *
 * Per entry the store it is sent through: only that store reloads its lists
 * when the answer arrives.
 */
type InProgress = ReadonlyMap<string, object>;

const NONE: InProgress = new Map();
let bySession: ReadonlyMap<string, InProgress> = new Map();
const watchers = new Set<() => void>();

export const readInProgress = (sessionKey: string): InProgress => bySession.get(sessionKey) ?? NONE;

function update(sessionKey: string, change: (entries: Map<string, object>) => void) {
  const entries = new Map(readInProgress(sessionKey));
  change(entries);
  const next = new Map(bySession);
  if (entries.size > 0) next.set(sessionKey, entries);
  else next.delete(sessionKey);
  bySession = next;
  [...watchers].forEach((watcher) => watcher());
}

export const startProgress = (sessionKey: string, ids: string[], store: object) =>
  update(sessionKey, (entries) => ids.forEach((id) => entries.set(id, store)));

export const endProgress = (sessionKey: string, id: string) =>
  update(sessionKey, (entries) => entries.delete(id));

function subscribe(onChange: () => void) {
  watchers.add(onChange);
  return () => void watchers.delete(onChange);
}

export function useInProgress(sessionKey: string): InProgress {
  const read = () => readInProgress(sessionKey);
  return useSyncExternalStore(subscribe, read, read);
}
