import Link from "next/link";

import { signInAction } from "@/app/(auth)/actions";
import { AuthForm } from "@/components/auth/auth-form";

export default function LoginPage() {
  return (
    <div className="space-y-4">
      <AuthForm
        mode="sign-in"
        title="Welcome back"
        subtitle="Sign in to access your nutrition intelligence dashboard."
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
