import Image from "next/image";
import Link from "next/link";

export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-paper">
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage: "url(/dotted-grid.svg)",
          backgroundSize: "240px 240px",
        }}
      />
      <div className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-pulse-tint blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-6 h-72 w-72 rounded-full bg-feature-tint blur-3xl" />

      <div className="relative mx-auto grid min-h-screen w-full max-w-6xl place-items-center px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid w-full max-w-5xl overflow-hidden rounded-2xl border border-ink-6 bg-surface shadow-(--shadow-3) lg:grid-cols-[1.05fr_1fr]">
          <aside className="relative hidden border-r border-ink-6 bg-surface-sunk p-10 lg:grid">
            <div className="grid content-between gap-10">
              <div className="grid gap-6">
                <Link
                  href="/"
                  className="inline-flex w-fit items-center gap-3 rounded-lg border border-ink-6 bg-surface px-3 py-2"
                >
                  <Image src="/logo-mark.svg" alt="" width={24} height={24} />
                  <span className="text-[14px] font-semibold tracking-tight text-ink-1">
                    DevPulse
                  </span>
                </Link>
                <div className="grid gap-2">
                  <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-4">
                    Engineering Operations
                  </p>
                  <h2 className="max-w-[28ch] text-[28px] font-semibold leading-[1.2] tracking-[-0.02em] text-ink-1">
                    Structured issue tracking for high-performing product teams.
                  </h2>
                  <p className="max-w-[38ch] text-[14px] leading-relaxed text-ink-3">
                    Centralize bugs, feature work, ownership, and release
                    signals in a single operational surface.
                  </p>
                </div>
              </div>

              <div className="grid gap-3">
                <div className="grid grid-cols-3 gap-2.5">
                  <Metric label="Teams" value="80+" />
                  <Metric label="Uptime" value="99.9%" />
                  <Metric label="Response" value="&lt;2m" />
                </div>
                <p className="text-[12px] text-ink-4">
                  SOC 2-ready workflows, role-based access, and auditable issue
                  history.
                </p>
              </div>
            </div>
          </aside>

          <section className="grid p-6 sm:p-8 lg:p-10">
            <div className="mb-6 flex items-center justify-between lg:hidden">
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-lg border border-ink-6 bg-surface px-3 py-2"
              >
                <Image src="/logo-mark.svg" alt="" width={22} height={22} />
                <span className="text-[13px] font-semibold tracking-tight">
                  DevPulse
                </span>
              </Link>
              <span className="rounded-full border border-ink-6 bg-surface-sunk px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-ink-4">
                Secure
              </span>
            </div>

            <header className="mb-6 grid gap-1.5">
              <h1 className="text-[28px] font-semibold leading-tight tracking-[-0.02em] text-ink-1">
                {title}
              </h1>
              {subtitle && <p className="text-[14px] text-ink-3">{subtitle}</p>}
            </header>

            {children}

            {footer && (
              <div className="mt-5 border-t border-ink-6 pt-4 text-center text-[13px] text-ink-4">
                {footer}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-ink-6 bg-surface px-3 py-2.5">
      <div className="text-[15px] font-semibold text-ink-1">{value}</div>
      <div className="text-[11px] uppercase tracking-wider text-ink-4">
        {label}
      </div>
    </div>
  );
}
