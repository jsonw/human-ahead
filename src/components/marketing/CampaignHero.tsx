"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check, FileText, Keyboard, Mail, Pause, Play, Search, Sparkles, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FIRST_LESSON } from "@/components/marketing/funnel";
import { cn } from "@/lib/utils";

/**
 * De campagnehero van de homepage. Eén wisselend woord in de kop ("Minder
 * mailwerk.") en daarnaast hetzelfde klusje in het klein: wat er binnenkomt,
 * wat AI ervan maakt, en wat jij beslist. Dat laatste is de belofte van het
 * merk: AI doet het werk, jij blijft de baas.
 *
 * Beweging: speelt alleen in beeld, stopt zodra de bezoeker een voorbeeld
 * kiest of op pauze drukt, en staat met minder beweging stil in de
 * eindtoestand (zelfde inhoud, geen typen, geen wissel).
 */
type Example = {
  word: string;
  icon: LucideIcon;
  tint: string;
  ink: string;
  inLabel: string;
  input: string;
  output: string;
  human: string;
  done: string;
};

const examples: Example[] = [
  {
    word: "mailwerk",
    icon: Mail,
    tint: "bg-tint-sky",
    ink: "text-ink-sky",
    inLabel: "Klantmail",
    input: "Hoi! Kunnen jullie dinsdag langskomen? De cv-ketel geeft weer een storing.",
    output: "Hoi Sanne, vervelend van die storing. Dinsdag tussen 10 en 12 uur kan er een monteur langskomen. Past dat bij jou?",
    human: "Jij leest mee en verstuurt",
    done: "Verstuurd",
  },
  {
    word: "offertegedoe",
    icon: FileText,
    tint: "bg-tint-peach",
    ink: "text-ink-peach",
    inLabel: "Jouw aantekeningen",
    input: "Badkamer 6 m², oude tegels eruit, nieuwe wandtegels, kitwerk opnieuw.",
    output: "Offerte in opzet: sloopwerk, tegelwerk wand (6 m²), kitwerk, afvoer puin. De prijzen staan klaar om in te vullen.",
    human: "Jij vult de prijzen in",
    done: "Offerte klaar",
  },
  {
    word: "zoekwerk",
    icon: Search,
    tint: "bg-tint-lavender",
    ink: "text-ink-lavender",
    inLabel: "Jouw vraag",
    input: "Wat hebben we met Bakker afgesproken over de levertijd?",
    output: "Vier weken na akkoord. Dat staat in de offerte van 12 maart. Bron: offerte-bakker.pdf, pagina 2.",
    human: "Jij checkt de bron",
    done: "Klopt",
  },
  {
    word: "overtypen",
    icon: Keyboard,
    tint: "bg-tint-mint",
    ink: "text-ink-mint",
    inLabel: "Foto van een bon",
    input: "Bouwmarkt · 3 × kitkoker · € 23,85 · 14-03",
    output: "Leverancier: Bouwmarkt. Bedrag: € 23,85. Datum: 14 maart. Categorie: materiaal. Klaar om te boeken.",
    human: "Jij keurt de boeking goed",
    done: "Geboekt",
  },
];

/** Fasen per voorbeeld: 0 binnenkomst, 1 AI schrijft, 2 jij beslist, 3 klaar. */
const TIMING = { read: 1100, perChar: 22, decide: 900, hold: 2400 };

