"use client";

import { IssueStatus, IssueType } from "@/types";
import { Filter, SortAsc } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/Select";

type Filters = {
  type: IssueType | "";
  status: IssueStatus | "";
  sort: "newest" | "oldest";
};

type Props = {
  filters: Filters;
  onChange: (filters: Filters) => void;
  total?: number;
};

export function IssueFilterBar({ filters, onChange, total }: Props) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex items-center gap-1.5 text-sm text-[var(--fg-3)]">
        <Filter className="h-4 w-4" />
        <span className="font-medium">Filter</span>
      </div>

      <Select
        value={filters.type || "all"}
        onValueChange={(value) =>
          onChange({
            ...filters,
            type: value === "all" ? "" : (value as IssueType),
          })
        }
      >
        <SelectTrigger className="w-40">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All types</SelectItem>
          <SelectItem value="bug">Bug</SelectItem>
          <SelectItem value="feature_request">Feature</SelectItem>
        </SelectContent>
      </Select>

      <Select
        value={filters.status || "all"}
        onValueChange={(value) =>
          onChange({
            ...filters,
            status: value === "all" ? "" : (value as IssueStatus),
          })
        }
      >
        <SelectTrigger className="w-44">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All statuses</SelectItem>
          <SelectItem value="open">Open</SelectItem>
          <SelectItem value="in_progress">In Progress</SelectItem>
          <SelectItem value="resolved">Resolved</SelectItem>
        </SelectContent>
      </Select>

      <div className="ml-auto flex items-center gap-1.5 text-sm text-[var(--fg-3)]">
        <SortAsc className="h-4 w-4" />
      </div>

      <Select
        value={filters.sort}
        onValueChange={(value) =>
          onChange({ ...filters, sort: value as "newest" | "oldest" })
        }
      >
        <SelectTrigger className="w-36">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="newest">Newest first</SelectItem>
          <SelectItem value="oldest">Oldest first</SelectItem>
        </SelectContent>
      </Select>

      {total !== undefined && (
        <span className="ml-auto text-sm text-[var(--fg-3)]">
          {total} issue{total !== 1 ? "s" : ""}
        </span>
      )}
    </div>
  );
}
