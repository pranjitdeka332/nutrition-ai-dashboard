import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { DashboardData } from "@/types/dashboard";

type MacroProgressSectionProps = {
  macroProgress: DashboardData["macroProgress"];
};

const items = [
  { key: "calories", label: "Calories", unit: "kcal" },
  { key: "protein", label: "Protein", unit: "g" },
  { key: "carbs", label: "Carbs", unit: "g" },
  { key: "fats", label: "Fats", unit: "g" },
] as const;

export function MacroProgressSection({ macroProgress }: MacroProgressSectionProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base sm:text-lg">Macro Progress</CardTitle>
        <CardDescription>Today&apos;s intake vs your targets.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {items.map(({ key, label, unit }) => {
          const { current, target } = macroProgress[key];
          const pct = target > 0 ? Math.min(100, Math.round((current / target) * 100)) : 0;
          return (
            <div key={key} className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>{label}</span>
                <span className="text-muted-foreground">
                  {current} / {target} {unit}
                </span>
              </div>
              <Progress value={pct} />
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
