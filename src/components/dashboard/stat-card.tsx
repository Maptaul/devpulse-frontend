import { TrendingUp, TrendingDown } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Sparkline } from "./charts";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string | number;
  delta: number;
  trend?: number[];
  color?: string;
  icon: LucideIcon;
}

export function StatCard({ label, value, delta, trend, color = "#FF5A1F", icon: Icon }: StatCardProps) {
  const up = delta >= 0;
  return (
    <div className="flex min-h-[124px] flex-col gap-3 rounded-[10px] border border-ink-6 bg-surface p-4.5 p-[18px] shadow-[var(--shadow-1)]">
      <div className="flex items-center justify-between">
        <span className="text-[12px] font-medium text-ink-4">{label}</span>
        <span className="grid size-8 place-items-center rounded-lg" style={{ background: `${color}1A`, color }}>
          <Icon className="size-4" />
        </span>
      </div>
      <div className="text-[30px] font-semibold leading-none tracking-[-0.02em] tabular-nums">{value}</div>
      <div className="flex items-center justify-between">
        <span className={cn("inline-flex items-center gap-1 text-[12px] font-medium", up ? "text-resolved-deep" : "text-bug-deep")}>
          {up ? <TrendingUp className="size-3" /> : <TrendingDown className="size-3" />}
          {up ? "+" : ""}{delta}%
          <span className="ml-1 font-normal text-ink-4">vs last week</span>
        </span>
        {trend && <Sparkline data={trend} color={color} />}
      </div>
    </div>
  );
}

export function SectionCard({
  title,
  subtitle,
  action,
  children,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-0 flex-col rounded-[10px] border border-ink-6 bg-surface shadow-[var(--shadow-1)]">
      <div className="flex items-center justify-between border-b border-ink-6 px-4.5 px-[18px] py-3.5">
        <div>
          <h3 className="text-[14px] font-semibold">{title}</h3>
          {subtitle && <div className="mt-0.5 text-[11px] text-ink-4">{subtitle}</div>}
        </div>
        {action}
      </div>
      <div className="p-4.5 p-[18px]">{children}</div>
    </div>
  );
}
