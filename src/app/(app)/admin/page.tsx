"use client";

import { useIssues } from "@/features/issues/issues.queries";
import { useUsers } from "@/features/users/users.queries";
import { ROUTES } from "@/lib/constants/routes";
import { Activity, Bug, CheckCircle2, Clock3, Users } from "lucide-react";
import Link from "next/link";

export default function AdminDashboardPage() {
  const { data: users = [] } = useUsers();
  const { data: issues = [] } = useIssues();

  const openCount = issues.filter((i) => i.status === "open").length;
  const progressCount = issues.filter((i) => i.status === "in_progress").length;
  const resolvedCount = issues.filter((i) => i.status === "resolved").length;
  const bugCount = issues.filter((i) => i.type === "bug").length;

  const cards = [
    { label: "Total Users", value: users.length, icon: Users, tone: "text-blue-600 bg-blue-50" },
    { label: "Open Issues", value: openCount, icon: Clock3, tone: "text-amber-600 bg-amber-50" },
    { label: "Resolved", value: resolvedCount, icon: CheckCircle2, tone: "text-emerald-600 bg-emerald-50" },
    { label: "Bug Reports", value: bugCount, icon: Bug, tone: "text-rose-600 bg-rose-50" },
  ];

  return (
    <>
      <header className="flex flex-wrap items-end justify-between gap-4 px-6 pb-[18px] pt-6">
        <div className="grid gap-1">
          <span className="text-[11px] font-medium uppercase tracking-wider text-ink-4">Admin · maintainer-only</span>
          <h1 className="text-[22px] font-semibold tracking-[-0.015em]">Team Pulse</h1>
        </div>
        <Link
          href={ROUTES.ADMIN_USERS}
          className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-700"
        >
          <Users className="h-4 w-4" />
          Manage users
        </Link>
      </header>

      <div className="grid gap-4 px-6 pb-8">
        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {cards.map(({ label, value, icon: Icon, tone }) => (
            <div key={label} className="rounded-[10px] border border-ink-6 bg-surface p-4 shadow-[var(--shadow-1)]">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-ink-4">{label}</p>
                  <p className="mt-2 text-2xl font-semibold">{value}</p>
                </div>
                <span className={`inline-flex h-9 w-9 items-center justify-center rounded-lg ${tone}`}>
                  <Icon className="h-4 w-4" />
                </span>
              </div>
            </div>
          ))}
        </section>

        <section className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-[10px] border border-ink-6 bg-surface p-5 shadow-[var(--shadow-1)]">
            <div className="mb-4 flex items-center gap-2">
              <Activity className="h-4 w-4" />
              <h3 className="text-sm font-semibold">Issue Pipeline</h3>
            </div>
            <div className="space-y-3 text-sm">
              {[
                { label: "Open", value: openCount },
                { label: "In Progress", value: progressCount },
                { label: "Resolved", value: resolvedCount },
              ].map(({ label, value }) => (
                <div key={label} className="flex items-center justify-between rounded-lg bg-surface-sunk px-3 py-2">
                  <span className="text-ink-3">{label}</span>
                  <span className="font-semibold">{value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[10px] border border-ink-6 bg-surface p-5 shadow-[var(--shadow-1)]">
            <h3 className="mb-4 text-sm font-semibold">Quick Actions</h3>
            <div className="space-y-2">
              <Link href={ROUTES.ADMIN_USERS} className="block rounded-lg border border-ink-6 px-3 py-2 text-sm text-ink-2 transition-colors hover:bg-ink-8">
                Open user management
              </Link>
              <Link href={ROUTES.ISSUES} className="block rounded-lg border border-ink-6 px-3 py-2 text-sm text-ink-2 transition-colors hover:bg-ink-8">
                Review all issues
              </Link>
              <Link href={ROUTES.ISSUE_NEW} className="block rounded-lg border border-ink-6 px-3 py-2 text-sm text-ink-2 transition-colors hover:bg-ink-8">
                Create issue
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}