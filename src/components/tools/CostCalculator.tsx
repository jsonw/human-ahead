"use client";

import { useState } from "react";
import Link from "next/link";

/**
 * AI Cost Calculator — educational estimator. Inputs are the member's own
 * numbers; the output is an estimate of hours and money with the
 * assumptions shown. It never promises ROI.
 */
function Field({ label, value, onChange, min, max, step = 1, suffix }: { label: string; value: number; onChange: (n: number) => void; min: number; max: number; step?: number; suffix: string }) {
  return (
    <label className="block text-sm">
      <span className="flex justify-between"><span>{label}</span><span className="font-mono text-xs text-fg-subtle">{value} {suffix}</span></span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="mt-1 w-full accent-[var(--accent)]" />
    </label>
  );
}

export function CostCalculator() {
  const [hoursPerWeek, setHours] = useState(5);
  const [people, setPeople] = useState(1);
  const [hourly, setHourly] = useState(55);
  const [automationPct, setAuto] = useState(50);
  const [software, setSoftware] = useState(30);
  const [buildHours, setBuild] = useState(8);
  const [maintainHours, setMaintain] = useState(1);

  const weeklySaved = hoursPerWeek * people * (automationPct / 100);
  const yearlySavedHours = weeklySaved * 46;
  const yearlyValue = yearlySavedHours * hourly;
  const yearlyCost = software * 12 + (buildHours + maintainHours * 12) * hourly;
  const net = yearlyValue - yearlyCost;
  const payback = weeklySaved * hourly > 0 ? Math.ceil((buildHours * hourly + software) / (weeklySaved * hourly - software / 4.3)) : null;
  const eur = (n: number) => `€ ${Math.round(n).toLocaleString("nl-NL")}`;

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
      <div className="space-y-5 rounded-xl border border-line bg-bg-elevated p-6">
        <p className="text-sm font-medium">De taak nu</p>
        <Field label="Uren per week aan deze taak, per persoon" value={hoursPerWeek} onChange={setHours} min={0.5} max={30} step={0.5} suffix="uur" />
        <Field label="Aantal mensen die hem doen" value={people} onChange={setPeople} min={1} max={25} suffix="pers." />
        <Field label="Wat een uur kost (loon of je eigen tarief)" value={hourly} onChange={setHourly} min={15} max={200} step={5} suffix="€" />
        <p className="pt-2 text-sm font-medium">De automatisering</p>
        <Field label="Deel van de taak dat realistisch wegvalt" value={automationPct} onChange={setAuto} min={10} max={90} step={5} suffix="%" />
        <Field label="Softwarekosten per maand (tool + AI-gebruik)" value={software} onChange={setSoftware} min={0} max={500} step={5} suffix="€" />
        <Field label="Bouwtijd, eenmalig" value={buildHours} onChange={setBuild} min={1} max={80} suffix="uur" />
        <Field label="Onderhoud per maand" value={maintainHours} onChange={setMaintain} min={0} max={20} step={0.5} suffix="uur" />
      </div>
      <div className="space-y-4" aria-live="polite">
        <div className="rounded-xl border border-accent/40 bg-accent-soft/30 p-6">
          <p className="text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-fg-subtle">Schatting per jaar</p>
          <p className="mt-1 font-display text-4xl font-bold">{Math.round(yearlySavedHours)} uur</p>
          <p className="text-sm text-fg-muted">vrijgespeelde tijd ({weeklySaved.toFixed(1)} uur per week, 46 werkweken)</p>
          <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-1 text-sm">
            <dt className="text-fg-subtle">Waarde van die tijd</dt><dd className="text-right font-medium">{eur(yearlyValue)}</dd>
            <dt className="text-fg-subtle">Software + bouw + onderhoud</dt><dd className="text-right font-medium">{eur(yearlyCost)}</dd>
            <dt className="text-fg-subtle">Verschil</dt><dd className={`text-right font-semibold ${net >= 0 ? "text-accent-text" : "text-coral-text"}`}>{eur(net)}</dd>
            <dt className="text-fg-subtle">Terugverdientijd</dt><dd className="text-right font-medium">{payback === null || payback < 0 || !Number.isFinite(payback) ? "—" : payback > 104 ? "meer dan twee jaar" : `± ${payback} weken`}</dd>
          </dl>
        </div>
        <div className="rounded-xl border border-line bg-bg-elevated p-5 text-sm text-fg-muted">
          <p className="font-medium text-fg">Lees dit als een schatting, niet als een belofte</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>Een gewonnen uur is pas waarde als het ergens naartoe gaat: meer klantgesprekken, minder overwerk, betere kwaliteit. Dat kiest de calculator niet voor je.</li>
            <li>Het percentage dat wegvalt is bij conceptwerk (mails, offertes) vaak 40–60%; bij volledig automatiseren hoger, maar dan stijgt het risico en de controlelast.</li>
            <li>AI-gebruik via API kan oplopen als elke stap een lang document meestuurt. Begin met de assistent; ga pas naar API-gebruik als er een proces is.</li>
            <li>Meet de taak eerst een week echt. Zonder nulmeting is elke tijdwinst een gevoel.</li>
          </ul>
          <p className="mt-3">De vijf soorten ROI (tijd, omzet, vermeden kosten, kwaliteit, risico) en de vier fasen staan in <Link href="/blog/ai-roadmap-voor-je-bedrijf" className="text-accent-text underline underline-offset-4">de AI-roadmap</Link> en de cursus <Link href="/courses/ai-operating-system" className="text-accent-text underline underline-offset-4">AI Operating System</Link>.</p>
        </div>
      </div>
    </div>
  );
}
