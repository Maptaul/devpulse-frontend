"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2, Shield, Lock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { UserAvatar } from "@/components/user-avatar";
import { RoleBadge } from "@/components/issues/badges";
import { Skeleton } from "@/components/ui/Skeleton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useUser } from "@/features/auth/auth.store";
import { useUsers, useDeleteUser } from "@/features/users/users.queries";
import type { User } from "@/types";

export default function AdminUsersPage() {
  const router = useRouter();
  const me = useUser();
  const { data: users, isLoading } = useUsers();
  const del = useDeleteUser();
  const [target, setTarget] = useState<User | null>(null);

  // Client-side role guard (server enforces too).
  useEffect(() => {
    if (me && me.role !== "maintainer") router.replace("/unauthorized");
  }, [me, router]);

  if (me && me.role !== "maintainer") return null;

  return (
    <>
      <header className="flex flex-wrap items-end justify-between gap-4 px-6 pb-4.5 pb-[18px] pt-6">
        <div className="grid gap-1">
          <span className="text-[11px] font-medium uppercase tracking-wider text-ink-4">
            Admin · maintainer-only
          </span>
          <h1 className="text-[22px] font-semibold tracking-[-0.015em]">
            Users
          </h1>
        </div>
        <Button variant="secondary">
          <Plus /> Invite user
        </Button>
      </header>

      <div className="px-6 pb-8">
        <div className="overflow-hidden rounded-[10px] border border-ink-6 bg-surface shadow-[var(--shadow-1)]">
          <div className="grid grid-cols-[1fr_220px_140px_80px] gap-3.5 border-b border-ink-6 bg-surface-sunk px-4.5 px-[18px] py-3 text-[11px] font-medium uppercase tracking-wider text-ink-4 max-md:grid-cols-[1fr_140px_80px]">
            <span>User</span>
            <span className="max-md:hidden">Email</span>
            <span>Role</span>
            <span />
          </div>

          {isLoading
            ? [0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="border-b border-ink-6 px-4.5 px-[18px] py-3.5 last:border-0"
                >
                  <Skeleton className="h-8 w-1/2" />
                </div>
              ))
            : (users ?? []).map((u, idx, arr) => (
                <div
                  key={u.id}
                  className="grid grid-cols-[1fr_220px_140px_80px] items-center gap-3.5 px-4.5 px-[18px] py-3.5 text-[13px] max-md:grid-cols-[1fr_140px_80px]"
                  style={{
                    borderBottom:
                      idx === arr.length - 1
                        ? "none"
                        : "1px solid var(--color-ink-6)",
                  }}
                >
                  <div className="flex items-center gap-2.5">
                    <UserAvatar user={u} size={28} />
                    <div>
                      <div className="font-medium">
                        {u.name}
                        {u.id === me?.id && (
                          <span className="ml-2 inline-flex items-center rounded-full border border-pulse/20 bg-pulse-tint px-2 py-0.5 text-[10px] uppercase tracking-wider text-pulse-deep">
                            you
                          </span>
                        )}
                      </div>
                      <div className="font-mono text-[11px] text-ink-4 md:hidden">
                        {u.email}
                      </div>
                    </div>
                  </div>
                  <div className="font-mono text-[12px] text-ink-3 max-md:hidden">
                    {u.email}
                  </div>
                  <div>
                    <RoleBadge role={u.role} />
                  </div>
                  <div className="flex justify-end gap-1">
                    <button
                      aria-label="Toggle role"
                      className="grid size-8 place-items-center rounded-md text-ink-4 hover:bg-ink-8 hover:text-ink-1"
                    >
                      <Shield className="size-4" />
                    </button>
                    <button
                      aria-label="Delete user"
                      onClick={() => setTarget(u)}
                      className="grid size-8 place-items-center rounded-md text-ink-4 hover:bg-bug-tint hover:text-bug"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                </div>
              ))}
        </div>
      </div>

      <Dialog open={!!target} onOpenChange={(o) => !o && setTarget(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete {target?.name}?</DialogTitle>
            <DialogDescription>
              They&apos;ll lose access immediately. Their reported issues
              remain.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setTarget(null)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              loading={del.isPending}
              onClick={async () => {
                if (target) await del.mutateAsync(target.id);
                setTarget(null);
              }}
            >
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
