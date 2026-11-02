import { createClient, getProfile } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

/**
 * Server-side admin authorization + audit logging. Every admin action
 * calls `requireAdmin()` first and `audit()` after a successful change.
 * Client-side checks only decide what to render; they never authorize.
 */
export async function requireAdmin() {
  const profile = await getProfile();
  const supabase = await createClient();
  if (!profile || profile.role !== "admin" || !supabase) return null;
  return { profile, supabase, admin: createAdminClient() };
}

export type AuditAction =
  | "user.role"
  | "user.plan"
  | "user.suspend"
  | "user.unsuspend"
  | "user.reset_password"
  | "user.delete"
  | "content.status"
  | "course.status"
  | "lead.status"
  | "settings.update";

export async function audit(adminId: string, action: AuditAction, targetType: string, targetId: string | null, metadata: Record<string, string | number | boolean | null> = {}) {
  const supabase = await createClient();
  if (!supabase) return;
  // Never log secrets or passwords: metadata is restricted to primitives chosen by the caller.
  await supabase.from("admin_audit_log").insert({ admin_id: adminId, action, target_type: targetType, target_id: targetId, metadata });
}
