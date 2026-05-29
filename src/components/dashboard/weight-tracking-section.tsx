import Link from "next/link";
import { TrendingDown, TrendingUp, Weight } from "lucide-react";

import { WeightTrendChart } from "@/components/weight/weight-trend-chart";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { WeightEntry } from "@/types/dashboard";
import { cn } from "@/lib/utils";

type WeightTrackingSectionProps = {
  weights: WeightEntry[];
};

export function WeightTrackingSection({ weights }: WeightTrackingSectionProps) {
  if (weights.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
            <Weight className="h-4 w-4 text-primary" />
            Weight Tracking
          </CardTitle>
          <CardDescription>Daily trend from your logged entries.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="rounded-md border border-dashed border-border/70 px-3 py-6 text-center text-sm text-muted-foreground">
            No weight entries yet.
          </p>
          <Link href="/weight" className={cn(buttonVariants({ variant: "outline" }), "w-full inline-flex justify-center")}>
            Log weight
          </Link>
        </CardContent>
      </Card>
    );
  }

  const latest = weights.at(-1)?.value ?? 0;
  const first = weights[0]?.value ?? 0;
  const delta = Number((latest - first).toFixed(1));

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
          <Weight className="h-4 w-4 text-primary" />
          Weight Tracking
        </CardTitle>
        <CardDescription>7-day trend from Supabase weight logs.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-2 text-sm">
          {delta <= 0 ? (
            <TrendingDown className="h-4 w-4 text-emerald-400" />
          ) : (
            <TrendingUp className="h-4 w-4 text-amber-400" />
          )}
          <span>
            {delta <= 0 ? "Down" : "Up"} {Math.abs(delta)} kg over period
          </span>
        </div>

        <WeightTrendChart
          values={weights.map((entry) => ({ label: entry.day, value: entry.value }))}
        />

        <Link href="/weight" className={cn(buttonVariants({ variant: "outline" }), "w-full inline-flex justify-center")}>
          Manage weight
        </Link>
      </CardContent>
    </Card>
  );
}
