"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { site } from "@/config/site";
import { sendEmail } from "@/lib/email";
import { accountDeleted } from "@/lib/email/templates";
import { rateLimit } from "@/lib/rate-limit";
import { getSession } from "@/lib/session";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

type Result = { ok: boolean; message?: string } | null;

export async function updateProfile(_prev: Result, form: FormData): Promise<Result> {
  const session = await getSession();
  if (!session) return { ok: false, message: "Je bent niet ingelogd." };
  const parsed = z.object({ fullName: z.string().trim().min(2).max(120), company: z.string().trim().max(120) }).safeParse({ fullName: form.get("fullName"), company: form.get("company") ?? "" });
  if (!parsed.success) return { ok: false, message: "Vul minstens je naam in." };
  const ok = await session.repo.updateProfile(parsed.data);
  revalidatePath("/app", "layout");
  return ok ? { ok: true, message: "Opgeslagen." } : { ok: false, message: "Opslaan mislukt." };
}

export async function updateBusiness(_prev: Result, form: FormData): Promise<Result> {
  const session = await getSession();
  if (!session) return { ok: false, message: "Je bent niet ingelogd." };
  const str = (k: string, max = 500) => z.string().trim().max(max).safeParse(form.get(k) ?? "").data ?? "";
  const ok = await session.repo.saveBusiness({
    name: str("name", 120),
    website: str("website", 200),
    sector: str("sector", 120),
    audience: str("audience"),
    services: str("services", 1000),
    objectives: str("objectives", 1000),
    competitors: String(form.get("competitors") ?? "").split(",").map((s) => s.trim()).filter(Boolean).slice(0, 10),
    brandDescription: str("brandDescription", 2000),
  });
  revalidatePath("/app/profile");
  return ok ? { ok: true, message: "Opgeslagen." } : { ok: false, message: "Opslaan mislukt." };
}

export async function updateSettings(_prev: Result, form: FormData): Promise<Result> {
  const session = await getSession();
  if (!session) return { ok: false, message: "Je bent niet ingelogd." };
  const certificatePublic = form.get("certificatePublic") === "on";
  const ok = await session.repo.updateProfile({ learningReminders: form.get("learningReminders") === "on", certificatePublic });
  if (ok) await session.repo.setCertificatesPublic(certificatePublic);
  revalidatePath("/app", "layout");
  return ok ? { ok: true, message: "Opgeslagen." } : { ok: false, message: "Opslaan mislukt." };
}

/** Marketing consent is separate from the account: explicit opt-in, timestamped, revocable. */
export async function updateNewsletterConsent(_prev: Result, form: FormData): Promise<Result> {
  const session = await getSession();
  if (!session) return { ok: false, message: "Je bent niet ingelogd." };
  if (session.isDemo) return { ok: true, message: "In de demo wordt dit niet opgeslagen." };
  const supabase = await createClient();
  if (!supabase) return { ok: false, message: "De database is niet gekoppeld." };
  const on = form.get("newsletter") === "on";
  const now = new Date().toISOString();
  const { error } = await supabase.from("profiles").update(on ? { newsletter_consent_at: now, newsletter_unsubscribed_at: null } : { newsletter_unsubscribed_at: now }).eq("id", session.user.id);
  revalidatePath("/app/settings");
  return error ? { ok: false, message: "Opslaan mislukt." } : { ok: true, message: on ? "Je krijgt de nieuwsbrief. Afmelden kan altijd, hier of via de link onderaan elke e-mail." : "Afgemeld." };
}

export async function updatePassword(_prev: Result, form: FormData): Promise<Result> {
  const session = await getSession();
  if (!session) return { ok: false, message: "Je bent niet ingelogd." };
  const password = z.string().min(10).safeParse(form.get("password"));
  if (!password.success) return { ok: false, message: "Je wachtwoord moet minstens tien tekens hebben." };
  const res = await session.repo.updatePassword(password.data);
  return res.ok ? { ok: true, message: "Wachtwoord gewijzigd." } : { ok: false, message: res.message };
}

/** Changes the sign-in e-mail; Supabase sends a confirmation to the new address (and, depending on project settings, the old one). */
export async function updateEmail(_prev: Result, form: FormData): Promise<Result> {
  const session = await getSession();
  if (!session) return { ok: false, message: "Je bent niet ingelogd." };
  if (session.isDemo) return { ok: false, message: "In de demo kun je het e-mailadres niet wijzigen." };
  const email = z.email().safeParse(String(form.get("email") ?? "").trim());
  if (!email.success) return { ok: false, message: "Dit lijkt geen geldig e-mailadres." };
  if (email.data.toLowerCase() === session.user.email.toLowerCase()) return { ok: false, message: "Dit is al je huidige adres." };
  const limit = await rateLimit("email-change", session.user.id, 3, 3600);
  if (!limit.ok) return { ok: false, message: "Te veel wijzigingen. Probeer het over een uur opnieuw." };
  const supabase = await createClient();
  if (!supabase) return { ok: false, message: "De database is niet gekoppeld." };
  const { error } = await supabase.auth.updateUser({ email: email.data }, { emailRedirectTo: `${site.url}/auth/callback?type=email_change&next=${encodeURIComponent("/app/settings?email=changed")}` });
  if (error) return { ok: false, message: "Wijzigen lukte niet. Controleer het adres en probeer het opnieuw." };
  return { ok: true, message: `We hebben een e-mail gestuurd naar ${email.data}. Het nieuwe adres werkt pas als je het daar bevestigt.` };
}

/**
 * Self-service account deletion. Deletes the auth user; every personal
 * table cascades. Payment records at the provider are kept for the legal
 * retention period (see privacy statement). Irreversible, so the user
 * must type the confirmation word.
 */
export async function deleteAccount(_prev: Result, form: FormData): Promise<Result> {
  const session = await getSession();
  if (!session) return { ok: false, message: "Je bent niet ingelogd." };
  if (session.isDemo) return { ok: false, message: "In de demo is er geen account om te verwijderen." };
  if (String(form.get("confirm") ?? "").trim().toUpperCase() !== "VERWIJDER") return { ok: false, message: "Typ VERWIJDER om te bevestigen." };
  if (session.profile?.role === "admin") return { ok: false, message: "Een beheerdersaccount kan zichzelf niet verwijderen. Laat eerst je rol wijzigen." };
  const admin = createAdminClient();
  if (!admin) return { ok: false, message: "Verwijderen kan hier niet (de service-role ontbreekt). Neem contact met ons op." };

  // Cancel any running subscription first so nothing keeps charging.
  try {
    const { cancelMembership } = await import("@/lib/billing/mollie");
    await cancelMembership(session.user.id);
  } catch {
    /* no billing configured */
  }
  const email = session.user.email;
  const { error } = await admin.auth.admin.deleteUser(session.user.id);
  if (error) return { ok: false, message: "Verwijderen lukte niet. Probeer het later opnieuw of neem contact met ons op." };
  if (email) {
    const t = accountDeleted();
    await sendEmail({ to: email, subject: t.subject, html: t.html, text: t.text, template: "account_deleted", userId: null });
  }
  const supabase = await createClient();
  if (supabase) await supabase.auth.signOut();
  revalidatePath("/", "layout");
  redirect("/?account=verwijderd");
}
