"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "@/store/auth.store";
import {
  getUsersApi,
  getUserByIdApi,
  deleteUserApi,
} from "@/features/users/users.api";

export function useUsers() {
  const { accessToken } = useAuthStore();
  return useQuery({
    queryKey: ["users"],
    queryFn: () => getUsersApi(accessToken!),
    enabled: !!accessToken,
  });
}

export function useUser(id: number | string) {
  const { accessToken } = useAuthStore();
  return useQuery({
    queryKey: ["users", id],
    queryFn: () => getUserByIdApi(id, accessToken!),
    enabled: !!id && !!accessToken,
  });
}

export function useDeleteUser() {
  const { accessToken } = useAuthStore();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number | string) => deleteUserApi(id, accessToken!),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["users"] }),
  });
}
