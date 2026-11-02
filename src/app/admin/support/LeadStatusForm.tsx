"use client";

import { useActionState } from "react";
import { setLeadStatus, type AdminResult } from "@/app/admin/actions";

export function LeadStatusForm({ leadId, status }: { leadId: string; status: string }) {
  const [state, action] = useActionState<AdminResult, FormData>(setLeadStatus, null);
  return (
    <form action={action} className="flex items-center gap-2 text-xs">
      <input type="hidden" name="leadId" value={leadId} />
      <select name="status" defaultValue={status} className="rounded-md border border-line bg-bg px-2 py-1 text-xs" aria-label="Status">
        <option value="open">Open</option>
        <option value="in_progress">In behandeling</option>
        <option value="closed">Afgerond</option>
      </select>
      <button type="submit" className="rounded-full bg-bg-inverse px-3 py-1 text-xs font-medium text-fg-inverse">Opslaan</button>
      {state?.message && <span className={state.ok ? "text-accent-text" : "text-coral-text"}>{state.message}</span>}
    </form>
  );
}
