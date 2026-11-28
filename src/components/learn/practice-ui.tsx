"use client";

import { AlertTriangle, Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Gedeelde onderdelen van de oefeningen op het podium (walkthrough-pattern.md): de kop, de
 * bouwstenen, de feedback met label en effect, en de vlucht van een gekozen steen naar zijn object.
 * Elke leerhandeling (samenstellen, vergelijken, …) gebruikt dezelfde stukken.
 */

/** Wat een oefening aan het podium vraagt: welk object aan de beurt is, keuzes als ondertitel, en wat er moet verbinden of oplichten. */
export type PracticeState = {
  target: string | null;
  subs: Record<string, string>;
  objects: string[];
  links: Array<[string, string]>;
  states: Record<string, "ok" | "warn" | "error">;
  /** Wisselt als de tijdlijn opnieuw moet spelen (bijvoorbeeld na een keuze). */
  key: string;
  /** Alleen deze lijnen tekenen zich; de rest staat er meteen (standaard: alle lijnen tekenen). */
  animate?: Array<[string, string]>;
};

export type Picks = Record<string, string>;

/**
 * Wat de leerling ziet bij een keuze. Geen absoluut oordeel over een strategie: het oordeel geldt
 * voor deze oefencasus, en de uitleg zegt altijd wat de keuze doet (walkthrough-review 27-11-2026).
 */
export const TONE = {
  // "Goed onderbouwd" alleen als er bewijs is gecontroleerd; een keuze in een casus past er hooguit bij.
  ok: { box: "bg-ok-soft ring-ok", icon: Check, text: "text-ok-text", label: "Past bij deze casus" },
  warn: { box: "bg-warn-soft ring-warn", icon: AlertTriangle, text: "text-warn-text", label: "Let op" },
  weak: { box: "bg-warn-soft ring-warn", icon: X, text: "text-warn-text", label: "Nog te algemeen" },
} as const;

/** Milliseconden sinds een moment (buiten de render, voor de meting). */
export function since(t: number) {
  return Math.round(performance.now() - t);
}
export const clock = () => performance.now();

export function load(key: string | undefined): Picks {
  if (!key) return {};
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as Picks) : {};
  } catch {
    return {};
  }
}

export function save(key: string | undefined, picks: Picks) {
  if (!key) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(picks));
  } catch {}
}


/** Een gekozen bouwsteen vliegt naar het object waar hij in schuift (niet met minder beweging). */
export function flyToObject(from: HTMLElement, root: HTMLElement | null, objectId: string) {
  const target = root?.querySelector<SVGGraphicsElement>(`[data-scene] [data-object="${CSS.escape(objectId)}"]`);
  if (!root || !target || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const a = from.getBoundingClientRect();
  const b = target.getBoundingClientRect();
  const ghost = from.cloneNode(true) as HTMLElement;
  ghost.removeAttribute("id");
  ghost.setAttribute("aria-hidden", "true");
  // Geen eigen in-animatie of overgang op de kopie: alleen de vlucht naar het object.
  ghost.classList.remove("practice-slip");
  Object.assign(ghost.style, { animation: "none", transition: "none", boxShadow: "0 3px 0 var(--edge)", position: "fixed", left: `${a.left}px`, top: `${a.top}px`, width: `${a.width}px`, height: `${a.height}px`, margin: "0", zIndex: "80", pointerEvents: "none" });
  document.body.appendChild(ghost);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2);
  const dy = b.top + b.height / 2 - (a.top + a.height / 2);
  const anim = ghost.animate(
    [
      { transform: "translate(0,0) scale(1)", opacity: 1 },
      { transform: `translate(${dx}px, ${dy}px) scale(0.35)`, opacity: 0.15 },
    ],
    { duration: 560, easing: "cubic-bezier(.2,.7,.2,1)" },
  );
  anim.onfinish = () => ghost.remove();
}

