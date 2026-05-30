"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "@/store/auth.store";
import {
  getIssuesApi,
  getIssueByIdApi,
  createIssueApi,
  updateIssueApi,
  deleteIssueApi,
} from "@/features/issues/issues.api";
import { IssueInput, IssueEditInput } from "@/lib/validations/issue.schemas";
import { IssueStatus, IssueType } from "@/types";

type IssueFilters = {
  type?: IssueType | "";
  status?: IssueStatus | "";
};

export function useIssues(filters?: IssueFilters) {
  const { accessToken } = useAuthStore();
  return useQuery({
    queryKey: ["issues", filters],
    queryFn: () =>
      getIssuesApi(accessToken, {
        type: filters?.type || undefined,
        status: filters?.status || undefined,
      }),
  });
}

export function useIssue(id: number | string) {
  const { accessToken } = useAuthStore();
  return useQuery({
    queryKey: ["issues-detail", id],
    queryFn: () => getIssueByIdApi(id, accessToken),
    enabled: !!id,
  });
}

export function useCreateIssue() {
  const { accessToken } = useAuthStore();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: IssueInput) => createIssueApi(body, accessToken!),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["issues"] }),
  });
}

export function useUpdateIssue(id: number | string) {
  const { accessToken } = useAuthStore();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: Partial<IssueEditInput>) =>
      updateIssueApi(id, body, accessToken!),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["issues"] });
      qc.invalidateQueries({ queryKey: ["issues-detail", id] });
    },
  });
}

export function useDeleteIssue() {
  const { accessToken } = useAuthStore();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number | string) => deleteIssueApi(id, accessToken!),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["issues"] }),
  });
}
