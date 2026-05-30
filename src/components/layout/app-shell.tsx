"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { TopNav } from "./top-nav";
import { Sidebar } from "./sidebar";
import { CommandPalette } from "@/components/command-palette";
import { useIsAuthenticated, useIsHydrating } from "@/features/auth/auth.store";

/**
 * Wraps every authed route in the `(app)` route group:
 *  - guards against unauthed access
 *  - renders TopNav + Sidebar
 *  - owns the CMD+K palette + mobile sidebar state
 */
export function AppShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const isAuth = useIsAuthenticated();
  const isHydrating = useIsHydrating();
  const [cmdkOpen, setCmdkOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const update = () => setIsMobile(window.innerWidth < 768);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // Auth guard
  useEffect(() => {
    if (!isHydrating && !isAuth) {
      router.replace(`/auth/login?next=${encodeURIComponent(pathname)}`);
    }
  }, [isAuth, isHydrating, pathname, router]);

  // ⌘K shortcut
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdkOpen((o) => !o);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // Close mobile sidebar on route change
  useEffect(() => { setSidebarOpen(false); }, [pathname]);

  // While hydrating session, show a quiet placeholder so we don't flash login.
  if (isHydrating || !isAuth) {
    return (
      <div className="grid min-h-screen place-items-center bg-paper">
        <div className="size-1.5 animate-pulse rounded-full bg-pulse" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-paper">
      <TopNav
        onOpenCmdK={() => setCmdkOpen(true)}
        onToggleSidebar={() => setSidebarOpen((o) => !o)}
        sidebarOpen={sidebarOpen}
      />
      <div className="flex min-h-[calc(100vh-56px)]">
        <Sidebar isMobile={isMobile} open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className="min-w-0 flex-1">{children}</main>
      </div>
      <CommandPalette open={cmdkOpen} onClose={() => setCmdkOpen(false)} />
    </div>
  );
}
