import type { Metadata } from "next";
import Link from "next/link";
import { CheckoutForm, CancelForm } from "@/components/learn/BillingForms";
import { Badge } from "@/components/ui/Badge";
import { foundingOffer, getPlan, plans, yearlyAsMonthly, type PlanId } from "@/config/pricing";
import { billingConfigured, listPayments, priceFor, type PaidPlan } from "@/lib/billing/mollie";
import { getEntitlements } from "@/lib/entitlements";
import { requireSession } from "@/lib/session";
import { createAdminClient } from "@/lib/supabase/admin";
import { formatDate, formatEuro } from "@/lib/utils";

export const metadata: Metadata = { title: "Lidmaatschap", robots: { index: false } };

export default async function BillingPage({ searchParams }: PageProps<"/app/billing">) {
  const { user, profile, isDemo } = await requireSession("/app/billing");
  const params = await searchParams;
  const ent = getEntitlements(profile);
  const plan = getPlan(ent.plan);
  const wantedRaw = typeof params.plan === "string" ? params.plan : null;
  const wanted = wantedRaw === "ahead" || wantedRaw === "ahead-pro" ? (wantedRaw as PaidPlan) : wantedRaw === "founding" ? "ahead" : null;
  const founding = wantedRaw === "founding" && foundingOffer.active;
  const interval = params.interval === "monthly" ? "monthly" : "yearly";

  const admin = isDemo ? null : createAdminClient();
  const { data: sub } = admin ? await admin.from("subscriptions").select("plan, interval, status, current_period_end, founding, provider_customer_id, cancel_at_period_end").eq("user_id", user.id).order("created_at", { ascending: false }).limit(1).maybeSingle() : { data: null };
  const payments = sub?.provider_customer_id ? await listPayments(sub.provider_customer_id as string) : [];

  return (
    <div className="mx-auto max-w-3xl space-y-10">
      <header>
        <h1 className="font-display text-h1 font-bold leading-[1.1] tracking-[-0.02em]">Lidmaatschap</h1>
        <p className="mt-2 max-w-2xl text-lead text-fg-muted">Je lidmaatschap, je betalingen en opzeggen. Alles op één plek.</p>
      </header>

      {params.return === "1" && (
        <div className="rounded-xl border border-accent/50 bg-accent-soft p-5 text-sm" role="status">
          <p className="font-medium">Bedankt. We verwerken je betaling.</p>
          <p className="mt-1 text-fg-muted">Zodra de betaalprovider de betaling bevestigt (meestal binnen een minuut), staat je lidmaatschap hieronder. Je krijgt ook een bevestiging per e-mail. Ververs de pagina als je het nog niet ziet.</p>
        </div>
      )}

      <section className="surface p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-label font-medium text-fg-subtle">Huidig plan</p>
            <p className="mt-1 font-display text-2xl font-bold">{plan.name}{profile?.foundingMember && <Badge tone="accent" className="ml-2 align-middle">Founding Member</Badge>}</p>
            <p className="mt-1 text-sm text-fg-muted">{plan.headline}</p>
          </div>
          {sub && (
            <dl className="text-sm">
              <div className="flex gap-3"><dt className="text-fg-subtle">Status</dt><dd className="font-medium">{statusLabel(sub.status as string, Boolean(sub.cancel_at_period_end))}</dd></div>
              <div className="flex gap-3"><dt className="text-fg-subtle">Betaling</dt><dd>{sub.interval === "yearly" ? "jaarlijks" : "maandelijks"}</dd></div>
              {sub.current_period_end && <div className="flex gap-3"><dt className="text-fg-subtle">{sub.status === "active" ? "Verlengt op" : "Toegang tot"}</dt><dd>{formatDate(sub.current_period_end as string)}</dd></div>}
            </dl>
          )}
        </div>
        {isDemo && <p className="mt-4 text-xs text-fg-subtle">In de demo kun je het plan niet wijzigen.</p>}
        {!isDemo && ent.plan === "explore" && <p className="mt-4 text-sm text-fg-muted">Als lid open je alle cursussen, oefeningen, eindprojecten en templates.</p>}
      </section>

      {!isDemo && ent.plan !== "ahead" && ent.plan !== "teams" && (
        <section className="surface p-6">
          <h2 className="font-display text-lg font-bold">{ent.plan === "explore" ? "Word lid" : "Overstappen naar het lidmaatschap"}</h2>
          <p className="mt-1 text-sm text-fg-muted">Prijzen zijn inclusief 21% btw. Je ziet het precieze bedrag voordat je betaalt. Je betaalt met iDEAL, creditcard of automatische incasso. Betaal je per maand, dan zeg je per maand op. Betaal je per jaar, dan loopt je lidmaatschap het eerste jaar; daarna loopt het door en kun je op elk moment opzeggen, met hooguit een maand opzegtermijn. Je krijgt uiterlijk 30 dagen vóór een verlenging een herinnering. De details staan in de <Link href="/abonnementsvoorwaarden" className="underline underline-offset-4">abonnementsvoorwaarden</Link>.</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {plans.filter((p): p is typeof p & { id: PaidPlan } => p.listed && p.id === "ahead").filter((p) => p.id !== ent.plan).map((p) => (
              <article key={p.id} className={`rounded-lg border p-5 ${wanted === p.id ? "border-accent ring-1 ring-accent" : "border-line"}`}>
                <p className="font-display text-lg font-bold">{p.name}</p>
                <p className="text-sm text-fg-muted">{p.headline}</p>
                <p className="mt-3 text-2xl font-bold">{formatEuro(p.yearly!)}<span className="text-sm font-normal text-fg-subtle"> / jaar</span></p>
                <p className="text-xs text-fg-subtle">Dat is {formatEuro(yearlyAsMonthly(p)!)} per maand. Per maand betalen kan ook: {formatEuro(p.monthly!)}.</p>
                <Link href={`/app/billing?plan=${p.id}&interval=yearly`} className="mt-4 inline-block text-sm text-accent-text underline underline-offset-4">Word lid</Link>
              </article>
            ))}
          </div>
          {founding && (
            <p className="mt-4 rounded-md border border-accent/40 bg-accent-soft px-4 py-3 text-sm">Founding Member: {formatEuro(foundingOffer.yearly)} voor het eerste jaar en de {foundingOffer.lockedRenewalYears} verlengingsjaren daarna, in plaats van {formatEuro(getPlan("ahead").yearly!)}.</p>
          )}
          {wanted && wanted !== ent.plan && (
            <CheckoutForm plan={wanted} planName={getPlan(wanted as PlanId).name} interval={interval} amount={priceFor(wanted, interval, founding)} founding={founding} configured={billingConfigured} />
          )}
        </section>
      )}

      {!isDemo && sub && (sub.status === "active" || sub.status === "past_due") && !sub.cancel_at_period_end && (
        <section className="surface p-6">
          <h2 className="font-display text-lg font-bold">Opzeggen</h2>
          <p className="mt-1 text-sm text-fg-muted">Opzeggen doe je hier, met één bevestiging en zonder verplichte reden. Daarna wordt er niets meer afgeschreven. Je houdt toegang tot het einde van de betaalde periode{sub.current_period_end ? ` (${formatDate(sub.current_period_end as string)})` : ""}. Er wordt niets verwijderd: je account gaat daarna gratis verder. Wat er voor een jaarlidmaatschap geldt, staat in de <Link href="/abonnementsvoorwaarden" className="underline underline-offset-4">abonnementsvoorwaarden</Link>.</p>
          <CancelForm />
        </section>
      )}

      {!isDemo && (
        <section className="surface p-6">
          <h2 className="font-display text-lg font-bold">Betalingen</h2>
          {payments.length === 0 ? (
            <p className="mt-2 text-sm text-fg-subtle">Nog geen betalingen. Zodra je lid wordt, staan hier je betalingen met een betalingsbewijs.</p>
          ) : (
            <table className="mt-3 w-full text-sm">
              <thead className="text-left text-xs text-fg-subtle font-medium"><tr><th className="py-2">Datum</th><th>Omschrijving</th><th>Bedrag</th><th>Status</th><th></th></tr></thead>
              <tbody className="divide-y divide-line">
                {payments.map((p) => (
                  <tr key={p.id}><td className="py-2">{formatDate(p.date)}</td><td>{p.description}</td><td>{p.amount}</td><td>{p.status === "paid" ? "Betaald" : p.status}</td><td className="text-right">{p.status === "paid" && <Link href={`/app/billing/receipt/${p.id}`} className="text-accent-text underline underline-offset-4">Bewijs</Link>}</td></tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      )}

      <p className="text-xs text-fg-subtle">Vragen over je lidmaatschap of een betaling? <Link href="/contact?onderwerp=billing" className="underline underline-offset-4">Neem contact op</Link>. Zie ook de <Link href="/abonnementsvoorwaarden" className="underline underline-offset-4">abonnements- en annuleringsvoorwaarden</Link>.</p>
    </div>
  );
}

function statusLabel(status: string, cancelAtEnd: boolean) {
  if (status === "active") return cancelAtEnd ? "Opgezegd, loopt af" : "Actief";
  if (status === "past_due") return "Betaling mislukt";
  if (status === "cancelled") return "Opgezegd";
  if (status === "trialing") return "Proefperiode";
  return status;
}
