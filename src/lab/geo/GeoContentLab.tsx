"use client";

import { useEffect, useState } from "react";
import { Check, Globe, RotateCcw, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, SimLabel } from "./parts";

/**
 * GEO Content Lab: de oefening van de les. Eerst wijs je aan wat vaag is, dan kies je
 * verbeteringen (er zitten verkeerde tussen), en dan krijg je per keuze uitleg: wat je koos,
 * waarom dat helpt of niet, en wat de grens is. Geen score voor zichtbaarheid: die is niet te
 * voorspellen, en dat zegt de feedback ook. Afgerond wordt per browser onthouden.
 */

const STORAGE = "ha-geo-lab-v1";

const PHRASES = [
  { id: "duurzaam", text: "duurzame oplossingen", why: "Welke oplossingen? Een klant met een vraag over een warmtepomp leest hier niet dat jij die installeert." },
  { id: "service", text: "uitstekende service", why: "Een oordeel over jezelf. Niemand kan het controleren; reviews of voorwaarden wel." },
  { id: "ervaring", text: "veel ervaring", why: "Hoeveel, waarin, waar? Een concreet aantal of voorbeeld zegt meer." },
] as const;

type Option = { id: string; t: string; good: boolean; add?: string; feedback: string; limit: string };
const OPTIONS: Option[] = [
  { id: "diensten", t: "Noem je diensten concreet", good: true, add: "Wij installeren hybride en volledig elektrische warmtepompen en zonneboilers.", feedback: "Nu staat er wat je doet. Dat helpt een klant beslissen, en maakt de pagina relevant voor vragen over die diensten.", limit: "Of een systeem je daarom noemt, hangt ook af van de vraag en van andere bronnen." },
  { id: "gebied", t: "Noem je werkgebied", good: true, add: "Werkgebied: Amersfoort, Leusden, Soest en Baarn.", feedback: "Bij vragen met een plaatsnaam is dit precies de informatie die ontbrak.", limit: "Houd het gelijk aan je bedrijfsprofiel; tegenstrijdige gegevens maken het onduidelijk." },
  { id: "bewijs", t: "Onderbouw met controleerbare feiten", good: true, add: "Erkend installateur, certificaat op deze pagina. In 2025 plaatsten we 40 warmtepompen.", feedback: "Een feit in plaats van een oordeel. Een klant kan het nagaan.", limit: "Alleen wat klopt. Een verzonnen of opgeblazen cijfer is erger dan geen cijfer." },
  { id: "contact", t: "Maak bedrijfsgegevens duidelijk", good: true, add: "Klimaatwerk Eemland · Amersfoort · 033 000 00 00 · ma–vr 8–17 uur.", feedback: "Naam, plaats en bereikbaarheid in tekst op de pagina: vindbaar en eenduidig.", limit: "Zorg dat dit overal hetzelfde is, ook buiten je site." },
  { id: "schrappen", t: "Schrap wat je niet kunt onderbouwen", good: true, feedback: "\"Uitstekende service\" en \"veel ervaring\" verdwijnen. De tekst wordt korter en sterker.", limit: "Wil je toch iets over service zeggen, laat dan reviews of voorwaarden spreken." },
  { id: "keywords", t: "Herhaal \"warmtepomp Amersfoort\" zo vaak mogelijk", good: false, feedback: "Dit helpt niet. Zoekmachines zien het als spam, en in onderzoek naar GEO deed zoekwoorden herhalen het slechter dan niets doen.", limit: "Eén keer duidelijk zeggen wat en waar is genoeg." },
  { id: "beste", t: "Schrijf \"de beste installateur van Nederland\"", good: false, feedback: "Weer een claim die niemand kan controleren, en die waarschijnlijk niet waar is.", limit: "Laat feiten en klanten het oordeel geven." },
];

const BASE = "Wij zijn specialist in duurzame oplossingen. Wij leveren uitstekende service en hebben veel ervaring.";

function readDone() {
  try {
    return window.localStorage.getItem(STORAGE) === "done";
  } catch {
    return false;
  }
}

