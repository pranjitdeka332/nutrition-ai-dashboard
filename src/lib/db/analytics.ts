import { format, subDays } from "date-fns";

import { getMealsByDate } from "@/lib/db/meals";
import type { Database } from "@/types/supabase";
import type { SupabaseClient } from "@supabase/supabase-js";

function getDayRange(date: Date) {
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);
  const end = new Date(start);
  end.setDate(end.getDate() + 1);
  return { startIso: start.toISOString(), endIso: end.toISOString(), dateKey: format(start, "yyyy-MM-dd") };
}

export async function getWeeklyCalorieIntake(
  supabase: SupabaseClient<Database>,
  userId: string,
  days = 7,
) {
  const results: Array<{ day: string; calories: number; dateKey: string }> = [];

  for (let i = days - 1; i >= 0; i -= 1) {
    const date = subDays(new Date(), i);
    const { startIso, endIso, dateKey } = getDayRange(date);
    const meals = await getMealsByDate(supabase, userId, startIso, endIso);
    const calories = meals.reduce((sum, meal) => sum + meal.calories, 0);
    results.push({ day: format(date, "EEE"), calories, dateKey });
  }

  return results;
}

export async function getMacroTotalsForDate(
  supabase: SupabaseClient<Database>,
  userId: string,
  date = new Date(),
) {
  const { startIso, endIso, dateKey } = getDayRange(date);
  const meals = await getMealsByDate(supabase, userId, startIso, endIso);

  return {
    dateKey,
    totals: meals.reduce(
      (acc, meal) => {
        acc.calories += meal.calories;
        acc.protein += meal.protein_grams;
        acc.carbs += meal.carbs_grams;
        acc.fats += meal.fats_grams;
        return acc;
      },
      { calories: 0, protein: 0, carbs: 0, fats: 0 },
    ),
    mealCount: meals.length,
  };
}
