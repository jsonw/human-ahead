"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { updateProfile } from "@/app/app/profile/actions";
import { Button } from "@/components/ui/Button";

const field = "w-full rounded-md border border-line bg-bg px-3 py-2 text-sm focus:border-info focus:outline-none";

function Submit() {
  const { pending } = useFormStatus();
  return <Button type="submit" size="sm" disabled={pending}>{pending ? "Opslaan…" : "Opslaan"}</Button>;
}

export function ProfileForm({ fullName, company, email }: { fullName: string; company: string; email: string }) {
  const [state, action] = useActionState(updateProfile, null);
  return (
    <form action={action} className="grid gap-4 sm:grid-cols-2">
      <label className="text-sm"><span className="mb-1 block text-xs text-fg-subtle">Naam</span><input name="fullName" defaultValue={fullName} required className={field} /></label>
      <label className="text-sm"><span className="mb-1 block text-xs text-fg-subtle">Bedrijf</span><input name="company" defaultValue={company} className={field} /></label>
      <label className="text-sm sm:col-span-2"><span className="mb-1 block text-xs text-fg-subtle">E-mailadres</span><input value={email} readOnly className={`${field} opacity-60`} /></label>
      <div className="flex items-center gap-3 sm:col-span-2">
        <Submit />
        {state?.message && <span className={state.ok ? "text-xs text-accent-text" : "text-xs text-coral-text"} role="status">{state.message}</span>}
      </div>
    </form>
  );
}
