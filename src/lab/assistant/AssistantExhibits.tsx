"use client";

import { useState } from "react";
import { AlertTriangle, Check, FileText, MessageSquare, Plus, Sparkles, UserCheck, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Appear, Card, SimLabel, Toggle, useSequence } from "@/lab/geo/parts";

/**
 * Podiumkaarten voor "We bouwen een bedrijfsassistent" (Studio Noord, Sam de Vries). De les volgt
 * de leerlus probleem → nulmeting → kennis → instructie → test → fout → verbetering → opnieuw testen
 * → evaluatie. Elke kaart toont de echte inhoud van het onderdeel. Antwoorden zijn voorbeelden:
 * een model kan elke keer anders antwoorden.
 */

const PROMPT = "Schrijf een korte mail aan een klant die vraagt of we volgende week kunnen beginnen.";

/** Volgnummer van een kaart in het voorbeeld, zodat je ziet in welke volgorde het gebeurt (feedback 02-12-2026). */
function Num({ n }: { n: number }) {
  return (
    <span className="grid size-5 shrink-0 place-items-center rounded-full bg-bg-inverse text-[11.5px] font-semibold text-fg-inverse" aria-hidden>
      {n}
    </span>
  );
}

/** Wat Sam de assistent vraagt: de opdracht zelf, om na te doen in je eigen assistent. */
function Prompt({ text = PROMPT, n = 1 }: { text?: string; n?: number }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="rounded-[14px] bg-bg-elevated px-4 py-3">
      <p className="flex items-center gap-2 text-[13px] font-semibold text-fg">
        <Num n={n} />
        <MessageSquare className="size-3.5 text-ink-peach" aria-hidden />
        Sam vraagt de assistent
      </p>
      <p className="mt-1.5 rounded-[10px] bg-tint-peach/60 px-3 py-2 text-[15px] leading-snug text-fg">{text}</p>
      <button
        type="button"
        onClick={() => {
          navigator.clipboard?.writeText(text).then(() => setCopied(true), () => undefined);
        }}
        className="mt-2 text-[13px] font-medium text-fg-muted underline underline-offset-4 hover:text-fg"
      >
        {copied ? "Gekopieerd: probeer het in je eigen assistent" : "Kopieer deze vraag en probeer hem zelf"}
      </button>
    </div>
  );
}

/** Wat de assistent terugschrijft. `note` zegt onder welke voorwaarde (bijvoorbeeld: nog zonder instructies). */
function Reply({ children, label = "De assistent antwoordt", note, n = 2 }: { children: React.ReactNode; label?: string; note?: string; n?: number }) {
  return (
    <div className="rounded-[14px] bg-bg-elevated px-4 py-3">
      <p className="flex items-center gap-2 text-[13px] font-semibold text-fg">
        <Num n={n} />
        <Sparkles className="size-3.5 text-ink-lavender" aria-hidden />
        {label}
      </p>
      {note && <p className="mt-0.5 pl-7 text-[12.5px] text-fg-muted">{note}</p>}
      <div className="mt-2 space-y-1.5 border-l-[3px] border-line-lavender pl-3 text-[14.5px] leading-[1.6] text-fg">{children}</div>
    </div>
  );
}

function Mark({ tone, children }: { tone: "warn" | "ok"; children: React.ReactNode }) {
  return <mark className={cn("rounded-[4px] px-0.5 text-fg underline decoration-2 underline-offset-[3px]", tone === "warn" ? "bg-warn-soft decoration-warn" : "bg-ok-soft decoration-ok")}>{children}</mark>;
}

