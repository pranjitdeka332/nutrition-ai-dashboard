import { format } from "date-fns";

import { MealForm } from "@/components/meals/meal-form";
import { MealList } from "@/components/meals/meal-list";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getMealsByDate } from "@/lib/db/meals";
import { createSupabaseServerClient } from "@/lib/supabase/server";

function getDayRange(date = new Date()) {
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);
  const end = new Date(start);
  end.setDate(end.getDate() + 1);
  return { startIso: start.toISOString(), endIso: end.toISOString() };
}

export default async function MealsPage() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { startIso, endIso } = getDayRange();
  const meals = await getMealsByDate(supabase, user.id, startIso, endIso);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Meals"
        description={`Track, edit, and delete meals for ${format(new Date(), "MMMM d, yyyy")}.`}
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Add meal</CardTitle>
          </CardHeader>
          <CardContent>
            <MealForm />
          </CardContent>
        </Card>

        <div>
          <h2 className="mb-3 text-lg font-semibold">Today&apos;s meals</h2>
          <MealList meals={meals} />
        </div>
      </div>
    </div>
  );
}
