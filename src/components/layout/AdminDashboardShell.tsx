"use client";

import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { Button } from "@/components/ui/Button";
import { api } from "@/lib/api/client";
import { ROUTES } from "@/lib/constants/routes";
import { useAuthStore } from "@/features/auth/auth.store";
import {
  Bell,
  LayoutDashboard,
  LogOut,
  Menu,
  Shield,
  User,
  Users,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { toast } from "sonner";

const navItems = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: ROUTES.ADMIN_USERS, label: "Users", icon: Users },
  { href: ROUTES.ISSUES, label: "Issues", icon: Shield },
  { href: ROUTES.PROFILE, label: "Profile", icon: User },
];

export function AdminDashboardShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, clearSession } = useAuthStore();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const pageTitle = useMemo(() => {
    if (pathname === "/admin") return "Admin Dashboard";
    if (pathname.startsWith("/admin/users")) return "User Management";
    return "Admin";
  }, [pathname]);

  const handleLogout = async () => {
    try {
      await api.post("/api/auth/logout");
    } catch {
      // ignore logout errors
    } finally {
      clearSession();
      router.push(ROUTES.LOGIN);
    }
  };

  const handleNotifications = () => {
    toast.info("No new notifications right now.");
  };

  return (
    <ProtectedRoute requiredRole="maintainer">
      <div className="min-h-screen bg-slate-100">
        <div className="mx-auto flex min-h-screen max-w-350">
          <aside className="hidden w-72 border-r border-slate-200 bg-white lg:flex lg:flex-col">
            <div className="border-b border-slate-200 px-6 py-5">
              <Link href="/admin" className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white">
                  <Shield className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    DevPulse
                  </p>
                  <p className="text-xs text-slate-500">Admin Console</p>
                </div>
              </Link>
            </div>

            <nav className="flex-1 space-y-1 p-4">
              {navItems.map(({ href, label, icon: Icon }) => {
                const active =
                  pathname === href ||
                  (href !== "/admin" && pathname.startsWith(href));

                return (
                  <Link
                    key={href}
                    href={href}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      active
                        ? "bg-slate-900 text-white"
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {label}
                  </Link>
                );
              })}
            </nav>

            <div className="border-t border-slate-200 p-4">
              <Button
                variant="outline"
                className="w-full"
                onClick={handleLogout}
              >
                <LogOut className="h-4 w-4" />
                Logout
              </Button>
            </div>
          </aside>

          {mobileNavOpen && (
            <button
              className="fixed inset-0 z-40 bg-slate-900/40 lg:hidden"
              aria-label="Close sidebar"
              onClick={() => setMobileNavOpen(false)}
            />
          )}

          <aside
            className={`fixed inset-y-0 left-0 z-50 w-72 border-r border-slate-200 bg-white p-4 transition-transform lg:hidden ${
              mobileNavOpen ? "translate-x-0" : "-translate-x-full"
            }`}
          >
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm font-semibold text-slate-900">Admin Menu</p>
              <Button
                size="icon-sm"
                variant="ghost"
                onClick={() => setMobileNavOpen(false)}
                aria-label="Close admin menu"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            <nav className="space-y-1">
              {navItems.map(({ href, label, icon: Icon }) => {
                const active =
                  pathname === href ||
                  (href !== "/admin" && pathname.startsWith(href));

                return (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setMobileNavOpen(false)}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      active
                        ? "bg-slate-900 text-white"
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-4 border-t border-slate-200 pt-4">
              <Button
                variant="outline"
                className="w-full"
                onClick={handleLogout}
              >
                <LogOut className="h-4 w-4" />
                Logout
              </Button>
            </div>
          </aside>

          <div className="flex min-w-0 flex-1 flex-col">
            <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
              <div className="flex h-16 items-center justify-between px-4 sm:px-6">
                <div className="flex items-center gap-3">
                  <Button
                    size="icon-sm"
                    variant="outline"
                    className="lg:hidden"
                    onClick={() => setMobileNavOpen(true)}
                    aria-label="Open admin menu"
                  >
                    <Menu className="h-4 w-4" />
                  </Button>
                  <div>
                    <h1 className="text-base font-semibold text-slate-900 sm:text-lg">
                      {pageTitle}
                    </h1>
                    <p className="text-xs text-slate-500">
                      Maintainer workspace
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 sm:gap-3">
                  <Button
                    size="icon-sm"
                    variant="outline"
                    onClick={handleNotifications}
                    aria-label="Notifications"
                    className="relative"
                  >
                    <Bell className="h-4 w-4" />
                    <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-orange-500" />
                  </Button>
                  <div className="hidden rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 sm:block">
                    <p className="text-xs font-semibold text-slate-700">
                      {user?.name}
                    </p>
                    <p className="text-[11px] text-slate-500 capitalize">
                      {user?.role}
                    </p>
                  </div>
                </div>
              </div>
            </header>

            <main className="flex-1 p-4 sm:p-6">{children}</main>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
