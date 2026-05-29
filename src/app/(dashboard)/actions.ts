"use server";

import { format } from "date-fns";
import { revalidatePath } from "next/cache";

import { upsertDailyLog } from "@/lib/db/daily-logs";
import { createMeal, deleteMeal, updateMeal } from "@/lib/db/meals";
import { upsertProfile } from "@/lib/db/profiles";
import { deleteWeightLog, upsertWeightLog, updateWeightLog } from "@/lib/db/weight-logs";
import { parseMealForm, parseTargetsForm, parseWeightForm } from "@/lib/validations";
import { createSupabaseServerClient } from "@/lib/supabase/server";

type ActionResult = { error?: string; success?: boolean };

async function getAuthenticatedUser() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("You must be signed in.");
  return { supabase, user };
}

function revalidateAppPaths() {
  revalidatePath("/", "layout");
  ["/", "/meals", "/nutrition", "/weight", "/analytics", "/settings"].forEach((path) =>
    revalidatePath(path),
  );
}

export async function createMealAction(
  _previousState: ActionResult,
  formData: FormData,
): Promise<ActionResult> {
  try {
    const { supabase, user } = await getAuthenticatedUser();
    const { errors, values } = parseMealForm(formData);
    if (errors.length) return { error: errors[0] };

    await createMeal(supabase, {
      user_id: user.id,
      title: values.title,
      calories: values.calories,
      protein_grams: values.protein_grams,
      carbs_grams: values.carbs_grams,
      fats_grams: values.fats_grams,
      meal_category: values.meal_category,
      notes: values.notes,
      is_junk: values.is_junk,
      consumed_at: values.consumed_at,
    });

    revalidateAppPaths();
    return { success: true };
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Failed to create meal." };
  }
}

export async function updateMealAction(
  mealId: string,
  _previousState: ActionResult,
  formData: FormData,
): Promise<ActionResult> {
  try {
    const { supabase } = await getAuthenticatedUser();
    const { errors, values } = parseMealForm(formData);
    if (errors.length) return { error: errors[0] };

    await updateMeal(supabase, mealId, {
      title: values.title,
      calories: values.calories,
      protein_grams: values.protein_grams,
      carbs_grams: values.carbs_grams,
      fats_grams: values.fats_grams,
      meal_category: values.meal_category,
      notes: values.notes,
      is_junk: values.is_junk,
      consumed_at: values.consumed_at,
      updated_at: new Date().toISOString(),
    });

    revalidateAppPaths();
    return { success: true };
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Failed to update meal." };
  }
}

export async function deleteMealAction(mealId: string): Promise<ActionResult> {
  try {
    const { supabase } = await getAuthenticatedUser();
    await deleteMeal(supabase, mealId);
    revalidateAppPaths();
    return { success: true };
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Failed to delete meal." };
  }
}

export async function saveWeightAction(
  _previousState: ActionResult,
  formData: FormData,
): Promise<ActionResult> {
  try {
    const { supabase, user } = await getAuthenticatedUser();
    const { errors, values } = parseWeightForm(formData);
    if (errors.length) return { error: errors[0] };

    await upsertWeightLog(supabase, {
      user_id: user.id,
      log_date: values.log_date,
      weight_kg: values.weight_kg,
    });

    revalidateAppPaths();
    return { success: true };
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Failed to save weight." };
  }
}

export async function updateWeightAction(
  weightId: string,
  _previousState: ActionResult,
  formData: FormData,
): Promise<ActionResult> {
  try {
    const { supabase } = await getAuthenticatedUser();
    const { errors, values } = parseWeightForm(formData);
    if (errors.length) return { error: errors[0] };

    await updateWeightLog(supabase, weightId, {
      log_date: values.log_date,
      weight_kg: values.weight_kg,
      updated_at: new Date().toISOString(),
    });

    revalidateAppPaths();
    return { success: true };
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Failed to update weight." };
  }
}

export async function deleteWeightAction(weightId: string): Promise<ActionResult> {
  try {
    const { supabase } = await getAuthenticatedUser();
    await deleteWeightLog(supabase, weightId);
    revalidateAppPaths();
    return { success: true };
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Failed to delete weight." };
  }
}

export async function saveTargetsAction(
  _previousState: ActionResult,
  formData: FormData,
): Promise<ActionResult> {
  try {
    const { supabase, user } = await getAuthenticatedUser();
    const { errors, values } = parseTargetsForm(formData);
    if (errors.length) return { error: errors[0] };

    const logDate = format(new Date(), "yyyy-MM-dd");
    await upsertDailyLog(supabase, {
      user_id: user.id,
      log_date: logDate,
      calories_target: values.calories_target,
      protein_target: values.protein_target,
      carbs_target: values.carbs_target,
      fats_target: values.fats_target,
    });

    revalidateAppPaths();
    return { success: true };
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Failed to save targets." };
  }
}

export async function saveProfileAction(
  _previousState: ActionResult,
  formData: FormData,
): Promise<ActionResult> {
  try {
    const { supabase, user } = await getAuthenticatedUser();
    const fullName = String(formData.get("full_name") ?? "").trim();
    if (!fullName) return { error: "Name is required." };

    await upsertProfile(supabase, { id: user.id, full_name: fullName });
    revalidateAppPaths();
    return { success: true };
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Failed to save profile." };
  }
}
