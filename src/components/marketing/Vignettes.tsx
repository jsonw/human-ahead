"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useReducedMotionSafe } from "@/lib/reduced-motion";
import { Check, ClipboardList, FileText, Mail, Sparkles, UserRound, Workflow } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Vignetten voor de marketingpagina's: echte interfacekaartjes op een
 * korrelvlak in onze pigmenten, die in code bewegen (zoals pendo.io en
 * designerup.co, in de stijl van Human Ahead). Geen stroomschema's: elk
 * vignet toont één moment uit het product.
 *
 * Beweging speelt alleen in beeld; met minder beweging staat elk vignet stil
 * in de eindtoestand (zelfde inhoud). De vignetten zijn decoratief
 * (aria-hidden): de tekst ernaast vertelt hetzelfde.
 */

type Hue = "sky" | "lavender" | "peach" | "mint" | "lemon" | "rose" | "clay";

/** Korrelvlak met twee of drie pigmenten. */
export function GrainPanel({ a, b, c, className, children }: { a: Hue; b: Hue; c?: Hue; className?: string; children: ReactNode }) {
  // Iets dieper dan de lijnkleur, zodat het vlak "pakt"; de basis is de tint van het derde pigment.
  const deep = (h: Hue) => `color-mix(in oklab, var(--line-${h}), var(--ink-${h}) 22%)`;
  const style = { "--grain-a": deep(a), "--grain-b": deep(b), "--grain-c": `var(--line-${c ?? a})`, "--grain-base": `var(--tint-${c ?? a})` } as CSSProperties;
  return (
    <div className={cn("grain rounded-[14px]", className)} style={style} aria-hidden>
      {children}
    </div>
  );
}

/** Loopt door `steps` toestanden zolang het vignet in beeld is. */
function useCycle(steps: number, ms: number | number[]) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotionSafe();
  const inView = useInView(ref, { amount: 0.35 });
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (reduce || !inView) return;
    const wait = Array.isArray(ms) ? ms[step % ms.length] : ms;
    const t = window.setTimeout(() => setStep((n) => (n + 1) % steps), wait);
    return () => window.clearTimeout(t);
  }, [reduce, inView, step, steps, ms]);
  return { ref, step: reduce ? steps - 1 : step, still: Boolean(reduce) };
}

const card = "rounded-[12px] border border-line-strong bg-bg-elevated shadow-raised";
const spring = { type: "spring", stiffness: 380, damping: 30 } as const;

/* ----------------------------------------------------------------- Kijk mee */

const stageObjects = [
  { icon: Mail, label: "Klantmail", tint: "bg-tint-mint", ink: "text-ink-mint" },
  { icon: Sparkles, label: "AI", tint: "bg-tint-lavender", ink: "text-ink-lavender" },
  { icon: UserRound, label: "Jij", tint: "bg-tint-peach", ink: "text-ink-peach" },
];
const stageSay = ["De klantmail komt binnen.", "AI schrijft een antwoord in opzet.", "Jij leest mee en verstuurt."];

/** Een mini-les: het object van nu licht op, de vertelkaart schuift mee. */
export function StageVignette({ className }: { className?: string }) {
  const { ref, step } = useCycle(4, [1900, 1900, 2400, 1400]);
  const at = Math.min(step, 2);
  return (
    <div ref={ref} className={className}>
      <GrainPanel a="sky" b="lavender" c="mint" className="flex h-full flex-col justify-between p-4">
        <div className="relative flex items-center justify-between px-2 pt-3">
          <span className="absolute inset-x-8 top-[38px] h-px bg-edge/40" />
          {stageObjects.map((o, i) => (
            <motion.div key={o.label} className="relative flex flex-col items-center gap-1.5" animate={{ y: i === at ? -4 : 0, opacity: i <= at || step === 3 ? 1 : 0.45 }} transition={spring}>
              <span className={cn("grid size-[52px] place-items-center rounded-[10px] border border-edge", o.tint, o.ink, i === at && step < 3 && "ring-2 ring-edge ring-offset-2 ring-offset-transparent")}>
                <o.icon className="size-5" strokeWidth={1.75} />
              </span>
              <span className="text-[12px] font-medium text-fg">{o.label}</span>
            </motion.div>
          ))}
        </div>
        <div className={cn(card, "mt-4 px-3.5 py-3")}>
          <div className="flex items-center gap-1">
            {[0, 1, 2].map((i) => (
              <span key={i} className={cn("h-1 rounded-full transition-all duration-500", i < at || step === 3 ? "w-4 bg-fg/60" : i === at ? "w-7 bg-fg" : "w-4 bg-line")} />
            ))}
            <span className="ml-2 text-[11.5px] tabular-nums text-fg-muted">{at + 1} van 3</span>
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.p key={at} className="mt-1.5 text-[14px] leading-snug text-fg" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }}>
              {stageSay[at]}
            </motion.p>
          </AnimatePresence>
        </div>
      </GrainPanel>
    </div>
  );
}

