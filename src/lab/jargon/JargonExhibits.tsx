"use client";

import { useState } from "react";
import { AlertTriangle, ArrowRight, Check, Mail, RotateCcw, ShieldCheck, Sparkles, UserCheck, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Appear, Card, SimLabel, Toggle, useSequence } from "@/lab/geo/parts";

/**
 * Podiumkaarten voor "AI zonder jargon" (vier lagen). Elke kaart laat één laag doen wat ze doet,
 * met een voorbeeld uit een klein bedrijf, en waar het misgaat. Alles is een verzonnen voorbeeld;
 * cijfers zijn illustratief en zo gelabeld.
 */

const LAYER = {
  regels: { name: "Regels", tone: "bg-tint-mint text-ink-mint ring-line-mint" },
  ml: { name: "Machine learning", tone: "bg-tint-sky text-ink-sky ring-line-sky" },
  genai: { name: "Generatieve AI", tone: "bg-tint-lavender text-ink-lavender ring-line-lavender" },
  agent: { name: "Agent", tone: "bg-tint-peach text-ink-peach ring-line-peach" },
} as const;
type LayerId = keyof typeof LAYER;

function LayerChip({ id }: { id: LayerId }) {
  return <span className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-[12px] font-medium ring-1 ring-inset", LAYER[id].tone)}>{LAYER[id].name}</span>;
}

const btn = "inline-flex min-h-11 items-center gap-1.5 rounded-[10px] px-4 text-[14px] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-edge";
const primary = cn(btn, "bg-bg-inverse text-fg-inverse hover:opacity-90");
const secondary = cn(btn, "text-fg ring-1 ring-inset ring-line-strong hover:bg-bg-muted");

/* ------------------------------------------------------------------ 1. "wij doen AI" */
const CLAIMS: Array<{ who: string; says: string; layer: LayerId; what: string }> = [
  { who: "Je mailprogramma", says: "Slim spamfilter met AI", layer: "ml", what: "Leerde van miljoenen gemarkeerde mails wat spam is." },
  { who: "Je thermostaat", says: "AI-gestuurde verwarming", layer: "regels", what: "Volgt een schema: om 7 uur naar 20 graden." },
  { who: "Een chat-assistent", says: "Schrijf je offerte met AI", layer: "genai", what: "Maakt nieuwe tekst op basis van jouw vraag." },
  { who: "Een planningstool", says: "AI die je agenda regelt", layer: "agent", what: "Verzet zelf afspraken en mailt je klanten." },
];

