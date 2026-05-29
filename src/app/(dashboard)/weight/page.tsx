import { PageHeader } from "@/components/layout/page-header";
import { WeightForm } from "@/components/weight/weight-form";
import { WeightHistoryList } from "@/components/weight/weight-history-list";
import { WeightTrendChart } from "@/components/weight/weight-trend-chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getWeightLogs } from "@/lib/db/weight-logs";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { format } from "date-fns";

export default async function WeightPage() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const entries = await getWeightLogs(supabase, user.id, 30);
  const chartValues = [...entries]
    .reverse()
    .slice(-14)
    .map((entry) => ({
      label: format(new Date(entry.log_date), "MMM d"),
      value: Number(entry.weight_kg),
    }));

  return (
    <div className="space-y-6">
      <PageHeader title="Weight" description="Log, edit, and review your bodyweight trend." />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Add / update entry</CardTitle>
          </CardHeader>
          <CardContent>
            <WeightForm />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Weight trend</CardTitle>
          </CardHeader>
          <CardContent>
            <WeightTrendChart values={chartValues} />
          </CardContent>
        </Card>
      </div>

      <div>
        <h2 className="mb-3 text-lg font-semibold">History</h2>
        <WeightHistoryList entries={entries} />
      </div>
    </div>
  );
}
