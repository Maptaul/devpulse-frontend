"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { TypeBadge, StatusBadge, IdBadge } from "./badges";
import { UserAvatar } from "@/components/user-avatar";
import { timeAgo } from "@/lib/utils";
import type { Issue, User } from "@/types";

interface IssueRowProps {
  issue: Issue;
  reporter?: Pick<User, "id" | "name"> | null;
}

export function IssueRow({ issue, reporter }: IssueRowProps) {
  return (
    <Link
      href={`/issues/${issue.id}`}
      className="grid grid-cols-[auto_1fr_auto_auto] items-center gap-3.5 rounded-[10px] border border-ink-6 bg-surface px-4 py-3.5 transition-[box-shadow,border-color] hover:border-ink-5 hover:shadow-[var(--shadow-2)] sm:grid-cols-[auto_1fr_auto_auto_auto]"
    >
      <TypeBadge type={issue.type} />
      <div className="min-w-0">
        <div className="truncate text-[14px] font-medium text-ink-1">{issue.title}</div>
        <div className="mt-1 flex items-center gap-2 text-[12px] text-ink-4">
          <IdBadge id={issue.id} />
          <span aria-hidden>·</span>
          <span className="inline-flex items-center gap-1.5">
            <UserAvatar user={reporter} size={20} />
            <span className="hidden sm:inline">{reporter?.name ?? "Unknown"}</span>
          </span>
          <span aria-hidden>·</span>
          <span>{timeAgo(issue.updated_at)}</span>
        </div>
      </div>
      <StatusBadge status={issue.status} />
      <div className="hidden w-[70px] text-right font-mono text-[12px] text-ink-4 sm:block">
        {timeAgo(issue.created_at)}
      </div>
      <ChevronRight className="size-4 text-ink-5" />
    </Link>
  );
}
