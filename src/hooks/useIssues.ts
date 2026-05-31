"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { issuesApi } from "@/features/issues/issues.api";
import {
  CreateIssueInput,
  UpdateIssueInput,
} from "@/features/issues/issues.schemas";
import { IssueStatus, IssueType } from "@/types";

type IssueFilters = {
  type?: IssueType | "";
  status?: IssueStatus | "";
};

export function useIssues(filters?: IssueFilters) {
  return useQuery({
    queryKey: ["issues", filters],
    queryFn: () =>
      issuesApi.list({
        type: filters?.type || "all",
        status: filters?.status || "all",
      }),
  });
}

export function useIssue(id: number | string) {
  return useQuery({
    queryKey: ["issues-detail", id],
    queryFn: () => issuesApi.get(Number(id)),
    enabled: !!id,
  });
}

export function useCreateIssue() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: CreateIssueInput) => issuesApi.create(body),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["issues"] }),
  });
}

export function useUpdateIssue(id: number | string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: UpdateIssueInput) => issuesApi.update(Number(id), body),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["issues"] });
      qc.invalidateQueries({ queryKey: ["issues-detail", id] });
    },
  });
}

export function useDeleteIssue() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number | string) => issuesApi.remove(Number(id)),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["issues"] }),
  });
}
