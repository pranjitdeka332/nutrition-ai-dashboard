import { PageHeader } from "@/components/layout/page-header";
import { ProfileForm } from "@/components/settings/profile-form";
import { TargetsForm } from "@/components/settings/targets-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getDailyLogByDate } from "@/lib/db/daily-logs";
import { getProfile } from "@/lib/db/profiles";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { format } from "date-fns";

export default async function SettingsPage() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const dateKey = format(new Date(), "yyyy-MM-dd");
  const [profile, dailyLog] = await Promise.all([
    getProfile(supabase, user.id),
    getDailyLogByDate(supabase, user.id, dateKey),
  ]);

  return (
    <div className="space-y-6">
      <PageHeader title="Settings" description="Manage your profile and nutrition targets." />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Profile</CardTitle>
          </CardHeader>
          <CardContent>
            <ProfileForm defaultName={profile?.full_name ?? ""} email={user.email ?? ""} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Nutrition targets</CardTitle>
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
    </div>
  );
}
