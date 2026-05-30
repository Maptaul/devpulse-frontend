import { z } from "zod";

export const issueSchema = z.object({
  title: z
    .string()
    .min(1, "Title is required")
    .max(150, "Title must not exceed 150 characters"),
  description: z
    .string()
    .min(20, "Description must be at least 20 characters"),
  type: z.enum(["bug", "feature_request"], {
    error: "Issue type is required",
  }),
});

export const issueEditSchema = issueSchema.extend({
  status: z.enum(["open", "in_progress", "resolved"]).optional(),
});

export type IssueInput = z.infer<typeof issueSchema>;
export type IssueEditInput = z.infer<typeof issueEditSchema>;
