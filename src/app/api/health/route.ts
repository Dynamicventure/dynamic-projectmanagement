import { NextResponse } from "next/server";
import { getSupabaseEnv } from "@/lib/env";

export const dynamic = "force-dynamic";

/** Verifica che l'app risponda e che Supabase sia raggiungibile (se configurato). */
export async function GET() {
  const env = getSupabaseEnv();
  let supabase: "non_configurato" | "ok" | "errore" = "non_configurato";

  if (env) {
    try {
      const res = await fetch(`${env.url}/auth/v1/health`, {
        headers: { apikey: env.key },
        cache: "no-store",
        signal: AbortSignal.timeout(5000),
      });
      supabase = res.ok ? "ok" : "errore";
    } catch {
      supabase = "errore";
    }
  }

  return NextResponse.json({
    status: "ok",
    versione: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? "locale",
    supabase,
  });
}
