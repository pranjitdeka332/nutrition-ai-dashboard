import { format } from "date-fns";

import { CalorieTrendSection } from "@/components/dashboard/calorie-trend-section";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getWeeklyCalorieIntake } from "@/lib/db/analytics";
import { getWeightLogs } from "@/lib/db/weight-logs";
import { WeightTrendChart } from "@/components/weight/weight-trend-chart";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export default async function AnalyticsPage() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const [weeklyCalories, weightLogs] = await Promise.all([
    getWeeklyCalorieIntake(supabase, user.id, 14),
    getWeightLogs(supabase, user.id, 14),
  ]);

  const weightChart = [...weightLogs]
    .reverse()
    .map((entry) => ({
      label: format(new Date(entry.log_date), "MMM d"),
      value: Number(entry.weight_kg),
    }));

  const avgCalories =
    weeklyCalories.length > 0
      ? Math.round(weeklyCalories.reduce((sum, d) => sum + d.calories, 0) / weeklyCalories.length)
      : 0;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Analytics"
        description="14-day calorie intake and weight trends from your data."
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Avg daily calories (14d)</p>
            <p className="mt-1 text-2xl font-semibold">{avgCalories} kcal</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Days tracked</p>
            <p className="mt-1 text-2xl font-semibold">{weeklyCalories.filter((d) => d.calories > 0).length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Weight entries</p>
            <p className="mt-1 text-2xl font-semibold">{weightLogs.length}</p>
          </CardContent>
        </Card>
      </div>

      <CalorieTrendSection
        values={weeklyCalories.map((entry) => ({ day: entry.day, calories: entry.calories }))}
      />

      <Card>
        <CardHeader>
          <CardTitle>Weight trend (14 days)</CardTitle>
        </CardHeader>
        <CardContent>
          <WeightTrendChart values={weightChart} />
        </CardContent>
      </Card>
    </div>
  );
}
