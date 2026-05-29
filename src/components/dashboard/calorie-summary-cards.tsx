import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { SummaryMetric } from "@/types/dashboard";

type CalorieSummaryCardsProps = {
  metrics: SummaryMetric[];
};

const trendStyles = {
  up: {
    icon: ArrowUpRight,
    className: "text-emerald-400",
  },
  down: {
    icon: ArrowDownRight,
    className: "text-amber-400",
  },
  neutral: {
    icon: Minus,
    className: "text-muted-foreground",
  },
};

export function CalorieSummaryCards({ metrics }: CalorieSummaryCardsProps) {
  return (
    <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric) => {
        const trend = trendStyles[metric.trend];
        const TrendIcon = trend.icon;

        return (
          <Card key={metric.id} className="transition-transform duration-200 hover:-translate-y-0.5">
            <CardHeader>
              <CardDescription>{metric.label}</CardDescription>
              <CardTitle className="text-2xl">{metric.value}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className={`flex items-center gap-1 text-xs ${trend.className}`}>
                <TrendIcon className="h-3.5 w-3.5" />
                <span>{metric.helper}</span>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </section>
  );
}
