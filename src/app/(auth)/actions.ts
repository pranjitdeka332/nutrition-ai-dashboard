"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { upsertProfile } from "@/lib/db/profiles";
import { getAuthCallbackUrl } from "@/lib/site-url";
import { createSupabaseServerClient } from "@/lib/supabase/server";

function getAuthFormValues(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "").trim();
  return { email, password };
}

export async function signInAction(
  _previousState: { error?: string } | void,
  formData: FormData,
) {
  const { email, password } = getAuthFormValues(formData);
  const supabase = await createSupabaseServerClient();

  if (!email || !password) {
    return { error: "Email and password are required." };
  }

  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    return { error: error.message };
  }

  revalidatePath("/", "layout");
  redirect("/");
}

export async function signUpAction(
  _previousState: { error?: string } | void,
  formData: FormData,
) {
  const { email, password } = getAuthFormValues(formData);
  const supabase = await createSupabaseServerClient();

  if (!email || !password) {
    return { error: "Email and password are required." };
  }

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: getAuthCallbackUrl(),
    },
  });
  if (error) {
    return { error: error.message };
  }

  if (data.user && !data.session) {
    return {
      success: "Check your email to confirm your account, then sign in.",
    };
  }

  if (data.user) {
    await upsertProfile(supabase, {
      id: data.user.id,
      full_name: email.split("@")[0],
    });
  }

  revalidatePath("/", "layout");
  redirect("/");
}

export async function signOutAction() {
  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut();
  revalidatePath("/", "layout");
  redirect("/login");
}
