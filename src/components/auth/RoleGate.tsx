"use client";

import { useAuthStore } from "@/features/auth/auth.store";
import type { Role } from "@/types";

type Props = {
  role: Role;
  children: React.ReactNode;
  fallback?: React.ReactNode;
};

export function RoleGate({ role, children, fallback = null }: Props) {
  const { user } = useAuthStore();
  if (user?.role !== role) return <>{fallback}</>;
  return <>{children}</>;
}

export function MaintainerOnly({
  children,
  fallback,
}: {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}) {
  return (
    <RoleGate role="maintainer" fallback={fallback}>
      {children}
    </RoleGate>
  );
}