/** De kop van een oefening linksboven: een andere modus dan "Kijk mee", met de voortgang. */
export function PracticeHead({ task, steps, label }: { task: string; steps: Array<{ done: boolean; now: boolean; name?: string }>; label?: string }) {
  return (
    <div className="pointer-events-none z-10 px-4 pt-3 lg:absolute lg:left-[14px] lg:top-[14px] lg:p-0" data-practice-head>
      <div className="pointer-events-auto inline-flex max-w-full flex-col gap-1 rounded-[12px] bg-bg/90 px-3 py-2 ring-1 ring-inset ring-line lg:max-w-[30rem] [@media(min-width:64rem)_and_(max-height:820px)]:max-w-[18rem]">
        <p className="flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-fg-muted">
          <span className="rounded-full bg-tint-mint px-2 py-0.5 text-ink-mint ring-1 ring-inset ring-line-mint">Oefening</span>
          Nu doe jij het
        </p>
        <p className="text-[14.5px] font-semibold leading-snug text-fg">{task}</p>
        <ol className="mt-0.5 flex flex-wrap items-center gap-1.5" aria-label="Onderdelen">
          {steps.map((st, i) => (
            <li key={i} className="flex items-center gap-1.5">
              <span className={cn("grid size-5 place-items-center rounded-full font-mono text-[10.5px]", st.now ? "bg-bg-inverse text-fg-inverse" : st.done ? "bg-ok-soft text-ok-text ring-1 ring-inset ring-ok" : "text-fg-muted ring-1 ring-inset ring-line-strong")} aria-current={st.now ? "step" : undefined}>
                {st.done && !st.now ? <Check className="size-3" aria-label="gedaan" /> : i + 1}
              </span>
              {st.name && <span className={cn("font-mono text-[10.5px] uppercase tracking-[0.06em]", st.now ? "text-fg" : "text-fg-muted")}>{st.name}</span>}
              {i < steps.length - 1 && <span className="h-px w-3 bg-line-strong" aria-hidden />}
            </li>
          ))}
          {label && <li className="ml-1 font-mono text-[10.5px] uppercase tracking-[0.08em] text-fg-muted">{label}</li>}
        </ol>
      </div>
    </div>
  );
}

/** Klassen van een bouwsteen (met plint, zoals de objecten). */
export const SLIP = "practice-slip flex min-h-[76px] flex-col justify-between gap-2 rounded-[8px] border-[1.5px] border-edge bg-bg-elevated px-3.5 pb-3 pt-2 text-left transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-edge motion-reduce:transition-none";

/** Feedback bij een keuze: label (in woorden, niet alleen kleur), de keuze en het effect. */
export function ToneBox({ tone, title, text, label }: { tone: keyof typeof TONE; title?: string; text: string; /** Eigen woorden voor het oordeel (bijvoorbeeld "Concreet en toetsbaar"). */ label?: string }) {
  const t = TONE[tone];
  const Icon = t.icon;
  return (
    <div className={cn("flex items-start gap-2.5 rounded-[10px] px-3.5 py-3 ring-1 ring-inset", t.box)}>
      <Icon className={cn("mt-0.5 size-4 shrink-0", t.text)} aria-hidden />
      <div className="min-w-0">
        <p className={cn("font-mono text-[10.5px] uppercase tracking-[0.08em]", t.text)}>{label ?? t.label}</p>
        {title && <p className="mt-0.5 text-[14.5px] font-semibold leading-snug text-fg">{title}</p>}
        <p className="mt-0.5 text-[14px] leading-snug text-fg">{text}</p>
      </div>
    </div>
  );
}

export const PRIMARY = "inline-flex min-h-11 items-center gap-1.5 rounded-[10px] bg-bg-inverse px-4 text-[14px] font-medium text-fg-inverse hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-edge";
export const SECONDARY = "inline-flex min-h-11 items-center gap-1.5 rounded-[10px] px-3 text-[14px] font-medium text-fg ring-1 ring-inset ring-line-strong hover:bg-bg-muted";

/**
 * Plek van de oefening op het podium. Laptop: onderin. Een lage laptop (tot 820 px hoog, zoals
 * 1280 × 720): rechts over de volle hoogte, zodat het model groot genoeg blijft (SceneView houdt
 * dezelfde ruimte vrij). Telefoon: onder het model, in de flow.
 */
export const DOCK =
  "@container z-[12] px-4 py-4 lg:absolute lg:bottom-[78px] lg:left-1/2 lg:w-[min(48rem,calc(100%-140px))] lg:-translate-x-1/2 lg:p-0 [@media(min-width:64rem)_and_(max-height:820px)]:bottom-[78px] [@media(min-width:64rem)_and_(max-height:820px)]:left-auto [@media(min-width:64rem)_and_(max-height:820px)]:right-[64px] [@media(min-width:64rem)_and_(max-height:820px)]:top-[14px] [@media(min-width:64rem)_and_(max-height:820px)]:w-[min(26rem,44%)] [@media(min-width:64rem)_and_(max-height:820px)]:translate-x-0 [@media(min-width:64rem)_and_(max-height:820px)]:overflow-y-auto";

