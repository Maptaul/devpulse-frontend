"use client";

import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  CircleDot,
  User as UserIcon,
  Shield,
  Plus,
  ArrowUpRight,
} from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { TypeBadge } from "@/components/issues/badges";
import { UserAvatar } from "@/components/user-avatar";
import { RoleBadge } from "@/components/issues/badges";
import { useIssues } from "@/features/issues/issues.queries";
import { useUsers } from "@/features/users/users.queries";
import { useRole } from "@/features/auth/auth.store";

export function CommandPalette({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const role = useRole();
  const issues = useIssues().data ?? [];
  const users = useUsers({ enabled: role === "maintainer" && open }).data ?? [];

  const go = (href: string) => {
    router.push(href);
    onClose();
  };

  return (
    <CommandDialog open={open} onOpenChange={(o) => !o && onClose()}>
      <CommandInput placeholder="Search issues, jump to a page…" />
      <CommandList>
        <CommandEmpty>No results. Try an issue ID like DP-1042.</CommandEmpty>

        <CommandGroup heading="Actions">
          <CommandItem onSelect={() => go("/dashboard")}>
            <LayoutDashboard className="size-4" /> Go to Dashboard{" "}
            <ArrowUpRight className="ml-auto size-3.5 text-ink-4" />
          </CommandItem>
          <CommandItem onSelect={() => go("/issues")}>
            <CircleDot className="size-4" /> Go to Issues{" "}
            <ArrowUpRight className="ml-auto size-3.5 text-ink-4" />
          </CommandItem>
          <CommandItem onSelect={() => go("/profile")}>
            <UserIcon className="size-4" /> Go to Profile{" "}
            <ArrowUpRight className="ml-auto size-3.5 text-ink-4" />
          </CommandItem>
          {role === "maintainer" && (
            <CommandItem onSelect={() => go("/admin/users")}>
              <Shield className="size-4" /> Admin · Users{" "}
              <ArrowUpRight className="ml-auto size-3.5 text-ink-4" />
            </CommandItem>
          )}
          <CommandItem onSelect={() => go("/issues/new")}>
            <Plus className="size-4" /> Create new issue
          </CommandItem>
        </CommandGroup>

        {issues.length > 0 && (
          <>
            <CommandSeparator />
            <CommandGroup heading="Issues">
              {issues.slice(0, 6).map((i) => (
                <CommandItem
                  key={i.id}
                  value={`${i.title} DP-${i.id}`}
                  onSelect={() => go(`/issues/${i.id}`)}
                >
                  <TypeBadge type={i.type} />
                  <span className="truncate">{i.title}</span>
                  <span className="ml-auto font-mono text-[11px] text-ink-4">
                    DP-{i.id}
                  </span>
                </CommandItem>
              ))}
            </CommandGroup>
          </>
        )}

        {users.length > 0 && (
          <>
            <CommandSeparator />
            <CommandGroup heading="People">
              {users.slice(0, 4).map((u) => (
                <CommandItem key={u.id} value={u.name} onSelect={onClose}>
                  <UserAvatar user={u} size={22} />
                  <span>{u.name}</span>
                  <span className="ml-auto">
                    <RoleBadge role={u.role} />
                  </span>
                </CommandItem>
              ))}
            </CommandGroup>
          </>
        )}
      </CommandList>
    </CommandDialog>
  );
}
