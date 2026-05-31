"use client";

import { Card } from "@/components/ui/Card";
import { Issue } from "@/types";
import { Calendar, User } from "lucide-react";
import Link from "next/link";
import { ROUTES } from "@/lib/constants/routes";
import { IssueStatusBadge } from "./IssueStatusBadge";
import { IssueTypeBadge } from "./IssueTypeBadge";

type Props = { issue: Issue };

export function IssueCard({ issue }: Props) {
  const date = new Date(issue.created_at).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <Link href={ROUTES.ISSUE_DETAIL(issue.id)}>
      <Card hover className="group">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <IssueTypeBadge type={issue.type} />
          <IssueStatusBadge status={issue.status} />
          <span className="ml-auto font-mono text-xs text-[var(--fg-4)]">
            DP-{issue.id}
          </span>
        </div>

        <h3 className="mb-2 line-clamp-2 text-sm font-semibold text-[var(--fg-1)] group-hover:text-[var(--pulse-deep)]">
          {issue.title}
        </h3>

        <p className="mb-4 line-clamp-2 text-xs text-[var(--fg-3)]">
          {issue.description}
        </p>

        <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--fg-4)]">
          <span className="flex items-center gap-1">
            <User className="h-3.5 w-3.5" />
            {issue.reporter?.name || `User #${issue.reporter_id}`}
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            {date}
          </span>
        </div>
      </Card>
    </Link>
  );
}
