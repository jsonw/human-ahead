import createMollieClient, { SequenceType, type Payment } from "@mollie/api-client";
import { foundingOffer, getPlan, type BillingInterval, type PlanId } from "@/config/pricing";
import { site } from "@/config/site";
import { createAdminClient } from "@/lib/supabase/admin";
import { sendEmail } from "@/lib/email";
import { membershipChanged, paymentConfirmed } from "@/lib/email/templates";
import { track } from "@/lib/analytics";

/**
 * Billing via Mollie (iDEAL, cards, SEPA). Mollie is the source of truth
 * for payment state: membership only changes in `processPaymentWebhook`,
 * after we have fetched the payment from Mollie by id. The browser
 * returning to /app/billing never activates anything.
 *
 * Flow: first payment (sequenceType=first, iDEAL/card) → mandate →
 * subscription that charges from the next period on.
 */

export type PaidPlan = Exclude<PlanId, "explore" | "teams">;
export const billingConfigured = Boolean(process.env.MOLLIE_API_KEY);

function client() {
  const key = process.env.MOLLIE_API_KEY;
  if (!key) return null;
  return createMollieClient({ apiKey: key });
}

export function priceFor(plan: PaidPlan, interval: BillingInterval, founding = false): number {
  if (founding && foundingOffer.active && plan === foundingOffer.regularPlan && interval === "yearly") return foundingOffer.yearly;
  const p = getPlan(plan);
  const amount = interval === "yearly" ? p.yearly : p.monthly;
  if (amount === null) throw new Error("Plan has no price for this interval");
  return amount;
}

const money = (n: number) => ({ currency: "EUR", value: n.toFixed(2) });
const mollieInterval = (i: BillingInterval) => (i === "yearly" ? "12 months" : "1 month");

function addInterval(from: Date, interval: BillingInterval) {
  const d = new Date(from);
  if (interval === "yearly") d.setUTCFullYear(d.getUTCFullYear() + 1);
  else d.setUTCMonth(d.getUTCMonth() + 1);
  return d;
}

/** Creates (or reuses) the Mollie customer and starts the first payment. Returns the checkout URL. */
export async function startCheckout(opts: { userId: string; email: string; name: string; plan: PaidPlan; interval: BillingInterval; founding: boolean }): Promise<{ ok: true; url: string } | { ok: false; error: string }> {
  const mollie = client();
  const admin = createAdminClient();
  if (!mollie || !admin) return { ok: false, error: "Betalen is nog niet geconfigureerd. Neem contact op met support." };

  const { data: profile } = await admin.from("profiles").select("mollie_customer_id").eq("id", opts.userId).maybeSingle();
  let customerId = (profile?.mollie_customer_id as string | null) ?? null;
  if (!customerId) {
    const customer = await mollie.customers.create({ name: opts.name || opts.email, email: opts.email, metadata: { userId: opts.userId } });
    customerId = customer.id;
    await admin.from("profiles").update({ mollie_customer_id: customerId }).eq("id", opts.userId);
  }

  const founding = opts.founding && foundingOffer.active && opts.plan === foundingOffer.regularPlan && opts.interval === "yearly";
  const amount = priceFor(opts.plan, opts.interval, founding);
  const planName = getPlan(opts.plan).name;
  const description = `Human Ahead ${planName} — ${opts.interval === "yearly" ? "jaar" : "maand"}${founding ? " (Founding Member)" : ""}`;

  const payment = await mollie.customerPayments.create({
    customerId,
    amount: money(amount),
    description,
    sequenceType: SequenceType.first,
    redirectUrl: `${site.url}/app/billing?return=1`,
    webhookUrl: `${site.url}/api/billing/webhook`,
    locale: "nl_NL" as never,
    metadata: { userId: opts.userId, plan: opts.plan, interval: opts.interval, founding },
  });

  await admin.from("payment_events").insert({ provider: "mollie", provider_payment_id: payment.id, user_id: opts.userId, status: payment.status, amount, currency: "EUR", plan: opts.plan, interval: opts.interval, raw: { description } });
  await track("checkout_started", { plan: opts.plan, interval: opts.interval, founding }, opts.userId);

  const url = payment.getCheckoutUrl();
  if (!url) return { ok: false, error: "Mollie gaf geen betaalpagina terug." };
  return { ok: true, url };
}

type Meta = { userId?: string; plan?: PaidPlan; interval?: BillingInterval; founding?: boolean };

