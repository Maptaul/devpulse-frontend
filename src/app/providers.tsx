"use client";

import { useEffect, useRef, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";
import { authApi } from "@/features/auth/auth.api";
import { useAuthStore } from "@/features/auth/auth.store";

/**
 * Wraps the app in:
 *  - React Query (server state)
 *  - Sonner toaster (transient feedback)
 *  - One-time auth hydration: on load, attempt a refresh so a page reload keeps
 *    the user signed in without storing the access token anywhere persistent.
 */
export function Providers({ children }: { children: React.ReactNode }) {
  const [client] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: { retry: 1, refetchOnWindowFocus: false },
        },
      }),
  );

  const setHydrating = useAuthStore((s) => s.setHydrating);
  const ran = useRef(false);

  useEffect(() => {
    if (ran.current) return;
    ran.current = true;
    (async () => {
      const ok = await authApi.refresh();
      if (!ok) useAuthStore.getState().clearSession();
      setHydrating(false);
    })();
  }, [setHydrating]);

  return (
    <QueryClientProvider client={client}>
      {children}
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "#0B0D10",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
          },
        }}
      />
    </QueryClientProvider>
  );
}
