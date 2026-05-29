"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { saveProfileAction } from "@/app/(dashboard)/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type ProfileFormProps = {
  defaultName: string;
  email: string;
};

const initialState = { error: undefined as string | undefined, success: false };

export function ProfileForm({ defaultName, email }: ProfileFormProps) {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(saveProfileAction, initialState);

  useEffect(() => {
    if (state?.success) {
      toast.success("Profile saved");
      router.refresh();
    }
    if (state?.error) toast.error(state.error);
  }, [state, router]);

  return (
    <form action={formAction} className="space-y-4">
      <label className="block space-y-2">
        <Label htmlFor="full_name">Display name</Label>
        <Input id="full_name" name="full_name" required defaultValue={defaultName} />
      </label>
      <label className="block space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" value={email} disabled />
      </label>
      <Button type="submit" disabled={isPending}>
        {isPending ? "Saving..." : "Save profile"}
      </Button>
    </form>
  );
}