/** Called by the webhook with the payment id Mollie posted. Fetches the truth from Mollie and syncs membership. */
export async function processPaymentWebhook(paymentId: string): Promise<void> {
  const mollie = client();
  const admin = createAdminClient();
  if (!mollie || !admin) return;
  const payment = await mollie.payments.get(paymentId);
  const meta = (payment.metadata ?? {}) as Meta;
  const customerId = payment.customerId ?? null;

  // Resolve the user: metadata first, then the customer id on the profile, then subscription row.
  let userId = meta.userId ?? null;
  if (!userId && customerId) {
    const { data } = await admin.from("profiles").select("id").eq("mollie_customer_id", customerId).maybeSingle();
    userId = (data?.id as string | undefined) ?? null;
  }
  if (!userId && payment.subscriptionId) {
    const { data } = await admin.from("subscriptions").select("user_id").eq("provider_subscription_id", payment.subscriptionId).maybeSingle();
    userId = (data?.user_id as string | undefined) ?? null;
  }
  if (!userId) return;

  const amount = Number(payment.amount.value);
  // Idempotency: one row per (payment, status).
  const { error: dupErr } = await admin.from("payment_events").insert({ provider: "mollie", provider_payment_id: payment.id, user_id: userId, status: payment.status, amount, currency: payment.amount.currency, plan: meta.plan ?? null, interval: meta.interval ?? null, raw: { method: payment.method, sequenceType: payment.sequenceType, subscriptionId: payment.subscriptionId ?? null } });
  if (dupErr && dupErr.code === "23505") return; // already processed

  const { data: prof } = await admin.from("profiles").select("full_name, plan").eq("id", userId).maybeSingle();
  const { data: authUser } = await admin.auth.admin.getUserById(userId);
  const email = authUser.user?.email ?? null;
  const name = (prof?.full_name as string) || "";

  if (payment.status === "paid") {
    if (payment.sequenceType === SequenceType.first && meta.plan && meta.interval && customerId) {
      // First payment: create the subscription that charges from the next period.
      const periodEnd = addInterval(new Date(payment.paidAt ?? Date.now()), meta.interval);
      const founding = Boolean(meta.founding);
      const sub = await mollie.customerSubscriptions.create({
        customerId,
        amount: money(amount),
        interval: mollieInterval(meta.interval),
        description: `Human Ahead ${getPlan(meta.plan).name}`,
        startDate: periodEnd.toISOString().slice(0, 10),
        webhookUrl: `${site.url}/api/billing/webhook`,
        mandateId: payment.mandateId ?? undefined,
        metadata: { userId, plan: meta.plan, interval: meta.interval, founding },
        ...(founding ? { times: foundingOffer.lockedRenewalYears } : {}),
      });
      // One active subscription per user: cancel any other active Mollie subscription (plan switch).
      const { data: existing } = await admin.from("subscriptions").select("id, provider_subscription_id").eq("user_id", userId).eq("status", "active");
      for (const row of existing ?? []) {
        if (row.provider_subscription_id && row.provider_subscription_id !== sub.id) {
          try {
            await mollie.customerSubscriptions.cancel(row.provider_subscription_id as string, { customerId });
          } catch {
            /* already cancelled */
          }
          await admin.from("subscriptions").update({ status: "cancelled", cancelled_at: new Date().toISOString() }).eq("id", row.id);
        }
      }
      await admin.from("subscriptions").insert({
        user_id: userId,
        plan: meta.plan,
        interval: meta.interval,
        status: "active",
        provider: "mollie",
        provider_subscription_id: sub.id,
        provider_customer_id: customerId,
        provider_mandate_id: payment.mandateId ?? null,
        founding,
        amount,
        current_period_end: periodEnd.toISOString(),
        last_payment_id: payment.id,
        last_payment_status: "paid",
      });
      const previousPlan = prof?.plan as string | undefined;
      await admin.from("profiles").update({ plan: meta.plan, plan_source: founding ? "founding" : "billing", founding_member: founding || undefined }).eq("id", userId);
      await track("checkout_paid", { plan: meta.plan, interval: meta.interval, founding, amount }, userId);
      if (email) {
        const t = paymentConfirmed(name, getPlan(meta.plan).name, meta.interval, amount.toFixed(2).replace(".", ","), periodEnd.toLocaleDateString("nl-NL"));
        await sendEmail({ to: email, subject: t.subject, html: t.html, text: t.text, template: "payment_confirmed", userId });
        if (previousPlan && previousPlan !== "explore" && previousPlan !== meta.plan) {
          const m = membershipChanged(name, getPlan(meta.plan).name, "upgrade");
          await sendEmail({ to: email, subject: m.subject, html: m.html, text: m.text, template: "membership_changed", userId });
        }
      }
    } else if (payment.subscriptionId) {
      // Renewal charged by the subscription: extend the period.
      const { data: sub } = await admin.from("subscriptions").select("id, plan, interval, current_period_end").eq("provider_subscription_id", payment.subscriptionId).maybeSingle();
      if (sub) {
        const base = sub.current_period_end ? new Date(sub.current_period_end as string) : new Date();
        const next = addInterval(base < new Date() ? new Date() : base, (sub.interval as BillingInterval) ?? "monthly");
        await admin.from("subscriptions").update({ status: "active", current_period_end: next.toISOString(), last_payment_id: payment.id, last_payment_status: "paid" }).eq("id", sub.id);
        await admin.from("profiles").update({ plan: sub.plan as string, plan_source: "billing" }).eq("id", userId);
        if (email) {
          const t = paymentConfirmed(name, getPlan(sub.plan as PaidPlan).name, (sub.interval as BillingInterval) ?? "monthly", amount.toFixed(2).replace(".", ","), next.toLocaleDateString("nl-NL"));
          await sendEmail({ to: email, subject: t.subject, html: t.html, text: t.text, template: "payment_renewed", userId });
        }
      }
    }
    return;
  }

  if (["failed", "expired", "canceled"].includes(payment.status) && payment.subscriptionId) {
    // A renewal failed: mark past_due; access continues until current_period_end, then downgrade (see reconcile).
    const { data: sub } = await admin.from("subscriptions").select("id").eq("provider_subscription_id", payment.subscriptionId).maybeSingle();
    if (sub) {
      await admin.from("subscriptions").update({ status: "past_due", last_payment_id: payment.id, last_payment_status: payment.status }).eq("id", sub.id);
      if (email) {
        const m = membershipChanged(name, "", "past_due");
        await sendEmail({ to: email, subject: m.subject, html: m.html, text: m.text, template: "payment_failed", userId });
      }
    }
  }
}

