"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { IssueDetail } from "@/components/issues/issue-detail";
import { Skeleton } from "@/components/ui/Skeleton";
import { Button } from "@/components/ui/Button";
import { useIssue } from "@/features/issues/issues.queries";

export default function IssueDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const issueId = Number(id);
  const { data: issue, isLoading, isError } = useIssue(issueId);

  return (
    <>
      <div className="px-6 pb-1 pt-5">
        <button
          onClick={() => router.push("/issues")}
          className="inline-flex items-center gap-1.5 text-[12px] text-ink-4 hover:text-ink-1"
        >
          <ArrowLeft className="size-3.5" /> Back to issues
        </button>
      </div>

      {isLoading ? (
        <div className="grid gap-6 px-6 pb-8 lg:grid-cols-[minmax(0,1fr)_260px]">
          <div className="grid gap-4 rounded-[10px] border border-ink-6 bg-surface p-6">
            <Skeleton className="h-5 w-24" />
            <Skeleton className="h-7 w-3/4" />
            <Skeleton className="h-24 w-full" />
          </div>
          <Skeleton className="h-64 w-full rounded-[10px]" />
        </div>
      ) : isError || !issue ? (
        <div className="grid place-items-center gap-3 px-6 py-20 text-center">
          <h1 className="text-[22px] font-semibold">
            We can&apos;t find that issue.
          </h1>
          <p className="text-[14px] text-ink-4">
            It may have been deleted, or the link is stale.
          </p>
          <Button onClick={() => router.push("/issues")}>Back to issues</Button>
        </div>
      ) : (
        <IssueDetail issue={issue} reporter={issue.reporter} />
      )}
    </>
  );
}
