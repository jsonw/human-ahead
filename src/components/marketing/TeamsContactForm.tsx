"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { AlertCircle, CheckCircle2, Send } from "lucide-react";
import { submitTeamsRequest, type TeamsRequestResult } from "@/app/(marketing)/teams/actions";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const field =
  "w-full rounded-md border border-line bg-bg px-4 py-3 text-[0.9375rem] placeholder:text-fg-subtle focus:border-info focus:outline-none";

function Submit() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="lg" disabled={pending} className="w-full sm:w-auto">
      {pending ? "Bezig met versturen…" : "Verstuur"}
      {!pending && <Send className="size-4" aria-hidden />}
    </Button>
  );
}

export function TeamsContactForm() {
  const [state, action] = useActionState<TeamsRequestResult | null, FormData>(submitTeamsRequest, null);

  if (state?.ok) {
    return (
      <div className="rounded-xl border border-accent/50 bg-accent-soft/40 p-8 text-center">
        <CheckCircle2 className="mx-auto size-10 text-accent-text" aria-hidden />
        <h2 className="mt-5 font-display text-xl font-bold">Aanvraag ontvangen</h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-fg-muted">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={action} className="space-y-5 rounded-xl border border-line bg-bg-elevated p-7" noValidate>
      {state && !state.ok && (
        <div role="alert" className="flex items-start gap-3 rounded-md border border-coral/40 bg-coral-soft px-4 py-3.5 text-sm text-fg-muted">
          <AlertCircle className="mt-0.5 size-4 shrink-0 text-coral-text" aria-hidden />
          {state.message}
        </div>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-medium text-fg-muted">Je naam *</label>
          <input id="name" name="name" required className={cn(field, state?.errors?.name && "border-coral")} />
          {state?.errors?.name && <p className="mt-1.5 text-xs text-coral-text">{state.errors.name}</p>}
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium text-fg-muted">Zakelijk e-mailadres *</label>
          <input id="email" name="email" type="email" required className={cn(field, state?.errors?.email && "border-coral")} />
          {state?.errors?.email && <p className="mt-1.5 text-xs text-coral-text">{state.errors.email}</p>}
        </div>
        <div>
          <label htmlFor="company" className="mb-2 block text-sm font-medium text-fg-muted">Bedrijf *</label>
          <input id="company" name="company" required className={cn(field, state?.errors?.company && "border-coral")} />
          {state?.errors?.company && <p className="mt-1.5 text-xs text-coral-text">{state.errors.company}</p>}
        </div>
        <div>
          <label htmlFor="seats" className="mb-2 block text-sm font-medium text-fg-muted">Aantal gebruikers</label>
          <select id="seats" name="seats" className={field}>
            <option value="5">Tot 5</option>
            <option value="10">6 tot 10</option>
            <option value="25">11 tot 25</option>
            <option value="25+">Meer dan 25</option>
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium text-fg-muted">Waar wil je dat je team beter in wordt? *</label>
        <textarea id="message" name="message" rows={4} required className={cn(field, "resize-y", state?.errors?.message && "border-coral")} />
        {state?.errors?.message && <p className="mt-1.5 text-xs text-coral-text">{state.errors.message}</p>}
      </div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Submit />
        <p className="text-xs text-fg-subtle sm:max-w-xs">We gebruiken je gegevens alleen om op deze aanvraag te reageren.</p>
      </div>
    </form>
  );
}
