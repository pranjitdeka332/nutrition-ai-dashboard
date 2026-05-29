import Link from "next/link";

import { signUpAction } from "@/app/(auth)/actions";
import { AuthForm } from "@/components/auth/auth-form";

export default function SignupPage() {
  return (
    <div className="space-y-4">
      <AuthForm
        mode="sign-up"
        title="Create your account"
        subtitle="Start tracking nutrition behavior with intelligent insights."
        action={signUpAction}
      />
      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link className="font-medium text-primary" href="/login">
          Sign in
        </Link>
      </p>
    </div>
  );
}
