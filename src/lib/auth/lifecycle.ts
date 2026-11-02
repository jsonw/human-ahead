import type { User } from "@supabase/supabase-js";
import { createAdminClient } from "@/lib/supabase/admin";
import { sendEmail } from "@/lib/email";
import { welcome } from "@/lib/email/templates";
import { track } from "@/lib/analytics";

/**
 * Runs once per account after the first verified sign-in: welcome mail,
 * signup event. Idempotent via profiles.welcome_sent_at.
 */
export async function onFirstLogin(user: User) {
  const admin = createAdminClient();
  if (!admin || !user.email) return;
  const { data } = await admin.from("profiles").select("full_name, welcome_sent_at").eq("id", user.id).maybeSingle();
  if (!data || data.welcome_sent_at) return;
  const optIn = user.user_metadata?.newsletter_opt_in === true;
  const now = new Date().toISOString();
  const { error } = await admin.from("profiles").update({ welcome_sent_at: now, last_active_at: now, ...(optIn ? { newsletter_consent_at: now } : {}) }).eq("id", user.id).is("welcome_sent_at", null);
  if (error) return;
  const t = welcome((data.full_name as string) || "");
  await sendEmail({ to: user.email, subject: t.subject, html: t.html, text: t.text, template: "welcome", userId: user.id });
  await track("signup_verified", { provider: user.app_metadata?.provider ?? "email" }, user.id);
}
