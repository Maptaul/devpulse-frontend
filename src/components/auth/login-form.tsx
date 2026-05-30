"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { AuthShell } from "./auth-shell";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/label";
import { loginSchema, type LoginInput } from "@/features/auth/auth.schemas";
import { authApi } from "@/features/auth/auth.api";
import { useAuthStore } from "@/features/auth/auth.store";

export function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const setSession = useAuthStore((s) => s.setSession);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = handleSubmit(async (data) => {
    setServerError(null);
    try {
      const res = await authApi.login(data);
      setSession(res.user, res.token ?? res.accessToken ?? "");
      router.push(params.get("next") ?? "/dashboard");
    } catch (e) {
      setServerError(e instanceof Error ? e.message : "Couldn't sign in.");
    }
  });

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to access your workspace, triage issues, and monitor team velocity."
      footer={
        <>
          New here?{" "}
          <Link href="/auth/signup" className="text-pulse-deep hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} className="grid gap-4">
        <div className="grid gap-1.5">
          <Label htmlFor="email" className="text-[13px] font-medium">
            Email
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="you@team.com"
            autoComplete="email"
            autoFocus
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
            autoComplete="current-password"
            className="h-10 border-ink-6 bg-surface"
            aria-invalid={!!errors.password}
            {...register("password")}
          />
          {errors.password && (
            <p className="text-[12px] text-bug-deep">
              {errors.password.message}
            </p>
          )}
        </div>
        <p className="text-right text-[12px] text-ink-4">
          Need help signing in? Contact your workspace maintainer.
        </p>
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
          Sign in
        </Button>
        <p className="text-center text-[12px] text-ink-4">
          By continuing, you agree to your organization&apos;s security and
          acceptable use policies.
        </p>
      </form>
    </AuthShell>
  );
}
