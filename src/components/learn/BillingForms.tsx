"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import Link from "next/link";
import { beginCheckout, cancelCurrentMembership, type BillingResult } from "@/app/app/billing/actions";
import { Button } from "@/components/ui/Button";
import { formatEuro } from "@/lib/utils";

function Submit({ label, variant = "primary" }: { label: string; variant?: "primary" | "secondary" }) {
  const { pending } = useFormStatus();
  return <Button type="submit" variant={variant} disabled={pending}>{pending ? "Even geduld…" : label}</Button>;
}

export function CheckoutForm({ plan, planName, interval, amount, founding, configured }: { plan: string; planName: string; interval: "monthly" | "yearly"; amount: number; founding: boolean; configured: boolean }) {
  const [state, action] = useActionState<BillingResult, FormData>(beginCheckout, null);
  const other = interval === "yearly" ? "monthly" : "yearly";
  return (
    <form action={action} className="mt-6 rounded-lg border border-accent/40 bg-accent-soft/40 p-5">
      <input type="hidden" name="plan" value={plan} />
      <input type="hidden" name="interval" value={interval} />
      <input type="hidden" name="founding" value={founding ? "1" : "0"} />
      <p className="font-display text-lg font-bold">{planName} · {interval === "yearly" ? "jaarlijks" : "maandelijks"}</p>
      <p className="mt-1 text-2xl font-bold">{formatEuro(amount)}<span className="text-sm font-normal text-fg-subtle"> {interval === "yearly" ? "per jaar" : "per maand"}, incl. 21% btw</span></p>
      {!founding && <p className="mt-1 text-xs"><Link href={`/app/billing?plan=${plan}&interval=${other}`} className="text-accent-text underline underline-offset-4">Liever {other === "yearly" ? "jaarlijks" : "maandelijks"} betalen?</Link></p>}
      <label className="mt-4 flex items-start gap-3 text-sm">
        <input type="checkbox" name="consent" required className="mt-1 size-4 accent-[var(--accent)]" />
        <span>Ik ga akkoord met de <Link href="/terms" className="underline underline-offset-4" target="_blank">algemene voorwaarden</Link> en de <Link href="/abonnementsvoorwaarden" className="underline underline-offset-4" target="_blank">abonnementsvoorwaarden</Link>, en ik wil direct toegang. Ik weet dat ik daarmee afzie van mijn herroepingsrecht van 14 dagen voor deze digitale dienst.</span>
      </label>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Submit label={configured ? "Naar betalen" : "Betalen nog niet beschikbaar"} />
        {state?.message && <span className={state.ok ? "text-sm text-accent-text" : "text-sm text-error-text"} role="status">{state.message}</span>}
      </div>
      {!configured && <p className="mt-3 text-xs text-fg-subtle">De betaalprovider is op deze omgeving nog niet gekoppeld (MOLLIE_API_KEY). Zodra die is ingesteld, werkt deze knop direct.</p>}
    </form>
  );
}

export function CancelForm() {
  const [state, action] = useActionState<BillingResult, FormData>(cancelCurrentMembership, null);
  return (
    <form action={action} className="mt-4">
      <label className="flex items-start gap-3 text-sm">
        <input type="checkbox" name="confirm" className="mt-1 size-4 accent-[var(--accent)]" />
        <span>Ja, ik wil mijn lidmaatschap opzeggen tegen het einde van de betaalde periode.</span>
      </label>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Submit label="Opzeggen" variant="secondary" />
        {state?.message && <span className={state.ok ? "text-sm text-accent-text" : "text-sm text-error-text"} role="status">{state.message}</span>}
      </div>
    </form>
  );
}
