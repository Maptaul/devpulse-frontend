"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { IssueForm } from "@/components/issues/issue-form";

export default function NewIssuePage() {
  const router = useRouter();
  return (
    <>
      <header className="px-6 pb-4 pt-6">
        <button onClick={() => router.push("/issues")} className="mb-1.5 inline-flex items-center gap-1.5 text-[12px] text-ink-4 hover:text-ink-1">
          <ArrowLeft className="size-3.5" /> Back to issues
        </button>
        <span className="block text-[11px] font-medium uppercase tracking-wider text-ink-4">New</span>
        <h1 className="text-[22px] font-semibold tracking-[-0.015em]">Create issue</h1>
      </header>
      <IssueForm mode="create" />
    </>
  );
}
