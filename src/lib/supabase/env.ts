type RequiredEnvVar = "NEXT_PUBLIC_SUPABASE_URL" | "NEXT_PUBLIC_SUPABASE_ANON_KEY";

function readEnvValue(key: RequiredEnvVar): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

export function getSupabaseEnv() {
  return {
    url: readEnvValue("NEXT_PUBLIC_SUPABASE_URL"),
    anonKey: readEnvValue("NEXT_PUBLIC_SUPABASE_ANON_KEY"),
  };
}
