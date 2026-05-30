"use client";

import { UserAvatar } from "@/components/user-avatar";
import type { Issue, User } from "@/types";

/**
 * Computes per-reporter velocity from the live issues list:
 * opened count, resolved count, and share of total opened.
 */
export function TeamVelocity({ issues, users }: { issues: Issue[]; users: User[] }) {
  const rows = users
    .map((u) => {
      const opened = issues.filter((i) => i.reporter_id === u.id).length;
      const closed = issues.filter((i) => i.reporter_id === u.id && i.status === "resolved").length;
      return { user: u, opened, closed };
    })
    .filter((r) => r.opened > 0)
    .sort((a, b) => b.closed - a.closed || b.opened - a.opened)
    .slice(0, 6);

  const totalOpened = rows.reduce((s, r) => s + r.opened, 0) || 1;

  if (!rows.length) {
    return <p className="py-6 text-center text-[13px] text-ink-4">No activity yet.</p>;
  }

  return (
    <div>
      <div className="grid grid-cols-[1fr_56px_56px_100px] gap-3 border-b border-ink-6 pb-2.5 pt-1.5 text-[10px] font-medium uppercase tracking-wider text-ink-4">
        <span>Member</span>
        <span>Opened</span>
        <span>Closed</span>
        <span>Share</span>
      </div>
      {rows.map((r) => {
        const share = Math.round((r.opened / totalOpened) * 100);
        return (
          <div key={r.user.id} className="grid grid-cols-[1fr_56px_56px_100px] items-center gap-3 border-b border-ink-7 py-2.5 last:border-0">
            <div className="flex min-w-0 items-center gap-2.5">
              <UserAvatar user={r.user} size={24} />
              <span className="truncate text-[13px] font-medium">{r.user.name}</span>
            </div>
            <span className="font-mono text-[13px] tabular-nums">{r.opened}</span>
            <span className="font-mono text-[13px] tabular-nums">{r.closed}</span>
            <div className="flex items-center gap-2">
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink-7">
                <div className="h-full rounded-full bg-pulse" style={{ width: `${share}%` }} />
              </div>
              <span className="font-mono text-[11px] text-ink-4">{share}%</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
