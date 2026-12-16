/**
 * Lettura centralizzata delle variabili pubbliche di Supabase.
 * Restituisce null se non configurate, così il deploy vuoto (M0) funziona anche senza.
 */
export function getSupabaseEnv(): { url: string; key: string } | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;
  return { url, key };
}
