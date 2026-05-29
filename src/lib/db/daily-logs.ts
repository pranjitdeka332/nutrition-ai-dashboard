import type { SupabaseClient } from "@supabase/supabase-js";

import type { Database } from "@/types/supabase";

type DailyLogInsert = Database["public"]["Tables"]["daily_logs"]["Insert"];
type DailyLogUpdate = Database["public"]["Tables"]["daily_logs"]["Update"];

export async function getDailyLogByDate(
  supabase: SupabaseClient<Database>,
  userId: string,
  logDate: string,
) {
  const { data, error } = await supabase
    .from("daily_logs")
    .select("*")
    .eq("user_id", userId)
    .eq("log_date", logDate)
    .maybeSingle();

  if (error) throw new Error(`Failed to fetch daily log: ${error.message}`);
  return data;
}

export async function upsertDailyLog(
  supabase: SupabaseClient<Database>,
  dailyLog: DailyLogInsert,
) {
  const { data, error } = await supabase
    .from("daily_logs")
    .upsert([dailyLog])
    .select("*")
    .single();
  if (error) throw new Error(`Failed to upsert daily log: ${error.message}`);
  return data;
}

export async function updateDailyLog(
  supabase: SupabaseClient<Database>,
  id: string,
  updates: DailyLogUpdate,
) {
  const { data, error } = await supabase
    .from("daily_logs")
    .update(updates)
    .eq("id", id)
    .select("*")
    .single();
  if (error) throw new Error(`Failed to update daily log: ${error.message}`);
  return data;
}
