import { createClient } from "@supabase/supabase-js";
import { SUPABASE_URL } from "./env";

/**
 * Service-role client. SERVER ONLY. Bypasses RLS — use it exclusively for
 * operations that are already authorized elsewhere (verified webhooks,
 * admin actions after `requireAdmin`, account deletion by the owner).
 * Never import this from a client component.
 */
export function createAdminClient() {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!SUPABASE_URL || !key) return null;
  return createClient(SUPABASE_URL, key, { auth: { autoRefreshToken: false, persistSession: false } });
}
