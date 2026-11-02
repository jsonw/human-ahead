"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { saveAudit } from "@/app/app/visibility/actions";
import { Button } from "@/components/ui/Button";

type Dim = { key: string; label: string; lesson: string; hint: string };

export function AuditForm({ dimensions }: { dimensions: Dim[] }) {
  const [scores, setScores] = useState<Record<string, number>>(Object.fromEntries(dimensions.map((d) => [d.key, 50])));
  const [pending, start] = useTransition();
  const avg = Math.round(Object.values(scores).reduce((s, v) => s + v, 0) / dimensions.length);

  return (
    <form action={(fd) => start(async () => { await saveAudit(fd); })} className="rounded-xl border border-line bg-bg-elevated p-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <label className="flex-1 text-sm">
          <span className="mb-1 block text-xs text-fg-subtle">URL van de pagina of het domein *</span>
          <input name="url" type="url" required placeholder="https://jouwbedrijf.nl/diensten" className="w-full rounded-md border border-line bg-bg px-3 py-2 text-sm focus:border-info focus:outline-none" />
        </label>
        <p className="font-display text-3xl font-bold">{avg} <span className="text-sm font-medium text-fg-subtle">/ 100</span></p>
      </div>

      <ul className="mt-6 space-y-4">
        {dimensions.map((d) => (
          <li key={d.key} className="grid gap-2 sm:grid-cols-[12rem_1fr_3rem] sm:items-center">
            <div>
              <p className="text-sm font-medium">{d.label}</p>
              <Link href={d.lesson} className="text-xs text-accent-text underline underline-offset-4">Bekijk hoe</Link>
            </div>
            <div>
              <input type="range" name={d.key} min={0} max={100} value={scores[d.key]} onChange={(e) => setScores((s) => ({ ...s, [d.key]: Number(e.target.value) }))} className="w-full accent-[var(--accent)]" aria-label={d.label} />
              <p className="mt-0.5 text-xs text-fg-subtle">{d.hint}</p>
            </div>
            <span className="font-mono text-sm sm:text-right">{scores[d.key]}</span>
          </li>
        ))}
      </ul>

      <label className="mt-6 block text-sm">
        <span className="mb-1 block text-xs text-fg-subtle">Bevindingen (één per regel)</span>
        <textarea name="findings" rows={4} placeholder={"Dienstenpagina beantwoordt de hoofdvraag niet in de eerste alinea\nOrganization-schema ontbreekt"} className="w-full rounded-md border border-line bg-bg px-3 py-2 text-sm focus:border-info focus:outline-none" />
      </label>

      <div className="mt-5 flex items-center justify-between gap-3">
        <p className="text-xs text-fg-subtle">Een interne meetlat met transparante methode. Geen officieel oordeel van een zoekmachine.</p>
        <Button type="submit" disabled={pending}>{pending ? "Opslaan…" : "Audit opslaan"}</Button>
      </div>
    </form>
  );
}
