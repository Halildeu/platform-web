import { getShellServices, type ShellModuleLevel } from './shell-services';

/** The rule documented on `useManageGate`, callable at submit time too. */
export function readManageGate(): boolean {
  try {
    const { auth } = getShellServices();
    if (!auth) return true;
    if (typeof auth.isSuperAdmin === 'function' && auth.isSuperAdmin()) {
      return true;
    }
    if (typeof auth.getModuleLevel === 'function') {
      const level: ShellModuleLevel = auth.getModuleLevel('ENDPOINT_ADMIN');
      if (level === 'VIEW') return false;
      return true;
    }
    return true;
  } catch {
    return true;
  }
}
