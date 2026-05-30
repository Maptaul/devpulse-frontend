import { Zap } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg)]">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--pulse)]">
              <Zap className="h-3.5 w-3.5 text-white" />
            </div>
            <span className="text-sm font-semibold text-[var(--fg-1)]">
              DevPulse
            </span>
          </div>
          <p className="text-xs text-[var(--fg-3)]">
            &copy; {new Date().getFullYear()} DevPulse. Issue tracking for
            developer teams.
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="/issues"
              className="text-xs text-[var(--fg-3)] hover:text-[var(--fg-1)]"
            >
              Issues
            </Link>
            <Link
              href="/auth/login"
              className="text-xs text-[var(--fg-3)] hover:text-[var(--fg-1)]"
            >
              Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
