"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { CheckCircle2, Send } from "lucide-react";
import { submitContact, type ContactResult } from "@/app/(marketing)/contact/actions";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const field = "w-full rounded-md border border-line bg-bg px-4 py-3 text-[0.9375rem] placeholder:text-fg-subtle focus:border-info focus:outline-none";

const kinds = [
  ["help", "Hulp bij een les of tool"],
  ["account", "Account of inloggen"],
  ["billing", "Lidmaatschap of betaling"],
  ["content", "Vraag over inhoud"],
  ["correction", "Klopt iets niet (meer)?"],
  ["contact", "Iets anders"],
  ["press", "Pers"],
] as const;

function Submit() {
  const { pending } = useFormStatus();
  return <Button type="submit" size="lg" disabled={pending}>{pending ? "Bezig met versturen…" : <>Verstuur<Send className="size-4" aria-hidden /></>}</Button>;
}

export function ContactForm({ defaultKind = "contact", defaultUrl = "", compact = false }: { defaultKind?: string; defaultUrl?: string; compact?: boolean }) {
  const [state, action] = useActionState<ContactResult, FormData>(submitContact, null);
  if (state?.ok) {
    return (
      <div className="rounded-xl border border-accent/50 bg-accent-soft/40 p-6 text-center">
        <CheckCircle2 className="mx-auto size-8 text-accent-text" aria-hidden />
        <p className="mt-3 font-display text-lg font-bold">Ontvangen</p>
        <p className="mt-1 text-sm text-fg-muted">{state.message}</p>
      </div>
    );
  }
  const err = state?.errors ?? {};
  return (
    <form action={action} className="space-y-4" noValidate>
      {state && !state.ok && <p className="rounded-md border border-coral/40 bg-coral-soft px-4 py-3 text-sm" role="alert">{state.message}</p>}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div>
        <label htmlFor="kind" className="mb-2 block text-sm font-medium text-fg-muted">Waar gaat het over?</label>
        <select id="kind" name="kind" defaultValue={defaultKind} className={field}>{kinds.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
      </div>
      <div className={cn("grid gap-4", !compact && "sm:grid-cols-2")}>
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-medium text-fg-muted">Naam</label>
          <input id="name" name="name" autoComplete="name" required className={cn(field, err.name && "border-coral")} aria-invalid={Boolean(err.name)} />
          {err.name && <p className="mt-1 text-xs text-coral-text">{err.name}</p>}
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium text-fg-muted">E-mailadres</label>
          <input id="email" name="email" type="email" autoComplete="email" required className={cn(field, err.email && "border-coral")} aria-invalid={Boolean(err.email)} />
          {err.email && <p className="mt-1 text-xs text-coral-text">{err.email}</p>}
        </div>
      </div>
      {!compact && (
        <div>
          <label htmlFor="company" className="mb-2 block text-sm font-medium text-fg-muted">Bedrijf <span className="text-fg-subtle">(optioneel)</span></label>
          <input id="company" name="company" autoComplete="organization" className={field} />
        </div>
      )}
      <div>
        <label htmlFor="url" className="mb-2 block text-sm font-medium text-fg-muted">Pagina waarover het gaat <span className="text-fg-subtle">(optioneel)</span></label>
        <input id="url" name="url" type="text" defaultValue={defaultUrl} className={field} />
      </div>
      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium text-fg-muted">Bericht</label>
        <textarea id="message" name="message" rows={compact ? 4 : 6} required className={cn(field, err.message && "border-coral")} aria-invalid={Boolean(err.message)} />
        {err.message && <p className="mt-1 text-xs text-coral-text">{err.message}</p>}
      </div>
      <Submit />
    </form>
  );
}
