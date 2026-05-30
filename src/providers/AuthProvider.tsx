"use client";

import { refreshAccessToken } from "@/lib/api/client";
import { useAuthStore } from "@/store/auth.store";
import { useEffect } from "react";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { setSession, clearSession, setHydrating } = useAuthStore();

  useEffect(() => {
    const hydrate = async () => {
      try {
        const res = await refreshAccessToken();
        if (res?.data?.accessToken) {
          const payload = parseJwt(res.data.accessToken);
          if (payload) {
            setSession(
              {
                id: payload.id,
                name: payload.name,
                email: payload.email,
                role: payload.role,
              },
              res.data.accessToken,
            );
          }
        }
      } catch {
        clearSession();
      } finally {
        setHydrating(false);
      }
    };

    hydrate();
  }, [setSession, clearSession, setHydrating]);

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
