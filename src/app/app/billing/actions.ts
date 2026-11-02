"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { billingConfigured, cancelMembership, startCheckout, type PaidPlan } from "@/lib/billing/mollie";
import { rateLimit } from "@/lib/rate-limit";
import { getSession } from "@/lib/session";

export type BillingResult = { ok: boolean; message: string } | null;

const schema = z.object({ plan: z.enum(["ahead", "ahead-pro"]), interval: z.enum(["monthly", "yearly"]), founding: z.boolean(), consent: z.literal(true, { error: "Bevestig dat je akkoord gaat met de voorwaarden en direct wilt starten." }) });

export async function beginCheckout(_prev: BillingResult, form: FormData): Promise<BillingResult> {
  const session = await getSession();
  if (!session) return { ok: false, message: "Niet ingelogd." };
  if (session.isDemo) return { ok: false, message: "In de demo kun je niet afrekenen. Maak een gratis account aan om lid te worden." };
  const parsed = schema.safeParse({ plan: form.get("plan"), interval: form.get("interval"), founding: form.get("founding") === "1", consent: form.get("consent") === "on" });
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0].message };
  if (!billingConfigured) return { ok: false, message: "Betalen is nog niet geconfigureerd op deze omgeving. Neem contact op via support." };
  const limit = await rateLimit("checkout", session.user.id, 6, 3600);
  if (!limit.ok) return { ok: false, message: "Te veel pogingen. Probeer het over een uur opnieuw." };

  const res = await startCheckout({ userId: session.user.id, email: session.user.email, name: session.profile?.fullName ?? "", plan: parsed.data.plan as PaidPlan, interval: parsed.data.interval, founding: parsed.data.founding });
  if (!res.ok) return { ok: false, message: res.error };
  redirect(res.url);
}

export async function cancelCurrentMembership(_prev: BillingResult, form: FormData): Promise<BillingResult> {
  const session = await getSession();
  if (!session) return { ok: false, message: "Niet ingelogd." };
  if (session.isDemo) return { ok: false, message: "In de demo kun je niets opzeggen." };
  if (form.get("confirm") !== "on") return { ok: false, message: "Vink de bevestiging aan om op te zeggen." };
  const res = await cancelMembership(session.user.id);
  revalidatePath("/app/billing");
  revalidatePath("/app", "layout");
  return res;
}
