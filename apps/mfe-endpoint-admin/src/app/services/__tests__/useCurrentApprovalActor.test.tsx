import { afterEach, describe, expect, it, vi } from 'vitest';
import { renderHook } from '@testing-library/react';

const h = vi.hoisted(() => ({ subject: null as string | null, user: null as unknown }));
vi.mock('../useCurrentEndpointAdminActor', () => ({
  useCurrentEndpointAdminActor: () => ({ subject: h.subject }),
}));
vi.mock('../shell-services', () => ({
  getShellServices: () => ({ auth: { getUser: () => h.user } }),
}));

import { useCurrentApprovalActor } from '../useCurrentApprovalActor';

const actorFor = (subject: string | null, user: unknown) => {
  h.subject = subject;
  h.user = user;
  return renderHook(() => useCurrentApprovalActor()).result.current;
};

afterEach(() => {
  h.subject = null;
  h.user = null;
});

describe('useCurrentApprovalActor', () => {
  it('takes the id from the token and the display fields from the shell profile', () => {
    expect(actorFor('sub-1', { id: 'other-id', fullName: ' Ada Admin ', role: 'ADMIN' })).toEqual({
      id: 'sub-1',
      name: 'Ada Admin',
      role: 'ADMIN',
    });
  });

  it.each([
    ['no token subject', null, { fullName: 'Ada', role: 'ADMIN' }],
    ['no profile', 'sub-1', null],
    ['blank name', 'sub-1', { fullName: ' ', role: 'ADMIN' }],
    ['no role', 'sub-1', { fullName: 'Ada' }],
  ])('invents nothing: %s → null', (_label, subject, user) => {
    expect(actorFor(subject, user)).toBeNull();
  });
});
