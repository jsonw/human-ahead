"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { site } from "@/config/site";
import { getPlan, type PlanId } from "@/config/pricing";
import { audit, requireAdmin } from "@/lib/admin";
import { sendEmail } from "@/lib/email";
import { membershipChanged } from "@/lib/email/templates";
import { track } from "@/lib/analytics";

export type AdminResult = { ok: boolean; message: string } | null;

export async function setCourseStatus(slug: string, status: string) {
  const ctx = await requireAdmin();
  if (!ctx) return;
  if (!["draft", "review", "published", "archived"].includes(status)) return;
  await ctx.supabase.from("courses").update({ status, reviewed_at: new Date().toISOString().slice(0, 10) }).eq("slug", slug);
  await audit(ctx.profile.id, "course.status", "course", slug, { status });
  revalidatePath("/admin/courses");
}

export async function setArticleStatus(slug: string, status: string) {
  const ctx = await requireAdmin();
  if (!ctx) return;
  if (!["draft", "review", "published", "archived"].includes(status)) return;
  await ctx.supabase.from("articles").update({ status, reviewed_at: new Date().toISOString().slice(0, 10) }).eq("slug", slug);
  await audit(ctx.profile.id, "content.status", "article", slug, { status });
  revalidatePath("/admin/content");
}

const uuid = z.string().uuid();

export async function setUserRole(_prev: AdminResult, form: FormData): Promise<AdminResult> {
  const ctx = await requireAdmin();
  if (!ctx) return { ok: false, message: "Geen toegang." };
  const id = uuid.safeParse(form.get("userId"));
  const role = z.enum(["member", "pro", "admin"]).safeParse(form.get("role"));
  if (!id.success || !role.success) return { ok: false, message: "Ongeldige invoer." };
  if (id.data === ctx.profile.id && role.data !== "admin") return { ok: false, message: "Je kunt je eigen beheerdersrol niet verwijderen." };
  if (role.data === "admin" && String(form.get("confirmAdmin")) !== "on") return { ok: false, message: "Bevestig expliciet dat deze gebruiker beheerder wordt." };
  const { error } = await ctx.supabase.from("profiles").update({ role: role.data }).eq("id", id.data);
  if (error) return { ok: false, message: "Opslaan mislukt." };
  await audit(ctx.profile.id, "user.role", "user", id.data, { role: role.data });
  revalidatePath(`/admin/users/${id.data}`);
  return { ok: true, message: `Rol gewijzigd naar ${role.data}.` };
}

/** Manual plan override (support cases, comped accounts). Billing stays the source of truth for paid subscriptions. */
export async function setUserPlan(_prev: AdminResult, form: FormData): Promise<AdminResult> {
  const ctx = await requireAdmin();
  if (!ctx) return { ok: false, message: "Geen toegang." };
  const id = uuid.safeParse(form.get("userId"));
  const plan = z.enum(["explore", "ahead", "ahead-pro", "teams"]).safeParse(form.get("plan"));
  const reason = z.string().trim().min(3).max(200).safeParse(form.get("reason"));
  if (!id.success || !plan.success) return { ok: false, message: "Ongeldige invoer." };
  if (!reason.success) return { ok: false, message: "Geef een reden (minstens drie tekens) — die komt in het auditlog." };
  const { error } = await ctx.supabase.from("profiles").update({ plan: plan.data, plan_source: "admin" }).eq("id", id.data);
  if (error) return { ok: false, message: "Opslaan mislukt." };
  await audit(ctx.profile.id, "user.plan", "user", id.data, { plan: plan.data, reason: reason.data });
  await track("membership_changed", { plan: plan.data, by: "admin" }, id.data);
  if (ctx.admin) {
    const { data: u } = await ctx.admin.auth.admin.getUserById(id.data);
    const { data: p } = await ctx.supabase.from("profiles").select("full_name").eq("id", id.data).maybeSingle();
    if (u.user?.email) {
      const t = membershipChanged((p?.full_name as string) || "", getPlan(plan.data as PlanId).name, "admin");
      await sendEmail({ to: u.user.email, subject: t.subject, html: t.html, text: t.text, template: "membership_changed", userId: id.data });
    }
  }
  revalidatePath(`/admin/users/${id.data}`);
  return { ok: true, message: `Plan gewijzigd naar ${plan.data}.` };
}

export async function setUserSuspended(_prev: AdminResult, form: FormData): Promise<AdminResult> {
  const ctx = await requireAdmin();
  if (!ctx) return { ok: false, message: "Geen toegang." };
  const id = uuid.safeParse(form.get("userId"));
  const suspend = form.get("suspend") === "1";
  const reason = z.string().trim().max(200).safeParse(form.get("reason") ?? "");
  if (!id.success) return { ok: false, message: "Ongeldige invoer." };
  if (id.data === ctx.profile.id) return { ok: false, message: "Je kunt jezelf niet blokkeren." };
  const { error } = await ctx.supabase.from("profiles").update({ status: suspend ? "suspended" : "active" }).eq("id", id.data);
  if (error) return { ok: false, message: "Opslaan mislukt." };
  await audit(ctx.profile.id, suspend ? "user.suspend" : "user.unsuspend", "user", id.data, { reason: reason.data ?? "" });
  revalidatePath(`/admin/users/${id.data}`);
  return { ok: true, message: suspend ? "Account geblokkeerd." : "Account vrijgegeven." };
}

/** Sends the standard reset e-mail; the admin never sees or sets a password. */
export async function sendUserPasswordReset(_prev: AdminResult, form: FormData): Promise<AdminResult> {
  const ctx = await requireAdmin();
  if (!ctx || !ctx.admin) return { ok: false, message: "Geen toegang of service-role ontbreekt." };
  const id = uuid.safeParse(form.get("userId"));
  if (!id.success) return { ok: false, message: "Ongeldige invoer." };
  const { data: u } = await ctx.admin.auth.admin.getUserById(id.data);
  if (!u.user?.email) return { ok: false, message: "Gebruiker heeft geen e-mailadres." };
  await ctx.supabase.auth.resetPasswordForEmail(u.user.email, { redirectTo: `${site.url}/auth/callback?type=recovery&next=${encodeURIComponent("/app/settings?reset=1")}` });
  await audit(ctx.profile.id, "user.reset_password", "user", id.data);
  return { ok: true, message: "Herstelmail verstuurd." };
}

export async function setLeadStatus(_prev: AdminResult, form: FormData): Promise<AdminResult> {
  const ctx = await requireAdmin();
  if (!ctx) return { ok: false, message: "Geen toegang." };
  const id = uuid.safeParse(form.get("leadId"));
  const status = z.enum(["open", "in_progress", "closed"]).safeParse(form.get("status"));
  if (!id.success || !status.success) return { ok: false, message: "Ongeldige invoer." };
  const { error } = await ctx.supabase.from("leads").update({ status: status.data, handled_by: ctx.profile.id, handled_at: new Date().toISOString() }).eq("id", id.data);
  if (error) return { ok: false, message: "Opslaan mislukt." };
  await audit(ctx.profile.id, "lead.status", "lead", id.data, { status: status.data });
  revalidatePath("/admin/support");
  return { ok: true, message: "Bijgewerkt." };
}
