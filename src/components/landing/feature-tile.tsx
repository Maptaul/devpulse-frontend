import type { LucideIcon } from "lucide-react";

export function FeatureTile({
  icon: Icon,
  title,
  body,
}: {
  icon: LucideIcon;
  title: string;
  body: string;
}) {
  return (
    <div className="grid gap-2 rounded-xl border border-ink-6 bg-surface p-5.5 p-[22px] transition-[transform,box-shadow,border-color] hover:-translate-y-0.5 hover:border-ink-5 hover:shadow-[var(--shadow-2)]">
      <div className="mb-1 grid size-9 place-items-center rounded-lg bg-pulse-tint text-pulse-deep">
        <Icon className="size-[18px]" />
      </div>
      <div className="text-[15px] font-semibold">{title}</div>
      <p className="text-[13px] leading-relaxed text-ink-4">{body}</p>
    </div>
  );
}

export function MetricStrip() {
  const items = [
    { value: "42k+", label: "issues tracked" },
    { value: "2.4d", label: "median close time" },
    { value: "99.97%", label: "API uptime" },
    { value: "240ms", label: "p95 list load" },
  ];
  return (
    <div className="grid grid-cols-2 overflow-hidden rounded-xl border border-ink-6 bg-surface md:grid-cols-4">
      {items.map((it, i) => (
        <div
          key={i}
          className="grid gap-1 border-ink-6 px-5.5 px-[22px] py-5 [&:not(:last-child)]:border-r max-md:[&:nth-child(-n+2)]:border-b max-md:[&:nth-child(2)]:border-r-0"
        >
          <div className="text-[28px] font-semibold tracking-[-0.02em] tabular-nums">{it.value}</div>
          <div className="text-[12px] text-ink-4">{it.label}</div>
        </div>
      ))}
    </div>
  );
}

export function CodePanel() {
  return (
    <div className="overflow-auto rounded-xl border border-pulse/20 bg-ink-1 p-4 font-mono text-[12.5px] leading-relaxed text-paper shadow-[var(--shadow-3)]">
      <div className="mb-2.5 flex items-center gap-2 border-b border-white/10 pb-2 text-[11px] text-paper/50">
        <span className="size-2.5 rounded-full bg-[#FF6058]" />
        <span className="size-2.5 rounded-full bg-[#FFBD2E]" />
        <span className="size-2.5 rounded-full bg-[#28C940]" />
        <span className="ml-2">devpulse-api.ts</span>
      </div>
      <pre className="whitespace-pre text-paper/90">
{`const { data } = await api.post(
  "/api/issues",
  { title, description, type: "bug" }
);

// ↳ DP-1042 created · status: open`}
      </pre>
    </div>
  );
}
