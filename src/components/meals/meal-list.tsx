"use client";

import { format } from "date-fns";
import { Pencil, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";

import { deleteMealAction } from "@/app/(dashboard)/actions";
import { MealForm } from "@/components/meals/meal-form";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Database } from "@/types/supabase";

type MealRow = Database["public"]["Tables"]["meals"]["Row"];

type MealListProps = {
  meals: MealRow[];
};

export function MealList({ meals }: MealListProps) {
  const router = useRouter();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleDelete = (mealId: string) => {
    if (!window.confirm("Delete this meal?")) return;
    startTransition(async () => {
      const result = await deleteMealAction(mealId);
      if (result.error) {
        toast.error(result.error);
        return;
      }
      toast.success("Meal deleted");
      router.refresh();
    });
  };

  if (meals.length === 0) {
    return (
      <p className="rounded-md border border-dashed border-border/70 px-3 py-8 text-center text-sm text-muted-foreground">
        No meals logged for this day.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      {meals.map((meal) => (
        <Card key={meal.id}>
          <CardContent className="space-y-3 p-4">
            {editingId === meal.id ? (
              <MealForm
                meal={meal}
                onSuccess={() => {
                  setEditingId(null);
                  router.refresh();
                }}
              />
            ) : (
              <>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="font-semibold">{meal.title}</h3>
                    <p className="text-xs text-muted-foreground">
                      {format(new Date(meal.consumed_at), "PPp")} ·{" "}
                      {meal.meal_category?.charAt(0).toUpperCase()}
                      {meal.meal_category?.slice(1) ?? "Other"}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button type="button" variant="outline" size="icon" onClick={() => setEditingId(meal.id)}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      type="button"
                      variant="destructive"
                      size="icon"
                      disabled={isPending}
                      onClick={() => handleDelete(meal.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {meal.is_junk ? <Badge variant="warning">Junk</Badge> : <Badge variant="default">Clean</Badge>}
                  <span className="text-sm text-muted-foreground">{meal.calories} kcal</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  P {meal.protein_grams}g · C {meal.carbs_grams}g · F {meal.fats_grams}g
                </p>
                {meal.notes ? <p className="text-sm text-muted-foreground">{meal.notes}</p> : null}
              </>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
