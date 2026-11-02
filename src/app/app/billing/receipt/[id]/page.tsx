import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { company } from "@/config/company";
import { listPayments } from "@/lib/billing/mollie";
import { requireSession } from "@/lib/session";
import { createAdminClient } from "@/lib/supabase/admin";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = { title: "Betalingsbewijs", robots: { index: false } };

/** Printable receipt for one paid payment. Amounts are consumer prices incl. 21% VAT. */
export default async function ReceiptPage({ params }: PageProps<"/app/billing/receipt/[id]">) {
  const { id } = await params;
  const { user, profile, isDemo } = await requireSession("/app/billing");
  if (isDemo || !/^tr_[A-Za-z0-9]+$/.test(id)) notFound();
  const admin = createAdminClient();
  if (!admin) notFound();
  const { data: prof } = await admin.from("profiles").select("mollie_customer_id, company").eq("id", user.id).maybeSingle();
  const customerId = prof?.mollie_customer_id as string | null;
  if (!customerId) notFound();
  const payment = (await listPayments(customerId)).find((p) => p.id === id && p.status === "paid");
  if (!payment) notFound();
  const gross = Number(payment.amount.replace(/[^\d,]/g, "").replace(",", "."));
  const net = gross / 1.21;
  const vat = gross - net;
  const eur = (n: number) => `€ ${n.toFixed(2).replace(".", ",")}`;

  return (
    <div className="mx-auto max-w-2xl rounded-xl border border-line bg-bg-elevated p-8 print:border-0">
      <div className="flex items-start justify-between gap-6">
        <div>
          <p className="font-display text-xl font-bold">Betalingsbewijs</p>
          <p className="mt-1 text-sm text-fg-subtle">Nummer {payment.id} · {formatDate(payment.date)}</p>
        </div>
        <button type="button" onClick={undefined} className="print:hidden" />
      </div>
      <div className="mt-6 grid gap-6 text-sm sm:grid-cols-2">
        <div>
          <p className="text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-fg-subtle">Van</p>
          <p className="mt-1 font-medium">{company.tradeName}</p>
          <p>{company.legalName}</p>
          <p>{company.address.street}, {company.address.postalCode} {company.address.city}</p>
          <p>KVK {company.kvk} · Btw {company.vat}</p>
        </div>
        <div>
          <p className="text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-fg-subtle">Aan</p>
          <p className="mt-1 font-medium">{profile?.fullName || user.email}</p>
          {prof?.company ? <p>{prof.company as string}</p> : null}
          <p>{user.email}</p>
        </div>
      </div>
      <table className="mt-8 w-full text-sm">
        <thead className="text-left text-xs uppercase tracking-[0.12em] text-fg-subtle"><tr><th className="py-2">Omschrijving</th><th className="text-right">Bedrag</th></tr></thead>
        <tbody className="divide-y divide-line">
          <tr><td className="py-2">{payment.description}</td><td className="text-right">{eur(net)}</td></tr>
          <tr><td className="py-2">Btw 21%</td><td className="text-right">{eur(vat)}</td></tr>
          <tr className="font-semibold"><td className="py-2">Totaal (betaald{payment.method ? `, ${payment.method}` : ""})</td><td className="text-right">{eur(gross)}</td></tr>
        </tbody>
      </table>
      <p className="mt-6 text-xs text-fg-subtle">Dit betalingsbewijs is gegenereerd op basis van de betaalgegevens van onze betaalprovider. Bewaar het voor je administratie.</p>
    </div>
  );
}
