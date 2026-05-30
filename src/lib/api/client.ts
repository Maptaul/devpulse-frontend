/**
 * DevPulse API client.
 *
 * - One fetch wrapper, two helpers.
 * - Access token lives in the Zustand auth store (memory only).
 * - Refresh token lives in an httpOnly cookie set by the backend — we never read it directly.
 * - On 401, we attempt one refresh and retry the original request. If refresh fails, we sign out.
 */
import { useAuthStore } from "@/features/auth/auth.store";
import { HttpError } from "./errors";

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "https://dev-pulse-navy.vercel.app";

type Json = Record<string, unknown> | unknown[] | null;

interface RequestOptions extends Omit<RequestInit, "body" | "headers"> {
  body?: Json;
  headers?: Record<string, string>;
  auth?: boolean;          // attach the access token (default: true)
  skipRefresh?: boolean;   // don't retry on 401 (used by the refresh endpoint itself)
}

async function rawRequest<T>(path: string, opts: RequestOptions): Promise<T> {
  const { body, headers, auth = true, skipRefresh, ...rest } = opts;
  const token = useAuthStore.getState().accessToken;

  const res = await fetch(`${BASE_URL}${path}`, {
    ...rest,
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...(auth && token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    body: body == null ? undefined : JSON.stringify(body),
    credentials: "include", // sends refresh cookie when present
  });

  // 401 → try one refresh, then retry the original request.
  if (res.status === 401 && !skipRefresh && auth) {
    const refreshed = await tryRefresh();
    if (refreshed) {
      return rawRequest<T>(path, { ...opts, skipRefresh: true });
    }
    useAuthStore.getState().clearSession();
    throw new HttpError(401, "Your session expired. Please sign in again.");
  }

  const text = await res.text();
  const json: unknown = text ? safeParse(text) : null;

  if (!res.ok) {
    const message = extractMessage(json) ?? `Request failed with ${res.status}.`;
    const field = extractField(json);
    throw new HttpError(res.status, message, field);
  }

  // Backends often wrap responses as { success, data }. Unwrap if present.
  if (json && typeof json === "object" && "data" in json) {
    return (json as { data: T }).data;
  }
  return json as T;
}

function safeParse(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

function extractMessage(json: unknown): string | undefined {
  if (json && typeof json === "object") {
    const j = json as Record<string, unknown>;
    if (typeof j.message === "string") return j.message;
    if (typeof j.error === "string") return j.error;
  }
  return undefined;
}

function extractField(json: unknown): string | undefined {
  if (json && typeof json === "object") {
    const j = json as Record<string, unknown>;
    if (typeof j.field === "string") return j.field;
  }
  return undefined;
}

/* ---------------- Refresh ---------------- */

let refreshInFlight: Promise<boolean> | null = null;

async function tryRefresh(): Promise<boolean> {
  if (refreshInFlight) return refreshInFlight;
  refreshInFlight = (async () => {
    try {
      const res = await fetch(`${BASE_URL}/api/auth/refresh-token`, {
        method: "POST",
        credentials: "include",
        headers: { Accept: "application/json" },
      });
      if (!res.ok) return false;
      const json = (await res.json().catch(() => null)) as
        | { data?: { token?: string; accessToken?: string; user?: unknown }; token?: string }
        | null;
      const token =
        json?.data?.token ?? json?.data?.accessToken ?? json?.token ?? null;
      if (!token) return false;
      const user = (json?.data?.user as Parameters<typeof useAuthStore.getState>[0] extends never ? never : never) ?? undefined;
      useAuthStore.getState().setToken(token);
      // If the refresh response also includes the user, hydrate it.
      const maybeUser = (json?.data as { user?: import("@/types").User } | undefined)?.user;
      if (maybeUser) useAuthStore.getState().setUser(maybeUser);
      return true;
    } catch {
      return false;
    } finally {
      refreshInFlight = null;
    }
  })();
  return refreshInFlight;
}

/* ---------------- Public helpers ---------------- */

export const api = {
  get:    <T>(path: string, opts: Omit<RequestOptions, "body"> = {}) =>
    rawRequest<T>(path, { ...opts, method: "GET" }),
  post:   <T>(path: string, body?: Json, opts: RequestOptions = {}) =>
    rawRequest<T>(path, { ...opts, method: "POST", body }),
  patch:  <T>(path: string, body?: Json, opts: RequestOptions = {}) =>
    rawRequest<T>(path, { ...opts, method: "PATCH", body }),
  put:    <T>(path: string, body?: Json, opts: RequestOptions = {}) =>
    rawRequest<T>(path, { ...opts, method: "PUT", body }),
  delete: <T>(path: string, opts: Omit<RequestOptions, "body"> = {}) =>
    rawRequest<T>(path, { ...opts, method: "DELETE" }),
  refresh: tryRefresh,
};

export { BASE_URL };
