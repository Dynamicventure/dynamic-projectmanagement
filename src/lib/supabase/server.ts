import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { getSupabaseEnv } from "@/lib/env";

/** Client Supabase per Server Components, Route Handlers e Server Actions. */
export async function createClient() {
  const env = getSupabaseEnv();
  if (!env) throw new Error("Variabili Supabase non configurate");
  const cookieStore = await cookies();
  return createServerClient(env.url, env.key, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options),
          );
        } catch {
          // Chiamato da un Server Component: i cookie verranno aggiornati dal middleware (M1).
        }
      },
    },
  });
}
