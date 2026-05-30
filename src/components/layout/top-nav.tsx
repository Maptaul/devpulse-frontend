"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";
import {
  Plus,
  Search,
  Menu,
  X,
  User as UserIcon,
  Repeat,
  LogOut,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuthStore, useUser, useRole } from "@/features/auth/auth.store";
import { UserAvatar } from "@/components/user-avatar";
import { PulseDot } from "@/components/pulse-dot";
import { cn } from "@/lib/utils";

interface TopNavProps {
  onOpenCmdK: () => void;
  onToggleSidebar: () => void;
  sidebarOpen: boolean;
}

export function TopNav({
  onOpenCmdK,
  onToggleSidebar,
  sidebarOpen,
}: TopNavProps) {
  const router = useRouter();
  const pathname = usePathname();
  const user = useUser();
  const role = useRole();
  const clearSession = useAuthStore((s) => s.clearSession);

  const links = [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/issues", label: "Issues" },
    { href: "/profile", label: "Profile" },
    ...(role === "maintainer"
      ? [{ href: "/admin/users", label: "Admin" }]
      : []),
  ];

  const signOut = () => {
    clearSession();
    router.push("/auth/login");
  };

  return (
    <div className="sticky top-0 z-50 flex h-14 items-center gap-3 border-b border-ink-6 bg-paper/85 px-3 backdrop-blur md:px-5">
      <button
        type="button"
        aria-label={sidebarOpen ? "Close menu" : "Open menu"}
        onClick={onToggleSidebar}
        className="inline-grid size-9 place-items-center rounded-md text-ink-3 hover:bg-ink-8 hover:text-ink-1 md:hidden"
      >
        {sidebarOpen ? (
          <X className="size-[18px]" />
        ) : (
          <Menu className="size-[18px]" />
        )}
      </button>

      <Link
        href="/dashboard"
        className="flex flex-none items-center gap-2 font-semibold tracking-tight"
      >
        <Image src="/logo-mark.svg" alt="" width={24} height={24} priority />
        <span className="hidden md:inline">DevPulse</span>
      </Link>

      <nav className="ml-2 hidden gap-1 md:flex">
        {links.map((l) => {
          const active =
            pathname === l.href || pathname.startsWith(l.href + "/");
          return (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "rounded-md px-3 py-1.5 text-[13px] whitespace-nowrap",
                active
                  ? "bg-pulse-tint text-pulse-deep font-medium"
                  : "text-ink-3 hover:bg-ink-8 hover:text-ink-1",
              )}
            >
              {l.label}
            </Link>
          );
        })}
      </nav>

      <div className="ml-auto flex items-center gap-2">
        <button
          type="button"
          onClick={onOpenCmdK}
          className="hidden h-8 min-w-[220px] items-center gap-2 rounded-md border border-ink-6 bg-surface px-3 text-[13px] text-ink-4 hover:border-ink-5 md:flex"
        >
          <Search className="size-3.5" />
          <span>Search issues</span>
          <span className="ml-auto flex gap-1">
            <Kbd>⌘</Kbd>
            <Kbd>K</Kbd>
          </span>
        </button>
        <button
          type="button"
          onClick={onOpenCmdK}
          aria-label="Search"
          className="inline-grid size-9 place-items-center rounded-md text-ink-3 hover:bg-ink-8 hover:text-ink-1 md:hidden"
        >
          <Search className="size-[18px]" />
        </button>

        <span className="hidden items-center gap-1.5 rounded-full border border-ink-6 bg-surface px-2 py-1 text-[11px] font-medium text-ink-3 md:inline-flex">
          <PulseDot className="size-1.5" />
          live
        </span>

        <Button size="sm" onClick={() => router.push("/issues/new")}>
          <Plus />
          <span className="hidden md:inline">Create issue</span>
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger
            aria-label="Account menu"
            className="rounded-full focus:outline-none focus:ring-2 focus:ring-pulse/30"
          >
            <UserAvatar user={user} size={32} />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="min-w-[240px]">
            <div className="px-2 py-1">
              <div className="text-[13px] font-medium text-ink-1">
                {user?.name}
              </div>
              <div className="mt-0.5 text-[12px] text-ink-3">{user?.email}</div>
              <div className="mt-2 inline-flex items-center rounded-full border border-ink-6 bg-ink-8 px-2 py-0.5 text-[10px] uppercase tracking-wider text-ink-3">
                {user?.role}
              </div>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => router.push("/profile")}>
              <UserIcon className="size-3.5" /> Profile
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => router.push("/issues")}>
              <Repeat className="size-3.5" /> All issues
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={signOut}
              className="text-bug focus:text-bug"
            >
              <LogOut className="size-3.5" /> Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}

function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="rounded border border-ink-6 bg-surface px-1.5 py-0.5 font-mono text-[10px] leading-none text-ink-3">
      {children}
    </kbd>
  );
}
