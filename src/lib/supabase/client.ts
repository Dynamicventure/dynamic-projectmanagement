import { createBrowserClient } from "@supabase/ssr";
import { getSupabaseEnv } from "@/lib/env";

/** Client Supabase per i componenti lato browser. */
export function createClient() {
  const env = getSupabaseEnv();
  if (!env) throw new Error("Variabili Supabase non configurate");
  return createBrowserClient(env.url, env.key);
}
