"use client";

import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function UnauthorizedPage() {
  const router = useRouter();
  return (
    <div className="grid min-h-screen place-items-center bg-paper px-6 text-center">
      <div className="grid justify-items-center gap-2">
        <div className="mb-3 grid size-16 place-items-center rounded-2xl bg-bug-tint text-bug">
          <Lock className="size-7" />
        </div>
        <h1 className="text-[28px] font-semibold">You don&apos;t have access to this.</h1>
        <p className="max-w-[480px] text-[14px] text-ink-4">
          This page is maintainer-only. Ask a maintainer on your team if you think this is a mistake.
        </p>
        <div className="mt-5 flex gap-2.5">
          <Button onClick={() => router.push("/dashboard")}>Back to dashboard</Button>
          <Button variant="secondary" onClick={() => router.push("/issues")}>View issues</Button>
        </div>
      </div>
    </div>
  );
}
