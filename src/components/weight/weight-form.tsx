"use client";

import { format } from "date-fns";
import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { saveWeightAction } from "@/app/(dashboard)/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const initialState = { error: undefined as string | undefined, success: false };

export function WeightForm() {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(saveWeightAction, initialState);

  useEffect(() => {
    if (state?.success) {
      toast.success("Weight entry saved");
      router.refresh();
    }
    if (state?.error) toast.error(state.error);
  }, [state, router]);

  return (
    <form action={formAction} className="grid gap-4 sm:grid-cols-2">
      <label className="space-y-2">
        <Label htmlFor="log_date">Date</Label>
        <Input id="log_date" name="log_date" type="date" required defaultValue={format(new Date(), "yyyy-MM-dd")} />
      </label>
      <label className="space-y-2">
        <Label htmlFor="weight_kg">Weight (kg)</Label>
        <Input id="weight_kg" name="weight_kg" type="number" step="0.1" min="0" required placeholder="72.5" />
      </label>
      <Button type="submit" className="sm:col-span-2" disabled={isPending}>
        {isPending ? "Saving..." : "Save weight entry"}
      </Button>
    </form>
  );
}
