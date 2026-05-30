"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Bug,
  Users,
  Zap,
  Lock,
  Filter,
  Keyboard,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FeatureTile, MetricStrip, CodePanel } from "@/components/landing/feature-tile";
import { PulseDot } from "@/components/pulse-dot";
import { UserAvatar } from "@/components/user-avatar";

const Hero3D = dynamic(
  () => import("@/components/landing/hero-3d").then((m) => m.Hero3D),
  { ssr: false, loading: () => <div className="h-[460px] rounded-[14px] bg-ink-1" /> },
);

const FAKE_FACES = [
  { id: 1, name: "Maya Kapoor" },
  { id: 2, name: "Jordan Reyes" },
  { id: 3, name: "Sam Okafor" },
  { id: 4, name: "Lin Tanaka" },
];

export default function LandingPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-paper">
      {/* Top bar */}
      <header className="sticky top-0 z-50 flex h-14 items-center gap-3 border-b border-ink-6 bg-paper/85 px-5 backdrop-blur">
        <div className="flex items-center gap-2 font-semibold tracking-tight">
          <Image src="/logo-mark.svg" alt="" width={24} height={24} />
          DevPulse
        </div>
        <div className="ml-auto flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={() => router.push("/auth/login")}>Log in</Button>
          <Button size="sm" onClick={() => router.push("/auth/signup")}>Get DevPulse</Button>
        </div>
      </header>

      {/* Hero */}
      <section
        className="border-b border-ink-6 px-6 py-16"
        style={{ backgroundImage: "url(/dotted-grid.svg)", backgroundSize: "240px 240px" }}
      >
        <div className="mx-auto grid max-w-[1180px] items-center gap-14 lg:grid-cols-2">
          <div className="grid min-w-0 gap-5.5 gap-[22px]">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-pulse/20 bg-pulse-tint px-2.5 py-[5px] text-[12px] font-medium text-pulse-deep">
              <PulseDot className="size-1.5" /> Issue tracking for shipping teams
            </span>
            <h1 className="max-w-[620px] text-[56px] font-semibold leading-[1.02] tracking-[-0.025em]">
              Track the pulse of every issue.
            </h1>
            <p className="max-w-[540px] text-[17px] leading-relaxed text-ink-4">
              The issue tracker your engineers actually open. Quiet by default, fast under load, and role-aware so the right person sees the right action.
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <Button size="lg" onClick={() => router.push("/auth/signup")}>Start free <ArrowRight /></Button>
              <Button variant="secondary" size="lg" onClick={() => router.push("/auth/login")}>Sign in</Button>
              <span className="ml-1 text-[12px] text-ink-4">No card required</span>
            </div>
            <div className="flex items-center gap-3 pt-2 text-[12px] text-ink-4">
              <div className="flex">
                {FAKE_FACES.map((u, idx) => (
                  <div key={u.id} className="rounded-full border-2 border-paper" style={{ marginLeft: idx === 0 ? 0 : -8 }}>
                    <UserAvatar user={u} size={28} />
                  </div>
                ))}
              </div>
              <span><strong className="text-ink-1">2,800+ developers</strong> shipped with DevPulse this month</span>
            </div>
          </div>
          <div className="min-w-0">
            <Hero3D height={460} />
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section className="mx-auto max-w-[1180px] px-6 pt-14">
        <MetricStrip />
      </section>

      {/* Features */}
      <section className="mx-auto max-w-[1180px] px-6 py-18 py-[72px]">
        <div className="mb-8 grid gap-3">
          <span className="text-[11px] font-medium uppercase tracking-wider text-ink-4">What you get</span>
          <h2 className="max-w-[720px] text-[32px] font-semibold tracking-[-0.015em]">One tracker. Two roles. Zero ceremony.</h2>
          <p className="max-w-[640px] text-[15px] text-ink-4">Everything you need to triage and ship — nothing you don&apos;t. No firehose, no AI sidekick, no novel-length sidebar.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <FeatureTile icon={Bug} title="Report fast, find faster" body="A focused form, then filters and sort that actually help. Bug or feature, open or resolved — that's the whole vocabulary." />
          <FeatureTile icon={Users} title="Roles that match reality" body="Contributors report and update what's theirs. Maintainers triage, change status, and clean house. No ambiguous permissions." />
          <FeatureTile icon={Zap} title="Quiet by default" body="No firehose of notifications, no marketing patterns inside the product. The UI gets out of the way of the work." />
          <FeatureTile icon={Lock} title="Auth that survives reloads" body="Refresh tokens kept in httpOnly cookies. Access tokens in memory. Reload and your session is right where you left it." />
          <FeatureTile icon={Filter} title="Filter without thinking" body="Type, status, sort by newest — the controls every triage session needs and none it doesn't." />
          <FeatureTile icon={Keyboard} title="Keyboard first" body="⌘K to jump anywhere, j/k to move, c to create. The whole product is operable without the mouse." />
        </div>
      </section>

      {/* API row */}
      <section className="mx-auto max-w-[1180px] px-6 pb-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="grid gap-4">
            <span className="text-[11px] font-medium uppercase tracking-wider text-ink-4">Built on a REST API</span>
            <h2 className="text-[28px] font-semibold tracking-[-0.015em]">An API your team can actually live in.</h2>
            <p className="text-[15px] text-ink-4">Honest REST. JSON in, JSON out. Bearer tokens for protected routes, httpOnly cookies for refresh — wired the way you&apos;d wire it yourself.</p>
            <ul className="mt-2 grid gap-2.5">
              {["Predictable URL patterns, no GraphQL detours", "Role gating enforced server-side, mirrored client-side", "Refresh-once on 401 with automatic logout fallback"].map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-[14px] text-ink-3">
                  <Check className="mt-0.5 size-4 flex-none text-resolved" /> {t}
                </li>
              ))}
            </ul>
          </div>
          <CodePanel />
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-22 pb-[88px]">
        <div
          className="mx-auto grid max-w-[1180px] items-center gap-8 rounded-2xl bg-ink-1 p-10 text-paper lg:grid-cols-[minmax(0,1fr)_auto]"
          style={{ backgroundImage: "url(/pulse-wave.svg)", backgroundRepeat: "no-repeat", backgroundPosition: "right -80px bottom -20px", backgroundSize: "560px auto" }}
        >
          <div>
            <h2 className="text-[30px] font-semibold tracking-[-0.015em] text-paper">Ready to triage with intent?</h2>
            <p className="mt-2 text-[15px] text-paper/70">Sign up free. Invite your team. Close issues faster than you open them.</p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Button size="lg" onClick={() => router.push("/auth/signup")}>Get DevPulse</Button>
            <button
              className="inline-flex h-11 items-center rounded-md border border-paper/20 px-4 text-[15px] text-paper hover:bg-white/5"
              onClick={() => router.push("/auth/login")}
            >
              Sign in
            </button>
          </div>
        </div>
      </section>

      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-ink-6 px-6 py-7 text-[12px] text-ink-4">
        <div className="flex items-center gap-2">
          <Image src="/logo-mark.svg" alt="" width={18} height={18} />
          <span>© 2026 DevPulse</span>
        </div>
        <div className="flex gap-4.5 gap-[18px]">
          <span>API</span><span>Status</span><span>Privacy</span><span>Terms</span>
        </div>
      </footer>
    </div>
  );
}