export function CampaignHero({ facts }: { facts: [string, string][] }) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [progress, setPhase] = useState(0);
  const [chars, setChars] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const ref = useRef<HTMLDivElement>(null);
  const ex = examples[index];
  const playing = !reduced && !paused && inView;

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // De tijdlijn van één voorbeeld. Stil (minder beweging of pauze): meteen de eindtoestand.
  useEffect(() => {
    if (!playing) return;
    let typer = 0;
    // Opnieuw beginnen gebeurt in een callback, niet tijdens het renderen.
    const timers: number[] = [
      window.setTimeout(() => {
        setPhase(0);
        setChars(0);
      }, 0),
    ];
    timers.push(
      window.setTimeout(() => {
        setPhase(1);
        typer = window.setInterval(() => {
          setChars((c) => {
            const next = Math.min(ex.output.length, c + 2);
            if (next >= ex.output.length) {
              window.clearInterval(typer);
              timers.push(window.setTimeout(() => setPhase(2), 250));
              timers.push(window.setTimeout(() => setPhase(3), 250 + TIMING.decide));
              timers.push(
                window.setTimeout(() => {
                  setPhase(0);
                  setChars(0);
                  setIndex((i) => (i + 1) % examples.length);
                }, 250 + TIMING.decide + TIMING.hold),
              );
            }
            return next;
          });
        }, TIMING.perChar * 2);
      }, TIMING.read),
    );
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      window.clearInterval(typer);
    };
  }, [index, playing, ex.output.length]);

  const choose = (i: number) => {
    setPaused(true);
    setIndex(i);
  };

  // Stil (minder beweging, pauze of buiten beeld): altijd de eindtoestand.
  const phase = playing ? progress : 3;
  const typed = playing ? ex.output.slice(0, chars) : ex.output;
  const Icon = ex.icon;

  return (
    <section ref={ref} className="relative overflow-hidden px-5 pb-16 pt-10 sm:px-8 sm:pb-20 sm:pt-14">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12">
        {/* ------------------------------------------------ kop en actie */}
        <div className="min-w-0">
          <p className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-bg-elevated px-3 py-1.5 text-ui font-medium">
            <span className="relative flex size-2" aria-hidden>
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-ok opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-ok" />
            </span>
            Voor ondernemers en MKB · eerste les gratis
          </p>

          <h1 className="mt-6 font-display font-semibold leading-[0.95] tracking-[-0.04em] text-[clamp(2.75rem,6vw,5rem)]">
            <span className="sr-only">Minder handwerk, meer ondernemen. Leer AI in korte lessen waarin je ziet hoe het werkt.</span>
            <span aria-hidden className="block">
              <span className="block">Minder</span>
              <span className="relative block h-[1.12em]">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={ex.word}
                    initial={{ y: "0.6em", opacity: 0, rotate: -1.5 }}
                    animate={{ y: 0, opacity: 1, rotate: -1.5 }}
                    exit={{ y: "-0.6em", opacity: 0, rotate: -1.5 }}
                    transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
                    className={cn("absolute left-0 top-0 inline-block origin-left whitespace-nowrap rounded-[0.16em] px-[0.14em] pb-[0.04em]", ex.tint, ex.ink)}
                  >
                    {ex.word}.
                  </motion.span>
                </AnimatePresence>
              </span>
              <span className="mt-[0.08em] block">
                Meer{" "}
                <span className="relative inline-block">
                  ondernemen.
                  <svg viewBox="0 0 300 18" preserveAspectRatio="none" className="absolute -bottom-[0.12em] left-0 h-[0.2em] w-full text-ink-peach" aria-hidden>
                    <path d="M3 13 C 70 4, 150 3, 297 9" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
                  </svg>
                </span>
              </span>
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-lead text-fg-muted">
            Korte, visuele lessen waarin je ziet hoe AI werkt. Daarna zet je het meteen in voor je eigen bedrijf. Zonder jargon, zonder programmeren, en jij houdt de regie.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href={FIRST_LESSON.href} size="lg" className="group">
              {FIRST_LESSON.label}
              <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden />
            </Button>
            <Button href="/courses" variant="secondary" size="lg">
              Bekijk de cursussen
            </Button>
          </div>
          <p className="mt-3 text-ui text-fg-muted">{FIRST_LESSON.note} · klaar in een kwartier</p>

          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-x-4 border-t border-line pt-6">
            {facts.map(([value, label]) => (
              <div key={value}>
                <dt className="font-display text-copy font-semibold sm:text-h3">{value}</dt>
                <dd className="text-ui text-fg-muted">{label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* ------------------------------------------------ het voorbeeld */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div aria-hidden className={cn("absolute -inset-x-3 -inset-y-5 rotate-[2.5deg] rounded-[28px] transition-colors duration-500 sm:-inset-x-5", ex.tint)} />

          <figure className="relative rounded-[20px] border border-line-strong bg-bg-elevated p-5 shadow-float sm:p-6">
            <figcaption className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-2.5 font-display text-copy font-semibold">
                <span className={cn("grid size-9 place-items-center rounded-control transition-colors duration-500", ex.tint, ex.ink)}>
                  <Icon className="size-[18px]" aria-hidden />
                </span>
                Zo pak je {ex.word} aan
              </span>
            </figcaption>

            <ol className="mt-5 space-y-3">
              {/* 1. Wat er binnenkomt */}
              <li className="rounded-[12px] border border-line bg-bg p-3.5">
                <p className="font-mono text-micro uppercase text-fg-muted">{ex.inLabel}</p>
                <p className="mt-1.5 text-ui text-fg">{ex.input}</p>
              </li>

              {/* 2. Wat AI ervan maakt */}
              <li className={cn("rounded-[12px] border p-3.5 transition-colors duration-300", phase >= 1 ? "border-line-strong bg-bg-elevated" : "border-dashed border-line bg-bg-elevated")}>
                <p className="flex items-center gap-1.5 font-mono text-micro uppercase text-fg-muted">
                  <Sparkles className={cn("size-3.5", ex.ink)} aria-hidden />
                  {phase === 0 ? "AI leest mee…" : phase === 1 ? "AI schrijft een opzet" : "Opzet van AI"}
                </p>
                <p className="mt-1.5 min-h-[4.3em] text-ui text-fg">
                  {/* Volledige tekst voor schermlezers, de getypte versie is alleen beeld. */}
                  <span className="sr-only">{ex.output}</span>
                  <span aria-hidden>
                    {typed}
                    {phase === 1 && <span className="ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[0.18em] animate-pulse bg-fg" />}
                  </span>
                </p>
              </li>

              {/* 3. Wat jij beslist */}
              <li className="flex items-center justify-between gap-3 rounded-[12px] border border-line bg-bg p-3.5">
                <span className="text-ui font-medium">{ex.human}</span>
                <span
                  className={cn(
                    "inline-flex h-9 shrink-0 items-center gap-1.5 rounded-[10px] px-3 text-ui font-medium transition-[background-color,color,transform] duration-300",
                    phase >= 3 ? "bg-ok text-fg-inverse" : phase === 2 ? "scale-[1.04] bg-bg-inverse text-fg-inverse" : "bg-bg-muted text-fg-muted",
                  )}
                >
                  {phase >= 3 ? (
                    <>
                      <Check className="size-4" aria-hidden />
                      {ex.done}
                    </>
                  ) : (
                    "Goedkeuren"
                  )}
                </span>
              </li>
            </ol>
            <p className="mt-4 font-mono text-micro uppercase text-fg-muted">Voorbeeld · namen en bedragen zijn verzonnen</p>
          </figure>

          {/* Sticker: de uitnodiging, zichtbaar naast het voorbeeld. */}
          <div aria-hidden className="absolute -right-2 -top-9 grid size-[5.5rem] rotate-[10deg] place-items-center rounded-full bg-bg-inverse text-center font-display text-ui font-semibold leading-tight text-fg-inverse shadow-raised sm:-right-6 sm:size-24">
            Les 1
            <br />
            gratis
          </div>

          {/* Kies zelf een klusje; dat zet de automatische wissel stil. */}
          <div className="relative mt-9 flex flex-wrap items-center gap-2">
            <span className="mr-1 text-ui text-fg-muted">Kies je klusje:</span>
            {examples.map((e, i) => (
              <button
                key={e.word}
                type="button"
                onClick={() => choose(i)}
                aria-pressed={i === index}
                className={cn(
                  "min-h-11 rounded-full border px-3.5 text-ui font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-edge",
                  i === index ? "border-edge bg-bg-inverse text-fg-inverse" : "border-line-strong bg-bg-elevated text-fg hover:bg-bg-muted",
                )}
              >
                {e.word}
              </button>
            ))}
            {!reduced && (
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? "Voorbeelden laten afspelen" : "Voorbeelden pauzeren"}
                className="grid size-11 place-items-center rounded-full text-fg-muted transition-colors hover:bg-bg-muted hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-edge"
              >
                {paused ? <Play className="size-4" aria-hidden /> : <Pause className="size-4" aria-hidden />}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Een schuivende band met branches: wie zich herkent, leest verder. */
export function SectorTicker() {
  const sectors = ["installateurs", "kappers", "webshops", "accountants", "bureaus", "coaches", "aannemers", "consultants", "winkeliers", "makelaars", "fotografen", "fysiotherapeuten"];
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-6 pr-6">
      {sectors.map((s) => (
        <li key={s} className="flex items-center gap-6 whitespace-nowrap">
          <span>Voor {s}</span>
          <span className="size-2 rotate-45 bg-tint-peach" aria-hidden />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="overflow-hidden py-3">
      <div className="-mx-4 -rotate-[1.2deg] bg-bg-inverse py-4 font-display text-h3 font-semibold text-fg-inverse">
        <p className="sr-only">Voor ondernemers in elke branche, van installateur tot fysiotherapeut.</p>
        <div aria-hidden className="flex w-max animate-marquee">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </div>
  );
}
