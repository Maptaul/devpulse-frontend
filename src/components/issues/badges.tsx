import { Bug, Sparkles, CheckCircle2, LoaderCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import type { IssueStatus, IssueType, Role } from "@/types";

const TYPE_META: Record<IssueType, { className: string; label: string; Icon: typeof Bug }> = {
  bug:             { className: "bg-bug-tint text-bug-deep border-bug/20",         label: "bug",     Icon: Bug },
  feature_request: { className: "bg-feature-tint text-feature-deep border-feature/20", label: "feature", Icon: Sparkles },
};

const STATUS_META: Record<IssueStatus, { className: string; label: string; dot: string }> = {
  open:        { className: "bg-ink-8 text-ink-3 border-ink-6",                  label: "open",        dot: "bg-ink-4" },
  in_progress: { className: "bg-progress-tint text-progress-deep border-progress/25", label: "in progress", dot: "bg-progress" },
  resolved:    { className: "bg-resolved-tint text-resolved-deep border-resolved/20", label: "resolved",    dot: "bg-resolved" },
};

const badgeBase =
  "inline-flex items-center gap-1.5 h-[22px] px-2 rounded-full text-[11px] font-medium leading-none border";

export function TypeBadge({ type }: { type: IssueType }) {
  const meta = TYPE_META[type];
  return (
    <span className={cn(badgeBase, meta.className)}>
      <meta.Icon className="size-3" />
      {meta.label}
    </span>
  );
}

export function StatusBadge({ status }: { status: IssueStatus }) {
  const meta = STATUS_META[status];
  return (
    <span className={cn(badgeBase, meta.className)}>
      <span className={cn("size-1.5 rounded-full", meta.dot)} />
      {meta.label}
    </span>
  );
}

export function RoleBadge({ role }: { role: Role }) {
  if (role === "maintainer") {
    return (
      <span className={cn(badgeBase, "bg-ink-1 text-paper border-ink-1")}>maintainer</span>
    );
  }
  return <span className={cn(badgeBase, "bg-ink-8 text-ink-3 border-ink-6")}>contributor</span>;
}

export function IdBadge({ id }: { id: number }) {
  return <span className="font-mono text-[11px] text-ink-4">DP-{id}</span>;
}

export function ResolvedIcon() {
  return <CheckCircle2 className="size-4 text-resolved" />;
}
export function ProgressIcon() {
  return <LoaderCircle className="size-4 text-progress" />;
}
