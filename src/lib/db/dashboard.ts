import { format } from "date-fns";

import { getWeeklyCalorieIntake } from "@/lib/db/analytics";
import { getDailyLogByDate } from "@/lib/db/daily-logs";
import { getMealsByDate } from "@/lib/db/meals";
import { getRecentWeightLogs } from "@/lib/db/weight-logs";
import type { DashboardData } from "@/types/dashboard";
import type { Database } from "@/types/supabase";
import type { SupabaseClient } from "@supabase/supabase-js";

function getDayRange(date = new Date()) {
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);
  const end = new Date(start);
  end.setDate(end.getDate() + 1);
  return { startIso: start.toISOString(), endIso: end.toISOString(), dateKey: format(start, "yyyy-MM-dd") };
}

function buildSummary(data: {
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  cleanRatio: number;
  calorieTarget: number;
  proteinTarget: number;
  carbsTarget: number;
  fatsTarget: number;
}) {
  const caloriePct = data.calorieTarget > 0 ? Math.round((data.calories / data.calorieTarget) * 100) : 0;
  return [
    {
      id: "calories",
      label: "Total Calories",
      value: `${data.calories} kcal`,
      helper: `${caloriePct}% of ${data.calorieTarget} kcal target`,
      trend: data.calories > data.calorieTarget ? "up" : "neutral",
    },
    {
      id: "protein",
      label: "Protein",
      value: `${data.protein} g`,
      helper: `${data.proteinTarget} g target`,
      trend: data.protein >= data.proteinTarget ? "up" : "neutral",
    },
    {
      id: "macros",
      label: "Carbs / Fats",
      value: `${data.carbs} g / ${data.fats} g`,
      helper: `Targets ${data.carbsTarget}g / ${data.fatsTarget}g`,
      trend: "neutral",
    },
    {
      id: "clean-ratio",
      label: "Clean vs Junk",
      value: `${data.cleanRatio}% / ${100 - data.cleanRatio}%`,
      helper: "Today's ratio",
      trend: data.cleanRatio < 70 ? "down" : "up",
    },
  ] as DashboardData["summary"];
}

export async function getDashboardData(
  supabase: SupabaseClient<Database>,
  userId: string,
  userEmail: string,
): Promise<DashboardData> {
  const { startIso, endIso, dateKey } = getDayRange();
  const todayDateLabel = format(new Date(), "EEEE, MMMM d");

  const [meals, dailyLog, weightLogs, weeklyCalories] = await Promise.all([
    getMealsByDate(supabase, userId, startIso, endIso),
    getDailyLogByDate(supabase, userId, dateKey),
    getRecentWeightLogs(supabase, userId, 7),
    getWeeklyCalorieIntake(supabase, userId, 7),
  ]);

  const calorieTarget = dailyLog?.calories_target ?? 2200;
  const proteinTarget = dailyLog?.protein_target ?? 150;
  const carbsTarget = dailyLog?.carbs_target ?? 220;
  const fatsTarget = dailyLog?.fats_target ?? 70;

  const totals = meals.reduce(
    (acc, meal) => {
      acc.calories += meal.calories;
      acc.protein += meal.protein_grams;
      acc.carbs += meal.carbs_grams;
      acc.fats += meal.fats_grams;
      if (!meal.is_junk) acc.cleanCount += 1;
      return acc;
    },
    { calories: 0, protein: 0, carbs: 0, fats: 0, cleanCount: 0 },
  );

  const cleanRatio = meals.length === 0 ? 100 : Math.round((totals.cleanCount / meals.length) * 100);
  const consistencyScore = dailyLog?.consistency_score ?? (meals.length > 0 ? Math.min(100, cleanRatio) : 0);

  return {
    dateLabel: todayDateLabel,
    userEmail,
    summary: buildSummary({
      calories: totals.calories,
      protein: totals.protein,
      carbs: totals.carbs,
      fats: totals.fats,
      cleanRatio,
      calorieTarget,
      proteinTarget,
      carbsTarget,
      fatsTarget,
    }),
    macroProgress: {
      calories: { current: totals.calories, target: calorieTarget },
      protein: { current: totals.protein, target: proteinTarget },
      carbs: { current: totals.carbs, target: carbsTarget },
      fats: { current: totals.fats, target: fatsTarget },
    },
    caloriesByDay: weeklyCalories.map((entry) => ({
      day: entry.day,
      calories: entry.calories,
    })),
    meals: meals.map((meal) => ({
      id: meal.id,
      timestamp: format(new Date(meal.consumed_at), "HH:mm"),
      title: meal.title,
      category: meal.meal_category ?? "other",
      isJunk: meal.is_junk,
      notes: meal.notes ?? undefined,
      calories: meal.calories,
      macros: {
        protein: meal.protein_grams,
        carbs: meal.carbs_grams,
        fats: meal.fats_grams,
      },
    })),
    weights: weightLogs.map((weight) => ({
      id: weight.id,
      day: format(new Date(weight.log_date), "EEE"),
      dateLabel: format(new Date(weight.log_date), "MMM d"),
      value: Number(weight.weight_kg),
    })),
    consistencyScore: Number(consistencyScore),
  };
}
