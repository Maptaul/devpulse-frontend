import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="grid min-h-screen place-items-center bg-paper px-6 text-center">
      <div className="grid justify-items-center gap-2">
        <div className="font-mono text-[13px] uppercase tracking-wider text-ink-4">404</div>
        <h1 className="mt-1.5 text-[28px] font-semibold">We can&apos;t find that page.</h1>
        <p className="max-w-[460px] text-[14px] text-ink-4">
          The link might be stale or the issue may have been deleted.
        </p>
        <Button asChild className="mt-5">
          <Link href="/dashboard">Back to dashboard</Link>
        </Button>
      </div>
    </div>
  );
}
