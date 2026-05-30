"use client";

import {
  useQuery,
  useMutation,
  useQueryClient,
  type UseQueryOptions,
} from "@tanstack/react-query";
import { toast } from "sonner";
import type { Issue } from "@/types";
import { issuesApi, type IssueFilters } from "./issues.api";
import type { CreateIssueInput, UpdateIssueInput } from "./issues.schemas";

export const issueKeys = {
  all: ["issues"] as const,
  list: (filters: IssueFilters) => [...issueKeys.all, "list", filters] as const,
  detail: (id: number) => [...issueKeys.all, "detail", id] as const,
};

export function useIssues(
  filters: IssueFilters = {},
  options?: Omit<UseQueryOptions<Issue[]>, "queryKey" | "queryFn">,
) {
  return useQuery<Issue[]>({
    queryKey: issueKeys.list(filters),
    queryFn: () => issuesApi.list(filters),
    staleTime: 30_000,
    ...options,
  });
}

export function useIssue(id: number | null) {
  return useQuery<Issue>({
    queryKey: issueKeys.detail(id ?? -1),
    queryFn: () => issuesApi.get(id as number),
    enabled: id != null,
  });
}

export function useCreateIssue() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateIssueInput) => issuesApi.create(input),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: issueKeys.all });
      toast.success("Issue created");
    },
    onError: (e: Error) => toast.error(e.message),
  });
}

export function useUpdateIssue(id: number) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: UpdateIssueInput) => issuesApi.update(id, input),
    onSuccess: (issue) => {
      qc.invalidateQueries({ queryKey: issueKeys.all });
      qc.setQueryData(issueKeys.detail(id), issue);
      toast.success("Issue updated");
    },
    onError: (e: Error) => toast.error(e.message),
  });
}

export function useDeleteIssue() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => issuesApi.remove(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: issueKeys.all });
      toast.success("Issue deleted");
    },
    onError: (e: Error) => toast.error(e.message),
  });
}

/* --------------- Derived series for the dashboard --------------- */

/**
 * Build a synthetic 7-day open/resolved time series from the live issues list.
 * Swap this out for a real metrics endpoint once the backend exposes one.
 */
export function useDashboardSeries() {
  const issuesQ = useIssues({}, { staleTime: 60_000 });
  const issues = issuesQ.data ?? [];

  const days: { label: string; opened: number; resolved: number }[] = [];
  const now = new Date();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const label = d.toLocaleDateString(undefined, { weekday: "short" });
    const start = new Date(d.setHours(0, 0, 0, 0)).getTime();
    const end = start + 86_400_000;
    const opened = issues.filter((it) => {
      const t = new Date(it.created_at).getTime();
      return t >= start && t < end;
    }).length;
    const resolved = issues.filter((it) => {
      const t = new Date(it.updated_at).getTime();
      return it.status === "resolved" && t >= start && t < end;
    }).length;
    days.push({ label, opened, resolved });
  }
  return { ...issuesQ, days };
}
