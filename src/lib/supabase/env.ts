/**
 * Supabase connection settings, resolved once.
 *
 * The public site works without Supabase. Only accounts, progress and
 * anything personal need it. `supabaseConfigured` lets callers degrade
 * gracefully instead of crashing.
 */
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

export const supabaseConfigured = SUPABASE_URL.length > 0 && SUPABASE_ANON_KEY.length > 0;

export const NOT_CONFIGURED_MESSAGE =
  "De database is nog niet gekoppeld. Zet NEXT_PUBLIC_SUPABASE_URL en NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local en start de server opnieuw.";