export function JargonClaims() {
  const [shown, setShown] = useState(false);
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-display text-[15px] font-semibold text-fg">Vier keer &ldquo;wij doen AI&rdquo;</p>
        <SimLabel>Voorbeelden</SimLabel>
      </div>
      <ul className="grid gap-2 @md:grid-cols-2">
        {CLAIMS.map((c) => (
          <li key={c.who} className="rounded-[12px] border border-line bg-bg-elevated p-3.5">
            <p className="font-sans font-semibold text-[10.5px] uppercase tracking-[0.04em] text-fg-muted">{c.who}</p>
            <p className="mt-1 text-[15px] font-semibold text-fg">&ldquo;{c.says}&rdquo;</p>
            {shown ? (
              <div className="mt-2 space-y-1.5">
                <LayerChip id={c.layer} />
                <p className="text-[13.5px] leading-snug text-fg-muted">{c.what}</p>
              </div>
            ) : (
              <p className="mt-2 text-[13px] text-fg-muted">Wat zit erachter?</p>
            )}
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => setShown(!shown)} className={shown ? secondary : primary} aria-pressed={shown}>
          {shown ? "Verberg de lagen" : "Laat zien welke laag het is"}
        </button>
      </div>
      {shown && <p className="rounded-[10px] bg-bg-elevated px-3.5 py-2.5 text-[14px] leading-snug text-fg ring-1 ring-inset ring-line" role="status">Vier keer hetzelfde woord, vier verschillende dingen. En de controle die ze vragen verschilt ook: een schema check je één keer, een agent die mailt elke dag.</p>}
    </div>
  );
}

/* ------------------------------------------------------------------ 2. regels */
const MAILS = [
  { from: "Groothandel Vos", subject: "Factuur 2026-118", match: true },
  { from: "Drukkerij Lint", subject: "Rekening maart", match: false, why: "Wel een factuur, maar het woord staat er niet in. De regel ziet het niet." },
  { from: "Klant Jansen", subject: "Vraag over factuur", match: true, why: "Geen factuur, wel het woord. De regel stuurt hem toch naar de administratie." },
];

export function JargonRegels() {
  const [ran, setRan] = useState(false);
  return (
    <div className="space-y-3">
      <Card eyebrow="De regel" title={<span className="font-mono text-[14px]">als onderwerp bevat &ldquo;factuur&rdquo; → map Administratie</span>}>
        <p className="text-[13.5px] text-fg-muted">Iemand schreef dit op. Het systeem doet precies wat er staat, niets meer en niets minder.</p>
      </Card>
      <ul className="space-y-1.5" aria-live="polite">
        {MAILS.map((m) => (
          <li key={m.subject} className={cn("rounded-[10px] px-3.5 py-2.5 ring-1 ring-inset transition-colors", !ran ? "bg-bg-elevated ring-line" : m.why ? "bg-warn-soft ring-warn" : "bg-ok-soft ring-ok")}>
            <div className="flex items-center gap-2.5 text-[14px]">
              <Mail className="size-4 shrink-0 text-fg-muted" aria-hidden />
              <span className="min-w-0 flex-1 truncate">
                <span className="text-fg-muted">{m.from} · </span>
                <span className="font-medium text-fg">{m.subject}</span>
              </span>
              {ran && <span className="shrink-0 font-sans font-semibold text-[11px] uppercase tracking-[0.04em] text-fg-muted">{m.match ? "→ Administratie" : "→ Inbox"}</span>}
            </div>
            {ran && m.why && <p className="mt-1.5 pl-6 text-[13px] leading-snug text-fg">{m.why}</p>}
          </li>
        ))}
      </ul>
      <button type="button" onClick={() => setRan(!ran)} className={ran ? secondary : primary}>
        {ran ? <RotateCcw className="size-4" aria-hidden /> : <ArrowRight className="size-4" aria-hidden />}
        {ran ? "Opnieuw" : "Laat de regel lopen"}
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ 3. machine learning */
const TRAIN = [
  ["Supermarkt, € 42", "normaal"],
  ["Tankstation, € 68", "normaal"],
  ["Webshop, € 23", "normaal"],
  ["Elektronica, 6 × € 999 in 3 min", "verdacht"],
  ["Pinautomaat 03:12, € 500", "verdacht"],
  ["Abonnement, € 12", "normaal"],
] as const;
const TESTS = [
  { t: "Bakker, € 7", out: "normaal", right: true, why: "Lijkt op veel gewone voorbeelden." },
  { t: "4 × € 999 in 2 minuten", out: "verdacht", right: true, why: "Lijkt op het patroon van eerdere fraude." },
  { t: "Restaurant in Spanje, € 85", out: "verdacht", right: false, why: "Het systeem zag nooit een betaling uit Spanje. Jouw vakantie-etentje lijkt daardoor afwijkend: een vals alarm." },
];

export function JargonMl() {
  const [phase, setPhase] = useState<0 | 1 | 2>(0);
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-display text-[15px] font-semibold text-fg">Leren van voorbeelden in plaats van regels</p>
        <SimLabel>Verzonnen transacties</SimLabel>
      </div>
      <Card eyebrow="1 · Voorbeelden met het juiste antwoord">
        <ul className="grid gap-1 @md:grid-cols-2">
          {TRAIN.map(([t, l]) => (
            <li key={t} className="flex items-center justify-between gap-2 rounded-[6px] bg-bg px-2.5 py-1.5 text-[13px]">
              <span className="truncate">{t}</span>
              <span className={cn("shrink-0 font-sans font-semibold text-[10.5px] uppercase tracking-[0.04em]", l === "verdacht" ? "text-error-text" : "text-ok-text")}>{l}</span>
            </li>
          ))}
        </ul>
      </Card>
      {phase >= 1 && (
        <Card eyebrow="2 · Gevonden patroon">
          <p className="text-[14px] leading-snug text-fg">Veel dure aankopen kort na elkaar, of midden in de nacht pinnen: verdacht. Dat schreef niemand op; het systeem haalde het uit de voorbeelden.</p>
        </Card>
      )}
      {phase >= 2 && (
        <Card eyebrow="3 · Nieuwe betalingen" title="Wat het systeem ervan maakt">
          <ul className="space-y-1.5" aria-live="polite">
            {TESTS.map((x) => (
              <li key={x.t} className={cn("rounded-[8px] px-3 py-2 ring-1 ring-inset", x.right ? "bg-ok-soft ring-ok" : "bg-warn-soft ring-warn")}>
                <p className="flex items-center justify-between gap-2 text-[14px] font-medium text-fg">
                  {x.t}
                  <span className="font-sans font-semibold text-[11px] uppercase tracking-[0.04em]">{x.out}</span>
                </p>
                <p className="text-[13px] leading-snug text-fg-muted">{x.why}</p>
              </li>
            ))}
          </ul>
        </Card>
      )}
      <button type="button" onClick={() => setPhase(phase === 2 ? 0 : ((phase + 1) as 1 | 2))} className={phase === 2 ? secondary : primary}>
        {phase === 0 ? "Laat het systeem leren" : phase === 1 ? "Test drie nieuwe betalingen" : "Opnieuw"}
        {phase === 2 ? <RotateCcw className="size-4" aria-hidden /> : <ArrowRight className="size-4" aria-hidden />}
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ 4. generatieve AI */
const PROMPT = "Schrijf twee zinnen voor een klant: we komen dinsdag de cv-ketel onderhouden.";
const VARIANTS = [
  "Goed nieuws: dinsdag komt onze monteur bij u langs voor het onderhoud van uw cv-ketel. We bellen een halfuur van tevoren, zodat u weet wanneer we er zijn.",
  "Fijn dat we uw cv-ketel mogen onderhouden. Dinsdag staat onze monteur bij u op de stoep; vlak voor vertrek krijgt u een berichtje.",
  "Dinsdag voeren we het onderhoud aan uw cv-ketel uit. Rond 10 uur zijn we er; is dat tijdstip lastig, laat het ons dan even weten.",
];

export function JargonGenai() {
  const [v, setV] = useState(0);
  const { phase, replay } = useSequence(2, 700);
  const again = () => {
    setV((x) => (x + 1) % VARIANTS.length);
    replay();
  };
  return (
    <div className="space-y-3">
      <Card eyebrow="Jouw vraag" className="bg-tint-peach/40">
        <p className="text-[14.5px] text-fg">{PROMPT}</p>
      </Card>
      <Appear on={phase >= 1}>
        <Card tone="ai" eyebrow={<span className="inline-flex items-center gap-1.5"><Sparkles className="size-3.5 text-ink-lavender" aria-hidden />Gemaakt door een taalmodel · versie {v + 1}</span>}>
          <p className="text-[14.5px] leading-[1.6] text-fg" aria-live="polite">
            {VARIANTS[v]}
          </p>
        </Card>
      </Appear>
      <Appear on={phase >= 2}>
        {v === 2 ? (
          <p className="flex items-start gap-2 rounded-[10px] bg-warn-soft px-3.5 py-2.5 text-[14px] leading-snug text-fg ring-1 ring-inset ring-warn">
            <AlertTriangle className="mt-0.5 size-4 shrink-0 text-warn-text" aria-hidden />
            <span>
              <strong>&ldquo;Rond 10 uur&rdquo; stond niet in je vraag.</strong> Het model vulde het zelf in. Klinkt overtuigend, maar klopt het? Dat controleer jij.
            </span>
          </p>
        ) : (
          <p className="rounded-[10px] bg-bg-elevated px-3.5 py-2.5 text-[14px] leading-snug text-fg ring-1 ring-inset ring-line">Nieuwe tekst, niet uit een lijstje gekozen. Vraag het nog een keer: je krijgt meestal een andere versie.</p>
        )}
      </Appear>
      <button type="button" onClick={again} className={primary}>
        <RotateCcw className="size-4" aria-hidden />
        Vraag het nog een keer
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ 5. agent */
const PLAN = [
  { t: "Leest de mail van de klant", sys: "Inbox" },
  { t: "Zoekt de klant op", sys: "Klantsysteem" },
  { t: "Plant de afspraak", sys: "Agenda", oops: "Kiest donderdag 14 maart, maar de klant schreef dinsdag 12 maart." },
  { t: "Stuurt een bevestiging", sys: "E-mail" },
];

export function JargonAgent() {
  const [check, setCheck] = useState(true);
  const { phase, replay } = useSequence(PLAN.length + 1, 750);
  const stopAt = check ? 3 : PLAN.length;
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Controle">
          <Toggle on={check} onClick={() => { setCheck(true); replay(); }}>
            <ShieldCheck className="size-4" aria-hidden /> Met jouw goedkeuring
          </Toggle>
          <Toggle on={!check} onClick={() => { setCheck(false); replay(); }}>
            Zonder controle
          </Toggle>
        </div>
        <SimLabel>Voorbeeld</SimLabel>
      </div>
      <ol className="space-y-1.5">
        {PLAN.map((p, i) => {
          const reached = phase > i;
          const blocked = check && i >= stopAt;
          return (
            <li key={p.t} className={cn("rounded-[10px] px-3.5 py-2.5 ring-1 ring-inset transition-colors", !reached ? "bg-bg-elevated text-fg-muted ring-line" : blocked ? "bg-bg-elevated ring-line-strong" : p.oops ? "bg-warn-soft ring-warn" : "bg-ok-soft ring-ok")}>
              <p className="flex items-center justify-between gap-2 text-[14px] font-medium text-fg">
                <span>
                  <span className="mr-2 font-mono text-[11px] text-fg-muted">{i + 1}</span>
                  {p.t}
                </span>
                <span className="shrink-0 font-sans font-semibold text-[10.5px] uppercase tracking-[0.04em] text-fg-muted">{p.sys}</span>
              </p>
              {reached && p.oops && <p className="mt-1 pl-5 text-[13px] leading-snug text-fg">{p.oops}</p>}
              {reached && blocked && i === stopAt && (
                <p className="mt-1.5 flex items-start gap-2 pl-5 text-[13px] leading-snug text-fg">
                  <UserCheck className="mt-0.5 size-4 shrink-0 text-ok-text" aria-hidden />
                  Wacht op jou. Je ziet de verkeerde datum en past hem aan voordat de klant iets krijgt.
                </p>
              )}
            </li>
          );
        })}
      </ol>
      <Appear on={phase > PLAN.length - (check ? 1 : 0)}>
        <p className={cn("flex items-start gap-2 rounded-[10px] px-3.5 py-2.5 text-[14px] leading-snug text-fg ring-1 ring-inset", check ? "bg-ok-soft ring-ok" : "bg-error-soft ring-error")} role="status">
          {check ? <Check className="mt-0.5 size-4 shrink-0 text-ok-text" aria-hidden /> : <X className="mt-0.5 size-4 shrink-0 text-error-text" aria-hidden />}
          {check ? "Met een controlemoment merk jij de fout als eerste." : "Zonder controle merkt de klant de fout als eerste: hij staat donderdag voor een dichte deur, of jij op dinsdag."}
        </p>
      </Appear>
    </div>
  );
}

/* ------------------------------------------------------------------ 6. zelf indelen */
const SORT: Array<{ t: string; a: LayerId; why: string }> = [
  { t: "Thermostaat met een vast schema", a: "regels", why: "Iemand stelde in: om 7 uur 20 graden." },
  { t: "Bank die verdachte betalingen tegenhoudt", a: "ml", why: "Patronen uit miljoenen voorbeelden." },
  { t: "Webshop die producten aanbeveelt", a: "ml", why: "Kiest uit wat er is, op basis van wat anderen kochten." },
  { t: "Assistent die je offertetekst schrijft", a: "genai", why: "Maakt nieuwe tekst." },
  { t: "Tool die zelf herinneringen naar klanten mailt", a: "agent", why: "Handelt zelf in je mail." },
  { t: "Boekhoudpakket dat je bonnetjes leest", a: "ml", why: "Herkent bedragen en datums uit voorbeelden. Nieuwere pakketten gebruiken hier soms ook een taalmodel." },
];

export function JargonSort() {
  const [ans, setAns] = useState<Record<number, LayerId>>({});
  const done = Object.keys(ans).length === SORT.length;
  const right = SORT.filter((s, i) => ans[i] === s.a).length;
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-display text-[15px] font-semibold text-fg">Zet elke tool in een laag</p>
        <p className="font-mono text-[12px] text-fg-muted" aria-live="polite">
          {Object.keys(ans).length} van {SORT.length}
        </p>
      </div>
      <ul className="space-y-2">
        {SORT.map((s, i) => {
          const pick = ans[i];
          return (
            <li key={s.t} className="rounded-[12px] border border-line bg-bg-elevated p-3">
              <p className="text-[14.5px] font-medium text-fg">{s.t}</p>
              <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label={`Laag voor: ${s.t}`}>
                {(Object.keys(LAYER) as LayerId[]).map((l) => {
                  const on = pick === l;
                  return (
                    <button
                      key={l}
                      type="button"
                      onClick={() => setAns((a) => ({ ...a, [i]: l }))}
                      aria-pressed={on}
                      className={cn(
                        "min-h-10 rounded-full px-3 text-[13px] font-medium ring-1 ring-inset transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-edge",
                        on ? (l === s.a ? "bg-ok-soft text-fg ring-ok" : "bg-error-soft text-fg ring-error") : "bg-bg text-fg ring-line-strong hover:bg-bg-muted",
                      )}
                    >
                      {LAYER[l].name}
                    </button>
                  );
                })}
              </div>
              {pick && (
                <p className="mt-2 text-[13px] leading-snug text-fg" role="status">
                  <strong>{pick === s.a ? "Klopt." : `Eerder ${LAYER[s.a].name.toLowerCase()}.`}</strong> {s.why}
                </p>
              )}
            </li>
          );
        })}
      </ul>
      {done && (
        <p className="rounded-[10px] bg-bg-elevated px-3.5 py-2.5 text-[14px] leading-snug text-fg ring-1 ring-inset ring-line" role="status">
          {right} van {SORT.length} goed. Twijfel is normaal: veel producten combineren lagen. Vraag dan wat het doet als het fout gaat.
          <button type="button" onClick={() => setAns({})} className="ml-2 font-medium underline underline-offset-4">
            Opnieuw
          </button>
        </p>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ 7. samengevat */
const RECAP: Array<{ id: LayerId; does: string; eg: string; check: string }> = [
  { id: "regels", does: "Doet wat iemand opschreef.", eg: "Thermostaat, mailregel", check: "Eén keer goed instellen." },
  { id: "ml", does: "Herkent patronen uit voorbeelden.", eg: "Spamfilter, fraude, aanbevelingen", check: "Let op randgevallen en vals alarm." },
  { id: "genai", does: "Maakt iets nieuws.", eg: "Tekst, beeld, code", check: "Jij leest mee en checkt de feiten." },
  { id: "agent", does: "Zet zelf stappen in systemen.", eg: "Mailen, plannen, records wijzigen", check: "Een controlemoment vóór het naar buiten gaat." },
];

export function JargonRecap() {
  return (
    <div className="space-y-3">
      <ol className="grid gap-2 @md:grid-cols-2">
        {RECAP.map((r, i) => (
          <li key={r.id} className="rounded-[12px] border border-line bg-bg-elevated p-3.5">
            <p className="flex items-center gap-2">
              <span className="font-mono text-[11px] text-fg-muted">Laag {i + 1}</span>
              <LayerChip id={r.id} />
            </p>
            <p className="mt-2 text-[14.5px] font-medium text-fg">{r.does}</p>
            <p className="text-[13px] text-fg-muted">{r.eg}</p>
            <p className="mt-1.5 text-[13px] leading-snug text-fg">
              <span className="font-semibold">Controle: </span>
              {r.check}
            </p>
          </li>
        ))}
      </ol>
      <Card title="De weegzin, voor elk AI-aanbod" eyebrow="Neem mee">
        <ul className="space-y-1.5 text-[14px] leading-snug text-fg">
          <li>1. Welke laag is dit?</li>
          <li>2. Wat gebeurt er als het fout gaat?</li>
          <li>3. Wie merkt dat als eerste: jij of je klant?</li>
        </ul>
      </Card>
    </div>
  );
}
