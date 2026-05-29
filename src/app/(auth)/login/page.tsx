import Link from "next/link";

import { signInAction } from "@/app/(auth)/actions";
import { AuthForm } from "@/components/auth/auth-form";

const AUTH_ERROR_MESSAGES: Record<string, string> = {
  auth_callback_failed: "Sign-in could not be completed. Please try again.",
  confirmation_failed: "Email confirmation failed or expired. Request a new link or sign up again.",
};

type LoginPageProps = {
  searchParams: Promise<{ error?: string }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const { error } = await searchParams;
  const bannerError = error ? AUTH_ERROR_MESSAGES[error] ?? "Authentication failed. Please try again." : undefined;

  return (
    <div className="space-y-4">
      <AuthForm
        mode="sign-in"
        title="Welcome back"
        subtitle="Sign in to access your nutrition intelligence dashboard."
        bannerError={bannerError}
        action={signInAction}
      />
      <p className="text-center text-sm text-muted-foreground">
        No account?{" "}
        <Link className="font-medium text-primary" href="/signup">
          Create one
        </Link>
      </p>
    </div>
  );
}
