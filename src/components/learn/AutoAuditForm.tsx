"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { Search } from "lucide-react";
import { runAutomatedAudit, type AutoAuditResult } from "@/app/app/visibility/actions";
import { Button } from "@/components/ui/Button";

function Submit() {
  const { pending } = useFormStatus();
  return <Button type="submit" disabled={pending}>{pending ? "Pagina wordt gelezen…" : <>Start audit<Search className="size-4" aria-hidden /></>}</Button>;
}

export function AutoAuditForm({ perDay, defaultUrl }: { perDay: number; defaultUrl?: string }) {
  const [state, action] = useActionState<AutoAuditResult, FormData>(runAutomatedAudit, null);
  return (
    <form action={action} className="rounded-xl border border-accent/40 bg-accent-soft/30 p-6">
      <label className="block text-sm">
        <span className="mb-1 block text-xs text-fg-subtle">URL van de pagina die je wilt laten lezen</span>
        <input name="url" type="text" inputMode="url" required defaultValue={defaultUrl} placeholder="https://jouwbedrijf.nl/diensten" className="w-full rounded-md border border-line bg-bg px-3 py-2.5 text-sm focus:border-info focus:outline-none" />
      </label>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Submit />
        <span className="text-xs text-fg-subtle">Max. {perDay} per dag. Leest alleen openbare pagina&apos;s; duurt 5–15 seconden.</span>
      </div>
      {state?.message && <p className={state.ok ? "mt-3 text-sm text-accent-text" : "mt-3 text-sm text-coral-text"} role="status">{state.message}</p>}
    </form>
  );
}
