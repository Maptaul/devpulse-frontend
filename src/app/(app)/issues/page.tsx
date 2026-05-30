"use client";

import { useRouter } from "next/navigation";
import { Plus, Download } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { IssueList } from "@/components/issues/issue-list";

export default function IssuesPage() {
  const router = useRouter();
  return (
    <>
      <header className="flex flex-wrap items-end justify-between gap-4 px-6 pb-4.5 pb-[18px] pt-6">
        <div className="grid gap-1">
          <span className="text-[11px] font-medium uppercase tracking-wider text-ink-4">Workspace</span>
          <h1 className="text-[22px] font-semibold tracking-[-0.015em]">All issues</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary"><Download /> Export</Button>
          <Button onClick={() => router.push("/issues/new")}><Plus /> Create issue</Button>
        </div>
      </header>
      <div className="px-6 pb-8">
        <IssueList />
      </div>
    </>
  );
}
