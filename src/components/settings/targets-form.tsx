"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { saveTargetsAction } from "@/app/(dashboard)/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type TargetsFormProps = {
  defaults: {
    calories_target: number;
    protein_target: number;
    carbs_target: number;
    fats_target: number;
  };
};

const initialState = { error: undefined as string | undefined, success: false };

export function TargetsForm({ defaults }: TargetsFormProps) {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(saveTargetsAction, initialState);

  useEffect(() => {
    if (state?.success) {
      toast.success("Targets saved");
      router.refresh();
    }
    if (state?.error) toast.error(state.error);
  }, [state, router]);

  return (
    <form action={formAction} className="grid gap-4 sm:grid-cols-2">
      <label className="space-y-2">
        <Label htmlFor="calories_target">Calorie target</Label>
        <Input id="calories_target" name="calories_target" type="number" min={1} required defaultValue={defaults.calories_target} />
      </label>
      <label className="space-y-2">
        <Label htmlFor="protein_target">Protein target (g)</Label>
        <Input id="protein_target" name="protein_target" type="number" min={0} required defaultValue={defaults.protein_target} />
      </label>
      <label className="space-y-2">
        <Label htmlFor="carbs_target">Carbs target (g)</Label>
        <Input id="carbs_target" name="carbs_target" type="number" min={0} required defaultValue={defaults.carbs_target} />
      </label>
      <label className="space-y-2">
        <Label htmlFor="fats_target">Fats target (g)</Label>
        <Input id="fats_target" name="fats_target" type="number" min={0} required defaultValue={defaults.fats_target} />
      </label>
      <Button type="submit" className="sm:col-span-2" disabled={isPending}>
        {isPending ? "Saving..." : "Save targets"}
      </Button>
    </form>
  );
}
