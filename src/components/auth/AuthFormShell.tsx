import { Zap } from "lucide-react";
import Link from "next/link";

type Props = {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
};

export function AuthFormShell({ title, subtitle, children, footer }: Props) {
  return (
    <div
      className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-12"
      style={{
        backgroundImage: "url('/assets/dotted-grid.svg')",
        backgroundSize: "240px 240px",
      }}
    >
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link
            href="/"
            className="mb-6 inline-flex items-center justify-center gap-2"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--pulse)] shadow-[var(--shadow-2)]">
              <Zap className="h-5 w-5 text-white" />
            </div>
          </Link>
          <h1 className="text-2xl font-semibold text-[var(--fg-1)]">{title}</h1>
          <p className="mt-1.5 text-sm text-[var(--fg-3)]">{subtitle}</p>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 shadow-[var(--shadow-2)]">
          {children}
        </div>

        {footer && (
          <div className="mt-6 text-center text-sm text-[var(--fg-3)]">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
