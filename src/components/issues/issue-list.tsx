"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useIssues } from "@/features/issues/issues.queries";
import { useUsers } from "@/features/users/users.queries";
import { useRole } from "@/features/auth/auth.store";
import { FilterBar, type FilterState } from "./filter-bar";
import { IssueRow } from "./issue-row";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import type { IssueStatus, IssueType } from "@/types";

interface IssueListProps {
  initialFilter?: Partial<FilterState>;
}

export function IssueList({ initialFilter }: IssueListProps) {
  const role = useRole();
  const [filter, setFilter] = useState<FilterState>({
    type: initialFilter?.type ?? "all",
    status: initialFilter?.status ?? "all",
  });
  const [sort, setSort] = useState<"newest" | "oldest">("newest");

  // We fetch all and filter client-side so chips feel instant; the API also
  // supports server-side ?type=&status= if you'd rather pass `filter` through.
  const issuesQ = useIssues();
  const usersQ = useUsers({ enabled: role === "maintainer" });
  const usersById = useMemo(
    () => Object.fromEntries((usersQ.data ?? []).map((u) => [u.id, u])),
    [usersQ.data],
  );

  const filtered = useMemo(() => {
    let out = [...(issuesQ.data ?? [])];
    if (filter.type !== "all")
      out = out.filter((i) => i.type === (filter.type as IssueType));
    if (filter.status !== "all")
      out = out.filter((i) => i.status === (filter.status as IssueStatus));
    out.sort((a, b) => +new Date(b.created_at) - +new Date(a.created_at));
    if (sort === "oldest") out.reverse();
    return out;
  }, [issuesQ.data, filter, sort]);

  return (
    <div className="grid gap-3">
      <FilterBar
        value={filter}
        onChange={setFilter}
        sort={sort}
        onSort={setSort}
        count={filtered.length}
      />

      {issuesQ.isLoading ? (
        <div className="grid gap-2">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="grid gap-2 rounded-[10px] border border-ink-6 bg-surface p-4"
            >
              <Skeleton className="h-3 w-3/5" />
              <Skeleton className="h-2.5 w-2/5" />
            </div>
          ))}
        </div>
      ) : issuesQ.isError ? (
        <ErrorPanel onRetry={() => issuesQ.refetch()} />
      ) : filtered.length === 0 ? (
        <EmptyPanel onClear={() => setFilter({ type: "all", status: "all" })} />
      ) : (
        <div className="grid gap-2">
          {filtered.map((i) => (
            <IssueRow
              key={i.id}
              issue={i}
              reporter={usersById[i.reporter_id] ?? i.reporter}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function EmptyPanel({ onClear }: { onClear: () => void }) {
  return (
    <div className="grid justify-items-center gap-3.5 rounded-[10px] border border-dashed border-ink-6 bg-surface px-6 py-12 text-center">
      <Image
        src="/pulse-wave.svg"
        alt=""
        width={220}
        height={55}
        className="opacity-85"
      />
      <h3 className="text-[16px] font-semibold">
        No issues match these filters.
      </h3>
      <p className="max-w-[420px] text-[13px] text-ink-4">
        Clear the filters to see everything, or change Type and Status.
      </p>
      <Button variant="secondary" onClick={onClear}>
        Clear filters
      </Button>
    </div>
  );
}

function ErrorPanel({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="grid justify-items-center gap-3 rounded-[10px] border border-dashed border-bug/30 bg-bug-tint/40 px-6 py-12 text-center">
      <h3 className="text-[16px] font-semibold text-bug-deep">
        Couldn&apos;t load issues.
      </h3>
      <p className="max-w-[420px] text-[13px] text-ink-4">
        The API didn&apos;t respond. Check your connection or try again.
      </p>
      <Button variant="secondary" onClick={onRetry}>
        Retry
      </Button>
    </div>
  );
}
