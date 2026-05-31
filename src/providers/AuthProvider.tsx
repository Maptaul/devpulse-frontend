"use client";

import { api } from "@/lib/api/client";
import { useAuthStore } from "@/features/auth/auth.store";
import { useEffect } from "react";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const setHydrating = useAuthStore((s) => s.setHydrating);
  const clearSession = useAuthStore((s) => s.clearSession);

  useEffect(() => {
    (async () => {
      const ok = await api.refresh();
      if (!ok) clearSession();
      setHydrating(false);
    })();
  }, [clearSession, setHydrating]);

  return <>{children}</>;
}

function parseJwt(token: string) {
  try {
    const base64 = token.split(".")[1];
    const decoded = atob(base64.replace(/-/g, "+").replace(/_/g, "/"));
    return JSON.parse(decoded);
  } catch {
    return null;
  }
}
