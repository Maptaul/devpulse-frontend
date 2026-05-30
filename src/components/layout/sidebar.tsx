"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  CircleDot,
  Shield,
  User as UserIcon,
  Flag,
  Bug,
  Sparkles,
  Circle,
  LoaderCircle,
  CheckCircle2,
} from "lucide-react";
import { useRole } from "@/features/auth/auth.store";
import { useIssues } from "@/features/issues/issues.queries";
import { useUser } from "@/features/auth/auth.store";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface SidebarProps {
  isMobile: boolean;
  open: boolean;
  onClose: () => void;
}

export function Sidebar({ isMobile, open, onClose }: SidebarProps) {
  const pathname = usePathname();
  const role = useRole();
  const user = useUser();
  const issuesQ = useIssues();
  const issues = issuesQ.data ?? [];

  const counts = {
    mine:        issues.filter((i) => i.reporter_id === user?.id).length,
    reported:    issues.filter((i) => i.reporter_id === user?.id).length,
    bug:         issues.filter((i) => i.type === "bug").length,
    feature:     issues.filter((i) => i.type === "feature_request").length,
    open:        issues.filter((i) => i.status === "open").length,
    in_progress: issues.filter((i) => i.status === "in_progress").length,
    resolved:    issues.filter((i) => i.status === "resolved").length,
  };

  const sections: { head: string; items: NavItem[] }[] = [
    {
      head: "Overview",
      items: [
        { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
        { href: "/issues",    label: "All issues", icon: CircleDot },
        ...(role === "maintainer"
          ? [{ href: "/admin/users", label: "Admin · Users", icon: Shield }]
          : []),
      ],
    },
    {
      head: "Filters",
      items: [
        { href: "/issues?reporter=me",   label: "My issues",       icon: UserIcon, count: counts.mine },
        { href: "/issues?reporter=me",   label: "Reported by me",  icon: Flag, count: counts.reported },
      ],
    },
    {
      head: "Type",
      items: [
        { href: "/issues?type=bug",              label: "Bugs",     icon: Bug,      count: counts.bug },
        { href: "/issues?type=feature_request",  label: "Features", icon: Sparkles, count: counts.feature },
      ],
    },
    {
      head: "Status",
      items: [
        { href: "/issues?status=open",        label: "Open",        icon: Circle,         count: counts.open },
        { href: "/issues?status=in_progress", label: "In progress", icon: LoaderCircle,   count: counts.in_progress },
        { href: "/issues?status=resolved",    label: "Resolved",    icon: CheckCircle2,   count: counts.resolved },
      ],
    },
  ];

  return (
    <>
      {isMobile && open && (
        <div
          onClick={onClose}
          className="fixed inset-x-0 bottom-0 top-14 z-[65] bg-ink-1/40 animate-[fadeIn_180ms_ease-out]"
        />
      )}
      <aside
        className={cn(
          "flex w-60 flex-none flex-col gap-1 self-stretch border-r border-ink-6 bg-paper p-3.5",
          isMobile && [
            "fixed bottom-0 left-0 top-14 z-[70] w-[280px] bg-surface shadow-[var(--shadow-3)]",
            "transition-transform duration-200",
            open ? "translate-x-0" : "-translate-x-full",
          ],
        )}
      >
        {sections.map((sec) => (
          <div key={sec.head} className="flex flex-col gap-0.5">
            <div className="px-2.5 pb-1 pt-2.5 text-[10px] font-medium uppercase tracking-wider text-ink-3">
              {sec.head}
            </div>
            {sec.items.map((it) => (
              <NavRow key={it.label + it.href} item={it} pathname={pathname} onClick={onClose} />
            ))}
          </div>
        ))}

        <div className="mt-auto p-2.5 text-[11px] leading-relaxed text-ink-4">
          <div>API · <span className="text-resolved">online</span></div>
          <div className="mt-0.5 font-mono">v0.4.2</div>
        </div>
      </aside>
    </>
  );
}

interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  count?: number;
}

function NavRow({
  item,
  pathname,
  onClick,
}: {
  item: NavItem;
  pathname: string;
  onClick: () => void;
}) {
  const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href.split("?")[0]) && !item.href.includes("?"));
  return (
    <Link
      href={item.href}
      onClick={onClick}
      className={cn(
        "flex items-center gap-2.5 rounded-md px-2.5 py-1.5 text-[13px]",
        active
          ? "bg-pulse-tint font-medium text-pulse-deep"
          : "text-ink-3 hover:bg-ink-8 hover:text-ink-1",
      )}
    >
      <item.icon className="size-[15px]" />
      {item.label}
      {item.count != null && (
        <span className="ml-auto font-mono text-[11px] text-ink-4">{item.count}</span>
      )}
    </Link>
  );
}