/** Member-initiated cancellation. Access continues until the end of the paid period. */
export async function cancelMembership(userId: string): Promise<{ ok: boolean; message: string }> {
  const mollie = client();
  const admin = createAdminClient();
  if (!mollie || !admin) return { ok: false, message: "Betalen is nog niet geconfigureerd." };
  const { data: sub } = await admin.from("subscriptions").select("id, provider_subscription_id, provider_customer_id, plan, current_period_end").eq("user_id", userId).in("status", ["active", "past_due"]).order("created_at", { ascending: false }).limit(1).maybeSingle();
  if (!sub) return { ok: false, message: "Er is geen actief lidmaatschap om op te zeggen." };
  if (sub.provider_subscription_id && sub.provider_customer_id) {
    try {
      await mollie.customerSubscriptions.cancel(sub.provider_subscription_id as string, { customerId: sub.provider_customer_id as string });
    } catch {
      /* already cancelled at Mollie */
    }
  }
  await admin.from("subscriptions").update({ status: "cancelled", cancel_at_period_end: true, cancelled_at: new Date().toISOString() }).eq("id", sub.id);
  await track("subscription_cancelled", { plan: sub.plan as string }, userId);
  const { data: authUser } = await admin.auth.admin.getUserById(userId);
  const { data: prof } = await admin.from("profiles").select("full_name").eq("id", userId).maybeSingle();
  if (authUser.user?.email) {
    const m = membershipChanged((prof?.full_name as string) || "", getPlan(sub.plan as PlanId).name, "cancelled");
    await sendEmail({ to: authUser.user.email, subject: m.subject, html: m.html, text: m.text, template: "membership_cancelled", userId });
  }
  const end = sub.current_period_end ? new Date(sub.current_period_end as string).toLocaleDateString("nl-NL") : "het einde van de betaalde periode";
  return { ok: true, message: `Opgezegd. Je houdt toegang tot ${end}; daarna gaat je account door als Explore.` };
}

/** Ends memberships whose paid period has passed without renewal. Run by the daily cron. */
export async function reconcileExpiredMemberships(): Promise<number> {
  const admin = createAdminClient();
  if (!admin) return 0;
  const now = new Date().toISOString();
  const { data } = await admin.from("subscriptions").select("id, user_id").in("status", ["cancelled", "past_due"]).lt("current_period_end", now);
  let n = 0;
  for (const row of data ?? []) {
    await admin.from("profiles").update({ plan: "explore", plan_source: "default" }).eq("id", row.user_id as string).eq("plan_source", "billing");
    await admin.from("subscriptions").update({ status: "cancelled" }).eq("id", row.id);
    n++;
  }
  return n;
}

export type PaymentRow = { id: string; date: string; description: string; amount: string; status: string; method: string | null };

export async function listPayments(customerId: string): Promise<PaymentRow[]> {
  const mollie = client();
  if (!mollie) return [];
  try {
    const page = await mollie.customerPayments.page({ customerId, limit: 24 });
    return page.map((p: Payment) => ({ id: p.id, date: (p.paidAt ?? p.createdAt).slice(0, 10), description: p.description, amount: `€ ${Number(p.amount.value).toFixed(2).replace(".", ",")}`, status: p.status, method: (p.method as string | null) ?? null }));
  } catch {
    return [];
  }
}
