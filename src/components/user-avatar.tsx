import { cn, initialsOf } from "@/lib/utils";
import type { User } from "@/types";

const PALETTES: Array<[string, string]> = [
  ["#FF5A1F", "#C9410E"], // pulse
  ["#2A6FDB", "#0F4A9E"], // feature
  ["#1F9E5A", "#0E6B3B"], // resolved
  ["#B57A00", "#7A5200"], // progress
  ["#6F4FE0", "#3D2BA0"], // violet
];

interface UserAvatarProps {
  user?: Pick<User, "id" | "name"> | null;
  size?: number;
  ring?: boolean;
  className?: string;
}

/**
 * Brand-colored avatar with deterministic gradient from the user id.
 * Matches the design system — never falls back to a generic gray.
 */
export function UserAvatar({ user, size = 28, ring, className }: UserAvatarProps) {
  const palette = PALETTES[(user?.id ?? 0) % PALETTES.length];
  const fontSize = Math.max(10, Math.floor(size * 0.38));
  return (
    <div
      className={cn(
        "inline-grid place-items-center rounded-full text-white font-semibold flex-none",
        ring && "ring-2 ring-surface ring-offset-2 ring-offset-pulse-tint",
        className,
      )}
      style={{
        width: size,
        height: size,
        fontSize,
        background: `linear-gradient(135deg, ${palette[0]}, ${palette[1]})`,
      }}
      title={user?.name}
    >
      {user ? initialsOf(user.name) : "?"}
    </div>
  );
}
