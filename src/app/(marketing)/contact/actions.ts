"use server";

import { z } from "zod";
import { company } from "@/config/company";
import { sendEmail } from "@/lib/email";
import { supportReceipt } from "@/lib/email/templates";
import { clientKey, rateLimit } from "@/lib/rate-limit";
import { getSession } from "@/lib/session";
import { createAdminClient } from "@/lib/supabase/admin";
import { NOT_CONFIGURED_MESSAGE } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

export type ContactResult = { ok: boolean; message: string; errors?: Record<string, string> } | null;

const schema = z.object({
  kind: z.enum(["help", "account", "billing", "content", "correction", "contact", "press"]),
  name: z.string().trim().min(2, "Vul je naam in.").max(120),
  email: z.email("Dit lijkt geen geldig e-mailadres."),
  company: z.string().trim().max(120).optional().default(""),
  url: z.string().trim().max(500).optional().default(""),
  message: z.string().trim().min(10, "Vertel in een paar zinnen waar het over gaat.").max(4000),
  // Honeypot: real people leave this empty.
  website: z.string().max(0).optional().default(""),
});

export async function submitContact(_prev: ContactResult, form: FormData): Promise<ContactResult> {
  const parsed = schema.safeParse({ kind: form.get("kind") || "contact", name: form.get("name"), email: form.get("email"), company: form.get("company") ?? "", url: form.get("url") ?? "", message: form.get("message"), website: form.get("website") ?? "" });
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const i of parsed.error.issues) {
      const k = i.path[0];
      if (typeof k === "string" && !errors[k]) errors[k] = i.message;
    }
    if (errors.website) return { ok: true, message: "Bedankt." }; // bot: pretend success, store nothing
    return { ok: false, message: "Er ontbreekt nog iets. Loop de gemarkeerde velden na.", errors };
  }
  const limit = await rateLimit("contact", await clientKey(), 5, 3600);
  if (!limit.ok) return { ok: false, message: "Te veel berichten in korte tijd. Probeer het over een uur opnieuw of mail ons direct." };

  const session = await getSession();
  const supabase = await createClient();
  if (!supabase) return { ok: false, message: NOT_CONFIGURED_MESSAGE };
  const { error } = await supabase.from("leads").insert({ kind: parsed.data.kind, name: parsed.data.name, email: parsed.data.email, company: parsed.data.company, url: parsed.data.url, message: parsed.data.message, user_id: session && !session.isDemo ? session.user.id : null });
  if (error) {
    console.error("contact insert failed", error.message);
    return { ok: false, message: `Versturen lukte niet. Mail ons direct op ${company.supportEmail}.` };
  }
  const t = supportReceipt(parsed.data.name, labelFor(parsed.data.kind));
  await sendEmail({ to: parsed.data.email, subject: t.subject, html: t.html, text: t.text, template: "support_receipt", userId: session?.user.id ?? null });
  // Notify the team (service role not required; plain send).
  const admin = createAdminClient();
  if (admin) await sendEmail({ to: company.supportEmail, subject: `[${labelFor(parsed.data.kind)}] ${parsed.data.name}`, html: `<p>${escapeHtml(parsed.data.message).replace(/\n/g, "<br>")}</p><p>${escapeHtml(parsed.data.email)}${parsed.data.url ? ` · ${escapeHtml(parsed.data.url)}` : ""}</p>`, text: `${parsed.data.message}\n\n${parsed.data.email}${parsed.data.url ? ` · ${parsed.data.url}` : ""}`, template: "support_notify", userId: null });
  return { ok: true, message: "Ontvangen. Een mens antwoordt doorgaans binnen één werkdag; je krijgt een bevestiging per e-mail." };
}

function labelFor(kind: string) {
  return ({ help: "Hulp", account: "Account", billing: "Facturatie", content: "Inhoud", correction: "Correctie", contact: "Contact", press: "Pers" } as Record<string, string>)[kind] ?? kind;
}
const escapeHtml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
