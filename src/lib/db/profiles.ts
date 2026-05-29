import type { SupabaseClient } from "@supabase/supabase-js";

import type { Database } from "@/types/supabase";

type ProfileInsert = Database["public"]["Tables"]["profiles"]["Insert"];
type ProfileUpdate = Database["public"]["Tables"]["profiles"]["Update"];

export async function getProfile(supabase: SupabaseClient<Database>, userId: string) {
  const { data, error } = await supabase.from("profiles").select("*").eq("id", userId).maybeSingle();
  if (error) throw new Error(`Failed to fetch profile: ${error.message}`);
  return data;
}

export async function upsertProfile(
  supabase: SupabaseClient<Database>,
  profile: ProfileInsert,
) {
  const { data, error } = await supabase
    .from("profiles")
    .upsert([profile])
    .select("*")
    .single();

  if (error) throw new Error(`Failed to upsert profile: ${error.message}`);
  return data;
}

export async function updateProfile(
  supabase: SupabaseClient<Database>,
  id: string,
  updates: ProfileUpdate,
) {
  const { data, error } = await supabase
    .from("profiles")
    .update(updates)
    .eq("id", id)
    .select("*")
    .single();

  if (error) throw new Error(`Failed to update profile: ${error.message}`);
  return data;
}
