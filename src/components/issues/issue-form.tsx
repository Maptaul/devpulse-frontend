"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/Select";
import {
  createIssueSchema,
  type CreateIssueInput,
} from "@/features/issues/issues.schemas";
import {
  useCreateIssue,
  useUpdateIssue,
} from "@/features/issues/issues.queries";
import { useUser } from "@/features/auth/auth.store";
import type { Issue, IssueStatus } from "@/types";

interface IssueFormProps {
  mode: "create" | "edit";
  issue?: Issue;
}

export function IssueForm({ mode, issue }: IssueFormProps) {
  const router = useRouter();
  const user = useUser();
  const create = useCreateIssue();
  const update = useUpdateIssue(issue?.id ?? -1);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CreateIssueInput & { status?: IssueStatus }>({
    resolver: zodResolver(createIssueSchema),
    defaultValues: {
      title: issue?.title ?? "",
      description: issue?.description ?? "",
      type: issue?.type ?? "bug",
      status: issue?.status ?? "open",
    },
  });

  const title = watch("title") ?? "";
  const canEditStatus = mode === "edit" && user?.role === "maintainer";
  const submitting = create.isPending || update.isPending;

  const onSubmit = handleSubmit(async (data) => {
    if (mode === "create") {
      const created = await create.mutateAsync(data);
      router.push(`/issues/${created.id}`);
    } else if (issue) {
      await update.mutateAsync({
        title: data.title,
        description: data.description,
        type: data.type,
        ...(canEditStatus ? { status: data.status } : {}),
      });
      router.push(`/issues/${issue.id}`);
    }
  });

  return (
    <form
      onSubmit={onSubmit}
      className="mx-auto grid max-w-[720px] gap-5 px-6 pb-8"
    >
      <div className="grid gap-4.5 gap-[18px] rounded-[10px] border border-ink-6 bg-surface p-6 shadow-[var(--shadow-1)]">
        <Field
          label="Title"
          required
          hint="A short summary. Max 150 characters."
          error={errors.title?.message}
        >
          <Input
            {...register("title")}
            placeholder="What happened or what should we build?"
            maxLength={150}
            autoFocus
            aria-invalid={!!errors.title}
          />
          <div className="text-right font-mono text-[11px] text-ink-5">
            {title.length} / 150
          </div>
        </Field>

        <Field
          label="Description"
          required
          hint="At least 20 characters. Reproduction steps, expected vs actual, or the problem this solves."
          error={errors.description?.message}
        >
          <Textarea
            {...register("description")}
            rows={6}
            placeholder="Walk us through what you observed and what you expected."
            aria-invalid={!!errors.description}
          />
        </Field>

        <div
          className={canEditStatus ? "grid gap-4 sm:grid-cols-2" : "grid gap-4"}
        >
          <Field label="Type">
            <Select
              defaultValue={issue?.type ?? "bug"}
              onValueChange={(v) =>
                setValue("type", v as CreateIssueInput["type"])
              }
            >
              <SelectTrigger className="h-9">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="bug">Bug</SelectItem>
                <SelectItem value="feature_request">Feature request</SelectItem>
              </SelectContent>
            </Select>
          </Field>
          {canEditStatus && (
            <Field label="Status" hint="Maintainers only">
              <Select
                defaultValue={issue?.status ?? "open"}
                onValueChange={(v) => setValue("status", v as IssueStatus)}
              >
                <SelectTrigger className="h-9">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="open">Open</SelectItem>
                  <SelectItem value="in_progress">In progress</SelectItem>
                  <SelectItem value="resolved">Resolved</SelectItem>
                </SelectContent>
              </Select>
            </Field>
          )}
        </div>
      </div>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="ghost" onClick={() => router.back()}>
          Cancel
        </Button>
        <Button type="submit" loading={submitting}>
          {mode === "edit" ? "Save changes" : "Create issue"}
        </Button>
      </div>
    </form>
  );
}

function Field({
  label,
  hint,
  error,
  required,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-1.5">
      <div className="flex items-baseline justify-between">
        <Label className="text-[13px] font-medium">{label}</Label>
        {required && <span className="text-[11px] text-ink-5">Required</span>}
      </div>
      {children}
      {(hint || error) && (
        <p
          className={
            error ? "text-[12px] text-bug-deep" : "text-[12px] text-ink-4"
          }
        >
          {error || hint}
        </p>
      )}
    </div>
  );
}
