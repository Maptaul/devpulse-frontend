"use client";

import { useRouter } from "next/navigation";
import { Pencil, Trash2, CircleDot } from "lucide-react";
import { TypeBadge, StatusBadge, IdBadge } from "./badges";
import { UserAvatar } from "@/components/user-avatar";
import { Button } from "@/components/ui/Button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/Select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useState } from "react";
import { useUser } from "@/features/auth/auth.store";
import {
  useUpdateIssue,
  useDeleteIssue,
} from "@/features/issues/issues.queries";
import { timeAgo } from "@/lib/utils";
import type { Issue, IssueStatus, User } from "@/types";

interface IssueDetailProps {
  issue: Issue;
  reporter?: Pick<User, "id" | "name" | "email"> | null;
}

export function IssueDetail({ issue, reporter }: IssueDetailProps) {
  const router = useRouter();
  const user = useUser();
  const update = useUpdateIssue(issue.id);
  const del = useDeleteIssue();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const isMaintainer = user?.role === "maintainer";
  const isOwnerOpen = issue.reporter_id === user?.id && issue.status === "open";
  const canEdit = isMaintainer || isOwnerOpen;
  const canDelete = isMaintainer;

  const onDelete = async () => {
    await del.mutateAsync(issue.id);
    setConfirmOpen(false);
    router.push("/issues");
  };

  return (
    <div className="grid gap-6 px-6 pb-8 lg:grid-cols-[minmax(0,1fr)_260px]">
      {/* Main card */}
      <div className="rounded-[10px] border border-ink-6 bg-surface shadow-[var(--shadow-1)]">
        <div className="grid gap-2.5 border-b border-ink-6 px-6 py-5">
          <div className="flex flex-wrap items-center gap-2">
            <IdBadge id={issue.id} />
            <TypeBadge type={issue.type} />
            <StatusBadge status={issue.status} />
            <div className="ml-auto flex gap-1.5">
              <Button
                variant="secondary"
                size="sm"
                disabled={!canEdit}
                onClick={() => router.push(`/issues/${issue.id}/edit`)}
              >
                <Pencil /> Edit
              </Button>
              <Button
                variant={canDelete ? "destructive" : "secondary"}
                size="sm"
                disabled={!canDelete}
                onClick={() => setConfirmOpen(true)}
              >
                <Trash2 /> Delete
              </Button>
            </div>
          </div>
          <h1 className="text-[22px] font-semibold leading-tight tracking-[-0.015em]">
            {issue.title}
          </h1>
        </div>
        <div className="px-6 py-5 text-[14px] leading-relaxed text-ink-3">
          <p className="whitespace-pre-wrap">{issue.description}</p>
          <div className="mt-6 border-t border-ink-6 pt-4">
            <div className="mb-2 text-[10px] font-medium uppercase tracking-wider text-ink-4">
              Activity
            </div>
            <div className="grid gap-2.5 text-[13px]">
              <div className="flex items-center gap-2.5">
                <UserAvatar user={reporter} size={22} />
                <span>
                  <strong className="font-medium text-ink-1">
                    {reporter?.name}
                  </strong>{" "}
                  opened this issue · {timeAgo(issue.created_at)}
                </span>
              </div>
              {issue.updated_at !== issue.created_at && (
                <div className="flex items-center gap-2.5 text-ink-4">
                  <span className="grid size-[22px] place-items-center">
                    <CircleDot className="size-3.5" />
                  </span>
                  <span>
                    Status is{" "}
                    <strong className="font-medium text-ink-1">
                      {issue.status.replace("_", " ")}
                    </strong>{" "}
                    · updated {timeAgo(issue.updated_at)}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Meta sidebar */}
      <div className="grid h-fit gap-3.5 rounded-[10px] border border-ink-6 bg-surface p-4.5 p-[18px] shadow-[var(--shadow-1)]">
        <Meta label="Status">
          {isMaintainer ? (
            <Select
              value={issue.status}
              onValueChange={(v) => update.mutate({ status: v as IssueStatus })}
            >
              <SelectTrigger className="h-9 w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="open">Open</SelectItem>
                <SelectItem value="in_progress">In progress</SelectItem>
                <SelectItem value="resolved">Resolved</SelectItem>
              </SelectContent>
            </Select>
          ) : (
            <StatusBadge status={issue.status} />
          )}
        </Meta>
        <Meta label="Type">
          <TypeBadge type={issue.type} />
        </Meta>
        <Meta label="Reporter">
          <span className="inline-flex items-center gap-1.5 text-[13px] text-ink-3">
            <UserAvatar user={reporter} size={20} />
            {reporter?.name}
          </span>
        </Meta>
        <Meta label="Created">
          <span className="font-mono text-[13px] text-ink-3">
            {timeAgo(issue.created_at)}
          </span>
        </Meta>
        <Meta label="Updated">
          <span className="font-mono text-[13px] text-ink-3">
            {timeAgo(issue.updated_at)}
          </span>
        </Meta>
        {!canEdit && (
          <div className="rounded-md bg-surface-sunk p-2.5 text-[12px] leading-snug text-ink-4">
            <strong className="text-ink-1">Read-only.</strong> You can edit your
            own issues only while they&apos;re open.
          </div>
        )}
      </div>

      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete this issue?</DialogTitle>
            <DialogDescription>
              Reporters and activity history won&apos;t be recoverable.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setConfirmOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              loading={del.isPending}
              onClick={onDelete}
            >
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Meta({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-1">
      <div className="text-[10px] font-medium uppercase tracking-wider text-ink-4">
        {label}
      </div>
      {children}
    </div>
  );
}
