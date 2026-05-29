import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type CalorieTrendSectionProps = {
  values: Array<{ day: string; calories: number }>;
};

export function CalorieTrendSection({ values }: CalorieTrendSectionProps) {
  if (values.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-base sm:text-lg">Calorie Trend</CardTitle>
          <CardDescription>7-day calorie intake from meals</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="rounded-md border border-dashed border-border/70 px-3 py-6 text-center text-sm text-muted-foreground">
            Add daily logs to view your calorie trend.
          </p>
        </CardContent>
      </Card>
    );
  }

  const max = Math.max(...values.map((item) => item.calories), 1);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base sm:text-lg">Calorie Trend</CardTitle>
        <CardDescription>7-day calorie intake from meals</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex h-40 items-end gap-2">
          {values.map((entry) => {
            const heightPercent = Math.round((entry.calories / max) * 100);
            return (
              <div key={entry.day} className="flex flex-1 flex-col items-center gap-2">
                <div className="flex h-32 w-full items-end rounded-md bg-muted/40 p-1">
                  <div
                    className="w-full rounded-sm bg-primary/80 transition-all duration-500"
                    style={{ height: `${heightPercent}%` }}
                  />
                </div>
                <p className="text-xs text-muted-foreground">{entry.day}</p>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
