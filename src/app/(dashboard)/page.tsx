import Link from "next/link";

import { CalorieSummaryCards } from "@/components/dashboard/calorie-summary-cards";
import { CalorieTrendSection } from "@/components/dashboard/calorie-trend-section";
import { DailyMealsSection } from "@/components/dashboard/daily-meals-section";
import { InsightCard } from "@/components/dashboard/insight-card";
import { MacroProgressSection } from "@/components/dashboard/macro-progress-section";
import { WeightTrackingSection } from "@/components/dashboard/weight-tracking-section";
import { PageHeader } from "@/components/layout/page-header";
import { buttonVariants } from "@/components/ui/button";
import { getDashboardData } from "@/lib/db/dashboard";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { cn } from "@/lib/utils";

export default async function DashboardPage() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const dashboardData = await getDashboardData(supabase, user.id, user.email ?? "User");
  const junkMealCount = dashboardData.meals.filter((meal) => meal.isJunk).length;
  const calorieProgress =
    dashboardData.macroProgress.calories.target > 0
      ? Math.round(
          (dashboardData.macroProgress.calories.current / dashboardData.macroProgress.calories.target) * 100,
        )
      : 0;

  return (
    <div className="space-y-4 sm:space-y-6">
      <PageHeader
        title="Dashboard"
        description={dashboardData.dateLabel}
        action={
          <Link href="/meals" className={cn(buttonVariants({ variant: "default" }))}>
            Log meal
          </Link>
        }
      />

      <CalorieSummaryCards metrics={dashboardData.summary} />

      <div className="grid gap-4 xl:grid-cols-3">
        <div className="space-y-4 xl:col-span-2">
          <MacroProgressSection macroProgress={dashboardData.macroProgress} />
          <CalorieTrendSection values={dashboardData.caloriesByDay} />
          <DailyMealsSection meals={dashboardData.meals} />
        </div>
        <div className="space-y-4">
          <WeightTrackingSection weights={dashboardData.weights} />
          <InsightCard
            consistencyScore={dashboardData.consistencyScore}
            junkMealCount={junkMealCount}
            mealCount={dashboardData.meals.length}
            calorieProgress={calorieProgress}
          />
        </div>
      </div>
    </div>
  );
}
