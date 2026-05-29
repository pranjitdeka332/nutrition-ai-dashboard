import { format } from "date-fns";
import { redirect } from "next/navigation";

import { AppShell } from "@/components/layout/app-shell";
import { getDailyLogByDate } from "@/lib/db/daily-logs";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const dateKey = format(new Date(), "yyyy-MM-dd");
  const dailyLog = await getDailyLogByDate(supabase, user.id, dateKey);

  return (
    <AppShell userEmail={user.email ?? "User"} consistencyScore={Number(dailyLog?.consistency_score ?? 0)}>
      {children}
    </AppShell>
  );
}
