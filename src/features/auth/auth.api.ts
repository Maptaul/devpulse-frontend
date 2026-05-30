import { api } from "@/lib/api/client";
import type { User } from "@/types";
import type { LoginInput, SignupInput } from "./auth.schemas";

interface LoginResponse {
  token: string;
  user: User;
  accessToken?: string;
}

export const authApi = {
  async login(input: LoginInput): Promise<LoginResponse> {
    // Login isn't auth-gated, but we still let credentials: include flow so the
    // backend can set the refresh cookie.
    return api.post<LoginResponse>("/api/auth/login", input, { auth: false });
  },

  async signup(input: SignupInput): Promise<LoginResponse> {
    return api.post<LoginResponse>("/api/auth/signup", input, { auth: false });
  },

  /** Manual refresh — useful for the initial hydration check. */
  refresh: api.refresh,
};
