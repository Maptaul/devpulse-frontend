"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "@/features/auth/auth.store";
import { usersApi } from "@/features/users/users.api";

export function useUsers() {
  const { accessToken } = useAuthStore();
  return useQuery({
    queryKey: ["users"],
    queryFn: () => usersApi.list(),
    enabled: !!accessToken,
  });
}

export function useUser(id: number | string) {
  const { accessToken } = useAuthStore();
  return useQuery({
    queryKey: ["users", id],
    queryFn: () => usersApi.get(Number(id)),
    enabled: !!id && !!accessToken,
  });
}

export function useDeleteUser() {
  const { accessToken } = useAuthStore();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number | string) => usersApi.remove(Number(id)),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["users"] }),
  });
}
