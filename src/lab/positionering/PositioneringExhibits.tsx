"use client";

import { useEffect, useState } from "react";
import { AlertTriangle, Check, Copy, Mail, MapPin, Search, Star, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Appear, Card, Replay, SimLabel, Toggle, useSequence } from "@/lab/geo/parts";

/**
 * Podiumkaarten voor "Positionering en kanaal" (Van Dijk Installatie, Amersfoort). De les is een
 * werkplaats: je bouwt de positioneringszin zelf op, toetst hem aan concurrenten en aan wat klanten
 * schrijven, controleert of het bedrijf hem kan waarmaken, en kiest het kanaal met de routes ernaartoe.
 * De slotkaart bewaart jouw keuzes. Namen, citaten en concurrenten zijn verzonnen voorbeelden.
 */

type Tone = "ok" | "warn" | "weak";
type Option = { id: string; text: string; tone: Tone; why: string };
type PartId = "wie" | "wat" | "waarom";

const PARTS: Array<{ id: PartId; label: string; options: Option[] }> = [
  {
    id: "wie",
    label: "Voor wie?",
    options: [
      { id: "overwegen", text: "huiseigenaren die een warmtepomp overwegen", tone: "ok", why: "Een groep met een concreet moment: ze twijfelen en zoeken zekerheid." },
      { id: "iedereen", text: "iedereen die verwarming nodig heeft", tone: "weak", why: "Iedereen is niemand: je kunt dan geen keuze maken in toon, aanbod of kanaal." },
      { id: "jaren70", text: "eigenaren van een woning uit de jaren 70 of 80 rond Amersfoort", tone: "ok", why: "Nog scherper. Het sluit nieuwbouw uit, en dat mag: daar heb je weinig te winnen." },
    ],
  },
  {
    id: "wat",
    label: "Wat doe je anders?",
    options: [
      { id: "vast", text: "een vaste prijs en een vaste einddatum op papier", tone: "ok", why: "Toetsbaar, en geen van de drie concurrenten belooft het. Het is wel een belofte: verderop kijk je of Van Dijk hem kan waarmaken." },
      { id: "vakmanschap", text: "vakmanschap en persoonlijke aandacht", tone: "weak", why: "Dit zegt elke concurrent. Het haalt de concurrententest niet." },
      { id: "goedkoop", text: "de laagste prijs van de regio", tone: "warn", why: "Onderscheidend tot een concurrent een actie draait, en het kost marge. Alleen als je kosten echt lager zijn." },
    ],
  },
  {
    id: "waarom",
    label: "Waarom is dat waardevol?",
    options: [
      { id: "zeker", text: "je vooraf weet wat het kost en wanneer het klaar is", tone: "ok", why: "In de woorden van klanten: dit kwam steeds terug in mails en reviews." },
      { id: "ervaring", text: "wij al 25 jaar ervaring hebben", tone: "weak", why: "Dit gaat over jou, niet over wat de klant ermee wint." },
      { id: "duurzaam", text: "je duurzaam en toekomstbestendig verwarmt", tone: "weak", why: "Dat doet elke warmtepomp. Het verklaart niet waarom jij." },
    ],
  },
];

const DEFAULTS: Record<PartId, string> = { wie: "overwegen", wat: "vast", waarom: "zeker" };
const KEY = "ha-pos-kaart-v1";
const EVENT = "ha-pos-kaart";

type Picks = Partial<Record<PartId, string>>;

function readPicks(): Picks {
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Picks) : {};
  } catch {
    return {};
  }
}

/** Keuzes van de leerling, gedeeld tussen de bouwer en de slotkaart (alleen in deze browser). */
function usePicks() {
  const [picks, setPicks] = useState<Picks>({});
  useEffect(() => {
    const load = () => setPicks(readPicks());
    const t = window.setTimeout(load, 0);
    window.addEventListener(EVENT, load);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener(EVENT, load);
    };
  }, []);
  const pick = (part: PartId, id: string) => {
    const next = { ...readPicks(), [part]: id };
    try {
      window.localStorage.setItem(KEY, JSON.stringify(next));
    } catch {}
    setPicks(next);
    window.dispatchEvent(new Event(EVENT));
  };
  return { picks, pick };
}

