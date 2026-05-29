import type { SupabaseClient } from "@supabase/supabase-js";

import type { Database } from "@/types/supabase";

type MealInsert = Database["public"]["Tables"]["meals"]["Insert"];
type MealUpdate = Database["public"]["Tables"]["meals"]["Update"];

export async function getMealsByDate(
  supabase: SupabaseClient<Database>,
  userId: string,
  startIso: string,
  endIso: string,
) {
  const { data, error } = await supabase
    .from("meals")
    .select("*")
    .eq("user_id", userId)
    .gte("consumed_at", startIso)
    .lt("consumed_at", endIso)
    .order("consumed_at", { ascending: true });

  if (error) throw new Error(`Failed to fetch meals: ${error.message}`);
  return data;
}

export async function createMeal(supabase: SupabaseClient<Database>, meal: MealInsert) {
  const { data, error } = await supabase.from("meals").insert(meal).select("*").single();
  if (error) throw new Error(`Failed to create meal: ${error.message}`);
  return data;
}

export async function updateMeal(
  supabase: SupabaseClient<Database>,
  mealId: string,
  updates: MealUpdate,
) {
  const { data, error } = await supabase
    .from("meals")
    .update(updates)
    .eq("id", mealId)
    .select("*")
    .single();
  if (error) throw new Error(`Failed to update meal: ${error.message}`);
  return data;
}

export async function deleteMeal(supabase: SupabaseClient<Database>, mealId: string) {
  const { error } = await supabase.from("meals").delete().eq("id", mealId);
  if (error) throw new Error(`Failed to delete meal: ${error.message}`);
}

export async function getMealById(supabase: SupabaseClient<Database>, mealId: string) {
  const { data, error } = await supabase.from("meals").select("*").eq("id", mealId).single();
  if (error) throw new Error(`Failed to fetch meal: ${error.message}`);
  return data;
}
