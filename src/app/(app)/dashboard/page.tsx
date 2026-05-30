"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  CircleDot,
  PlusCircle,
  CheckCircle2,
  Clock,
  Plus,
  Download,
  ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { StatCard, SectionCard } from "@/components/dashboard/stat-card";
import { AreaChart, BarChart, DonutChart } from "@/components/dashboard/charts";
import { ActivityFeed } from "@/components/dashboard/activity-feed";
import { TeamVelocity } from "@/components/dashboard/team-velocity";
import { TypeBadge, StatusBadge } from "@/components/issues/badges";
import { PulseDot } from "@/components/pulse-dot";
import { useRole, useUser } from "@/features/auth/auth.store";
import { useDashboardSeries } from "@/features/issues/issues.queries";
import { useUsers } from "@/features/users/users.queries";
import { timeAgo } from "@/lib/utils";
import Link from "next/link";

export default function DashboardPage() {
  const router = useRouter();
  const user = useUser();
  const role = useRole();
  const { data: issues = [], days } = useDashboardSeries();
  const users = useUsers({ enabled: role === "maintainer" }).data ?? [];
  const usersById = useMemo(
    () => Object.fromEntries(users.map((u) => [u.id, u])),
    [users],
  );

  const stats = useMemo(() => {
    return {
      open: issues.filter((i) => i.status === "open").length,
      inProgress: issues.filter((i) => i.status === "in_progress").length,
      resolved: issues.filter((i) => i.status === "resolved").length,
      bug: issues.filter((i) => i.type === "bug").length,
      openedWeek: days.reduce((s, d) => s + d.opened, 0),
      resolvedWeek: days.reduce((s, d) => s + d.resolved, 0),
    };
  }, [issues, days]);

  const recent = [...issues]
    .sort((a, b) => +new Date(b.updated_at) - +new Date(a.updated_at))
    .slice(0, 5);

  const areaData = days.map((d) => ({ label: d.label, value: d.opened }));
  const barData = days.map((d) => ({
    label: d.label,
    value: issues.filter((i) => i.type === "bug").length ? d.opened : d.opened,
  }));

  return (
    <>
      <header className="flex flex-wrap items-end justify-between gap-4 px-6 pb-4.5 pb-[18px] pt-6">
        <div className="grid gap-1">
          <span className="text-[11px] font-medium uppercase tracking-wider text-ink-4">
            Overview
          </span>
          <h1 className="text-[22px] font-semibold tracking-[-0.015em]">
            Welcome back, {user?.name?.split(" ")[0] ?? "there"}.
          </h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary">
            <Download /> Export
          </Button>
          <Button onClick={() => router.push("/issues/new")}>
            <Plus /> Create issue
          </Button>
        </div>
      </header>

      <div className="grid gap-4 px-6 pb-8">
        {/* KPIs */}
        <div className="grid grid-cols-1 gap-3.5 min-[520px]:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="Open issues"
            value={stats.open}
            delta={-12}
            trend={[10, 11, 13, 12, 14, 13, 12]}
            color="#2A6FDB"
            icon={CircleDot}
          />
          <StatCard
            label="Opened this week"
            value={stats.openedWeek}
            delta={18}
            trend={days.map((d) => d.opened)}
            color="#FF5A1F"
            icon={PlusCircle}
          />
          <StatCard
            label="Resolved this week"
            value={stats.resolvedWeek}
            delta={24}
            trend={days.map((d) => d.resolved)}
            color="#1F9E5A"
            icon={CheckCircle2}
          />
          <StatCard
            label="Median close time"
            value="2.4d"
            delta={-9}
            trend={[3.2, 3, 2.8, 2.6, 2.4, 2.3, 2.1]}
            color="#B57A00"
            icon={Clock}
          />
        </div>

        {/* Charts row */}
        <div className="grid gap-3.5 lg:grid-cols-[2fr_1fr]">
          <SectionCard
            title="Issues over time"
            subtitle="Opened vs resolved · last 7 days"
            action={
              <div className="flex items-center gap-2 text-[12px] text-ink-4">
                <span className="inline-flex items-center gap-1">
                  <span className="size-2 rounded-[2px] bg-pulse" />
                  Opened
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="size-2 rounded-[2px] bg-resolved" />
                  Resolved
                </span>
              </div>
            }
          >
            <AreaChart data={areaData} height={220} />
          </SectionCard>

          <SectionCard title="By status" subtitle="Live distribution">
            <DonutChart
              data={[
                { label: "Open", value: stats.open, color: "#2A6FDB" },
                {
                  label: "In progress",
                  value: stats.inProgress,
                  color: "#B57A00",
                },
                { label: "Resolved", value: stats.resolved, color: "#1F9E5A" },
              ]}
            />
          </SectionCard>
        </div>

        {/* Bug volume + recent */}
        <div className="grid gap-3.5 lg:grid-cols-2">
          <SectionCard
            title="Issue volume"
            subtitle="By day · this week"
            action={
              <Button variant="ghost" size="sm">
                <ExternalLink /> Drill down
              </Button>
            }
          >
            <BarChart data={barData} height={180} color="#D6334A" />
          </SectionCard>

          <SectionCard
            title="Recent issues"
            action={
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.push("/issues/new")}
              >
                <Plus /> New
              </Button>
            }
          >
            <div className="grid gap-1">
              {recent.map((i) => (
                <Link
                  key={i.id}
                  href={`/issues/${i.id}`}
                  className="grid grid-cols-[auto_1fr_auto] items-center gap-2.5 rounded-md px-2.5 py-2 hover:bg-ink-8"
                >
                  <TypeBadge type={i.type} />
                  <div className="min-w-0">
                    <div className="truncate text-[13px] font-medium">
                      {i.title}
                    </div>
                    <div className="mt-0.5 font-mono text-[11px] text-ink-4">
                      DP-{i.id} · {timeAgo(i.updated_at)}
                    </div>
                  </div>
                  <StatusBadge status={i.status} />
                </Link>
              ))}
              {recent.length === 0 && (
                <p className="py-6 text-center text-[13px] text-ink-4">
                  No issues yet.
                </p>
              )}
            </div>
          </SectionCard>
        </div>

        {/* Velocity + activity */}
        <div className="grid gap-3.5 lg:grid-cols-2">
          <SectionCard
            title="Team velocity"
            subtitle="Computed from live issues"
          >
            <TeamVelocity issues={issues} users={users} />
          </SectionCard>
          <SectionCard
            title="Activity"
            subtitle="Live feed"
            action={
              <span className="inline-flex items-center gap-1.5 rounded-full border border-ink-6 bg-surface px-2 py-1 text-[11px] font-medium text-ink-3">
                <PulseDot className="size-1.5" />
                live
              </span>
            }
          >
            <ActivityFeed issues={issues} usersById={usersById} />
          </SectionCard>
        </div>
      </div>
    </>
  );
}
