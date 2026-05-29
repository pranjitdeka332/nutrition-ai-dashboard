import { MacroProgressSection } from "@/components/dashboard/macro-progress-section";
import { TargetsForm } from "@/components/settings/targets-form";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getMacroTotalsForDate } from "@/lib/db/analytics";
import { getDailyLogByDate } from "@/lib/db/daily-logs";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { format } from "date-fns";

export default async function NutritionPage() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const dateKey = format(new Date(), "yyyy-MM-dd");
  const [dailyLog, macroTotals] = await Promise.all([
    getDailyLogByDate(supabase, user.id, dateKey),
    getMacroTotalsForDate(supabase, user.id),
  ]);

  const macroProgress = {
    calories: {
      current: macroTotals.totals.calories,
      target: dailyLog?.calories_target ?? 2200,
    },
    protein: {
      current: macroTotals.totals.protein,
      target: dailyLog?.protein_target ?? 150,
    },
    carbs: {
      current: macroTotals.totals.carbs,
      target: dailyLog?.carbs_target ?? 220,
    },
    fats: {
      current: macroTotals.totals.fats,
      target: dailyLog?.fats_target ?? 70,
    },
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Nutrition"
        description="Macro intake vs targets for today."
      />

      <MacroProgressSection macroProgress={macroProgress} />

      <Card>
        <CardHeader>
          <CardTitle>Daily targets</CardTitle>
        </CardHeader>
        <CardContent>
          <TargetsForm
            defaults={{
              calories_target: dailyLog?.calories_target ?? 2200,
              protein_target: dailyLog?.protein_target ?? 150,
              carbs_target: dailyLog?.carbs_target ?? 220,
              fats_target: dailyLog?.fats_target ?? 70,
            }}
          />
        </CardContent>
      </Card>
    </div>
  );
}
