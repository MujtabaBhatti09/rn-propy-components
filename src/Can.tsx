import React, { createContext, useContext } from 'react';

type Checker = (permission: string) => boolean;
const Ctx = createContext<Checker>(() => true);

/** Provide your permission check once: <PermissionProvider can={(p) => user.perms.includes(p)}> */
export function PermissionProvider({ can, children }: { can: Checker; children: React.ReactNode }) {
  return <Ctx.Provider value={can}>{children}</Ctx.Provider>;
}
export const useCan = (permission: string | string[], mode: 'all' | 'any' = 'all') => {
  const can = useContext(Ctx);
  const list = Array.isArray(permission) ? permission : [permission];
  return mode === 'all' ? list.every(can) : list.some(can);
};

/** Renders children only when allowed. */
export function Can({ permission, mode, fallback = null, children }: { permission: string | string[]; mode?: 'all' | 'any'; fallback?: React.ReactNode; children: React.ReactNode }) {
  return <>{useCan(permission, mode) ? children : fallback}</>;
}
