"use client";

import { ROUTES } from "@/lib/constants/routes";
import { useAuthStore } from "@/store/auth.store";
import { Zap, LogOut, User, LayoutDashboard, Menu, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "../ui/Button";
import { apiRequest } from "@/lib/api/client";

export function Navbar() {
  const { user, isAuthenticated, clearSession } = useAuthStore();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await apiRequest("/api/auth/logout", { method: "POST" });
    } catch {
      // ignore logout errors
    } finally {
      clearSession();
      router.push(ROUTES.LOGIN);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[rgba(250,250,247,.85)] backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link
          href={ROUTES.HOME}
          className="flex items-center gap-2 font-semibold text-[var(--fg-1)]"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--pulse)]">
            <Zap className="h-4 w-4 text-white" />
          </div>
          <span className="text-lg">DevPulse</span>
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          {isAuthenticated ? (
            <>
              <Link
                href={ROUTES.ISSUES}
                className="text-sm font-medium text-[var(--fg-2)] hover:text-[var(--fg-1)]"
              >
                Issues
              </Link>
              {user?.role === "maintainer" && (
                <Link
                  href={ROUTES.ADMIN_DASHBOARD}
                  className="text-sm font-medium text-[var(--fg-2)] hover:text-[var(--fg-1)]"
                >
                  Admin
                </Link>
              )}
              <Link
                href={ROUTES.PROFILE}
                className="text-sm font-medium text-[var(--fg-2)] hover:text-[var(--fg-1)]"
              >
                Profile
              </Link>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--pulse-tint)]">
                    <User className="h-3.5 w-3.5 text-[var(--pulse-deep)]" />
                  </div>
                  <span className="text-xs font-medium text-[var(--fg-2)]">
                    {user?.name}
                  </span>
                  <span className="rounded-full bg-[var(--pulse-tint)] px-1.5 py-0.5 text-xs font-medium text-[var(--pulse-deep)] capitalize">
                    {user?.role}
                  </span>
                </div>
                <Button variant="ghost" size="sm" onClick={handleLogout}>
                  <LogOut className="h-4 w-4" />
                  Sign out
                </Button>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-3">
              <Link href={ROUTES.LOGIN}>
                <Button variant="ghost" size="sm">
                  Login
                </Button>
              </Link>
              <Link href={ROUTES.SIGNUP}>
                <Button size="sm">Get Started</Button>
              </Link>
            </div>
          )}
        </div>

        <button
          className="rounded-lg p-2 text-[var(--fg-3)] hover:bg-[var(--bg-elev-0)] md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-[var(--border)] bg-[var(--surface)] px-4 py-4 md:hidden">
          {isAuthenticated ? (
            <div className="flex flex-col gap-3">
              <Link
                href={ROUTES.ISSUES}
                className="text-sm font-medium text-[var(--fg-2)]"
                onClick={() => setMenuOpen(false)}
              >
                <div className="flex items-center gap-2 rounded-lg p-2 hover:bg-[var(--bg-elev-0)]">
                  <LayoutDashboard className="h-4 w-4 text-[var(--fg-4)]" />
                  Issues
                </div>
              </Link>
              {user?.role === "maintainer" && (
                <Link
                  href={ROUTES.ADMIN_DASHBOARD}
                  className="text-sm font-medium text-[var(--fg-2)]"
                  onClick={() => setMenuOpen(false)}
                >
                  <div className="flex items-center gap-2 rounded-lg p-2 hover:bg-[var(--bg-elev-0)]">
                    <User className="h-4 w-4 text-[var(--fg-4)]" />
                    Admin
                  </div>
                </Link>
              )}
              <Link
                href={ROUTES.PROFILE}
                className="text-sm font-medium text-[var(--fg-2)]"
                onClick={() => setMenuOpen(false)}
              >
                <div className="flex items-center gap-2 rounded-lg p-2 hover:bg-[var(--bg-elev-0)]">
                  <User className="h-4 w-4 text-[var(--fg-4)]" />
                  Profile
                </div>
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 rounded-lg p-2 text-sm font-medium text-[var(--bug)] hover:bg-[var(--bug-tint)]"
              >
                <LogOut className="h-4 w-4" />
                Sign out
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              <Link href={ROUTES.LOGIN} onClick={() => setMenuOpen(false)}>
                <Button variant="outline" className="w-full">
                  Login
                </Button>
              </Link>
              <Link href={ROUTES.SIGNUP} onClick={() => setMenuOpen(false)}>
                <Button className="w-full">Get Started</Button>
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
