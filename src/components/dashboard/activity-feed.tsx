"use client";

import { TypeBadge, StatusBadge } from "@/components/issues/badges";
import { UserAvatar } from "@/components/user-avatar";
import { timeAgo } from "@/lib/utils";
import type { Issue, User } from "@/types";

/**
 * Derives a recent-activity feed from the live issues list. Each issue produces
 * an "opened" event, and resolved issues add a "resolved" event. Sorted by time.
 */
export function ActivityFeed({ issues, usersById }: { issues: Issue[]; usersById: Record<number, User> }) {
  const events = issues
    .flatMap((i) => {
      const reporter = usersById[i.reporter_id];
      const base = [{
        user: reporter,
        text: `opened DP-${i.id} — ${i.title}`,
        time: i.created_at,
        badge: <TypeBadge type={i.type} />,
      }];
      if (i.status !== "open" && i.updated_at !== i.created_at) {
        base.push({
          user: reporter,
          text: `moved DP-${i.id} to ${i.status.replace("_", " ")}`,
          time: i.updated_at,
          badge: <StatusBadge status={i.status} />,
        });
      }
      return base;
    })
    .sort((a, b) => +new Date(b.time) - +new Date(a.time))
    .slice(0, 6);

  if (!events.length) {
    return <p className="py-6 text-center text-[13px] text-ink-4">No recent activity.</p>;
  }

  return (
    <div>
      {events.map((e, i) => (
        <div key={i} className="flex items-start gap-2.5 border-b border-ink-7 py-2.5 last:border-0">
          <UserAvatar user={e.user} size={26} />
          <div className="min-w-0 flex-1">
            <div className="text-[13px] leading-snug text-ink-1">
              <strong className="font-medium">{e.user?.name ?? "Someone"}</strong> {e.text}
            </div>
            <div className="mt-0.5 font-mono text-[11px] text-ink-4">{timeAgo(e.time)}</div>
          </div>
          {e.badge}
        </div>
      ))}
    </div>
  );
}
