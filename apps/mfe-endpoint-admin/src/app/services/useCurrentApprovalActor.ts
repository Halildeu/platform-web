import type { PolicyApprovalActor } from '../../entities/endpoint-policy-approval/types';
import { getShellServices } from './shell-services';
import { useCurrentEndpointAdminActor } from './useCurrentEndpointAdminActor';

const text = (value: unknown): string => (typeof value === 'string' ? value.trim() : '');

/**
 * The signed-in user as a policy-approval actor, or null when any required
 * field is unknown — callers must then block decisions, never substitute one.
 *
 * `id` is the token subject the backend compares against; `name` / `role` are
 * display-only echoes taken from the profile the shell already holds.
 */
export function useCurrentApprovalActor(): PolicyApprovalActor | null {
  const { subject } = useCurrentEndpointAdminActor();
  let user: unknown = null;
  try {
    user = getShellServices().auth.getUser();
  } catch {
    // shell services not configured — no profile
  }
  const profile = (user ?? {}) as Record<string, unknown>;
  const name = text(profile.fullName) || text(profile.displayName) || text(profile.name);
  const role = text(profile.role);
  return subject && name && role ? { id: subject, name, role } : null;
}
