"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { sendUserPasswordReset, setUserPlan, setUserRole, setUserSuspended, type AdminResult } from "@/app/admin/actions";

const input = "w-full rounded-md border border-line bg-bg px-3 py-2 text-sm";

function Submit({ label, danger }: { label: string; danger?: boolean }) {
  const { pending } = useFormStatus();
  return <button type="submit" disabled={pending} className={danger ? "rounded-full border border-coral px-4 py-2 text-sm font-medium text-coral-text disabled:opacity-50" : "rounded-full bg-bg-inverse px-4 py-2 text-sm font-medium text-fg-inverse disabled:opacity-50"}>{pending ? "Even geduld…" : label}</button>;
}
const Msg = ({ s }: { s: AdminResult }) => (s?.message ? <p className={s.ok ? "mt-2 text-xs text-accent-text" : "mt-2 text-xs text-coral-text"} role="status">{s.message}</p> : null);

export function UserAdminForms({ userId, role, plan, suspended, serviceRole }: { userId: string; role: string; plan: string; suspended: boolean; serviceRole: boolean }) {
  const [r1, a1] = useActionState<AdminResult, FormData>(setUserRole, null);
  const [r2, a2] = useActionState<AdminResult, FormData>(setUserPlan, null);
  const [r3, a3] = useActionState<AdminResult, FormData>(setUserSuspended, null);
  const [r4, a4] = useActionState<AdminResult, FormData>(sendUserPasswordReset, null);

  return (
    <aside className="space-y-5">
      <form action={a2} className="rounded-xl border border-line bg-bg-elevated p-5">
        <input type="hidden" name="userId" value={userId} />
        <h2 className="font-display text-base font-bold">Plan handmatig zetten</h2>
        <p className="mt-1 text-xs text-fg-subtle">Voor support en gecompenseerde accounts. Betaalde abonnementen blijven leidend: een volgende betaling of opzegging overschrijft dit.</p>
        <select name="plan" defaultValue={plan} className={`${input} mt-3`} aria-label="Plan">{["explore", "ahead", "ahead-pro", "teams"].map((p) => <option key={p} value={p}>{p}</option>)}</select>
        <input name="reason" placeholder="Reden (verplicht, komt in auditlog)" className={`${input} mt-2`} required />
        <div className="mt-3"><Submit label="Plan opslaan" /></div>
        <Msg s={r2} />
      </form>

      <form action={a1} className="rounded-xl border border-line bg-bg-elevated p-5">
        <input type="hidden" name="userId" value={userId} />
        <h2 className="font-display text-base font-bold">Rol</h2>
        <select name="role" defaultValue={role} className={`${input} mt-3`} aria-label="Rol">{["member", "pro", "admin"].map((r) => <option key={r} value={r}>{r}</option>)}</select>
        <label className="mt-2 flex items-start gap-2 text-xs"><input type="checkbox" name="confirmAdmin" className="mt-0.5" />Ik bevestig: als ik &apos;admin&apos; kies, krijgt deze persoon volledige beheerdersrechten.</label>
        <div className="mt-3"><Submit label="Rol opslaan" /></div>
        <Msg s={r1} />
      </form>

      <form action={a3} className="rounded-xl border border-line bg-bg-elevated p-5">
        <input type="hidden" name="userId" value={userId} />
        <input type="hidden" name="suspend" value={suspended ? "0" : "1"} />
        <h2 className="font-display text-base font-bold">{suspended ? "Account vrijgeven" : "Account blokkeren"}</h2>
        <p className="mt-1 text-xs text-fg-subtle">{suspended ? "De gebruiker kan daarna weer inloggen." : "De gebruiker kan niet meer in de leeromgeving; gegevens blijven bewaard. Lopende betalingen stoppen hier niet — zeg die apart op."}</p>
        <input name="reason" placeholder="Reden (optioneel)" className={`${input} mt-3`} />
        <div className="mt-3"><Submit label={suspended ? "Vrijgeven" : "Blokkeren"} danger={!suspended} /></div>
        <Msg s={r3} />
      </form>

      <form action={a4} className="rounded-xl border border-line bg-bg-elevated p-5">
        <input type="hidden" name="userId" value={userId} />
        <h2 className="font-display text-base font-bold">Wachtwoord-herstelmail</h2>
        <p className="mt-1 text-xs text-fg-subtle">Stuurt de standaard herstelmail. Beheerders zien of zetten nooit een wachtwoord.</p>
        <div className="mt-3"><Submit label="Verstuur herstelmail" /></div>
        {!serviceRole && <p className="mt-2 text-xs text-coral-text">SUPABASE_SERVICE_ROLE_KEY ontbreekt; e-mailadres kan niet worden opgehaald.</p>}
        <Msg s={r4} />
      </form>
    </aside>
  );
}
