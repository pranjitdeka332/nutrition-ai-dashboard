export type MacroBreakdown = {
  protein: number;
  carbs: number;
  fats: number;
};

export type SummaryMetric = {
  id: string;
  label: string;
  value: string;
  helper: string;
  trend: "up" | "down" | "neutral";
};

export type MealItem = {
  id: string;
  name: string;
  calories: number;
  macros: MacroBreakdown;
};

export type MealEntry = {
  id: string;
  timestamp: string;
  title: string;
  category: string;
  isJunk: boolean;
  notes?: string;
  calories: number;
  macros: MacroBreakdown;
};

export type WeightEntry = {
  id: string;
  day: string;
  dateLabel: string;
  value: number;
};

export type MacroProgressItem = {
  current: number;
  target: number;
};

export type DashboardData = {
  dateLabel: string;
  summary: SummaryMetric[];
  macroProgress: {
    calories: MacroProgressItem;
    protein: MacroProgressItem;
    carbs: MacroProgressItem;
    fats: MacroProgressItem;
  };
  caloriesByDay: Array<{ day: string; calories: number }>;
  meals: MealEntry[];
  weights: WeightEntry[];
  userEmail: string;
  consistencyScore: number;
};
