"use client";

import { create } from "zustand";
import type { User } from "@/types";

interface AuthState {
  user: User | null;
  accessToken: string | null;
  isHydrating: boolean;
  isAuthenticated: boolean;

  setSession: (user: User, token: string) => void;
  setUser: (user: User) => void;
  setToken: (token: string) => void;
  setHydrating: (v: boolean) => void;
  clearSession: () => void;
}

/**
 * Auth state lives in memory only. The refresh token is in an httpOnly cookie
 * set by the backend; we never see it or persist anything to localStorage.
 *
 * On app load, <Providers> calls `api.refresh()` once — if it succeeds, the
 * store is hydrated and the user lands on the dashboard already authed.
 */
export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  accessToken: null,
  isHydrating: true,
  isAuthenticated: false,

  setSession: (user, token) =>
    set({ user, accessToken: token, isAuthenticated: true, isHydrating: false }),

  setUser: (user) => set({ user, isAuthenticated: true }),
  setToken: (token) => set({ accessToken: token, isAuthenticated: true }),
  setHydrating: (v) => set({ isHydrating: v }),

  clearSession: () =>
    set({ user: null, accessToken: null, isAuthenticated: false, isHydrating: false }),
}));

/**
 * Convenience selectors so components can `useUser()` without re-renders on every key.
 */
export const useUser = () => useAuthStore((s) => s.user);
export const useRole = () => useAuthStore((s) => s.user?.role ?? null);
export const useIsAuthenticated = () => useAuthStore((s) => s.isAuthenticated);
export const useIsHydrating = () => useAuthStore((s) => s.isHydrating);
