import { Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type InsightCardProps = {
  consistencyScore: number;
  junkMealCount: number;
  mealCount: number;
  calorieProgress: number;
};

export function InsightCard({
  consistencyScore,
  junkMealCount,
  mealCount,
  calorieProgress,
}: InsightCardProps) {
  const macroAlignment =
    calorieProgress >= 90 && calorieProgress <= 110
      ? "On target"
      : calorieProgress > 110
        ? "Above target"
        : "Below target";

  const insight =
    mealCount === 0
      ? "Log your first meal today to unlock personalized nutrition insights."
      : junkMealCount === 0
        ? "Great discipline today — all logged meals are clean. Keep protein steady across meals."
        : "Junk events detected today. Try spacing meals every 3–4 hours and front-loading protein at lunch.";

  return (
    <Card className="bg-primary/10">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
          <Sparkles className="h-4 w-4 text-primary" />
          Today&apos;s Behavioral Insight
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-foreground/90">{insight}</p>
        <div className="flex flex-wrap gap-2">
          <Badge variant="muted">Consistency: {Math.round(consistencyScore)}%</Badge>
          <Badge variant="muted">Junk events: {junkMealCount}</Badge>
          <Badge variant="muted">Calories: {macroAlignment}</Badge>
        </div>
      </CardContent>
    </Card>
  );
}
