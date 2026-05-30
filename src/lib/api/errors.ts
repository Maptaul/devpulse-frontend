import type { ApiError } from "@/types";

/**
 * Normalize anything thrown by fetch/JSON parsing into a consistent ApiError shape
 * so the UI never has to branch on instanceof checks.
 */
export function normalizeError(e: unknown): ApiError {
  if (e && typeof e === "object" && "status" in e && "message" in e) {
    return e as ApiError;
  }
  if (e instanceof Error) {
    return { status: 0, message: e.message };
  }
  return { status: 0, message: "Something went wrong." };
}

export class HttpError extends Error {
  status: number;
  field?: string;
  constructor(status: number, message: string, field?: string) {
    super(message);
    this.status = status;
    this.field = field;
  }
}
