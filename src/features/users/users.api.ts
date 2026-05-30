import { api } from "@/lib/api/client";
import type { User } from "@/types";

export const usersApi = {
  list:   () => api.get<User[]>("/api/users"),
  get:    (id: number) => api.get<User>(`/api/users/${id}`),
  update: (id: number, body: Partial<Pick<User, "name" | "email" | "role">>) =>
    api.put<User>(`/api/users/${id}`, body),
  remove: (id: number) => api.delete<{ success: boolean }>(`/api/users/${id}`),
};
