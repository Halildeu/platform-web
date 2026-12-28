/** Unsigned JWT-shaped value for tests; carries no real credential. */
const b64 = (value: unknown) =>
  btoa(JSON.stringify(value)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
export const tokenFor = (claims: Record<string, unknown>) =>
  `${b64({ alg: 'none' })}.${b64(claims)}.sig`;
