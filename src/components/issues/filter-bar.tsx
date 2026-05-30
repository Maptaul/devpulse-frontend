"use client";

import { Filter } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/Select";
import { cn } from "@/lib/utils";
import type { IssueStatus, IssueType } from "@/types";

export interface FilterState {
  type: IssueType | "all";
  status: IssueStatus | "all";
}

interface FilterBarProps {
  value: FilterState;
  onChange: (v: FilterState) => void;
  sort: "newest" | "oldest";
  onSort: (s: "newest" | "oldest") => void;
  count: number;
}

export function FilterBar({
  value,
  onChange,
  sort,
  onSort,
  count,
}: FilterBarProps) {
  const chip = (key: "type" | "status", v: string, label: string) => {
    const active = value[key] === v;
    return (
      <button
        type="button"
        onClick={() => onChange({ ...value, [key]: active ? "all" : v })}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-[5px] text-[12px] transition-colors",
          active
            ? "border-ink-1 bg-ink-1 text-white"
            : "border-ink-6 bg-transparent text-ink-3 hover:border-ink-5",
        )}
      >
        {label}
      </button>
    );
  };

  return (
    <div className="flex flex-wrap items-center gap-2 rounded-[10px] border border-ink-6 bg-surface px-3.5 py-2.5 shadow-[var(--shadow-1)]">
      <Filter className="size-3.5 text-ink-4" />
      <span className="mr-1 text-[12px] text-ink-4">Type</span>
      {chip("type", "bug", "Bug")}
      {chip("type", "feature_request", "Feature")}
      <span className="mx-1 h-[22px] w-px flex-none bg-ink-6" />
      <span className="mr-1 text-[12px] text-ink-4">Status</span>
      {chip("status", "open", "Open")}
      {chip("status", "in_progress", "In progress")}
      {chip("status", "resolved", "Resolved")}
      <div className="ml-auto flex flex-none items-center gap-2">
        <span className="whitespace-nowrap text-[12px] text-ink-4">
          {count} issue{count === 1 ? "" : "s"}
        </span>
        <span className="h-[22px] w-px flex-none bg-ink-6" />
        <Select
          value={sort}
          onValueChange={(v) => onSort(v as "newest" | "oldest")}
        >
          <SelectTrigger className="h-9 w-[150px] text-[13px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">Newest first</SelectItem>
            <SelectItem value="oldest">Oldest first</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
