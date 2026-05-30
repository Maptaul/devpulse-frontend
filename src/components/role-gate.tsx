"use client";

import { useRole } from "@/features/auth/auth.store";
import type { Role } from "@/types";
import type { ReactNode } from "react";

interface RoleGateProps {
  role: Role;
  fallback?: ReactNode;
  children: ReactNode;
}

/**
 * Conditionally renders children if the current user has the required role.
 *
 * - `RoleGate role="maintainer"` — children only visible to maintainers.
 * - `RoleGate role="contributor"` — anyone signed in.
 *
 * Prefer disabling forbidden actions over hiding them; reach for the `fallback`
 * prop to render a disabled state instead.
 */
export function RoleGate({ role, fallback = null, children }: RoleGateProps) {
  const userRole = useRole();
  const ok = role === "contributor" ? !!userRole : userRole === "maintainer";
  return <>{ok ? children : fallback}</>;
}