const option = (part: PartId, id: string | undefined) => PARTS.find((p) => p.id === part)!.options.find((o) => o.id === id) ?? null;

const TONE = {
  ok: { ring: "ring-ok bg-ok-soft", text: "text-ok-text", icon: Check, label: "sterk" },
  warn: { ring: "ring-warn bg-warn-soft", text: "text-warn-text", icon: AlertTriangle, label: "riskant" },
  weak: { ring: "ring-warn bg-warn-soft", text: "text-warn-text", icon: X, label: "zwak" },
} as const;

function Sentence({ picks, placeholder = "…" }: { picks: Picks; placeholder?: string }) {
  const part = (id: PartId) => {
    const o = option(id, picks[id]);
    return <span className={cn("rounded-[6px] px-1 py-0.5", o ? (o.tone === "ok" ? "bg-ok-soft" : "bg-warn-soft") : "bg-bg-muted text-fg-subtle")}>{o?.text ?? placeholder}</span>;
  };
  return (
    <p className="text-[15px] leading-[1.7] text-fg">
      Voor {part("wie")} zijn wij het installatiebedrijf met {part("wat")}, zodat {part("waarom")}.
    </p>
  );
}

/* ------------------------------------------------------------------ 1. de zin bouwen */
export function PosBouwer() {
  const { picks, pick } = usePicks();
  const chosen = PARTS.map((p) => option(p.id, picks[p.id]));
  const done = chosen.every(Boolean);
  const strong = chosen.every((o) => o?.tone === "ok");
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-display text-[15px] font-semibold text-fg">Bouw de positionering van Van Dijk</p>
        <SimLabel>Oefening</SimLabel>
      </div>
      <div className="rounded-[12px] bg-bg-elevated p-3.5 ring-1 ring-inset ring-line" aria-live="polite">
        <p className="mb-1 font-mono text-[10.5px] uppercase tracking-[0.08em] text-fg-muted">Jouw zin</p>
        <Sentence picks={picks} />
      </div>
      {PARTS.map((p) => {
        const sel = option(p.id, picks[p.id]);
        return (
          <fieldset key={p.id} className="space-y-1.5">
            <legend className="mb-1 font-mono text-[10.5px] uppercase tracking-[0.08em] text-fg-muted">{p.label}</legend>
            {p.options.map((o) => {
              const on = picks[p.id] === o.id;
              return (
                <button
                  key={o.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => pick(p.id, o.id)}
                  className={cn(
                    "flex min-h-11 w-full items-center gap-2 rounded-[10px] px-3 text-left text-[14px] leading-snug ring-1 ring-inset transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-edge",
                    on ? "bg-bg-inverse text-fg-inverse ring-edge" : "bg-bg-elevated text-fg ring-line-strong hover:bg-bg-muted",
                  )}
                >
                  {o.text}
                </button>
              );
            })}
            {sel && (
              <p className={cn("flex items-start gap-1.5 rounded-[8px] px-2.5 py-2 text-[13px] leading-snug text-fg ring-1 ring-inset", TONE[sel.tone].ring)}>
                {(() => {
                  const Icon = TONE[sel.tone].icon;
                  return <Icon className={cn("mt-0.5 size-3.5 shrink-0", TONE[sel.tone].text)} aria-label={TONE[sel.tone].label} />;
                })()}
                {sel.why}
              </p>
            )}
          </fieldset>
        );
      })}
      {done && (
        <p className="rounded-[10px] bg-bg-elevated px-3.5 py-2.5 text-[14px] leading-snug text-fg ring-1 ring-inset ring-line" role="status">
          {strong ? "Drie keuzes die elk iets uitsluiten. Dat is een positionering. De volgende vraag: kan een concurrent dit ook zeggen?" : "Er zit nog een zwakke keuze in. Kies per deel iets dat een concurrent niet zonder liegen kan overnemen."}
        </p>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ 2. concurrententest */
const RIVALS = [
  { name: "Installatiebedrijf De Wit", says: "Kwaliteit en persoonlijke aandacht. Prijs op aanvraag." },
  { name: "Klimaatwerk Amersfoort", says: "Snel en voordelig. Planning in overleg." },
  { name: "Groot Installatie", says: "Duurzaam advies op maat, sinds 1998." },
];
const CANDIDATES = [
  { id: "kwaliteit", text: "Kwaliteit en persoonlijke aandacht", can: [true, true, true], note: "Alle drie kunnen dit zeggen zonder te liegen. Het onderscheidt niets." },
  { id: "duurzaam", text: "Duurzaam advies op maat", can: [true, false, true], note: "Twee van de drie zeggen het al. Waar, maar niet van jou." },
  { id: "vast", text: "Vaste prijs en vaste einddatum op papier", can: [false, false, false], note: "Geen van de drie belooft dit: zij werken met prijs op aanvraag en planning in overleg." },
];

export function PosTest() {
  const [pick, setPick] = useState<string | null>(null);
  const c = CANDIDATES.find((x) => x.id === pick) ?? null;
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-display text-[15px] font-semibold text-fg">Kan de concurrent dit ook zeggen?</p>
        <SimLabel>Voorbeeld</SimLabel>
      </div>
      <div className="grid gap-1.5" role="group" aria-label="Kies een zin om te toetsen">
        {CANDIDATES.map((x) => (
          <Toggle key={x.id} on={pick === x.id} onClick={() => setPick(x.id)} className="justify-start text-left">
            {x.text}
          </Toggle>
        ))}
      </div>
      <ul className="grid gap-1.5" aria-live="polite">
        {RIVALS.map((r, i) => {
          const can = c?.can[i];
          return (
            <li key={r.name} className={cn("rounded-[10px] p-3 ring-1 ring-inset", c ? (can ? "bg-warn-soft ring-warn" : "bg-ok-soft ring-ok") : "bg-bg-elevated ring-line")}>
              <div className="flex items-start justify-between gap-2">
                <p className="text-[13.5px] font-semibold text-fg">{r.name}</p>
                {c && <span className={cn("shrink-0 font-mono text-[10.5px] uppercase tracking-[0.06em]", can ? "text-warn-text" : "text-ok-text")}>{can ? "kan dit ook zeggen" : "kan dit niet zeggen"}</span>}
              </div>
              <p className="mt-0.5 text-[13px] text-fg-muted">Op hun site: &ldquo;{r.says}&rdquo;</p>
            </li>
          );
        })}
      </ul>
      {c && <p className="rounded-[10px] bg-bg-elevated px-3.5 py-2.5 text-[14px] leading-snug text-fg ring-1 ring-inset ring-line">{c.note}</p>}
      <p className="text-[12.5px] leading-snug text-fg-muted">
        <span className="font-semibold text-fg">Zo onderzoek je het: </span>lees van elke concurrent de homepage, de dienstenpagina en een paar reviews, en noteer wat ze beloven. Niet wat ze zijn.
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ 3. bewijs uit klantwoorden */
const QUOTES = [
  { from: "Review, familie Bos", icon: Star, text: "Eindelijk iemand die vooraf zei wat het ging kosten." },
  { from: "Mail van een nieuwe klant", icon: Mail, text: "Bij de vorige installateur lag de tuin drie maanden open." },
  { from: "Review, meneer Smit", icon: Star, text: "Fijn dat de datum op papier stond: ik kon er vrij voor nemen." },
];

export function PosBewijs() {
  const { phase, replay, done } = useSequence(4, 1300);
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-display text-[15px] font-semibold text-fg">Van wat klanten schrijven naar een belofte</p>
        <SimLabel>Voorbeeld</SimLabel>
      </div>
      <Card eyebrow="Eerst" tone="warn">
        <p className="text-[14px] text-fg">&ldquo;Vakmanschap en betrouwbaarheid&rdquo;, net als de drie concurrenten.</p>
      </Card>
      <Appear on={phase >= 1}>
        <ul className="grid gap-1.5">
          {QUOTES.map((q, i) => {
            const Icon = q.icon;
            return (
              <li key={q.from} className={cn("rounded-[10px] bg-bg-elevated p-3 ring-1 ring-inset ring-line-sky transition-opacity duration-500", phase >= 1 + i * 0.5 ? "opacity-100" : "opacity-0")}>
                <p className="flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.06em] text-fg-muted">
                  <Icon className="size-3.5" aria-hidden />
                  {q.from}
                </p>
                <p className="mt-1 text-[14px] text-fg">&ldquo;{q.text}&rdquo;</p>
              </li>
            );
          })}
        </ul>
      </Appear>
      <Appear on={phase >= 3}>
        <p className="rounded-[10px] bg-tint-lemon px-3.5 py-2.5 text-[14px] leading-snug text-fg ring-1 ring-inset ring-line-lemon">
          <span className="font-semibold">Wat steeds terugkomt: </span>zekerheid over kosten en planning. Niet het vakmanschap; dat verwachten klanten gewoon.
        </p>
      </Appear>
      <Appear on={phase >= 4}>
        <Card eyebrow="Daarna" tone="ok">
          <p className="text-[14px] text-fg">Een vaste prijs en een vaste einddatum op papier.</p>
        </Card>
      </Appear>
      {done && <Replay onClick={replay} />}
    </div>
  );
}

/* ------------------------------------------------------------------ 4. kunnen we het waarmaken? */
const CONDITIONS = [
  { id: "opname", text: "Vaste prijs pas na een opname op locatie", risk: "Zonder opname weet je niet of radiatoren of leidingen meewerken. Dan is een vaste prijs een gok." },
  { id: "voorraad", text: "Einddatum pas als de warmtepomp op voorraad is", risk: "Levertijden wisselen. Een datum zonder voorraad is een belofte die een ander voor je breekt." },
  { id: "meerwerk", text: "Meerwerk alleen na schriftelijk akkoord van de klant", risk: "Anders wordt 'vaste prijs' alsnog een rekening met verrassingen." },
  { id: "planning", text: "Monteurs per week ingepland, met een dag reserve", risk: "Zonder reserve schuift één zieke monteur elke einddatum op." },
];

export function PosWaarmaken() {
  const [on, setOn] = useState<Record<string, boolean>>({});
  const missing = CONDITIONS.filter((c) => !on[c.id]);
  const count = CONDITIONS.length - missing.length;
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-display text-[15px] font-semibold text-fg">Kan Van Dijk dit waarmaken?</p>
        <SimLabel>Oefening</SimLabel>
      </div>
      <p className="text-[13.5px] leading-snug text-fg-muted">Vink aan wat in de werkwijze geregeld is. Pas als alles staat, komt de belofte op de site.</p>
      <ul className="grid gap-1.5">
        {CONDITIONS.map((c) => {
          const checked = Boolean(on[c.id]);
          return (
            <li key={c.id}>
              <button
                type="button"
                role="checkbox"
                aria-checked={checked}
                onClick={() => setOn((s) => ({ ...s, [c.id]: !s[c.id] }))}
                className={cn(
                  "flex min-h-11 w-full items-start gap-2.5 rounded-[10px] px-3 py-2.5 text-left ring-1 ring-inset transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-edge",
                  checked ? "bg-ok-soft ring-ok" : "bg-bg-elevated ring-line-strong hover:bg-bg-muted",
                )}
              >
                <span className={cn("mt-0.5 grid size-5 shrink-0 place-items-center rounded-[5px] ring-1 ring-inset", checked ? "bg-bg-inverse text-fg-inverse ring-edge" : "bg-bg ring-line-strong")} aria-hidden>
                  {checked && <Check className="size-3.5" />}
                </span>
                <span className="min-w-0">
                  <span className="block text-[14px] leading-snug text-fg">{c.text}</span>
                  {!checked && <span className="mt-0.5 block text-[12.5px] leading-snug text-fg-muted">{c.risk}</span>}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <p className={cn("rounded-[10px] px-3.5 py-2.5 text-[14px] leading-snug text-fg ring-1 ring-inset", missing.length ? "bg-warn-soft ring-warn" : "bg-ok-soft ring-ok")} role="status">
        {missing.length
          ? `${count} van de ${CONDITIONS.length} geregeld. Nog niet op de site zetten: een belofte die je breekt, kost meer dan een vage zin.`
          : "Alles geregeld. Zet de belofte op de site, met de voorwaarden erbij: na opname op locatie, zodra de warmtepomp binnen is."}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ 5. kanaal en routes */
const MOMENTS = [
  {
    id: "storing",
    label: "De oude ketel valt uit",
    state: "Haast. Zoekt een oplossing, vandaag nog.",
    route: [
      { icon: Search, text: "Zoekt: 'warmtepomp of nieuwe cv-ketel, woning uit 1978'" },
      { icon: Search, text: "Vindt de pagina van Van Dijk die precies die vraag beantwoordt" },
      { icon: Mail, text: "Vraagt een opname aan, met de vaste prijs als reden" },
    ],
  },
  {
    id: "buren",
    label: "De buurman heeft er net een",
    state: "Nieuwsgierig. Vraagt rond, gelooft de buurman meer dan een advertentie.",
    route: [
      { icon: Star, text: "De buurman geeft de referentiekaart van de monteur door" },
      { icon: Search, text: "Op de kaart staat het adres van de projectpagina: dit huis, deze prijs, deze datum" },
      { icon: Mail, text: "Belt met 'zoals bij mijn buurman'" },
    ],
  },
  {
    id: "lokaal",
    label: "Zoekt een installateur in de buurt",
    state: "Vergelijkt. Kijkt naar reviews en afstand.",
    route: [
      { icon: MapPin, text: "Ziet Van Dijk in de kaartresultaten, met reviews over planning en prijs" },
      { icon: Search, text: "Klikt door naar de website" },
      { icon: Mail, text: "Leest de belofte en vraagt een opname aan" },
    ],
  },
];

export function PosKanaal() {
  const [m, setM] = useState(MOMENTS[0].id);
  const cur = MOMENTS.find((x) => x.id === m)!;
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-display text-[15px] font-semibold text-fg">Hoe komt de klant op de website?</p>
        <SimLabel>Voorbeeld</SimLabel>
      </div>
      <div className="grid gap-1.5" role="group" aria-label="Kies een moment">
        {MOMENTS.map((x) => (
          <Toggle key={x.id} on={m === x.id} onClick={() => setM(x.id)} className="justify-start text-left">
            {x.label}
          </Toggle>
        ))}
      </div>
      <div className="rounded-[12px] bg-bg-elevated p-3.5 ring-1 ring-inset ring-line" aria-live="polite">
        <p className="text-[13px] text-fg-muted">
          <span className="font-semibold text-fg">De klant: </span>
          {cur.state}
        </p>
        <ol className="mt-2.5 space-y-1.5">
          {cur.route.map((r, i) => {
            const Icon = r.icon;
            return (
              <li key={r.text} className="flex items-start gap-2.5 text-[14px] leading-snug text-fg">
                <span className="mt-px grid size-6 shrink-0 place-items-center rounded-full bg-bg-muted font-mono text-[11px]" aria-hidden>
                  {i + 1}
                </span>
                <Icon className="mt-1 size-3.5 shrink-0 text-fg-muted" aria-hidden />
                <span>{r.text}</span>
              </li>
            );
          })}
        </ol>
      </div>
      <p className="text-[12.5px] leading-snug text-fg-muted">
        <span className="font-semibold text-fg">Referentiekaart: </span>een kaartje dat de monteur na de klus achterlaat, met het adres van de projectpagina en de vraag om een review. Klanten geven het door aan buren.
      </p>
      <p className="rounded-[10px] bg-bg-elevated px-3.5 py-2.5 text-[14px] leading-snug text-fg ring-1 ring-inset ring-line">
        De website is waar ze uitkomen. De routes erheen zijn het kanaal: zoeken als hoofdkanaal, de referentiekaart als ondersteuning. Instagram laat Van Dijk liggen: daar is niemand op het moment dat de ketel uitvalt.
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ 6. de kaart om te bewaren */
export function PosKaart() {
  const { picks } = usePicks();
  const [copied, setCopied] = useState(false);
  const own = PARTS.every((p) => picks[p.id]);
  const use: Picks = own ? picks : DEFAULTS;
  const text = (id: PartId) => option(id, use[id])?.text ?? "";
  const plain = [
    "Positionerings- en kanaalkaart",
    `Positionering: Voor ${text("wie")} zijn wij het installatiebedrijf met ${text("wat")}, zodat ${text("waarom")}.`,
    "Bewijs: wat klanten zelf schrijven in mails en reviews.",
    "Waarmaken: opname op locatie, voorraad, meerwerk op akkoord, planning met reserve.",
    "Hoofdkanaal: zoeken, met pagina's die de vragen van klanten beantwoorden.",
    "Ondersteunend: de referentiekaart van de monteurs.",
    "Laten liggen: kanalen waar de klant niet is als het probleem speelt.",
    "AI: opties en tegenspraak, toetsen aan eigen klantwoorden. Jij kiest.",
  ].join("\n");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(plain);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };
  const rows: Array<[string, string]> = [
    ["Bewijs", "Wat klanten zelf schrijven in mails en reviews"],
    ["Waarmaken", "Opname op locatie, voorraad, meerwerk op akkoord, planning met reserve"],
    ["Hoofdkanaal", "Zoeken, met pagina's die de vragen van klanten beantwoorden"],
    ["Ondersteunend", "De referentiekaart van de monteurs"],
    ["Laten liggen", "Kanalen waar de klant niet is als het probleem speelt"],
    ["AI", "Opties en tegenspraak, getoetst aan eigen klantwoorden"],
  ];
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-display text-[15px] font-semibold text-fg">Jouw positionerings- en kanaalkaart</p>
        <SimLabel>{own ? "Jouw keuzes" : "Voorbeeld van Van Dijk"}</SimLabel>
      </div>
      <div className="rounded-[12px] bg-bg-elevated p-3.5 ring-1 ring-inset ring-line">
        <p className="mb-1 font-mono text-[10.5px] uppercase tracking-[0.08em] text-fg-muted">Positionering</p>
        <Sentence picks={use} />
      </div>
      <dl className="grid gap-1.5">
        {rows.map(([k, v]) => (
          <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-2 rounded-[10px] bg-bg-elevated px-3 py-2 ring-1 ring-inset ring-line">
            <dt className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-fg-muted">{k}</dt>
            <dd className="text-[13.5px] leading-snug text-fg">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={copy} className="inline-flex min-h-11 items-center gap-1.5 rounded-[10px] bg-bg-inverse px-4 text-[14px] font-medium text-fg-inverse hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-edge">
          <Copy className="size-4" aria-hidden />
          {copied ? "Gekopieerd" : "Kopieer als tekst"}
        </button>
        <span className="text-[12.5px] text-fg-muted" aria-live="polite">
          {copied ? "Plak hem in je notities; je gebruikt hem in de volgende les." : own ? "Bewaard in deze browser." : "Bouw je eigen zin in stap 3."}
        </span>
      </div>
    </div>
  );
}