/* -------------------------------------------------------------- Doe het zelf */

const typed = "Mijn bedrijf: installatiebedrijf, 8 mensen";
const tasks = ["Storingsmails beantwoorden", "Offertes in opzet zetten", "Afspraken bevestigen"];

/** Een oefening: de leerling typt het eigen bedrijf, AI maakt het concreet. */
export function PracticeVignette({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotionSafe();
  const inView = useInView(ref, { amount: 0.35 });
  const [n, setN] = useState(0);
  const full = reduce ? typed.length : n;
  const done = full >= typed.length;
  const shown = reduce ? tasks.length + 1 : Math.max(0, n - typed.length - 3);
  useEffect(() => {
    if (reduce || !inView) return;
    const end = typed.length + 3 + tasks.length + 1 + 6;
    const wait = n < typed.length ? 55 : n === typed.length ? 500 : n >= end ? 1200 : 420;
    const t = window.setTimeout(() => setN((v) => (v >= end ? 0 : v + 1)), wait);
    return () => window.clearTimeout(t);
  }, [reduce, inView, n]);
  return (
    <div ref={ref} className={className}>
      <GrainPanel a="peach" b="rose" c="lemon" className="relative flex h-full flex-col gap-2.5 p-4">
        <div className={cn(card, "px-3.5 py-2.5 text-[13.5px] text-fg")}>
          {typed.slice(0, full)}
          <span className={cn("ml-px inline-block h-[1.05em] w-px translate-y-[2px] bg-fg", done ? "opacity-0" : "animate-pulse")} />
        </div>
        <motion.div className={cn(card, "px-3.5 py-3")} animate={{ opacity: done ? 1 : 0, y: done ? 0 : 8 }} transition={spring}>
          <p className="flex items-center gap-1.5 text-[12px] font-medium text-ink-lavender">
            <Sparkles className="size-3.5" aria-hidden />
            Wat AI je deze week uit handen neemt
          </p>
          <ul className="mt-2 space-y-1.5">
            {tasks.map((t, i) => (
              <motion.li key={t} className="flex items-center gap-2 text-[13.5px] text-fg" animate={{ opacity: shown > i ? 1 : 0, x: shown > i ? 0 : -6 }} transition={{ duration: 0.25 }}>
                <span className="grid size-4 place-items-center rounded-[4px] bg-tint-mint text-ink-mint">
                  <Check className="size-3" strokeWidth={3} />
                </span>
                {t}
              </motion.li>
            ))}
          </ul>
        </motion.div>
        <motion.span
          className="absolute right-3 top-[46px] flex items-center gap-1.5 rounded-full border border-line-strong bg-bg-elevated px-2.5 py-1 text-[12px] font-medium text-fg shadow-raised"
          animate={{ opacity: shown > tasks.length ? 1 : 0, scale: shown > tasks.length ? 1 : 0.9 }}
          transition={spring}
        >
          <span className="size-1.5 rounded-full bg-ink-peach" />
          Op jouw bedrijf toegepast
        </motion.span>
      </GrainPanel>
    </div>
  );
}

/* -------------------------------------------------------------- Hou het over */

const projects = [
  { icon: Sparkles, label: "Klantassistent", sub: "beantwoordt storingsmails", tint: "bg-tint-lavender", ink: "text-ink-lavender" },
  { icon: Workflow, label: "Offerteworkflow", sub: "van aantekening naar opzet", tint: "bg-tint-lemon", ink: "text-ink-lemon" },
  { icon: ClipboardList, label: "Actieplan", sub: "drie taken, één eigenaar", tint: "bg-tint-mint", ink: "text-ink-mint" },
];

/** Het eindproject: de onderdelen komen samen en krijgen een stempel. */
export function ProjectVignette({ className }: { className?: string }) {
  const { ref, step } = useCycle(5, [900, 900, 900, 2600, 900]);
  return (
    <div ref={ref} className={className}>
      <GrainPanel a="mint" b="sky" c="lemon" className="relative flex h-full flex-col justify-center gap-2 p-4">
        {projects.map((p, i) => (
          <motion.div
            key={p.label}
            className={cn(card, "flex items-center gap-3 px-3 py-2.5")}
            animate={{ opacity: step > i ? 1 : 0, x: step > i ? 0 : 14 }}
            transition={spring}
          >
            <span className={cn("grid size-8 shrink-0 place-items-center rounded-[8px]", p.tint, p.ink)}>
              <p.icon className="size-4" strokeWidth={1.75} />
            </span>
            <span className="min-w-0">
              <span className="block text-[13.5px] font-medium leading-tight text-fg">{p.label}</span>
              <span className="block text-[12px] leading-tight text-fg-muted">{p.sub}</span>
            </span>
          </motion.div>
        ))}
        <motion.span
          className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-bg-inverse px-3 py-1.5 text-[12px] font-medium text-fg-inverse shadow-raised"
          animate={{ opacity: step >= 3 ? 1 : 0, scale: step >= 3 ? 1 : 1.25, rotate: step >= 3 ? -4 : 0 }}
          transition={{ type: "spring", stiffness: 520, damping: 22 }}
        >
          <Check className="size-3.5" strokeWidth={3} />
          Eindproject klaar
        </motion.span>
      </GrainPanel>
    </div>
  );
}

/* ---------------------------------------------------- Foto met zwevende kaartjes */

/** Zwevende kaartjes en pigmentstippen over een foto (zoals designerup.co). */
export function PhotoFloats() {
  const reduce = useReducedMotionSafe();
  const float = (d: number) => (reduce ? {} : { animate: { y: [0, -6, 0] }, transition: { duration: 5 + d, repeat: Infinity, ease: "easeInOut" as const, delay: d } });
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      <motion.div className={cn(card, "absolute left-4 top-4 flex items-center gap-2.5 px-3 py-2 sm:left-6 sm:top-6")} {...float(0)}>
        <span className="grid size-7 place-items-center rounded-[7px] bg-tint-mint text-ink-mint">
          <Mail className="size-3.5" />
        </span>
        <span>
          <span className="block text-[12.5px] font-medium leading-tight text-fg">Klantmail beantwoord</span>
          <span className="block text-[11.5px] leading-tight text-fg-muted">in opzet, jij keurt goed</span>
        </span>
      </motion.div>
      <motion.div className={cn(card, "absolute bottom-4 right-4 flex items-center gap-2.5 px-3 py-2 sm:bottom-6 sm:right-6")} {...float(1.2)}>
        <span className="grid size-7 place-items-center rounded-[7px] bg-tint-peach text-ink-peach">
          <FileText className="size-3.5" />
        </span>
        <span>
          <span className="block text-[12.5px] font-medium leading-tight text-fg">Offerte klaar om te checken</span>
          <span className="block text-[11.5px] leading-tight text-fg-muted">prijzen vul jij in</span>
        </span>
      </motion.div>
      <motion.span className="absolute right-[6%] top-[44%] size-4 rounded-full bg-line-lavender" {...float(0.6)} />
      <motion.span className="absolute bottom-[34%] left-[5%] size-3 rounded-full bg-line-lemon" {...float(1.8)} />
      <motion.span className="absolute bottom-[5%] left-[40%] size-2 rounded-full bg-line-sky" {...float(2.4)} />
    </div>
  );
}

