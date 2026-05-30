export type Role = "contributor" | "maintainer";

export type IssueType = "bug" | "feature_request";

export type IssueStatus = "open" | "in_progress" | "resolved";

export interface User {
  id: number;
  name: string;
  email: string;
  role: Role;
}

export interface Issue {
  id: number;
  title: string;
  description: string;
  type: IssueType;
  status: IssueStatus;
  reporter_id: number;
  reporter?: Pick<User, "id" | "name" | "email">;
  created_at: string;
  updated_at: string;
}

export interface AuthSession {
  user: User;
  token: string;
}

export interface ApiEnvelope<T> {
  success?: boolean;
  data: T;
  message?: string;
}

export interface ApiError {
  status: number;
  message: string;
  field?: string;
}
