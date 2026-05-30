import { api } from "@/lib/api/client";
import type { Issue, IssueStatus, IssueType } from "@/types";
import type { CreateIssueInput, UpdateIssueInput } from "./issues.schemas";

export interface IssueFilters {
  type?: IssueType | "all";
  status?: IssueStatus | "all";
  sort?: "newest" | "oldest";
}

/** Build a `?type=bug&status=open` query string from filter state. */
function buildQuery(filters: IssueFilters = {}): string {
  const params = new URLSearchParams();
  if (filters.type && filters.type !== "all") params.set("type", filters.type);
  if (filters.status && filters.status !== "all") params.set("status", filters.status);
  if (filters.sort) params.set("sort", filters.sort);
  const q = params.toString();
  return q ? `?${q}` : "";
}

export const issuesApi = {
  list:   (filters?: IssueFilters) =>
    api.get<Issue[]>(`/api/issues${buildQuery(filters)}`),
  get:    (id: number) =>
    api.get<Issue>(`/api/issues/${id}`),
  create: (input: CreateIssueInput) =>
    api.post<Issue>("/api/issues", input),
  update: (id: number, input: UpdateIssueInput) =>
    api.patch<Issue>(`/api/issues/${id}`, input),
  remove: (id: number) =>
    api.delete<{ success: boolean }>(`/api/issues/${id}`),
};
