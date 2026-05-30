import type { Role } from "@/types";

export function isAuthedRedirect(authed: boolean, target = "/auth/login"): string | null {
  return authed ? null : target;
}

export function requireRole(role: Role | null | undefined, required: Role): boolean {
  if (required === "contributor") return !!role;
  return role === "maintainer";
}
