"use client";

import { useActionState } from "react";

import { Button } from "@/components/ui/button";

type AuthActionState = { error?: string; success?: string };

type AuthFormProps = {
  mode: "sign-in" | "sign-up";
  title: string;
  subtitle: string;
  bannerError?: string;
  action: (
    state: AuthActionState | void,
    formData: FormData,
  ) => Promise<AuthActionState | void>;
};

const initialState: AuthActionState = {};

export function AuthForm({ mode, title, subtitle, bannerError, action }: AuthFormProps) {
  const [state, formAction, isPending] = useActionState(action, initialState);

  return (
    <form action={formAction} className="space-y-4 rounded-2xl border border-border/70 bg-card p-6 sm:p-8">
      <div className="space-y-1">
        <h1 className="text-xl font-semibold sm:text-2xl">{title}</h1>
        <p className="text-sm text-muted-foreground">{subtitle}</p>
      </div>

      <label className="block space-y-2">
        <span className="text-sm font-medium">Email</span>
        <input
          name="email"
          type="email"
          required
          placeholder="athlete@example.com"
          className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
        />
      </label>

      <label className="block space-y-2">
        <span className="text-sm font-medium">Password</span>
        <input
          name="password"
          type="password"
          required
          minLength={6}
          placeholder="Min 6 characters"
          className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
        />
      </label>

      {bannerError ? (
        <p className="rounded-lg border border-red-400/30 bg-red-500/10 px-3 py-2 text-sm text-red-300">
          {bannerError}
        </p>
      ) : null}

      {state?.error ? (
        <p className="rounded-lg border border-red-400/30 bg-red-500/10 px-3 py-2 text-sm text-red-300">
          {state.error}
        </p>
      ) : null}

      {state?.success ? (
        <p className="rounded-lg border border-emerald-400/30 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-300">
          {state.success}
        </p>
      ) : null}

      <Button type="submit" className="w-full" disabled={isPending}>
        {isPending ? "Please wait..." : mode === "sign-in" ? "Sign in" : "Create account"}
      </Button>
    </form>
  );
}
