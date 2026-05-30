"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { IssueForm } from "@/components/issues/issue-form";
import { Skeleton } from "@/components/ui/Skeleton";
import { useIssue } from "@/features/issues/issues.queries";

export default function EditIssuePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const issueId = Number(id);
  const { data: issue, isLoading } = useIssue(issueId);

  return (
    <>
      <header className="px-6 pb-4 pt-6">
        <button
          onClick={() => router.push(`/issues/${id}`)}
          className="mb-1.5 inline-flex items-center gap-1.5 text-[12px] text-ink-4 hover:text-ink-1"
        >
          <ArrowLeft className="size-3.5" /> Back to DP-{id}
        </button>
        <span className="block text-[11px] font-medium uppercase tracking-wider text-ink-4">
          Editing
        </span>
        <h1 className="truncate text-[22px] font-semibold tracking-[-0.015em]">
          {issue?.title ?? "…"}
        </h1>
      </header>
      {isLoading || !issue ? (
        <div className="mx-auto max-w-[720px] px-6 pb-8">
          <Skeleton className="h-72 w-full rounded-[10px]" />
        </div>
      ) : (
        <IssueForm mode="edit" issue={issue} />
      )}
    </>
  );
}
