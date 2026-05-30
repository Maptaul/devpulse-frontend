"use client";

import { create } from "zustand";

export type UserRole = "contributor" | "maintainer";

export type AuthUser = {
  id: number;
  name: string;
  email: string;
  role: UserRole;
};

type AuthState = {
  user: AuthUser | null;
  accessToken: string | null;
  isHydrating: boolean;
  isAuthenticated: boolean;
  setSession: (user: AuthUser, token: string) => void;
  clearSession: () => void;
  setHydrating: (val: boolean) => void;
  updateToken: (token: string) => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  accessToken: null,
  isHydrating: true,
  isAuthenticated: false,

  setSession: (user, token) =>
    set({ user, accessToken: token, isAuthenticated: true }),

  clearSession: () =>
    set({ user: null, accessToken: null, isAuthenticated: false }),

  setHydrating: (val) => set({ isHydrating: val }),

  updateToken: (token) => set({ accessToken: token }),
}));
