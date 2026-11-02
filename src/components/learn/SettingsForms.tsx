"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { deleteAccount, updateEmail, updateNewsletterConsent, updatePassword, updateSettings } from "@/app/app/profile/actions";
import { Button } from "@/components/ui/Button";

type Result = { ok: boolean; message?: string } | null;

function Submit({ label = "Opslaan", variant = "primary" }: { label?: string; variant?: "primary" | "secondary" | "coral" }) {
  const { pending } = useFormStatus();
  return <Button type="submit" size="sm" variant={variant} disabled={pending}>{pending ? "Even geduld…" : label}</Button>;
}

function Status({ s }: { s: Result }) {
  if (!s?.message) return null;
  return <span className={s.ok ? "text-xs text-accent-text" : "text-xs text-coral-text"} role="status">{s.message}</span>;
}

const input = "w-full rounded-md border border-line bg-bg px-3 py-2 text-sm focus:border-info focus:outline-none sm:max-w-sm";

export function SettingsForms({ email, learningReminders, certificatePublic, newsletter, showReset, isDemo }: { email: string; learningReminders: boolean; certificatePublic: boolean; newsletter: boolean; showReset: boolean; isDemo: boolean }) {
  const [s1, a1] = useActionState<Result, FormData>(updateSettings, null);
  const [s2, a2] = useActionState<Result, FormData>(updatePassword, null);
  const [s3, a3] = useActionState<Result, FormData>(updateEmail, null);
  const [s4, a4] = useActionState<Result, FormData>(updateNewsletterConsent, null);
  const [s5, a5] = useActionState<Result, FormData>(deleteAccount, null);

  return (
    <>
      <section className="rounded-xl border border-line bg-bg-elevated p-6">
        <h2 className="font-display text-lg font-bold">Meldingen en zichtbaarheid</h2>
        <form action={a1} className="mt-4 space-y-4">
          <label className="flex items-start gap-3 text-sm">
            <input type="checkbox" name="learningReminders" defaultChecked={learningReminders} className="mt-1 size-4 accent-[var(--accent)]" />
            <span><span className="font-medium">Leerherinneringen (servicebericht)</span><span className="block text-xs text-fg-subtle">Een wekelijks overzicht van je voortgang en je volgende les. Geen marketing.</span></span>
          </label>
          <label className="flex items-start gap-3 text-sm">
            <input type="checkbox" name="certificatePublic" defaultChecked={certificatePublic} className="mt-1 size-4 accent-[var(--accent)]" />
            <span><span className="font-medium">Certificaten openbaar verifieerbaar</span><span className="block text-xs text-fg-subtle">Uit = verificatielinks werken niet meer, ook niet voor wie ze al heeft.</span></span>
          </label>
          <div className="flex items-center gap-3"><Submit /><Status s={s1} /></div>
        </form>
      </section>

      <section className="rounded-xl border border-line bg-bg-elevated p-6">
        <h2 className="font-display text-lg font-bold">Nieuwsbrief</h2>
        <p className="mt-1 text-sm text-fg-muted">Los van je account. Alleen als je het zelf aanzet; afmelden kan hier of via de link onderaan elke mail.</p>
        <form action={a4} className="mt-4 space-y-4">
          <label className="flex items-start gap-3 text-sm">
            <input type="checkbox" name="newsletter" defaultChecked={newsletter} className="mt-1 size-4 accent-[var(--accent)]" />
            <span>Ik wil af en toe een nieuwsbrief met nieuwe lessen, guides en veranderingen in AI-tools.</span>
          </label>
          <div className="flex items-center gap-3"><Submit /><Status s={s4} /></div>
        </form>
      </section>

      <section className="rounded-xl border border-line bg-bg-elevated p-6">
        <h2 className="font-display text-lg font-bold">E-mailadres</h2>
        <p className="mt-1 text-sm text-fg-muted">Huidig adres: <span className="font-medium text-fg">{email}</span>. Een nieuw adres wordt pas actief na bevestiging via de mail die we ernaartoe sturen.</p>
        <form action={a3} className="mt-4 space-y-4">
          <label className="block text-sm"><span className="mb-1 block text-xs text-fg-subtle">Nieuw e-mailadres</span><input type="email" name="email" required autoComplete="email" disabled={isDemo} className={input} /></label>
          <div className="flex items-center gap-3"><Submit label="Wijzig e-mailadres" variant="secondary" /><Status s={s3} /></div>
        </form>
      </section>

      <section className="rounded-xl border border-line bg-bg-elevated p-6">
        <h2 className="font-display text-lg font-bold">{showReset ? "Kies een nieuw wachtwoord" : "Wachtwoord wijzigen"}</h2>
        <form action={a2} className="mt-4 space-y-4">
          <label className="block text-sm"><span className="mb-1 block text-xs text-fg-subtle">Nieuw wachtwoord (minstens tien tekens)</span><input type="password" name="password" minLength={10} required autoComplete="new-password" className={input} /></label>
          <div className="flex items-center gap-3"><Submit label="Wachtwoord opslaan" /><Status s={s2} /></div>
        </form>
      </section>

      <section className="rounded-xl border border-coral/40 bg-bg-elevated p-6">
        <h2 className="font-display text-lg font-bold">Account verwijderen</h2>
        <p className="mt-1 text-sm text-fg-muted">Verwijdert je account, voortgang, notities, metingen en certificaten direct en definitief. Een lopend lidmaatschap wordt eerst opgezegd. Betaalgegevens bij onze betaalprovider blijven bewaard zolang de wet dat voorschrijft.</p>
        <form action={a5} className="mt-4 space-y-4">
          <label className="block text-sm"><span className="mb-1 block text-xs text-fg-subtle">Typ <strong>VERWIJDER</strong> om te bevestigen</span><input type="text" name="confirm" autoComplete="off" disabled={isDemo} className={input} /></label>
          <div className="flex items-center gap-3"><Submit label="Account definitief verwijderen" variant="coral" /><Status s={s5} /></div>
        </form>
      </section>
    </>
  );
}
