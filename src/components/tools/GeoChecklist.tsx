"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Check, Link2 } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Public checklist for AI search ("Checklist voor AI-zoeken"). 21 observable items in the seven
 * dimensions the course teaches. State is encoded in the URL hash so a
 * result is shareable without an account or a database.
 */
const dims: Array<{ key: string; label: string; items: string[] }> = [
  { key: "vindbaarheid", label: "Vindbaarheid", items: ["De pagina geeft direct 200 OK, zonder redirectketen", "robots.txt en sitemap.xml bestaan en laten crawlers toe", "De tekst staat in de HTML, niet alleen via JavaScript"] },
  { key: "entiteit", label: "Entiteitshelderheid", items: ["Naam, dienst en plaats zijn overal identiek (site, Google Bedrijfsprofiel, LinkedIn, KVK)", "Er is Organization/LocalBusiness-schema met adres, telefoon en sameAs", "Een over-ons-pagina legt uit wie je bent en waarom je dit kunt weten"] },
  { key: "antwoord", label: "Antwoordbaarheid", items: ["De H1 of titel is de vraag die een klant letterlijk stelt", "Het antwoord staat in de eerste alinea, in twee tot drie zinnen", "Tussenkoppen beantwoorden elk één deelvraag"] },
  { key: "bewijs", label: "Bewijs", items: ["Er staan eigen cijfers, voorbeelden of een casus op de pagina", "Auteur en bijwerkdatum zijn zichtbaar", "Claims verwijzen naar een betrouwbare externe bron"] },
  { key: "structuur", label: "Structuur", items: ["Paginatype in structured data (Article, Service, Course, Product) — alleen wat echt op de pagina staat", "Breadcrumbs zijn aanwezig", "Afbeeldingen hebben beschrijvende alt-tekst"] },
  { key: "dekking", label: "Onderwerpdekking", items: ["De pagina is diep genoeg om het onderwerp echt te beantwoorden (richtlijn ≥ 400 woorden)", "Minstens vijf interne links naar verwante pagina's", "Het onderwerp vormt een cluster: uitleg, dienst, voorbeelden, FAQ"] },
  { key: "conversie", label: "Conversie", items: ["De volgende stap (bellen, offerte, afspraak) is binnen drie seconden duidelijk", "Contactgegevens staan in de tekst, niet alleen in een formulier", "De pagina werkt goed op mobiel"] },
];
const total = dims.reduce((n, d) => n + d.items.length, 0);

function decode(hash: string): Set<string> {
  const m = hash.match(/c=([0-9a-f]+)/);
  if (!m) return new Set();
  const bits = parseInt(m[1], 16);
  const s = new Set<string>();
  let i = 0;
  for (const d of dims) for (let j = 0; j < d.items.length; j++, i++) if ((bits >>> i) & 1) s.add(`${d.key}:${j}`);
  return s;
}
function encode(set: Set<string>): string {
  let bits = 0;
  let i = 0;
  for (const d of dims) for (let j = 0; j < d.items.length; j++, i++) if (set.has(`${d.key}:${j}`)) bits |= 1 << i;
  return (bits >>> 0).toString(16);
}

export function GeoChecklist() {
  const [done, setDone] = useState<Set<string>>(new Set());
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    const fromUrl = decode(window.location.hash);
    if (fromUrl.size) queueMicrotask(() => setDone(fromUrl));
  }, []);
  const toggle = (k: string) => {
    const next = new Set(done);
    if (next.has(k)) next.delete(k);
    else next.add(k);
    setDone(next);
    history.replaceState(null, "", `#c=${encode(next)}`);
  };
  const score = Math.round((done.size / total) * 100);
  const weakest = [...dims].sort((a, b) => a.items.filter((_, j) => done.has(`${a.key}:${j}`)).length / a.items.length - b.items.filter((_, j) => done.has(`${b.key}:${j}`)).length / b.items.length)[0];

  return (
    <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
      <div className="space-y-6">
        {dims.map((d) => (
          <fieldset key={d.key} className="surface p-5">
            <legend className="px-1 font-display text-base font-bold">{d.label} <span className="text-sm font-normal text-fg-subtle">{d.items.filter((_, j) => done.has(`${d.key}:${j}`)).length}/{d.items.length}</span></legend>
            <ul className="mt-2 space-y-2">
              {d.items.map((item, j) => {
                const k = `${d.key}:${j}`;
                const on = done.has(k);
                return (
                  <li key={k}>
                    <button type="button" role="checkbox" aria-checked={on} onClick={() => toggle(k)} className={cn("flex w-full items-start gap-3 rounded-md px-2 py-1.5 text-left text-sm transition-colors hover:bg-bg-muted", on && "text-fg-muted")}>
                      <span className={cn("mt-0.5 grid size-5 shrink-0 place-items-center rounded border", on ? "border-accent bg-accent text-accent-fg" : "border-line-strong")}>{on && <Check className="size-3.5" strokeWidth={3} aria-hidden />}</span>
                      <span className={cn(on && "line-through decoration-line-strong")}>{item}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </fieldset>
        ))}
      </div>
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="surface p-6" aria-live="polite">
          <p className="text-label font-medium text-fg-subtle">Checklist voor AI-zoeken</p>
          <p className="mt-1 font-display text-5xl font-bold">{score}<span className="text-lg font-medium text-fg-subtle"> / 100</span></p>
          <p className="mt-2 text-sm text-fg-muted">{done.size} van {total} punten. {score < 40 ? "De basis ontbreekt nog; begin bij vindbaarheid en antwoordbaarheid." : score < 75 ? `Goede basis. Zwakste dimensie: ${weakest.label}.` : "Sterk. Nu meten of het vermeldingen oplevert."}</p>
          <div className="mt-4 space-y-1.5">
            {dims.map((d) => {
              const n = d.items.filter((_, j) => done.has(`${d.key}:${j}`)).length;
              return (
                <div key={d.key} className="flex items-center gap-3 text-xs">
                  <span className="w-32 shrink-0 text-fg-muted">{d.label}</span>
                  <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-bg-muted"><span className="block h-full rounded-full bg-accent transition-all" style={{ width: `${(n / d.items.length) * 100}%` }} /></span>
                </div>
              );
            })}
          </div>
          <button type="button" onClick={async () => { try { await navigator.clipboard.writeText(window.location.href); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch {} }} className="mt-5 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm bg-bg-muted">
            <Link2 className="size-4" aria-hidden />{copied ? "Link gekopieerd" : "Deel dit resultaat"}
          </button>
          <p className="mt-4 text-xs text-fg-subtle">Dit is een zelfbeoordeling van wat je op de pagina kunt zien, geen voorspelling van je positie. Leden laten dezelfde zeven onderdelen automatisch meten met de <Link href="/membership#visibility" className="underline underline-offset-4">vindbaarheidscheck</Link>: een check of je website goed te vinden is in Google en AI-assistenten.</p>
        </div>
      </aside>
    </div>
  );
}
