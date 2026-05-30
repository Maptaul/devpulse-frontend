"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { AuthShell } from "./auth-shell";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/label";
import { signupSchema, type SignupInput } from "@/features/auth/auth.schemas";
import { authApi } from "@/features/auth/auth.api";
import { useAuthStore } from "@/features/auth/auth.store";
import { cn } from "@/lib/utils";
import type { Role } from "@/types";

export function SignupForm() {
  const router = useRouter();
  const setSession = useAuthStore((s) => s.setSession);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<SignupInput>({
    resolver: zodResolver(signupSchema),
    defaultValues: { name: "", email: "", password: "", role: "contributor" },
  });

  const role = watch("role");

  const onSubmit = handleSubmit(async (data) => {
    setServerError(null);
    try {
      const res = await authApi.signup(data);
      setSession(res.user, res.token ?? res.accessToken ?? "");
      router.push("/dashboard");
    } catch (e) {
      setServerError(
        e instanceof Error ? e.message : "Couldn't create your account.",
      );
    }
  });

  const roleCard = (value: Role, title: string, desc: string) => {
    const active = role === value;
    return (
      <button
        type="button"
        onClick={() => setValue("role", value)}
        className={cn(
          "grid flex-1 gap-1.5 rounded-lg border p-3 text-left transition-colors",
          active
            ? "border-pulse bg-pulse-tint shadow-[inset_0_0_0_1px_var(--color-pulse)]"
            : "border-ink-6 bg-surface hover:border-ink-5",
        )}
      >
        <div className="flex items-center justify-between gap-2">
          <div
            className={cn(
              "text-[13px] font-medium",
              active ? "text-pulse-deep" : "text-ink-1",
            )}
          >
            {title}
          </div>
          <span
            className={cn(
              "size-4 rounded-full border",
              active ? "border-pulse bg-pulse" : "border-ink-5 bg-surface",
            )}
          />
        </div>
        <div className="text-[11px] text-ink-4">{desc}</div>
      </button>
    );
  };

  return (
    <AuthShell
      title="Create your account"
      subtitle="Set up your workspace identity to collaborate with your engineering team."
      footer={
        <>
          Already on DevPulse?{" "}
          <Link href="/auth/login" className="text-pulse-deep hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} className="grid gap-4">
        <div className="grid gap-1.5">
          <Label htmlFor="name" className="text-[13px] font-medium">
            Name
          </Label>
          <Input
            id="name"
            placeholder="Your name"
            autoComplete="name"
            className="h-10 border-ink-6 bg-surface"
            autoFocus
            aria-invalid={!!errors.name}
            {...register("name")}
          />
          {errors.name && (
            <p className="text-[12px] text-bug-deep">{errors.name.message}</p>
          )}
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="email" className="text-[13px] font-medium">
            Email
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="you@team.com"
            autoComplete="email"
            className="h-10 border-ink-6 bg-surface"
            aria-invalid={!!errors.email}
            {...register("email")}
          />
          {errors.email && (
            <p className="text-[12px] text-bug-deep">{errors.email.message}</p>
          )}
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="password" className="text-[13px] font-medium">
            Password
          </Label>
          <Input
            id="password"
            type="password"
            placeholder="••••••••"
            autoComplete="new-password"
            className="h-10 border-ink-6 bg-surface"
            aria-invalid={!!errors.password}
            {...register("password")}
          />
          {errors.password ? (
            <p className="text-[12px] text-bug-deep">
              {errors.password.message}
            </p>
          ) : (
            <p className="text-[12px] text-ink-4">At least 6 characters.</p>
          )}
        </div>
        <div className="grid gap-1.5">
          <Label className="text-[13px] font-medium">Role</Label>
          <div className="grid gap-2 sm:grid-cols-2">
            {roleCard(
              "contributor",
              "Contributor",
              "Report and update your own issues.",
            )}
            {roleCard(
              "maintainer",
              "Maintainer",
              "Manage everything, including users.",
            )}
          </div>
        </div>
        {serverError && (
          <div className="rounded-md border border-bug/20 bg-bug-tint px-3 py-2 text-[13px] text-bug-deep">
            {serverError}
          </div>
        )}
        <Button
          type="submit"
          size="lg"
          loading={isSubmitting}
          className="w-full"
        >
          Create account
        </Button>
        <p className="text-center text-[12px] text-ink-4">
          Your role can be changed later by a maintainer from the admin panel.
        </p>
      </form>
    </AuthShell>
  );
}