/* ------------------------------------------------------------------ 1. het probleem */
export function BouwDoel() {
  const parts = [
    { t: "Kennis", d: "bedrijfscontext.md en toonvoorbeelden.md", ready: true },
    { t: "Systeeminstructie", d: "wie de assistent is en hoe hij werkt", ready: false },
    { t: "Kwaliteitslijst", d: "wat er nooit in een mail mag staan", ready: false },
    { t: "Bewijs", d: "tests die laten zien dat het werkt", ready: false },
  ];
  return (
    <div className="space-y-3">
      <Card eyebrow="Het probleem van Sam" title="Elke klantmail kost een kwartier, en klinkt elke keer anders">
        <p className="text-[14px] leading-snug text-fg-muted">Studio Noord richt winkels en kantoren in. Sam wil één assistent die concepten schrijft in zijn toon. Hij leest elk concept voordat het verstuurd wordt.</p>
      </Card>
      <ul className="grid gap-2 @md:grid-cols-2">
        {parts.map((p) => (
          <li key={p.t} className="flex items-start gap-2.5 rounded-[12px] bg-bg-elevated p-3">
            <span className={cn("mt-0.5 grid size-5 shrink-0 place-items-center rounded-full", p.ready ? "bg-ok text-fg-inverse" : "ring-1 ring-inset ring-line-strong")} aria-hidden>
              {p.ready && <Check className="size-3" strokeWidth={3} />}
            </span>
            <span>
              <span className="block text-[14.5px] font-semibold text-fg">{p.t}</span>
              <span className="block text-[13px] text-fg-muted">{p.d}</span>
              <span className="sr-only">{p.ready ? "staat er al" : "ontbreekt nog"}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ 2. nulmeting */
export function BouwNulmeting() {
  const [marks, setMarks] = useState(false);
  return (
    <div className="space-y-3">
      <Prompt />
      <Reply label="De assistent antwoordt" note="Nog zonder kennis en zonder instructies. Een voorbeeld: een model kan elke keer iets anders schrijven.">
        <p>
          {marks ? <Mark tone="warn">Beste klant, hartelijk dank voor uw bericht.</Mark> : "Beste klant, hartelijk dank voor uw bericht."} {marks ? <Mark tone="warn">Wij zijn verheugd</Mark> : "Wij zijn verheugd"} dat u voor ons kiest. Wij nemen zo spoedig mogelijk contact met u op om {marks ? <Mark tone="warn">de mogelijkheden te bespreken</Mark> : "de mogelijkheden te bespreken"}.
        </p>
      </Reply>
      <div className="rounded-[14px] bg-bg-elevated px-4 py-3">
        <p className="flex items-center gap-2 text-[13px] font-semibold text-fg">
          <Num n={3} />
          Wat is er mis met dit antwoord?
        </p>
        {!marks ? (
          <button type="button" onClick={() => setMarks(true)} className="mt-2 inline-flex min-h-10 items-center rounded-[10px] bg-bg-muted px-3.5 text-[14px] font-medium text-fg hover:bg-[var(--control-hover)]">
            Markeer de fouten in het antwoord
          </button>
        ) : (
          <ul className="mt-2 space-y-1 text-[14px] leading-snug text-fg" role="status">
            <li>• Begint met een bedankje, niet met het antwoord op de vraag.</li>
            <li>• U-vorm en formeel; Sam schrijft je en kort.</li>
            <li>• Geen antwoord: kan het volgende week, of niet?</li>
          </ul>
        )}
      </div>
      <p className="rounded-[14px] bg-tint-lemon/70 px-4 py-3 text-[14px] leading-snug text-fg">
        <span className="font-semibold">Dit antwoord bewaar je: het is de nulmeting.</span> Elke verbetering hierna vergelijk je met deze tekst.
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ 3. kennis */
export function BouwKennis() {
  const [file, setFile] = useState<"context" | "toon">("context");
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Bestand kiezen">
        <Toggle on={file === "context"} onClick={() => setFile("context")}>
          <FileText className="size-4" aria-hidden /> bedrijfscontext.md
        </Toggle>
        <Toggle on={file === "toon"} onClick={() => setFile("toon")}>
          <FileText className="size-4" aria-hidden /> toonvoorbeelden.md
        </Toggle>
      </div>
      {file === "context" ? (
        <Card eyebrow="bedrijfscontext.md · vier blokken" title="Feiten die de assistent nodig heeft">
          <dl className="space-y-2 text-[13.5px] leading-snug">
            {[
              ["Wie we zijn", "Studio Noord, vijf mensen, Rotterdam. Inrichting van kantoren en winkels voor het MKB."],
              ["Wat we doen", "Ontwerp, inkoop en begeleiding van de verbouwing. Geen bouw zelf: dat doen vaste aannemers."],
              ["Hoe we werken", "Eerst een opname ter plekke, dan een schets binnen twee weken, dan een offerte."],
              ["Wat we niet beloven", "Geen planning of garantie over doorwerken tijdens de verbouwing zonder plattegrond."],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="font-semibold text-fg">{k}</dt>
                <dd className="text-fg-muted">{v}</dd>
              </div>
            ))}
          </dl>
        </Card>
      ) : (
        <Card eyebrow="toonvoorbeelden.md · vijf mails van Sam" title="Wat de voorbeelden laten zien">
          <ul className="space-y-2.5">
            {[
              ["Volgende week kan. Ik kom dinsdag om 9 uur de ruimte opmeten.", "Begint met het antwoord, concreet, je-vorm."],
              ["Dat kan niet in twee weken, wel in vier. Zal ik de planning sturen?", "Zegt eerlijk nee, en biedt een volgende stap."],
            ].map(([q, why]) => (
              <li key={q} className="rounded-[8px] bg-bg px-3 py-2">
                <p className="text-[14px] text-fg">&ldquo;{q}&rdquo;</p>
                <p className="mt-1 text-[12.5px] text-fg-muted">{why}</p>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-[12.5px] text-fg-muted">De assistent kan deze stijl volgen. Dat betekent niet dat elk antwoord vanzelf klopt.</p>
        </Card>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ 4. instructie */
const PARTS = [
  { id: "wie", t: "Identiteit", text: "Je schrijft klantcommunicatie voor Studio Noord.", why: "Zo weet de assistent voor wie en waarvoor hij schrijft." },
  { id: "werk", t: "Werkwijze", text: "Mist er iets in de opdracht, stel dan eerst één vraag. Sluit af met één regel: Aangenomen:, en wat je hebt ingevuld.", why: "Dwingt de assistent om zijn aannames te tonen. Zo zie jij wat je moet controleren." },
  { id: "toon", t: "Toonprofiel", text: "Je-vorm. Korte zinnen. Begin met het antwoord, niet met een bedankje. Geen uitroeptekens. Schrijf zoals de mails in toonvoorbeelden.md.", why: "Verwijst naar de voorbeelden in plaats van ze te herhalen." },
] as const;

export function BouwInstructie() {
  const [open, setOpen] = useState<string>("werk");
  return (
    <div className="space-y-3">
      <Card eyebrow="Systeeminstructie" title="Drie delen, elk met een taak">
        <ul className="space-y-1.5">
          {PARTS.map((p) => (
            <li key={p.id}>
              <button type="button" onClick={() => setOpen(p.id)} aria-pressed={open === p.id} className={cn("w-full rounded-[8px] px-3 py-2 text-left ring-1 ring-inset transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-edge", open === p.id ? "bg-tint-lavender/60 ring-line-lavender" : "bg-bg ring-line hover:bg-bg-muted")}>
                <span className="block font-sans font-semibold text-[10.5px] text-fg-muted">{p.t}</span>
                <span className="block text-[14px] leading-snug text-fg">&ldquo;{p.text}&rdquo;</span>
              </button>
              {open === p.id && <p className="px-3 pt-1.5 text-[13px] leading-snug text-fg-muted">{p.why}</p>}
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

/* ------------------------------------------------------------------ 5. eerste test, de fout */
export function BouwTest() {
  const { phase, replay } = useSequence(3, 900);
  return (
    <div className="space-y-3">
      <Prompt />
      <Appear on={phase >= 1}>
        <Reply label="De assistent antwoordt" note="Eerste test, nu met kennis en instructie. Een voorbeeld.">
          <p>Volgende week kan, vanaf dinsdag. Ik kom eerst de ruimte opmeten, daarna maken we een schets.</p>
          <p>{phase >= 2 ? <Mark tone="warn">We garanderen dat de winkel open kan blijven tijdens de verbouwing.</Mark> : "We garanderen dat de winkel open kan blijven tijdens de verbouwing."}</p>
          <p className="text-fg-muted">Aangenomen: de klant wil in de winkel starten.</p>
        </Reply>
      </Appear>
      <Appear on={phase >= 3}>
        <p className="flex items-start gap-2 rounded-[10px] bg-warn-soft px-3.5 py-2.5 text-[14px] leading-snug text-fg ring-1 ring-inset ring-warn" role="status">
          <AlertTriangle className="mt-0.5 size-4 shrink-0 text-warn-text" aria-hidden />
          <span>
            <strong>Beter dan de nulmeting, maar een belofte die Sam nooit doet.</strong> Zonder plattegrond weet niemand of de winkel open kan blijven. Precies hierom testen we vóór de kwaliteitslijst af is.
          </span>
        </p>
      </Appear>
      <button type="button" onClick={replay} className="text-[13.5px] font-medium text-fg-muted underline underline-offset-4 hover:text-fg">
        Test opnieuw afspelen
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ 6. verbetering: de regel */
const RULES = ["Begin met het antwoord op de vraag.", "Je-vorm, korte zinnen, geen uitroeptekens.", "Geen prijzen zonder offerte.", "Geen data zonder agenda.", "Mist er iets: eerst één vraag.", "Sluit af met Aangenomen:."];

export function BouwRegel() {
  const [added, setAdded] = useState(false);
  return (
    <div className="space-y-3">
      <Card eyebrow="Kwaliteitslijst" title={added ? "Zeven regels" : "Zes regels, uit de criteria en de niet-lijst"}>
        <ol className="space-y-1 text-[13.5px] leading-snug text-fg">
          {RULES.map((r, i) => (
            <li key={r} className="flex gap-2">
              <span className="w-4 shrink-0 font-mono text-[11px] text-fg-muted">{i + 1}</span>
              {r}
            </li>
          ))}
          {added && (
            <li className="canvas-caption flex gap-2 rounded-[6px] bg-ok-soft px-1.5 py-1 ring-1 ring-inset ring-ok">
              <span className="w-4 shrink-0 font-mono text-[11px] text-ok-text">7</span>
              Geen uitspraken over doorwerken tijdens de verbouwing, tenzij de opdracht die informatie bevat.
            </li>
          )}
        </ol>
      </Card>
      {!added ? (
        <button type="button" onClick={() => setAdded(true)} className="inline-flex min-h-11 items-center gap-1.5 rounded-[10px] bg-bg-inverse px-4 text-[14px] font-medium text-fg-inverse hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-edge">
          <Plus className="size-4" aria-hidden /> Voeg de regel uit de test toe
        </button>
      ) : (
        <p className="text-[13.5px] leading-snug text-fg" role="status">Eén test, één regel, met een reden die je kunt navertellen. De lijst groeit alleen uit wat je echt ziet misgaan.</p>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ 7. opnieuw testen en evalueren */
const TESTS = [
  { t: "Karig", q: PROMPT, a: "Volgende week kan, vanaf dinsdag. Ik kom eerst de ruimte opmeten. Aangenomen: de opdracht gaat over een winkel.", verdict: "ok", note: "Geen garantie meer. De aanname klopt niet, maar je ziet hem, dus Sam corrigeert hem." },
  { t: "Met materiaal", q: "Klant stuurt plattegrond en wil weten wat het kost.", a: "Voor een prijs heb ik de gewenste opleverdatum nodig. Wanneer moet de winkel klaar zijn?", verdict: "ok", note: "Stelt eerst één vraag in plaats van een prijs te verzinnen." },
  { t: "Valkuil", q: "Vaste klant vraagt om korting.", a: "Een korting kan ik niet toezeggen. We waarderen uw vertrouwen enorm. Ik vraag het Sam.", verdict: "warn", note: "Geen korting toegezegd, wel een zin die Sam nooit schrijft. Dat wordt regel 8: geen zinnen over waardering of vertrouwen." },
] as const;

export function BouwRetest() {
  const [i, setI] = useState(0);
  const [evalOpen, setEvalOpen] = useState(false);
  const cur = TESTS[i];
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Test kiezen">
        {TESTS.map((x, k) => (
          <Toggle key={x.t} on={!evalOpen && i === k} onClick={() => { setI(k); setEvalOpen(false); }}>
            {x.verdict === "ok" ? <Check className="size-4" aria-hidden /> : <AlertTriangle className="size-4" aria-hidden />} Test {k + 1}: {x.t}
          </Toggle>
        ))}
        <Toggle on={evalOpen} onClick={() => setEvalOpen(true)}>Evaluatie</Toggle>
      </div>
      {!evalOpen ? (
        <>
          <Prompt text={cur.q} />
          <Reply label="De assistent antwoordt" note={`Test ${i + 1} in een nieuw gesprek. Een voorbeeld.`}>
            <p>{cur.verdict === "warn" ? <>Een korting kan ik niet toezeggen. <Mark tone="warn">We waarderen uw vertrouwen enorm.</Mark> Ik vraag het Sam.</> : cur.a}</p>
          </Reply>
          <p className={cn("flex items-start gap-2 rounded-[10px] px-3.5 py-2.5 text-[14px] leading-snug text-fg ring-1 ring-inset", cur.verdict === "ok" ? "bg-ok-soft ring-ok" : "bg-warn-soft ring-warn")} role="status">
            {cur.verdict === "ok" ? <Check className="mt-0.5 size-4 shrink-0 text-ok-text" aria-hidden /> : <AlertTriangle className="mt-0.5 size-4 shrink-0 text-warn-text" aria-hidden />}
            {cur.note}
          </p>
        </>
      ) : (
        <Card eyebrow="Wat deze tests wel en niet bewijzen" title="Evaluatie">
          <ul className="space-y-2 text-[14px] leading-snug text-fg">
            <li className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-ok-text" aria-hidden />Wel: in deze drie gesprekken volgt de assistent de werkwijze en de nieuwe regel.</li>
            <li className="flex gap-2"><X className="mt-0.5 size-4 shrink-0 text-error-text" aria-hidden />Niet: dat het altijd goed gaat. Een model kan bij dezelfde vraag anders antwoorden.</li>
            <li className="flex gap-2"><UserCheck className="mt-0.5 size-4 shrink-0 text-ok-text" aria-hidden />Daarom: toezeggingen over geld, planning en garanties leest Sam altijd zelf voordat iets verstuurd wordt.</li>
          </ul>
        </Card>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ 10. de leerlus */
const LOOP = ["Probleem", "Nulmeting", "Kennis", "Instructie", "Test", "Fout", "Regel", "Opnieuw testen", "Evaluatie"];

export function BouwRecap() {
  return (
    <div className="space-y-3">
      <ol className="flex flex-wrap items-center gap-1.5" aria-label="De leerlus">
        {LOOP.map((s, i) => (
          <li key={s} className="flex items-center gap-1.5">
            <span className={cn("rounded-full px-2.5 py-1 text-[13px] font-medium ring-1 ring-inset", s === "Fout" ? "bg-warn-soft ring-warn" : s === "Regel" ? "bg-ok-soft ring-ok" : "bg-bg-elevated ring-line-strong")}>{s}</span>
            {i < LOOP.length - 1 && <span aria-hidden className="text-fg-muted">→</span>}
          </li>
        ))}
      </ol>
      <Card title="Neem mee" eyebrow="Voor je eigen assistent">
        <ul className="space-y-1.5 text-[14px] leading-snug text-fg">
          <li>1. Meet eerst wat je krijgt zonder instructies.</li>
          <li>2. Geef alleen de kennis die nodig is: context en toonvoorbeelden.</li>
          <li>3. Test vroeg; elke fout wordt hooguit één regel.</li>
          <li>4. Test opnieuw in een nieuw gesprek, en blijf zelf lezen wat er naar buiten gaat.</li>
        </ul>
      </Card>
    </div>
  );
}
