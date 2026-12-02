"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotionSafe } from "@/lib/reduced-motion";
import { ArrowRight, Check, FileText, Keyboard, Mail, Pause, Play, Search, Sparkles, type LucideIcon } from "lucide-react";
import { FIRST_LESSON } from "@/components/marketing/funnel";
import { site } from "@/config/site";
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

export function CampaignHero({ facts }: { facts: Array<[string, string, string?]> }) {
  const reduced = useReducedMotionSafe();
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
    <section ref={ref} className="relative px-3 pt-3 sm:px-5 sm:pt-5" data-hero>
      {/* Een wit vlak met in het midden een gloed van lichtzuilen (feedback 02-12-2026): kop en acties staan op de
          gloed, het voorbeeld zweeft er als kaart onderaan overheen. */}
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[28px] bg-bg-elevated px-5 pb-10 pt-8 sm:rounded-[36px] sm:px-10 sm:pb-14 sm:pt-10">
        <HeroGlow />

        {/* Bovenrand: links wat je krijgt, rechts in één zin waarom. */}
        <div className="relative hidden items-start justify-between gap-10 text-ui text-fg-muted md:flex">
          <p className="flex items-center gap-2">
            <span className="flex -space-x-1.5" aria-hidden>
              {["bg-tint-lavender", "bg-tint-peach", "bg-tint-mint", "bg-tint-sky"].map((c) => (
                <span key={c} className={cn("size-6 rounded-full ring-2 ring-bg-elevated", c)} />
              ))}
            </span>
            {facts.slice(0, 2).map(([v, l]) => `${v} ${l.toLowerCase()}`).join(" · ")}
          </p>
          <p className="max-w-[17rem] text-right">Leer AI door te zien hoe het werkt. Daarna pas je het toe in je eigen bedrijf.</p>
        </div>

        <div className="relative mx-auto flex max-w-3xl flex-col items-center pt-10 text-center text-popover-fg sm:pt-16">
          <p className="inline-flex items-center gap-2 rounded-full bg-glow-core/70 px-3.5 py-1.5 text-ui font-medium ring-1 ring-popover-fg/35 backdrop-blur-sm">
            <span className="relative flex size-2" aria-hidden>
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-popover-fg opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-popover-fg" />
            </span>
            Voor ondernemers die met AI willen beginnen
          </p>
          <h1 className="mt-6 font-display font-semibold leading-[0.98] tracking-[-0.035em] text-[clamp(2.6rem,6.2vw,5.2rem)]">
            <span className="sr-only">{`${site.campaignLine} ${site.proposition}`}</span>
            <span aria-hidden className="block">
              <span className="flex flex-wrap items-baseline justify-center gap-x-[0.25em]">
                <span>Minder</span>
                <span className="relative inline-grid h-[1.1em]">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={ex.word}
                      initial={{ y: "0.55em", opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: "-0.55em", opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
                      className="inline-block whitespace-nowrap rounded-[0.18em] bg-popover-fg px-[0.16em] pb-[0.04em] text-glow-core"
                    >
                      {ex.word}.
                    </motion.span>
                  </AnimatePresence>
                </span>
              </span>
              <span className="mt-[0.06em] block">
                Meer{" "}
                <span className="relative inline-block">
                  ondernemen.
                  <svg viewBox="0 0 300 18" preserveAspectRatio="none" className="absolute -bottom-[0.14em] left-0 h-[0.18em] w-full" aria-hidden>
                    <path d="M3 13 C 70 4, 150 3, 297 9" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
                  </svg>
                </span>
              </span>
            </span>
          </h1>
          <p className="mt-7 max-w-xl text-lead text-popover-fg/90">Korte lessen waarin je ziet hoe AI werkt. Zonder jargon en zonder programmeren. Jij houdt de regie.</p>
          <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
            <Link href={FIRST_LESSON.href} className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-[12px] bg-bg-elevated px-6 text-[16px] font-semibold text-fg shadow-raised transition-transform hover:-translate-y-px sm:w-auto">
              {FIRST_LESSON.label}
              <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden />
            </Link>
            <Link href="/courses" className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[12px] bg-popover-fg/15 px-6 text-[16px] font-medium text-popover-fg ring-1 ring-popover-fg/45 backdrop-blur-sm transition-colors hover:bg-popover-fg/25 sm:w-auto">
              Bekijk de cursussen
            </Link>
          </div>
          <p className="mt-3 text-ui text-popover-fg/85">{FIRST_LESSON.note} · klaar in een kwartier</p>
        </div>

        {/* ------------------------------------------------ het voorbeeld, als kaart op de gloed */}
        <div className="relative mx-auto mt-12 w-full max-w-xl sm:mt-16">
          <figure className="relative rounded-[22px] bg-bg-elevated p-5 shadow-modal sm:p-6">
            <figcaption className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-2.5 font-display text-copy font-semibold">
                <span className={cn("grid size-9 place-items-center rounded-control transition-colors duration-500", ex.tint, ex.ink)}>
                  <Icon className="size-[18px]" aria-hidden />
                </span>
                Zo pak je {ex.word} aan
              </span>
              <span className="rounded-full bg-bg-inverse px-2.5 py-1 text-micro font-semibold text-fg-inverse">Les 1 gratis</span>
            </figcaption>

            <ol className="mt-5 space-y-2.5 text-left">
              <li className="rounded-[12px] bg-bg-muted p-3.5">
                <p className="text-micro font-medium text-fg-muted">{ex.inLabel}</p>
                <p className="mt-1.5 text-ui text-fg">{ex.input}</p>
              </li>
              <li className={cn("rounded-[12px] p-3.5 transition-colors duration-300", phase >= 1 ? "bg-tint-lavender/60" : "bg-bg-muted/60")}>
                <p className="flex items-center gap-1.5 text-micro font-medium text-fg-muted">
                  <Sparkles className="size-3.5 text-ink-lavender" aria-hidden />
                  {phase === 0 ? "AI leest mee…" : phase === 1 ? "AI schrijft een opzet" : "Opzet van AI"}
                </p>
                <p className="mt-1.5 min-h-[4.3em] text-ui text-fg">
                  <span className="sr-only">{ex.output}</span>
                  <span aria-hidden>
                    {typed}
                    {phase === 1 && <span className="ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[0.18em] animate-pulse bg-fg" />}
                  </span>
                </p>
              </li>
              <li className="flex items-center justify-between gap-3 rounded-[12px] bg-bg-muted p-3.5">
                <span className="text-ui font-medium">{ex.human}</span>
                <span
                  className={cn(
                    "inline-flex h-9 shrink-0 items-center gap-1.5 rounded-[10px] px-3 text-ui font-medium transition-[background-color,color,transform] duration-300",
                    phase >= 3 ? "bg-ok text-fg-inverse" : phase === 2 ? "scale-[1.04] bg-bg-inverse text-fg-inverse" : "bg-bg-elevated text-fg-muted",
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
            <p className="mt-4 text-left text-micro font-medium text-fg-muted">Voorbeeld · namen en bedragen zijn verzonnen</p>
          </figure>

          {/* Kies zelf een klusje; dat zet de automatische wissel stil. */}
          <div className="relative mt-5 flex flex-wrap items-center justify-center gap-2">
            <span className="mr-1 text-ui text-fg-muted">Kies je klusje:</span>
            {examples.map((e, i) => (
              <button
                key={e.word}
                type="button"
                onClick={() => choose(i)}
                aria-pressed={i === index}
                className={cn(
                  "min-h-11 rounded-full px-3.5 text-ui font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-edge",
                  i === index ? "bg-bg-inverse text-fg-inverse" : "bg-bg-muted text-fg hover:bg-[var(--control-hover)]",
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
                className="grid size-11 place-items-center rounded-full bg-bg-muted text-fg-muted transition-colors hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-edge"
              >
                {paused ? <Play className="size-4" aria-hidden /> : <Pause className="size-4" aria-hidden />}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Cijfers als kaarten, licht verspringend; één uitgelicht in de gloedkleur. */}
      <dl className="mx-auto mt-6 grid max-w-7xl grid-cols-2 gap-3 sm:mt-8 sm:gap-4 lg:grid-cols-4">
        {facts.map(([value, label, note], i) => {
          const accent = i === 2;
          return (
            <div key={value} className={cn("flex flex-col rounded-[20px] p-5 sm:p-6", accent ? "bg-glow-core text-popover-fg" : "bg-bg-elevated", i % 2 === 1 && "lg:translate-y-6")}>
              <dt className={cn("flex items-center gap-2 text-ui font-medium", accent ? "text-popover-fg/85" : "text-fg-muted")}>
                <span className={cn("size-1.5 rounded-full", accent ? "bg-popover-fg" : "bg-glow-warm")} aria-hidden />
                {label}
              </dt>
              <dd className="mt-8 font-display text-[clamp(2rem,4vw,2.75rem)] font-semibold leading-none tracking-[-0.02em]">{value}</dd>
              {note && <dd className={cn("mt-4 border-t pt-3 text-ui", accent ? "border-popover-fg/25 text-popover-fg/85" : "border-line text-fg-muted")}>{note}</dd>}
            </div>
          );
        })}
      </dl>
    </section>
  );
}

/** De gloed: een kern in AI-violet en zeven lichtzuilen die langzaam ademen, sterk vervaagd. */
function HeroGlow() {
  const pillars = [
    { left: 4, w: 13, h: 46, dur: 10, delay: -2 },
    { left: 16.5, w: 13.5, h: 64, dur: 8.5, delay: -5 },
    { left: 29.5, w: 14, h: 82, dur: 11, delay: -1 },
    { left: 43, w: 14, h: 96, dur: 9, delay: -4 },
    { left: 56.5, w: 14, h: 82, dur: 10.5, delay: -7 },
    { left: 70, w: 13.5, h: 64, dur: 8, delay: -3 },
    { left: 83, w: 13, h: 46, dur: 12, delay: -6 },
  ];
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[min(46rem,82%)]">
      <div className="hero-drift absolute inset-x-[4%] top-[4%] bottom-0 mx-auto max-w-5xl blur-[16px] sm:blur-[22px]">
        {/* Kern achter de kop en de knoppen: houdt witte tekst altijd leesbaar, ook tussen de zuilen. */}
        <span className="absolute inset-x-[0%] top-[14%] h-[70%] sm:inset-x-[14%] sm:top-[17%] sm:h-[66%] rounded-[44%] bg-glow-core blur-[16px]" />
        {pillars.map((p, i) => (
          <span
            key={i}
            className="hero-pillar absolute bottom-[6%] rounded-[40%]"
            style={
              {
                left: `${p.left}%`,
                width: `${p.w}%`,
                height: `${p.h}%`,
                background: "linear-gradient(to bottom, var(--glow-warm) 0%, var(--glow-violet) 34%, var(--glow-core) 66%, transparent 100%)",
                "--pillar-dur": `${p.dur}s`,
                "--pillar-delay": `${p.delay}s`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
    </div>
  );
}

/**
 * Een schuivende band met branches. Niet meer in gebruik op de homepage:
 * de site noemt één doelgroep (ondernemers), geen lijst van branches.
 */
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
