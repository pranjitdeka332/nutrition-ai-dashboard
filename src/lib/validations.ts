export const MEAL_CATEGORIES = ["breakfast", "lunch", "dinner", "snack", "other"] as const;
export type MealCategory = (typeof MEAL_CATEGORIES)[number];

export function parseMealForm(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  const calories = Number(formData.get("calories"));
  const protein = Number(formData.get("protein_grams") ?? formData.get("protein"));
  const carbs = Number(formData.get("carbs_grams") ?? formData.get("carbs"));
  const fats = Number(formData.get("fats_grams") ?? formData.get("fats"));
  const mealCategory = String(formData.get("meal_category") ?? "other") as MealCategory;
  const notes = String(formData.get("notes") ?? "").trim();
  const isJunk = formData.get("is_junk") === "on" || formData.get("is_junk") === "true";
  const consumedAt = String(formData.get("consumed_at") ?? "").trim();

  const errors: string[] = [];
  if (!title) errors.push("Meal name is required.");
  if (!Number.isFinite(calories) || calories < 0) errors.push("Calories must be a valid number.");
  if (!Number.isFinite(protein) || protein < 0) errors.push("Protein must be a valid number.");
  if (!Number.isFinite(carbs) || carbs < 0) errors.push("Carbs must be a valid number.");
  if (!Number.isFinite(fats) || fats < 0) errors.push("Fats must be a valid number.");
  if (!MEAL_CATEGORIES.includes(mealCategory)) errors.push("Invalid meal category.");

  return {
    errors,
    values: {
      title,
      calories: Math.round(calories),
      protein_grams: Math.round(protein),
      carbs_grams: Math.round(carbs),
      fats_grams: Math.round(fats),
      meal_category: mealCategory,
      notes: notes || null,
      is_junk: isJunk,
      consumed_at: consumedAt || new Date().toISOString(),
    },
  };
}

export function parseWeightForm(formData: FormData) {
  const weightKg = Number(formData.get("weight_kg"));
  const logDate = String(formData.get("log_date") ?? "").trim();

  const errors: string[] = [];
  if (!Number.isFinite(weightKg) || weightKg <= 0) errors.push("Weight must be greater than 0.");
  if (!logDate) errors.push("Date is required.");

  return {
    errors,
    values: { weight_kg: weightKg, log_date: logDate },
  };
}

export function parseTargetsForm(formData: FormData) {
  const caloriesTarget = Number(formData.get("calories_target"));
  const proteinTarget = Number(formData.get("protein_target"));
  const carbsTarget = Number(formData.get("carbs_target"));
  const fatsTarget = Number(formData.get("fats_target"));

  const errors: string[] = [];
  if (!Number.isFinite(caloriesTarget) || caloriesTarget <= 0) errors.push("Calorie target is required.");
  if (!Number.isFinite(proteinTarget) || proteinTarget < 0) errors.push("Protein target is required.");
  if (!Number.isFinite(carbsTarget) || carbsTarget < 0) errors.push("Carbs target is required.");
  if (!Number.isFinite(fatsTarget) || fatsTarget < 0) errors.push("Fats target is required.");

  return {
    errors,
    values: {
      calories_target: Math.round(caloriesTarget),
      protein_target: Math.round(proteinTarget),
      carbs_target: Math.round(carbsTarget),
      fats_target: Math.round(fatsTarget),
    },
  };
}
