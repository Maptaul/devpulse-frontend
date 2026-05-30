export const ROUTES = {
  HOME: "/",
  LOGIN: "/auth/login",
  SIGNUP: "/auth/signup",
  ADMIN_DASHBOARD: "/admin",
  ISSUES: "/issues",
  ISSUE_NEW: "/issues/new",
  ISSUE_DETAIL: (id: number | string) => `/issues/${id}`,
  ISSUE_EDIT: (id: number | string) => `/issues/${id}/edit`,
  PROFILE: "/profile",
  ADMIN_USERS: "/admin/users",
  UNAUTHORIZED: "/unauthorized",
} as const;