export function GeoContentLab() {
  const [flagged, setFlagged] = useState<string[]>([]);
  const [picked, setPicked] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);
  const [doneBefore, setDoneBefore] = useState(false);

  useEffect(() => {
    // Lezen uit de browser kan pas na het laden; in een callback, niet tijdens het renderen.
    const t = window.setTimeout(() => setDoneBefore(readDone()), 0);
    return () => window.clearTimeout(t);
  }, []);

  const flag = (id: string) => setFlagged((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));
  const pick = (id: string) => {
    setChecked(false);
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  };
  const check = () => {
    setChecked(true);
    try {
      window.localStorage.setItem(STORAGE, "done");
    } catch {}
    setDoneBefore(true);
  };
  const reset = () => {
    setFlagged([]);
    setPicked([]);
    setChecked(false);
  };

  const good = OPTIONS.filter((o) => o.good);
  const goodPicked = picked.filter((id) => OPTIONS.find((o) => o.id === id)?.good);
  const badPicked = picked.filter((id) => !OPTIONS.find((o) => o.id === id)?.good);
  const missed = good.filter((o) => !picked.includes(o.id));
  const removed = picked.includes("schrappen");

  // De tekst met markeringen: aangewezen zwakke plekken in geel; na "schrappen" doorgestreept.
  const parts: Array<{ text: string; id?: string }> = [];
  let rest = BASE;
  for (const p of PHRASES) {
    const i = rest.indexOf(p.text);
    parts.push({ text: rest.slice(0, i) }, { text: p.text, id: p.id });
    rest = rest.slice(i + p.text.length);
  }
  parts.push({ text: rest });

  return (
    <div className="space-y-4" data-geo-lab>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-sans font-semibold text-[11px] uppercase tracking-[0.04em] text-fg-muted">GEO Content Lab · Klimaatwerk Eemland (website A)</p>
        <div className="flex items-center gap-2">
          {doneBefore && (
            <span className="inline-flex items-center gap-1 rounded-full bg-ok-soft px-2 py-0.5 font-sans font-semibold text-[10.5px] uppercase tracking-[0.04em] text-ok-text">
              <Check className="size-3" aria-hidden /> Oefening gedaan
            </span>
          )}
          <SimLabel>Oefening · geen echte uitkomst</SimLabel>
        </div>
      </div>

      {/* Stap 1: aanwijzen */}
      <Card eyebrow="Stap 1 · Wijs aan wat vaag is" title="De huidige tekst">
        <p className="text-[16px] leading-[1.8] text-fg">
          {parts.map((p, i) =>
            p.id ? (
              <button
                key={i}
                type="button"
                onClick={() => flag(p.id!)}
                aria-pressed={flagged.includes(p.id)}
                className={cn(
                  "rounded-[4px] px-0.5 underline decoration-dotted underline-offset-[4px] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-edge",
                  flagged.includes(p.id) && "bg-warn-soft decoration-warn decoration-solid",
                  removed && checked && (p.id === "service" || p.id === "ervaring") && "line-through",
                )}
              >
                {p.text}
              </button>
            ) : (
              <span key={i}>{p.text}</span>
            ),
          )}
        </p>
        <ul className="mt-2 space-y-1.5" aria-live="polite">
          {PHRASES.filter((p) => flagged.includes(p.id)).map((p) => (
            <li key={p.id} className="text-[13.5px] leading-snug text-fg">
              <strong>&ldquo;{p.text}&rdquo;:</strong> {p.why}
            </li>
          ))}
        </ul>
        {flagged.length === 0 && <p className="mt-2 text-[13.5px] text-fg-muted">Klik op de woorden die volgens jou te vaag zijn. Er zijn er drie.</p>}
      </Card>

      {/* Stap 2: kiezen */}
      <fieldset className="space-y-1.5">
        <legend className="mb-1.5 font-display text-[15px] font-semibold text-fg">Stap 2 · Kies de verbeteringen die helpen</legend>
        <div className="grid gap-1.5 @md:grid-cols-2">
          {OPTIONS.map((o) => {
            const on = picked.includes(o.id);
            const verdict = checked && on ? (o.good ? "good" : "bad") : null;
            return (
              <label key={o.id} className={cn("flex min-h-11 cursor-pointer items-center gap-2.5 rounded-[10px] px-3 py-2 text-[14px] leading-snug ring-1 ring-inset transition-colors", verdict === "good" ? "bg-ok-soft ring-ok" : verdict === "bad" ? "bg-error-soft ring-error" : on ? "bg-bg-elevated ring-edge" : "bg-bg-elevated ring-line-strong hover:bg-bg-muted")}>
                <input type="checkbox" checked={on} onChange={() => pick(o.id)} className="size-4 shrink-0 accent-current" />
                <span className="flex-1">{o.t}</span>
                {verdict === "good" && <Check className="size-4 text-ok-text" aria-label="helpt" />}
                {verdict === "bad" && <X className="size-4 text-error-text" aria-label="helpt niet" />}
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* De pagina zelf, met wat je toevoegde */}
      <Card tone="source" eyebrow={<span className="inline-flex items-center gap-1.5"><Globe className="size-3.5" aria-hidden />klimaatwerk-eemland.nl · voorbeeld</span>} title="Warmtepompen">
        <p className="text-[14.5px] leading-[1.6] text-fg">{removed ? "Wij zijn specialist in warmtepompen." : BASE}</p>
        <ul className="mt-2 space-y-1.5">
          {OPTIONS.filter((o) => picked.includes(o.id) && o.add).map((o) => (
            <li key={o.id} className={cn("rounded-[6px] px-2 py-1 text-[14px] leading-snug text-fg ring-1 ring-inset", o.good ? "bg-ok-soft ring-ok" : "bg-error-soft ring-error")}>
              {o.add}
            </li>
          ))}
          {picked.includes("keywords") && <li className="rounded-[6px] bg-error-soft px-2 py-1 text-[14px] text-fg ring-1 ring-inset ring-error">Warmtepomp Amersfoort. Warmtepomp Amersfoort. Warmtepomp Amersfoort.</li>}
          {picked.includes("beste") && <li className="rounded-[6px] bg-error-soft px-2 py-1 text-[14px] text-fg ring-1 ring-inset ring-error">De beste installateur van Nederland.</li>}
        </ul>
      </Card>

      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={check} disabled={picked.length === 0} className="inline-flex min-h-11 items-center gap-1.5 rounded-[10px] bg-bg-inverse px-4 text-[14px] font-medium text-fg-inverse hover:opacity-90 disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-edge">
          <Check className="size-4" aria-hidden />
          Controleer mijn keuze
        </button>
        <button type="button" onClick={reset} className="inline-flex min-h-11 items-center gap-1.5 rounded-[10px] px-3 text-[14px] font-medium text-fg ring-1 ring-inset ring-line-strong hover:bg-bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-edge">
          <RotateCcw className="size-3.5" aria-hidden />
          Opnieuw
        </button>
      </div>

      {/* Feedback: per keuze wat, waarom en de grens. */}
      <div aria-live="polite">
        {checked && (
          <Card title={badPicked.length === 0 && missed.length === 0 ? "Sterk. Alle vijf goede verbeteringen, geen trucjes." : `${goodPicked.length} van ${good.length} goede verbeteringen${badPicked.length ? `, ${badPicked.length} die niet helpen` : ""}`} eyebrow="Feedback" tone={badPicked.length ? "warn" : "ok"}>
            <ul className="space-y-2.5">
              {picked.map((id) => {
                const o = OPTIONS.find((x) => x.id === id)!;
                return (
                  <li key={id} className="text-[14px] leading-snug text-fg">
                    <p className="font-semibold">
                      {o.good ? "Helpt" : "Helpt niet"}: {o.t.toLowerCase()}
                    </p>
                    <p>{o.feedback}</p>
                    <p className="text-fg-muted">Grens: {o.limit}</p>
                  </li>
                );
              })}
              {missed.length > 0 && (
                <li className="text-[14px] leading-snug text-fg">
                  <p className="font-semibold">Nog niet gekozen</p>
                  <p>{missed.map((m) => m.t.toLowerCase()).join("; ")}.</p>
                </li>
              )}
            </ul>
            <p className="mt-3 border-t border-line pt-3 text-[14px] leading-snug text-fg">
              Op je eigen site: lees je dienstenpagina hardop alsof je de klant bent. Staat erin wat je doet, waar, voor wie, en waarom je dat kunt? Dan is hij duidelijker voor mensen, en mogelijk voor zoek- en AI-systemen. Een plek in een antwoord blijft onzeker.
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}
