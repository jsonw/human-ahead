import { createAdminClient } from "@/lib/supabase/admin";
import { site } from "@/config/site";

/**
 * Transactional e-mail. Provider: Resend when RESEND_API_KEY is set;
 * otherwise messages are logged (email_log with provider 'log' and, in
 * development, to the console) so every flow is testable without keys.
 * Marketing mail never goes through here without a consent check by the
 * caller (see lib/email/newsletter.ts).
 */

export type Mail = { to: string; subject: string; html: string; text: string; template: string; userId?: string | null };

const FROM = process.env.EMAIL_FROM ?? `Human Ahead <no-reply@humanahead.nl>`;

export async function sendEmail(mail: Mail): Promise<{ ok: boolean; provider: string; id?: string }> {
  const key = process.env.RESEND_API_KEY;
  let result: { ok: boolean; provider: string; id?: string };
  if (key) {
    try {
      const { Resend } = await import("resend");
      const resend = new Resend(key);
      const { data, error } = await resend.emails.send({ from: FROM, to: mail.to, subject: mail.subject, html: mail.html, text: mail.text, replyTo: site.email });
      result = error ? { ok: false, provider: "resend" } : { ok: true, provider: "resend", id: data?.id };
    } catch {
      result = { ok: false, provider: "resend" };
    }
  } else {
    if (process.env.NODE_ENV !== "production") console.info(`[email:log] → ${mail.to} · ${mail.template} · ${mail.subject}`);
    result = { ok: true, provider: "log" };
  }
  const admin = createAdminClient();
  if (admin) {
    await admin.from("email_log").insert({ user_id: mail.userId ?? null, to_email: mail.to, template: mail.template, provider: result.provider, provider_id: result.id ?? null, status: result.ok ? "sent" : "failed" });
  }
  return result;
}

export const emailConfigured = Boolean(process.env.RESEND_API_KEY);
