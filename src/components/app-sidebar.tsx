"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import {
  Circle,
  CircleDot,
  Flag,
  LoaderCircle,
  Sparkles,
  User,
} from "lucide-react";
import type { ComponentType } from "react";

type SidebarKey =
  | "all"
  | "mine"
  | "reported"
  | "bug"
  | "feature"
  | "open"
  | "in_progress"
  | "resolved";

type SidebarStats = {
  all: number;
  mine: number;
  reported: number;
  bug: number;
  feature: number;
  open: number;
  in_progress: number;
  resolved: number;
};

type AppSidebarProps = {
  activeKey: SidebarKey;
  stats: SidebarStats;
  onSelect: (key: SidebarKey) => void;
};

export function AppSidebar({ activeKey, stats, onSelect }: AppSidebarProps) {
  return (
    <Sidebar className="border-r border-(--border)" collapsible="offcanvas">
      <SidebarHeader className="px-2 py-3">
        <p className="px-2 text-[10px] font-semibold tracking-[0.08em] text-(--fg-3) uppercase">
          Workspace
        </p>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup className="px-2 pt-0">
          <SidebarMenu>
            <SidebarRow
              icon={CircleDot}
              label="All issues"
              count={stats.all}
              active={activeKey === "all"}
              onClick={() => onSelect("all")}
            />
            <SidebarRow
              icon={User}
              label="My issues"
              count={stats.mine}
              active={activeKey === "mine"}
              onClick={() => onSelect("mine")}
            />
            <SidebarRow
              icon={Flag}
              label="Reported by me"
              count={stats.reported}
              active={activeKey === "reported"}
              onClick={() => onSelect("reported")}
            />
          </SidebarMenu>
        </SidebarGroup>

        <SidebarGroup className="px-2 pt-1">
          <SidebarGroupLabel>Type</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarRow
              icon={Circle}
              label="Bugs"
              count={stats.bug}
              active={activeKey === "bug"}
              onClick={() => onSelect("bug")}
            />
            <SidebarRow
              icon={Sparkles}
              label="Features"
              count={stats.feature}
              active={activeKey === "feature"}
              onClick={() => onSelect("feature")}
            />
          </SidebarMenu>
        </SidebarGroup>

        <SidebarGroup className="px-2 pt-1">
          <SidebarGroupLabel>Status</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarRow
              icon={Circle}
              label="Open"
              count={stats.open}
              active={activeKey === "open"}
              onClick={() => onSelect("open")}
            />
            <SidebarRow
              icon={LoaderCircle}
              label="In progress"
              count={stats.in_progress}
              active={activeKey === "in_progress"}
              onClick={() => onSelect("in_progress")}
            />
            <SidebarRow
              icon={CircleDot}
              label="Resolved"
              count={stats.resolved}
              active={activeKey === "resolved"}
              onClick={() => onSelect("resolved")}
            />
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="px-2 pb-4">
        <p className="px-2 text-xs text-(--fg-3)">API online</p>
      </SidebarFooter>
    </Sidebar>
  );
}

function SidebarRow({
  icon: Icon,
  label,
  count,
  active,
  onClick,
}: {
  icon: ComponentType<{ className?: string }>;
  label: string;
  count: number;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        isActive={active}
        onClick={onClick}
        className={
          active
            ? "bg-(--pulse-tint) text-(--pulse-deep) hover:bg-(--pulse-tint) hover:text-(--pulse-deep)"
            : "text-(--fg-2) hover:bg-(--bg-elev-0) hover:text-(--fg-1)"
        }
      >
        <Icon className="h-4 w-4" />
        <span>{label}</span>
        <span className="ml-auto font-mono text-xs text-(--fg-4)">{count}</span>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}
