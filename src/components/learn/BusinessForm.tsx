"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { updateBusiness } from "@/app/app/profile/actions";
import { Button } from "@/components/ui/Button";

const field = "w-full rounded-md border border-line bg-bg px-3 py-2 text-sm focus:border-info focus:outline-none";

function Submit() {
  const { pending } = useFormStatus();
  return <Button type="submit" size="sm" disabled={pending}>{pending ? "Opslaan…" : "Opslaan"}</Button>;
}

export function BusinessForm({ initial }: { initial: Record<string, string> }) {
  const [state, action] = useActionState(updateBusiness, null);
  return (
    <form action={action} className="grid gap-4 sm:grid-cols-2">
      <label className="text-sm"><span className="mb-1 block text-xs text-fg-subtle">Bedrijfsnaam</span><input name="name" defaultValue={initial.name} className={field} /></label>
      <label className="text-sm"><span className="mb-1 block text-xs text-fg-subtle">Website</span><input name="website" type="url" defaultValue={initial.website} placeholder="https://" className={field} /></label>
      <label className="text-sm"><span className="mb-1 block text-xs text-fg-subtle">Sector</span><input name="sector" defaultValue={initial.sector} className={field} /></label>
      <label className="text-sm"><span className="mb-1 block text-xs text-fg-subtle">Doelgroep</span><input name="audience" defaultValue={initial.audience} className={field} /></label>
      <label className="text-sm sm:col-span-2"><span className="mb-1 block text-xs text-fg-subtle">Diensten of producten</span><textarea name="services" rows={2} defaultValue={initial.services} className={field} /></label>
      <label className="text-sm sm:col-span-2"><span className="mb-1 block text-xs text-fg-subtle">Doelen voor de komende maanden</span><textarea name="objectives" rows={2} defaultValue={initial.objectives} className={field} /></label>
      <label className="text-sm sm:col-span-2"><span className="mb-1 block text-xs text-fg-subtle">Concurrenten (komma-gescheiden)</span><input name="competitors" defaultValue={initial.competitors} className={field} /></label>
      <label className="text-sm sm:col-span-2"><span className="mb-1 block text-xs text-fg-subtle">Hoe omschrijf je je merk in twee zinnen?</span><textarea name="brandDescription" rows={3} defaultValue={initial.brandDescription} className={field} /></label>
      <div className="flex items-center gap-3 sm:col-span-2">
        <Submit />
        {state?.message && <span className={state.ok ? "text-xs text-accent-text" : "text-xs text-coral-text"} role="status">{state.message}</span>}
      </div>
    </form>
  );
}
