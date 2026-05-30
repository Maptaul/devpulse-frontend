"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { UserAvatar } from "@/components/user-avatar";
import { RoleBadge } from "@/components/issues/badges";
import { useUser, useAuthStore } from "@/features/auth/auth.store";

export default function ProfilePage() {
  const router = useRouter();
  const user = useUser();
  const clearSession = useAuthStore((s) => s.clearSession);

  const signOut = () => {
    clearSession();
    router.push("/auth/login");
  };

  if (!user) return null;

  const row = (label: string, value: React.ReactNode) => (
    <div className="flex items-center justify-between border-b border-ink-6 py-3 text-[13px] last:border-0">
      <span className="text-ink-4">{label}</span>
      <span>{value}</span>
    </div>
  );

  return (
    <>
      <header className="px-6 pb-4.5 pb-[18px] pt-6">
        <span className="block text-[11px] font-medium uppercase tracking-wider text-ink-4">You</span>
        <h1 className="text-[22px] font-semibold tracking-[-0.015em]">Profile</h1>
      </header>

      <div className="mx-auto grid w-full max-w-[1080px] gap-6 px-6 pb-8 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div className="rounded-[10px] border border-ink-6 bg-surface p-6 shadow-[var(--shadow-1)]">
          <div className="mb-5 flex items-center gap-4">
            <UserAvatar user={user} size={64} ring />
            <div>
              <h2 className="text-[20px] font-semibold">{user.name}</h2>
              <div className="mt-0.5 text-[13px] text-ink-4">{user.email}</div>
              <div className="mt-2"><RoleBadge role={user.role} /></div>
            </div>
          </div>
          <h3 className="mb-1.5 text-[14px] font-semibold">Account</h3>
          {row("User ID", <span className="font-mono">id-{user.id}</span>)}
          {row("Email", user.email)}
          {row("Role", <RoleBadge role={user.role} />)}
          {row("Session", <span className="font-mono text-resolved">active</span>)}
        </div>

        <div className="h-fit rounded-[10px] border border-ink-6 bg-surface p-6 shadow-[var(--shadow-1)]">
          <h3 className="mb-3 text-[14px] font-semibold">Session</h3>
          <p className="mb-3.5 text-[13px] leading-relaxed text-ink-4">
            Access token is held in memory. Refresh token lives in an httpOnly cookie set by the API.
          </p>
          <Button variant="secondary" onClick={signOut} className="w-full"><LogOut /> Sign out</Button>
        </div>
      </div>
    </>
  );
}
