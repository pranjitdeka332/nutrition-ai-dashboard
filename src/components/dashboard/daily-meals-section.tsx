import Link from "next/link";
import { Clock3, Flame, Utensils } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { MealEntry } from "@/types/dashboard";
import { cn } from "@/lib/utils";

type DailyMealsSectionProps = {
  meals: MealEntry[];
};

export function DailyMealsSection({ meals }: DailyMealsSectionProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between gap-3">
        <div>
          <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
            <Utensils className="h-4 w-4 text-primary" />
            Daily Meals Timeline
          </CardTitle>
          <CardDescription>Live meals from your Supabase log.</CardDescription>
        </div>
        <Link href="/meals" className={cn(buttonVariants({ variant: "outline", size: "sm" }))}>
          Manage
        </Link>
      </CardHeader>
      <CardContent className="space-y-4">
        {meals.length === 0 ? (
          <p className="rounded-md border border-dashed border-border/70 px-3 py-6 text-center text-sm text-muted-foreground">
            No meals logged today yet.
          </p>
        ) : null}
        {meals.map((meal) => (
          <article
            key={meal.id}
            className="rounded-lg border border-border/70 bg-muted/20 p-3 transition-colors hover:bg-muted/35"
          >
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <h4 className="text-sm font-semibold sm:text-base">{meal.title}</h4>
                <Badge variant="muted">{meal.category}</Badge>
                {meal.isJunk ? (
                  <Badge variant="warning">Junk Event</Badge>
                ) : (
                  <Badge variant="default">Clean Meal</Badge>
                )}
              </div>

              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1">
                  <Clock3 className="h-3.5 w-3.5" />
                  {meal.timestamp}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Flame className="h-3.5 w-3.5" />
                  {meal.calories} kcal
                </span>
              </div>
            </div>
            <p className="mt-2 rounded-md bg-background/60 px-3 py-2 text-xs text-muted-foreground">
              P {meal.macros.protein}g / C {meal.macros.carbs}g / F {meal.macros.fats}g
            </p>

            {meal.notes ? <p className="mt-2 text-xs text-muted-foreground">{meal.notes}</p> : null}
          </article>
        ))}
      </CardContent>
    </Card>
  );
}
