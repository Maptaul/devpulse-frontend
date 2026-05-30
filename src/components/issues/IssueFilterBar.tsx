"use client";

import { Select } from "@/components/ui/Select";
import { IssueStatus, IssueType } from "@/types";
import { Filter, SortAsc } from "lucide-react";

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
        options={[
          { label: "All types", value: "" },
          { label: "Bug", value: "bug" },
          { label: "Feature", value: "feature_request" },
        ]}
        value={filters.type}
        onChange={(e) =>
          onChange({ ...filters, type: e.target.value as IssueType | "" })
        }
        className="w-40"
      />

      <Select
        options={[
          { label: "All statuses", value: "" },
          { label: "Open", value: "open" },
          { label: "In Progress", value: "in_progress" },
          { label: "Resolved", value: "resolved" },
        ]}
        value={filters.status}
        onChange={(e) =>
          onChange({ ...filters, status: e.target.value as IssueStatus | "" })
        }
        className="w-44"
      />

      <div className="ml-auto flex items-center gap-1.5 text-sm text-[var(--fg-3)]">
        <SortAsc className="h-4 w-4" />
      </div>

      <Select
        options={[
          { label: "Newest first", value: "newest" },
          { label: "Oldest first", value: "oldest" },
        ]}
        value={filters.sort}
        onChange={(e) =>
          onChange({ ...filters, sort: e.target.value as "newest" | "oldest" })
        }
        className="w-36"
      />

      {total !== undefined && (
        <span className="ml-auto text-sm text-[var(--fg-3)]">
          {total} issue{total !== 1 ? "s" : ""}
        </span>
      )}
    </div>
  );
}
