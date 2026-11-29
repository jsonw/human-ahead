"use client";

import { useState } from "react";
import { AlertTriangle, ArrowRight, Check, ExternalLink, Globe, Link2, MessageSquare, Search, Sparkles, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Appear, Card, Cite, Replay, SimLabel, Toggle, useSequence } from "./parts";

/**
 * Podiumkaarten voor de les "Wat is GEO en wat verandert er werkelijk?". Elke kaart laat het
 * voorbeeld zelf zien dat de stap uitlegt; het model erboven laat zien waar dat in het geheel zit.
 * Bedrijven, cijfers en antwoorden zijn verzonnen en zo gelabeld. Van Dijk Installatie is een
 * van de vaste voorbeeldbedrijven (docs/lesson-authoring.md).
 */

const QUESTION = "Wie kan in Amersfoort een warmtepomp bij mij installeren?";

function Bubble({ children }: { children: React.ReactNode }) {
  return (
    <div className="ml-auto max-w-[30rem] rounded-[14px] rounded-br-[4px] bg-tint-peach px-4 py-3 text-[15px] leading-snug text-fg ring-1 ring-inset ring-line-peach">
      <p className="mb-1 flex items-center gap-1.5 font-sans font-semibold text-[10.5px] uppercase tracking-[0.04em] text-ink-peach">
        <MessageSquare className="size-3.5" aria-hidden />
        Vraag van de klant
      </p>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ 1. de vraag */
export function GeoVraag() {
  const { phase, replay } = useSequence(3, 900);
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <SimLabel>Gesimuleerd antwoord · namen verzonnen</SimLabel>
        <Replay onClick={replay} />
      </div>
      <Appear on={phase >= 1}>
        <Bubble>{QUESTION}</Bubble>
      </Appear>
      <Appear on={phase >= 2}>
        <Card tone="ai" eyebrow={<span className="inline-flex items-center gap-1.5"><Sparkles className="size-3.5 text-ink-lavender" aria-hidden />AI-zoekfunctie</span>}>
          <p className="text-[15px] leading-[1.6] text-fg">
            In en rond Amersfoort plaatsen onder meer deze bedrijven warmtepompen: <strong>Klimaatwerk Eemland</strong>
            <Cite n={1} label="klimaatwerk-eemland.nl" />, <strong>Van Dijk Installatie</strong>
            <Cite n={2} label="vandijkinstallatie.nl" /> en <strong>Warmtehuis Leusden</strong>. Vraag altijd een offerte en een warmteverliesberekening aan.
          </p>
          <p className="mt-2 text-[12.5px] text-fg-muted">Bronnen: 1 klimaatwerk-eemland.nl · 2 vandijkinstallatie.nl</p>
        </Card>
      </Appear>
      <Appear on={phase >= 3}>
        <div className="grid gap-2 @md:grid-cols-3" role="list" aria-label="Drie manieren waarop een bedrijf in dit antwoord voorkomt">
          {[
            ["Klimaatwerk Eemland", "genoemd, met bron"],
            ["Van Dijk Installatie", "genoemd, met bron"],
            ["Warmtehuis Leusden", "genoemd, zonder bron"],
          ].map(([name, how]) => (
            <div key={name} role="listitem" className="rounded-[10px] border border-line bg-bg-elevated px-3 py-2.5">
              <p className="text-[14px] font-semibold text-fg">{name}</p>
              <p className="text-[13px] text-fg-muted">{how}</p>
            </div>
          ))}
        </div>
      </Appear>
    </div>
  );
}

/* ------------------------------------------------------------------ 2. wat is GEO */
export function GeoDefinitie() {
  return (
    <div className="space-y-3">
      <div className="flex justify-end">
        <SimLabel />
      </div>
      <div className="grid gap-3 @xl:grid-cols-2">
        <Card eyebrow={<span className="inline-flex items-center gap-1.5"><Search className="size-3.5" aria-hidden />Zoekresultaten</span>} title="Een lijst met pagina's">
          <ul className="space-y-2.5">
            {[
              ["vandijkinstallatie.nl", "Warmtepomp laten installeren in Amersfoort", "Advies, offerte en installatie van hybride en volledig elektrische warmtepompen…"],
              ["klimaatwerk-eemland.nl", "Warmtepompen | Klimaatwerk Eemland", "Wij installeren warmtepompen in de regio Eemland…"],
            ].map(([url, t, d]) => (
              <li key={url}>
                <p className="font-mono text-[11.5px] text-fg-muted">{url}</p>
                <p className="text-[14.5px] font-semibold text-ink-sky underline underline-offset-2">{t}</p>
                <p className="text-[13px] leading-snug text-fg-muted">{d}</p>
              </li>
            ))}
          </ul>
        </Card>
        <Card tone="ai" eyebrow={<span className="inline-flex items-center gap-1.5"><Sparkles className="size-3.5 text-ink-lavender" aria-hidden />AI-antwoord</span>} title="Eén samengevat antwoord">
          <p className="text-[14.5px] leading-[1.55] text-fg">
            Een warmtepomp laten installeren begint met een warmteverliesberekening<Cite n={1} label="vandijkinstallatie.nl" />. In de regio werken onder meer Van Dijk Installatie en Klimaatwerk Eemland<Cite n={2} label="klimaatwerk-eemland.nl" />.
          </p>
          <p className="mt-2 inline-flex items-center gap-1.5 text-[12.5px] text-fg-muted">
            <Link2 className="size-3.5" aria-hidden />
            Met links naar de bronnen, niet altijd
          </p>
        </Card>
      </div>
      <Card title="GEO in één zin" eyebrow="Definitie">
        <p className="text-[15.5px] leading-[1.55] text-fg">Zorgen dat je informatie gevonden, begrepen en gebruikt kan worden door AI-zoekfuncties, zodat je bedrijf in een antwoord kan voorkomen.</p>
        <div className="mt-3 grid gap-2 @md:grid-cols-2">
          <p className="flex items-start gap-2 rounded-[10px] bg-ok-soft px-3 py-2 text-[13.5px] leading-snug text-fg">
            <Check className="mt-0.5 size-4 shrink-0 text-ok-text" aria-hidden />
            <span><strong>Wel:</strong> de kans vergroten dat jouw informatie bruikbaar is.</span>
          </p>
          <p className="flex items-start gap-2 rounded-[10px] bg-error-soft px-3 py-2 text-[13.5px] leading-snug text-fg">
            <X className="mt-0.5 size-4 shrink-0 text-error-text" aria-hidden />
            <span><strong>Niet:</strong> een systeem dwingen jou te kiezen of te noemen.</span>
          </p>
        </div>
      </Card>
    </div>
  );
}

/* ------------------------------------------------------------------ 3. SEO en GEO samen */
const OVERLAP = {
  seo: [
    ["Vindbaar en crawlbaar", "Zoekmachines kunnen je pagina's bereiken en volgen via links."],
    ["Geïndexeerd", "De pagina staat in de index; anders kan hij nergens verschijnen."],
    ["Hoe je resultaat eruitziet", "Titel en fragment helpen mensen kiezen of ze klikken."],
  ],
  both: [
    ["Nuttige, duidelijke inhoud", "Geschreven voor mensen, met antwoord op hun vraag."],
    ["Bereikbare tekst", "Belangrijke informatie staat als tekst op de pagina, niet alleen in een afbeelding."],
    ["Actuele bedrijfsgegevens", "Naam, adres, diensten en werkgebied overal hetzelfde."],
  ],
  geo: [
    ["Passages die een vraag beantwoorden", "Een stuk tekst dat los gelezen nog klopt, is bruikbaar als context."],
    ["Controleerbare feiten", "Cijfers, voorwaarden en voorbeelden die iemand kan nagaan."],
    ["Kans op een bronvermelding", "Soms met link, soms zonder, soms helemaal niet."],
  ],
} as const;

export function GeoOverlap() {
  const [open, setOpen] = useState<string | null>("Nuttige, duidelijke inhoud");
  const col = (key: keyof typeof OVERLAP, title: string, tone: string) => (
    <div className={cn("rounded-[12px] border p-3", tone)}>
      <p className="mb-2 font-display text-[15px] font-semibold text-fg">{title}</p>
      <ul className="space-y-1.5">
        {OVERLAP[key].map(([t, d]) => (
          <li key={t}>
            <button type="button" aria-expanded={open === t} onClick={() => setOpen(open === t ? null : t)} className={cn("w-full rounded-[8px] px-2.5 py-2 text-left text-[14px] leading-snug transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-edge", open === t ? "bg-bg-inverse text-fg-inverse" : "bg-bg-elevated text-fg hover:bg-bg-muted")}>
              {t}
            </button>
            {open === t && <p className="px-2.5 pt-1.5 text-[13px] leading-snug text-fg-muted">{d}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <div className="space-y-3">
      <div className="grid gap-3 @xl:grid-cols-3">
        {col("seo", "SEO", "border-line-sky bg-tint-sky/40")}
        {col("both", "Allebei", "border-edge bg-bg")}
        {col("geo", "Vooral bij AI-zoeken", "border-line-lavender bg-tint-lavender/40")}
      </div>
      <p className="text-[13px] leading-snug text-fg-muted">
        Google: geen extra eisen voor AI Overviews en AI Mode; de pagina moet geïndexeerd zijn en een fragment mogen tonen.{" "}
        <a href="https://developers.google.com/search/docs/appearance/ai-features" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-fg underline underline-offset-2">
          Google Search Central
          <ExternalLink className="size-3" aria-hidden />
        </a>
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ 4. waar komt het vandaan */
const PAGES = [
  { id: "home", t: "Home", out: 99 },
  { id: "warmtepomp", t: "Warmtepompen", out: 99 },
  { id: "kosten", t: "Kosten warmtepomp", out: 99 },
  { id: "werkgebied", t: "Werkgebied", out: 4 },
  { id: "cv", t: "Cv-ketels", out: 4 },
  { id: "vacatures", t: "Vacatures", out: 4 },
  { id: "blog", t: "Blog 2019", out: 3 },
  { id: "pdf", t: "Brochure (scan)", out: 3 },
  { id: "dubbel", t: "Warmtepomp-2 (kopie)", out: 3 },
  { id: "klant", t: "Klantportaal", out: 2 },
  { id: "test", t: "Testpagina", out: 2 },
  { id: "offerte", t: "Offerte aanvragen", out: 4 },
] as const;

const STAGES = [
  { n: 1, t: "Bestaat", d: "Alles wat op je site staat." },
  { n: 2, t: "Bereikbaar", d: "Niet achter een inlog, niet geblokkeerd. Het klantportaal en de testpagina vallen af." },
  { n: 3, t: "Geïndexeerd", d: "Een kopie, een oude blog en een scan zonder tekst komen niet (bruikbaar) in de index." },
  { n: 4, t: "Opgehaald voor deze vraag", d: "Bij een vraag over warmtepompen in Amersfoort zijn alleen een paar pagina's relevant." },
  { n: 5, t: "Gebruikt in het antwoord", d: "Uit die pagina's komen een of twee passages in het antwoord terecht, als dat al gebeurt." },
] as const;

export function GeoTrechter() {
  const [stage, setStage] = useState(1);
  const inStage = (p: (typeof PAGES)[number]) => p.out > stage;
  const used = (p: (typeof PAGES)[number]) => stage >= 5 && (p.id === "warmtepomp" || p.id === "kosten");
  const count = stage >= 5 ? 2 : PAGES.filter(inStage).length;
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <SimLabel>Illustratie · twaalf verzonnen pagina&apos;s</SimLabel>
        <p className="font-mono text-[12px] text-fg-muted" aria-live="polite">
          Nog in beeld: {count} van {PAGES.length}
        </p>
      </div>
      <ol className="flex flex-wrap gap-1.5" aria-label="Fases">
        {STAGES.map((s) => (
          <li key={s.n}>
            <Toggle on={stage === s.n} onClick={() => setStage(s.n)}>
              <span className="font-mono text-[12px]">{s.n}</span> {s.t}
            </Toggle>
          </li>
        ))}
      </ol>
      <p className="rounded-[10px] bg-bg-elevated px-3.5 py-2.5 text-[14px] leading-snug text-fg ring-1 ring-inset ring-line">
        <strong>{STAGES[stage - 1].t}.</strong> {STAGES[stage - 1].d}
      </p>
      <ul className="grid grid-cols-2 gap-1.5 @md:grid-cols-3 @xl:grid-cols-4" aria-label="Pagina's van de website">
        {PAGES.map((p) => {
          const on = stage >= 5 ? used(p) : inStage(p);
          return (
            <li
              key={p.id}
              className={cn(
                "flex items-center gap-2 rounded-[8px] border px-2.5 py-2 text-[13px] transition-[opacity,background-color] duration-300 motion-reduce:transition-none",
                on ? "border-line-strong bg-bg-elevated text-fg" : "border-dashed border-line bg-transparent text-fg-muted opacity-50",
                used(p) && "border-ok bg-ok-soft",
              )}
            >
              <Globe className="size-3.5 shrink-0" aria-hidden />
              <span className="truncate">{p.t}</span>
              <span className="sr-only">{on ? "doet nog mee" : "valt af"}</span>
            </li>
          );
        })}
      </ul>
      <div className="flex justify-end">
        <button type="button" onClick={() => setStage(stage >= 5 ? 1 : stage + 1)} className="inline-flex min-h-11 items-center gap-1.5 rounded-[10px] bg-bg-inverse px-4 text-[14px] font-medium text-fg-inverse hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-edge">
          {stage >= 5 ? "Opnieuw vanaf het begin" : "Volgende fase"}
          <ArrowRight className="size-4" aria-hidden />
        </button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ 5. van bron naar antwoord */
export function GeoPassage() {
  const { phase, replay } = useSequence(4, 1100);
  const labels = ["Ophalen", "Context", "Antwoord", "Bron"];
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <ol className="flex flex-wrap gap-1.5" aria-label="Wat er gebeurt">
          {labels.map((l, i) => (
            <li key={l} className={cn("rounded-full px-2.5 py-1 font-sans font-semibold text-[11px] uppercase tracking-[0.04em]", phase >= i + 1 ? "bg-bg-inverse text-fg-inverse" : "border border-line-strong text-fg-muted")}>
              {i + 1} {l}
            </li>
          ))}
        </ol>
        <div className="flex items-center gap-2">
          <SimLabel />
          <Replay onClick={replay} />
        </div>
      </div>
      <div className="grid gap-3 @xl:grid-cols-2">
        <Card tone="source" eyebrow={<span className="inline-flex items-center gap-1.5"><Globe className="size-3.5" aria-hidden />Website B · vandijkinstallatie.nl</span>} title="Warmtepomp in een woning uit de jaren 80">
          <div className="space-y-2 text-[13.5px] leading-[1.55] text-fg-muted">
            <p>Wij zijn een installatiebedrijf met acht monteurs in Amersfoort.</p>
            <p className={cn("rounded-[6px] px-1.5 py-1 text-fg transition-colors duration-500 motion-reduce:transition-none", phase >= 1 && "bg-ok-soft ring-1 ring-ok")}>
              In woningen van 1975 tot 1990 is een hybride warmtepomp vaak een goede eerste stap. Volledig elektrisch kan als dak, gevel en ramen geïsoleerd zijn.
            </p>
            <p>Bel ons voor een afspraak.</p>
          </div>
        </Card>
        <div className="space-y-3">
          <Appear on={phase >= 2}>
            <Card eyebrow="Context voor het antwoord" className="border-dashed">
              <p className="text-[13.5px] leading-snug text-fg">
                &ldquo;In woningen van 1975 tot 1990 is een hybride warmtepomp vaak een goede eerste stap…&rdquo;
              </p>
            </Card>
          </Appear>
          <Appear on={phase >= 3}>
            <Card tone="ai" eyebrow={<span className="inline-flex items-center gap-1.5"><Sparkles className="size-3.5 text-ink-lavender" aria-hidden />AI-antwoord</span>}>
              <p className="text-[14.5px] leading-[1.55] text-fg">
                Voor een woning uit 1985 is een hybride warmtepomp vaak een logische eerste stap; volledig elektrisch vraagt meestal extra isolatie{phase >= 4 ? <Cite n={1} label="vandijkinstallatie.nl" /> : null}.
              </p>
            </Card>
          </Appear>
          <Appear on={phase >= 4}>
            <p className="flex items-start gap-2 rounded-[10px] bg-warn-soft px-3 py-2 text-[13px] leading-snug text-fg ring-1 ring-inset ring-warn">
              <AlertTriangle className="mt-0.5 size-4 shrink-0 text-warn-text" aria-hidden />
              Het antwoord is een samenvatting door een taalmodel. Het kan fouten bevatten, en de bronvermelding staat er niet altijd bij.
            </p>
          </Appear>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ 6. twee bedrijven vergeleken */
type Mark = { text: string; kind: "claim" | "fact" | null; why?: string };
const PAGE_A: Mark[] = [
  { text: "Warmtepompen. ", kind: null },
  { text: "Wij zijn al jaren de specialist", kind: "claim", why: "Hoeveel jaar, in welke woningen? Niet te controleren." },
  { text: " in duurzame installaties en leveren ", kind: null },
  { text: "uitstekende service", kind: "claim", why: "Een oordeel over jezelf. Een klant of systeem kan dit niet nagaan." },
  { text: ". Neem gerust contact op voor ", kind: null },
  { text: "de beste oplossing", kind: "claim", why: "Welke oplossing, voor welk huis? Beantwoordt de vraag niet." },
  { text: ".", kind: null },
];
const PAGE_B: Mark[] = [
  { text: "Warmtepomp in een woning uit de jaren 80. ", kind: null },
  { text: "In woningen van 1975 tot 1990 is een hybride warmtepomp vaak een goede eerste stap", kind: "fact", why: "Beantwoordt de vraag direct, voor een concreet bouwjaar." },
  { text: ". ", kind: null },
  { text: "Volledig elektrisch kan als dak, gevel en ramen geïsoleerd zijn", kind: "fact", why: "Een voorwaarde die je kunt nagaan." },
  { text: ". ", kind: null },
  { text: "In 2025 plaatsten wij er 40 in Amersfoort en Leusden", kind: "fact", why: "Werkgebied en eigen ervaring, concreet. (Verzonnen voorbeeld.)" },
  { text: ". Geschreven door Jeroen van Dijk, ", kind: null },
  { text: "erkend installateur, certificaat op deze pagina", kind: "fact", why: "Wie het zegt en waarom die het mag zeggen, te controleren." },
  { text: ".", kind: null },
];

function MarkedPage({ marks, claims, facts, onPick, picked }: { marks: Mark[]; claims: boolean; facts: boolean; onPick: (m: Mark) => void; picked: string | null }) {
  return (
    <p className="text-[14.5px] leading-[1.7] text-fg">
      {marks.map((m, i) => {
        const on = (m.kind === "claim" && claims) || (m.kind === "fact" && facts);
        if (!m.kind || !on) return <span key={i}>{m.text}</span>;
        return (
          <button
            key={i}
            type="button"
            onClick={() => onPick(m)}
            aria-pressed={picked === m.text}
            className={cn("rounded-[4px] px-0.5 text-left underline decoration-2 underline-offset-[3px] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-edge", m.kind === "claim" ? "bg-warn-soft decoration-warn" : "bg-ok-soft decoration-ok")}
          >
            {m.text}
            <span className="sr-only">{m.kind === "claim" ? " (claim)" : " (feit)"}</span>
          </button>
        );
      })}
    </p>
  );
}

export function GeoVergelijk() {
  const [claims, setClaims] = useState(true);
  const [facts, setFacts] = useState(true);
  const [picked, setPicked] = useState<Mark | null>(null);
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          <Toggle on={claims} onClick={() => setClaims(!claims)}>
            <span className="size-2.5 rounded-[2px] bg-warn" aria-hidden /> Claims markeren
          </Toggle>
          <Toggle on={facts} onClick={() => setFacts(!facts)}>
            <span className="size-2.5 rounded-[2px] bg-ok" aria-hidden /> Feiten markeren
          </Toggle>
        </div>
        <SimLabel>Gesimuleerd · twee verzonnen pagina&apos;s</SimLabel>
      </div>
      <div className="grid gap-3 @xl:grid-cols-2">
        <Card tone="source" eyebrow="Website A" title="Warmtepompen">
          <MarkedPage marks={PAGE_A} claims={claims} facts={facts} onPick={setPicked} picked={picked?.text ?? null} />
          <p className="mt-3 flex items-center gap-1.5 text-[12.5px] text-fg-muted">
            <AlertTriangle className="size-3.5 text-warn-text" aria-hidden /> 3 claims, 0 controleerbare feiten
          </p>
        </Card>
        <Card tone="source" eyebrow="Website B" title="Warmtepomp in een woning uit de jaren 80">
          <MarkedPage marks={PAGE_B} claims={claims} facts={facts} onPick={setPicked} picked={picked?.text ?? null} />
          <p className="mt-3 flex items-center gap-1.5 text-[12.5px] text-fg-muted">
            <Check className="size-3.5 text-ok-text" aria-hidden /> 0 claims, 4 controleerbare feiten
          </p>
        </Card>
      </div>
      <p className="min-h-[2.75rem] rounded-[10px] bg-bg-elevated px-3.5 py-2.5 text-[14px] leading-snug text-fg ring-1 ring-inset ring-line" aria-live="polite">
        {picked ? (
          <>
            <strong>{picked.kind === "claim" ? "Claim" : "Feit"}:</strong> {picked.why}
          </>
        ) : (
          "Klik op een gemarkeerd stuk tekst voor uitleg."
        )}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ 7. wat kun je verbeteren */
const IMPROVEMENTS = [
  { id: "dienst", t: "Zeg wat je precies doet", add: "Wij installeren hybride en volledig elektrische warmtepompen, inclusief warmteverliesberekening.", why: "Een klant en een systeem weten nu welke dienst dit is." },
  { id: "gebied", t: "Noem je werkgebied", add: "Werkgebied: Amersfoort, Leusden, Soest en Baarn.", why: "Bij een vraag met een plaatsnaam is dit relevant." },
  { id: "bewijs", t: "Onderbouw wat je belooft", add: "Erkend installateur, certificaat op deze pagina. 40 warmtepompen geplaatst in 2025.", why: "Controleerbaar in plaats van een eigen oordeel. (Verzonnen cijfer.)" },
  { id: "antwoord", t: "Beantwoord een echte klantvraag", add: "Woning uit 1975–1990? Een hybride warmtepomp is vaak een goede eerste stap.", why: "Een passage die los gelezen een vraag beantwoordt." },
  { id: "gegevens", t: "Houd bedrijfsgegevens gelijk", add: "Klimaatwerk Eemland · Amersfoort · zelfde naam en adres als in het Google-bedrijfsprofiel.", why: "Tegenstrijdige gegevens maken onduidelijk wie je bent." },
  { id: "actueel", t: "Houd de pagina actueel en bereikbaar", add: "Bijgewerkt: november 2026. De pagina staat als tekst online, niet alleen in een pdf.", why: "Oude of onbereikbare informatie kan niet meedoen." },
] as const;

export function GeoVerbeter() {
  const [on, setOn] = useState<string[]>([]);
  const toggle = (id: string) => setOn((v) => (v.includes(id) ? v.filter((x) => x !== id) : [...v, id]));
  const last = IMPROVEMENTS.find((i) => i.id === on[on.length - 1]);
  return (
    <div className="grid gap-3 @xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      <fieldset className="space-y-1.5">
        <legend className="mb-1.5 font-display text-[15px] font-semibold text-fg">Zet een verbetering aan</legend>
        {IMPROVEMENTS.map((i) => (
          <label key={i.id} className={cn("flex min-h-11 cursor-pointer items-center gap-2.5 rounded-[10px] px-3 py-2 text-[14px] ring-1 ring-inset transition-colors", on.includes(i.id) ? "bg-ok-soft ring-ok" : "bg-bg-elevated ring-line-strong hover:bg-bg-muted")}>
            <input type="checkbox" checked={on.includes(i.id)} onChange={() => toggle(i.id)} className="size-4 accent-current" />
            {i.t}
          </label>
        ))}
        <button type="button" onClick={() => setOn(on.length === IMPROVEMENTS.length ? [] : IMPROVEMENTS.map((i) => i.id))} className="mt-1 min-h-11 text-[14px] font-medium text-fg underline underline-offset-4">
          {on.length === IMPROVEMENTS.length ? "Alles uit" : "Alles aan"}
        </button>
      </fieldset>
      <div className="space-y-3">
        <Card tone="source" eyebrow={<span className="inline-flex items-center gap-1.5"><Globe className="size-3.5" aria-hidden />Website A · klimaatwerk-eemland.nl, na verbetering</span>} title="Warmtepompen" aside={<SimLabel>Voorbeeld</SimLabel>}>
          <p className={cn("text-[14px] leading-[1.6]", on.length ? "text-fg-muted line-through decoration-line-strong" : "text-fg")}>Wij zijn al jaren de specialist in duurzame installaties en leveren uitstekende service.</p>
          <ul className="mt-2 space-y-1.5" aria-live="polite">
            {IMPROVEMENTS.filter((i) => on.includes(i.id)).map((i) => (
              <li key={i.id} className="rounded-[6px] bg-ok-soft px-2 py-1 text-[14px] leading-snug text-fg ring-1 ring-inset ring-ok">
                {i.add}
              </li>
            ))}
          </ul>
        </Card>
        <p className="min-h-[2.75rem] rounded-[10px] bg-bg-elevated px-3.5 py-2.5 text-[14px] leading-snug text-fg ring-1 ring-inset ring-line">
          {last ? (
            <>
              <strong>{last.t}.</strong> {last.why}
            </>
          ) : (
            "Elke verbetering die je aanzet, verschijnt op de pagina, met de reden."
          )}
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ 8. geen garantie */
const VARIANTS = [
  { t: "Zoals gesteld", q: QUESTION, a: <>In Amersfoort plaatsen onder meer Van Dijk Installatie<Cite n={1} label="vandijkinstallatie.nl" /> en Klimaatwerk Eemland<Cite n={2} label="klimaatwerk-eemland.nl" /> warmtepompen.</>, note: "Van Dijk genoemd, met bron." },
  { t: "Andere formulering", q: "Wat kost een warmtepomp voor een huis uit 1985?", a: <>Reken op een warmteverliesberekening en een offerte op maat; prijzen verschillen per woning<Cite n={1} label="een onafhankelijke adviessite" />.</>, note: "Geen enkel bedrijf genoemd. De vraag ging over kosten, niet over wie." },
  { t: "Ander systeem", q: QUESTION, a: <>Bekende installateurs in de regio zijn Warmtehuis Leusden en Klimaatwerk Eemland. Vergelijk altijd meerdere offertes.</>, note: "Andere bedrijven, geen bronnen. Een ander systeem, een ander antwoord." },
] as const;

export function GeoOnzeker() {
  const [v, setV] = useState(0);
  const cur = VARIANTS[v];
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Kies een variant">
          {VARIANTS.map((x, i) => (
            <Toggle key={x.t} on={v === i} onClick={() => setV(i)}>
              {x.t}
            </Toggle>
          ))}
        </div>
        <SimLabel>Gecontroleerde simulatie</SimLabel>
      </div>
      <Bubble>{cur.q}</Bubble>
      <Card tone="ai" eyebrow={<span className="inline-flex items-center gap-1.5"><Sparkles className="size-3.5 text-ink-lavender" aria-hidden />AI-antwoord · variant {v + 1} van {VARIANTS.length}</span>}>
        <p className="text-[15px] leading-[1.6] text-fg" aria-live="polite">
          {cur.a}
        </p>
      </Card>
      <p className="flex items-start gap-2 rounded-[10px] bg-warn-soft px-3.5 py-2.5 text-[14px] leading-snug text-fg ring-1 ring-inset ring-warn">
        <AlertTriangle className="mt-0.5 size-4 shrink-0 text-warn-text" aria-hidden />
        <span>
          <strong>{cur.note}</strong> Zo kan het verschillen. Dit laat niet zien hoe een echt systeem precies kiest; dat is niet openbaar.
        </span>
      </p>
      <div className="flex justify-end">
        <button type="button" onClick={() => setV((v + 1) % VARIANTS.length)} className="inline-flex min-h-11 items-center gap-1.5 rounded-[10px] bg-bg-inverse px-4 text-[14px] font-medium text-fg-inverse hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-edge">
          Stel de vraag opnieuw
          <ArrowRight className="size-4" aria-hidden />
        </button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ 9. meten */
const MEASURES = [
  { t: "Zichtbaar in zoekresultaten", how: "Google Search Console: vertoningen en klikken. Verkeer uit AI-functies van Google zit onder het zoektype Web.", yes: "Of je pagina's verschijnen bij relevante zoekopdrachten.", no: "Of je in een AI-antwoord genoemd wordt." },
  { t: "Genoemd of als bron gebruikt", how: "Een vaste set klantvragen elke maand nalopen. Bing Webmaster Tools toont citaties in Copilot (proefversie).", yes: "Of en hoe vaak je naam of pagina in antwoorden voorkomt.", no: "Of iemand daarna naar je site gaat." },
  { t: "Bezoek vanuit AI", how: "Verwijzers in je statistieken, zoals chatgpt.com of perplexity.ai.", yes: "Hoeveel mensen doorklikken.", no: "Bezoek zonder herkenbare verwijzing; dat telt als direct verkeer." },
  { t: "Aanvragen", how: "Je contactformulier en telefoon. Vraag: hoe heb je ons gevonden?", yes: "Of zichtbaarheid tot contact leidt.", no: "Wie je alleen in een antwoord zag en later zelf belde." },
  { t: "Opdrachten", how: "Je offerte- of klantsysteem.", yes: "Wat het uiteindelijk oplevert.", no: "Welk kanaal de doorslag gaf. Meestal speelt meer mee." },
] as const;

export function GeoMeten() {
  const [open, setOpen] = useState(1);
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-display text-[15px] font-semibold text-fg">Vijf uitkomsten, vijf manieren van meten</p>
        <SimLabel>Geen echte cijfers</SimLabel>
      </div>
      <ol className="space-y-1.5">
        {MEASURES.map((m, i) => (
          <li key={m.t}>
            <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)} className={cn("flex w-full items-center gap-3 rounded-[10px] px-3.5 py-2.5 text-left text-[14.5px] font-medium ring-1 ring-inset transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-edge", open === i ? "bg-bg-inverse text-fg-inverse ring-edge" : "bg-bg-elevated text-fg ring-line-strong hover:bg-bg-muted")} style={{ marginLeft: `${i * 0.6}rem`, width: `calc(100% - ${i * 0.6}rem)` }}>
              <span className="font-mono text-[12px] opacity-70">{i + 1}</span>
              {m.t}
            </button>
            {open === i && (
              <div className="mt-1.5 grid gap-2 rounded-[10px] bg-bg-elevated p-3 text-[13.5px] leading-snug text-fg ring-1 ring-inset ring-line @md:grid-cols-3" style={{ marginLeft: `${i * 0.6}rem` }}>
                <p><span className="eyebrow block text-[10px]">Zo meet je</span>{m.how}</p>
                <p><span className="eyebrow block text-[10px] text-ok-text">Zegt wel</span>{m.yes}</p>
                <p><span className="eyebrow block text-[10px] text-error-text">Zegt niet</span>{m.no}</p>
              </div>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ------------------------------------------------------------------ 11. afsluiting */
const CHECKLIST = [
  "Is belangrijke informatie bereikbaar en vindbaar (niet achter een inlog, niet geblokkeerd)?",
  "Staat duidelijk wat je aanbiedt, en voor wie?",
  "Zijn diensten, producten en werkgebied concreet beschreven?",
  "Kun je je claims onderbouwen of laten controleren?",
  "Zijn je bedrijfsgegevens actueel en overal gelijk?",
  "Kloppen je profielen en vermeldingen elders (bedrijfsprofiel, reviews)?",
  "Meet je zichtbaarheid, vermeldingen, bezoek en aanvragen apart?",
];

export function GeoRecap() {
  const [done, setDone] = useState<number[]>([]);
  return (
    <div className="space-y-3">
      <div className="grid gap-2.5 @xl:grid-cols-3">
        {[
          ["1", "Vindbaar en bereikbaar", "Wat niet gecrawld en geïndexeerd is, kan niet meedoen. SEO blijft de basis."],
          ["2", "Concreet en controleerbaar", "Feiten die een vraag beantwoorden helpen mensen, en mogelijk ook AI-zoekfuncties."],
          ["3", "Nooit gegarandeerd, wel te meten", "Meet zichtbaarheid, vermeldingen, bezoek en aanvragen apart."],
        ].map(([n, t, d]) => (
          <Card key={n} eyebrow={`Inzicht ${n}`} title={t}>
            <p className="text-[13.5px] leading-snug text-fg-muted">{d}</p>
          </Card>
        ))}
      </div>
      <Card title="Checklist voor je eigen site" eyebrow={`${done.length} van ${CHECKLIST.length} nagelopen`}>
        <ul className="space-y-1">
          {CHECKLIST.map((c, i) => (
            <li key={c}>
              <label className="flex min-h-11 cursor-pointer items-start gap-2.5 rounded-[8px] px-2 py-2 text-[14px] leading-snug text-fg hover:bg-bg-muted">
                <input type="checkbox" className="mt-0.5 size-4 shrink-0 accent-current" checked={done.includes(i)} onChange={() => setDone((d) => (d.includes(i) ? d.filter((x) => x !== i) : [...d, i]))} />
                {c}
              </label>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