/* ------------------------------------------------------------------- Teams */

const team = [
  { init: "SB", name: "Sanne", route: "Klantcontact", tint: "bg-tint-peach text-ink-peach", to: 1 },
  { init: "RM", name: "Rik", route: "Offertes en planning", tint: "bg-tint-sky text-ink-sky", to: 0.66 },
  { init: "AK", name: "Aylin", route: "Marketing", tint: "bg-tint-rose text-ink-rose", to: 0.4 },
  { init: "JV", name: "Joost", route: "Automatiseren", tint: "bg-tint-lemon text-ink-lemon", to: 0.82 },
];

/** Teamoverzicht: afronding per leerroute en een certificaat (geen minuten per les). */
export function TeamVignette({ className }: { className?: string }) {
  const { ref, step } = useCycle(3, [700, 3600, 900]);
  return (
    <div ref={ref} className={className}>
      <GrainPanel a="lavender" b="sky" c="mint" className="relative flex h-full items-center p-5 sm:p-7">
        <div className={cn(card, "w-full overflow-hidden")}>
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <p className="text-[14px] font-semibold text-fg">Jouw team</p>
            <p className="text-[12px] text-fg-muted">afronding per leerroute</p>
          </div>
          <ul>
            {team.map((m, i) => (
              <li key={m.name} className="flex items-center gap-3 border-b border-line px-4 py-2.5 last:border-b-0">
                <span className={cn("grid size-8 shrink-0 place-items-center rounded-full text-[11.5px] font-semibold", m.tint)}>{m.init}</span>
                <span className="w-[7.5rem] min-w-0 shrink-0">
                  <span className="block text-[13.5px] font-medium leading-tight text-fg">{m.name}</span>
                  <span className="block truncate text-[12px] leading-tight text-fg-muted">{m.route}</span>
                </span>
                <span className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-line">
                  <motion.span className="absolute inset-y-0 left-0 rounded-full bg-fg" animate={{ width: step >= 1 ? `${m.to * 100}%` : "0%" }} transition={{ duration: 1.1, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }} />
                </span>
                <span className="w-10 text-right text-[12px] tabular-nums text-fg-muted">{step >= 1 ? `${Math.round(m.to * 100)}%` : "0%"}</span>
              </li>
            ))}
          </ul>
        </div>
        <motion.span
          className="absolute -top-0 right-5 mt-2 flex items-center gap-1.5 rounded-full border border-line-strong bg-bg-elevated px-3 py-1.5 text-[12px] font-medium text-fg shadow-raised sm:right-8"
          animate={{ opacity: step >= 1 ? 1 : 0, y: step >= 1 ? 0 : -6 }}
          transition={{ ...spring, delay: 0.9 }}
        >
          <span className="grid size-4 place-items-center rounded-full bg-ok text-fg-inverse">
            <Check className="size-2.5" strokeWidth={3} />
          </span>
          Sanne heeft het certificaat Klantcontact
        </motion.span>
      </GrainPanel>
    </div>
  );
}

