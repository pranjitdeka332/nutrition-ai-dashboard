import type { SupabaseClient } from "@supabase/supabase-js";

import type { Database } from "@/types/supabase";

type WeightLogInsert = Database["public"]["Tables"]["weight_logs"]["Insert"];
type WeightLogUpdate = Database["public"]["Tables"]["weight_logs"]["Update"];

export async function getRecentWeightLogs(
  supabase: SupabaseClient<Database>,
  userId: string,
  limit = 7,
) {
  const { data, error } = await supabase
    .from("weight_logs")
    .select("*")
    .eq("user_id", userId)
    .order("log_date", { ascending: false })
    .limit(limit);

  if (error) throw new Error(`Failed to fetch weight logs: ${error.message}`);
  return data.reverse();
}

export async function upsertWeightLog(
  supabase: SupabaseClient<Database>,
  weightLog: WeightLogInsert,
) {
  const { data, error } = await supabase
    .from("weight_logs")
    .upsert([weightLog])
    .select("*")
    .single();
  if (error) throw new Error(`Failed to upsert weight log: ${error.message}`);
  return data;
}

export async function updateWeightLog(
  supabase: SupabaseClient<Database>,
  id: string,
  updates: WeightLogUpdate,
) {
  const { data, error } = await supabase
    .from("weight_logs")
    .update(updates)
    .eq("id", id)
    .select("*")
    .single();
  if (error) throw new Error(`Failed to update weight log: ${error.message}`);
  return data;
}

export async function deleteWeightLog(supabase: SupabaseClient<Database>, id: string) {
  const { error } = await supabase.from("weight_logs").delete().eq("id", id);
  if (error) throw new Error(`Failed to delete weight log: ${error.message}`);
}

export async function getWeightLogs(
  supabase: SupabaseClient<Database>,
  userId: string,
  limit = 30,
) {
  const { data, error } = await supabase
    .from("weight_logs")
    .select("*")
    .eq("user_id", userId)
    .order("log_date", { ascending: false })
    .limit(limit);

  if (error) throw new Error(`Failed to fetch weight logs: ${error.message}`);
  return data;
}
