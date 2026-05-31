"use client";

import { ROUTES } from "@/lib/constants/routes";
import { useAuthStore } from "@/features/auth/auth.store";
import type { Role } from "@/types";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

type Props = {
  children: React.ReactNode;
  requiredRole?: Role;
};

export function ProtectedRoute({ children, requiredRole }: Props) {
  const { isAuthenticated, isHydrating, user } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (isHydrating) return;
    if (!isAuthenticated) {
      router.replace(ROUTES.LOGIN);
      return;
    }
    if (requiredRole && user?.role !== requiredRole) {
      router.replace(ROUTES.UNAUTHORIZED);
    }
  }, [isAuthenticated, isHydrating, requiredRole, user?.role, router]);

  if (isHydrating) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-[var(--pulse-tint)] border-t-[var(--pulse)]" />
          <p className="text-sm text-[var(--fg-3)]">Loading session...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) return null;
  if (requiredRole && user?.role !== requiredRole) return null;

  return <>{children}</>;
}
