"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import type { User } from "@/types";
import { HttpError } from "@/lib/api/errors";
import { usersApi } from "./users.api";

export const userKeys = {
  all: ["users"] as const,
  detail: (id: number) => [...userKeys.all, "detail", id] as const,
};

export function useUsers(options?: { enabled?: boolean }) {
  return useQuery<User[]>({
    queryKey: userKeys.all,
    queryFn: () => usersApi.list(),
    staleTime: 60_000,
    enabled: options?.enabled ?? true,
    retry: (failureCount, error) => {
      if (
        error instanceof HttpError &&
        (error.status === 401 || error.status === 403)
      )
        return false;
      return failureCount < 2;
    },
  });
}

export function useDeleteUser() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => usersApi.remove(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: userKeys.all });
      toast.success("User deleted");
    },
    onError: (e: Error) => toast.error(e.message),
  });
}
