"use client";

import { useRouter } from "next/navigation";
import { useActionState, useEffect } from "react";
import { toast } from "sonner";

import { createMealAction, updateMealAction } from "@/app/(dashboard)/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { MEAL_CATEGORIES } from "@/lib/validations";
import type { Database } from "@/types/supabase";

type MealRow = Database["public"]["Tables"]["meals"]["Row"];

type MealFormProps = {
  meal?: MealRow;
  onSuccess?: () => void;
};

const initialState = { error: undefined as string | undefined, success: false };

export function MealForm({ meal, onSuccess }: MealFormProps) {
  const router = useRouter();
  const action = meal ? updateMealAction.bind(null, meal.id) : createMealAction;
  const [state, formAction, isPending] = useActionState(action, initialState);

  useEffect(() => {
    if (state?.success) {
      toast.success(meal ? "Meal updated" : "Meal added");
      router.refresh();
      onSuccess?.();
    }
    if (state?.error) toast.error(state.error);
  }, [state, meal, onSuccess, router]);

  const consumedAtValue = meal
    ? new Date(meal.consumed_at).toISOString().slice(0, 16)
    : new Date().toISOString().slice(0, 16);

  return (
    <form action={formAction} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 sm:col-span-2">
          <Label htmlFor="title">Meal name</Label>
          <Input id="title" name="title" required defaultValue={meal?.title ?? ""} placeholder="Grilled chicken bowl" />
        </label>

        <label className="space-y-2">
          <Label htmlFor="meal_category">Category</Label>
          <Select id="meal_category" name="meal_category" defaultValue={meal?.meal_category ?? "lunch"}>
            {MEAL_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </option>
            ))}
          </Select>
        </label>

        <label className="space-y-2">
          <Label htmlFor="consumed_at">Time</Label>
          <Input id="consumed_at" name="consumed_at" type="datetime-local" defaultValue={consumedAtValue} />
        </label>

        <label className="space-y-2">
          <Label htmlFor="calories">Calories</Label>
          <Input id="calories" name="calories" type="number" min={0} required defaultValue={meal?.calories ?? ""} />
        </label>

        <label className="space-y-2">
          <Label htmlFor="protein_grams">Protein (g)</Label>
          <Input id="protein_grams" name="protein_grams" type="number" min={0} required defaultValue={meal?.protein_grams ?? 0} />
        </label>

        <label className="space-y-2">
          <Label htmlFor="carbs_grams">Carbs (g)</Label>
          <Input id="carbs_grams" name="carbs_grams" type="number" min={0} required defaultValue={meal?.carbs_grams ?? 0} />
        </label>

        <label className="space-y-2">
          <Label htmlFor="fats_grams">Fats (g)</Label>
          <Input id="fats_grams" name="fats_grams" type="number" min={0} required defaultValue={meal?.fats_grams ?? 0} />
        </label>

        <label className="flex items-center gap-2 sm:col-span-2">
          <input type="checkbox" name="is_junk" defaultChecked={meal?.is_junk ?? false} className="rounded" />
          <span className="text-sm">Mark as junk event</span>
        </label>

        <label className="space-y-2 sm:col-span-2">
          <Label htmlFor="notes">Notes</Label>
          <Textarea id="notes" name="notes" defaultValue={meal?.notes ?? ""} placeholder="Optional meal notes" />
        </label>
      </div>

      <Button type="submit" className="w-full" disabled={isPending}>
        {isPending ? "Saving..." : meal ? "Update meal" : "Add meal"}
      </Button>
    </form>
  );
}
