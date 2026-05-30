import { z } from "zod";

export const issueTypeEnum = z.enum(["bug", "feature_request"]);
export const issueStatusEnum = z.enum(["open", "in_progress", "resolved"]);

export const createIssueSchema = z.object({
  title: z.string().min(1, "Title is required.").max(150, "Title must be 150 characters or fewer."),
  description: z.string().min(20, "Description must be at least 20 characters."),
  type: issueTypeEnum,
});

export const updateIssueSchema = createIssueSchema.partial().extend({
  status: issueStatusEnum.optional(),
});

export type CreateIssueInput = z.infer<typeof createIssueSchema>;
export type UpdateIssueInput = z.infer<typeof updateIssueSchema>;