/* ---------------------------------------------------- AI-antwoord met bron */

const answer = "Voor een warmtepomp in een woning uit de jaren tachtig is een hybride systeem vaak een goede eerste stap. Een lokaal installatiebedrijf legt uit wanneer dat past.";

/** AI Visibility: een AI-antwoord dat jouw pagina als bron gebruikt. */
export function AnswerVignette({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotionSafe();
  const inView = useInView(ref, { amount: 0.35 });
  const words = answer.split(" ");
  const [n, setN] = useState(0);
  const shown = reduce ? words.length + 4 : n;
  useEffect(() => {
    if (reduce || !inView) return;
    const end = words.length + 4 + 8;
    const t = window.setTimeout(() => setN((v) => (v >= end ? 0 : v + 1)), n === 0 ? 900 : n < words.length ? 70 : n >= end ? 600 : 380);
    return () => window.clearTimeout(t);
  }, [reduce, inView, n, words.length]);
  const cited = shown > words.length + 1;
  return (
    <div ref={ref} className={className}>
      <GrainPanel a="lavender" b="rose" c="sky" className="relative flex h-full flex-col justify-center gap-2.5 p-4 sm:p-5">
        <div className="ml-auto max-w-[85%] rounded-[12px] bg-bg-inverse px-3.5 py-2 text-[13.5px] text-fg-inverse">Welke warmtepomp past bij een huis uit 1985?</div>
        <div className={cn(card, "px-3.5 py-3")}>
          <p className="flex items-center gap-1.5 text-[12px] font-medium text-ink-lavender">
            <Sparkles className="size-3.5" aria-hidden />
            AI-assistent
          </p>
          <p className="mt-1.5 min-h-[4.2em] text-[13.5px] leading-snug text-fg">{words.slice(0, shown).join(" ")}</p>
          <motion.span className="mt-2 inline-flex items-center gap-1.5 rounded-[7px] px-2 py-1 text-[12px] font-medium" animate={{ opacity: cited ? 1 : 0, backgroundColor: cited ? "var(--tint-mint)" : "var(--bg-muted)" }} transition={{ duration: 0.4 }}>
            <FileText className="size-3.5 text-ink-mint" aria-hidden />
            <span className="text-fg">Bron: jouw website, pagina Warmtepompen</span>
          </motion.span>
        </div>
        <motion.span
          className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full border border-line-strong bg-bg-elevated px-2.5 py-1 text-[12px] font-medium text-fg shadow-raised"
          animate={{ opacity: cited ? 1 : 0, scale: cited ? 1 : 0.9 }}
          transition={{ ...spring, delay: 0.3 }}
        >
          <span className="size-1.5 rounded-full bg-ok" />
          Jouw pagina is genoemd
        </motion.span>
      </GrainPanel>
    </div>
  );
}

/* ------------------------------------------------- Hero: portret met kaartjes */

export type FloatCard = { icon: "mail" | "file" | "spark" | "check" | "chart"; title: string; sub: string; hue: Hue };

const FLOAT_ICONS = { mail: Mail, file: FileText, spark: Sparkles, check: Check, chart: ClipboardList } as const;
// Volledige klassen (geen samengestelde strings), zodat Tailwind ze vindt.
const HUE_CHIP: Record<Hue, string> = {
  sky: "bg-tint-sky text-ink-sky",
  lavender: "bg-tint-lavender text-ink-lavender",
  peach: "bg-tint-peach text-ink-peach",
  mint: "bg-tint-mint text-ink-mint",
  lemon: "bg-tint-lemon text-ink-lemon",
  rose: "bg-tint-rose text-ink-rose",
  clay: "bg-tint-clay text-ink-clay",
};

/**
 * Hero-beeld: een portret van een ondernemer aan het werk op een korrelvlak,
 * met twee zwevende kaartjes uit het product. Het portret is een gewone foto
 * (Higgsfield Soul, zie docs/human-ahead/beeld-prompt-higgsfield.md); de
 * beweging zit in de kaartjes en stippen, in code.
 */
export function HeroPortrait({ src, alt, cards, a = "peach", b = "lavender", className, priority = false }: { src: string; alt: string; cards: [FloatCard, FloatCard]; a?: Hue; b?: Hue; className?: string; priority?: boolean }) {
  const reduce = useReducedMotionSafe();
  const float = (d: number) => (reduce ? {} : { animate: { y: [0, -7, 0] }, transition: { duration: 5.5 + d, repeat: Infinity, ease: "easeInOut" as const, delay: d } });
  return (
    <div className={cn("relative", className)}>
      <GrainPanel a={a} b={b} className="absolute inset-0 rounded-[22px]">
        <span />
      </GrainPanel>
      <div className="relative z-[1] h-full p-4 sm:p-6">
        <Image src={src} alt={alt} width={1050} height={1400} priority={priority} sizes="(min-width: 1024px) 34vw, 90vw" className="h-full w-full rounded-[16px] object-cover" />
      </div>
      <div className="pointer-events-none absolute inset-0 z-[2]" aria-hidden>
        {cards.map((c, i) => {
          const Icon = FLOAT_ICONS[c.icon];
          return (
            <motion.div key={c.title} className={cn(card, "absolute flex items-center gap-2.5 px-3 py-2", i === 0 ? "-left-2 top-[14%] sm:-left-6" : "-right-2 bottom-[16%] sm:-right-6")} {...float(i * 1.3)}>
              <span className={cn("grid size-8 place-items-center rounded-[8px]", HUE_CHIP[c.hue])}>
                <Icon className="size-4" />
              </span>
              <span>
                <span className="block text-[13px] font-medium leading-tight text-fg">{c.title}</span>
                <span className="block text-[12px] leading-tight text-fg-muted">{c.sub}</span>
              </span>
            </motion.div>
          );
        })}
        <motion.span className="absolute right-[10%] top-[6%] size-4 rounded-full bg-line-lemon" {...float(0.7)} />
        <motion.span className="absolute bottom-[6%] left-[14%] size-3 rounded-full bg-line-sky" {...float(2.1)} />
      </div>
    </div>
  );
}
