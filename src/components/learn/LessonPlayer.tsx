"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Check, ChevronLeft, ChevronRight, CornerRightDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

/**
 * De lesspeler.
 *
 * Een les is hier geen lap tekst maar een reeks stappen, zoals in een
 * goede uitleg aan tafel: één idee per keer, met wat erbij hoort in beeld.
 * De koppen van de les bepalen de stappen — "Wat je leert", "De kern",
 * "Voorbeeld", "Samengevat" — dus dit werkt voor elke les zonder dat de
 * content verandert.
 *
 * Drie zones, elk met één taak:
 *   links   de cursusboom (buiten dit component)
 *   midden  het podium: de inhoud van de huidige stap, met visuals die
 *           onderdeel voor onderdeel opbouwen
 *   rechts  het kompas: welke stap, wat voor soort, de kernnotitie van de
 *           stap, wat je aan het eind kunt, en vorige/volgende
 *
 * De inhoud zelf wordt op de server gerenderd (MDX). De speler deelt die
 * in stappen in door de knopen tussen twee koppen bij elkaar te nemen en
 * alleen de actieve groep te tonen.
 */

type Step = { id: string; title: string; badge: Badge; nodes: HTMLElement[]; callout: string | null };
type Badge = { label: string; hue: string };

const badges: Array<[RegExp, Badge]> = [
  [/^wat je leert/i, { label: "Doel", hue: "sky" }],
  [/^waarom/i, { label: "Waarom", hue: "lemon" }],
  [/^de kern/i, { label: "Kern", hue: "lavender" }],
  [/^zo werkt/i, { label: "Techniek", hue: "mint" }],
  [/^zo test/i, { label: "Test", hue: "mint" }],
  [/^voorbeeld/i, { label: "Voorbeeld", hue: "peach" }],
  [/^wat je maakt/i, { label: "Bouwen", hue: "mint" }],
  [/^wat je bewaart/i, { label: "Bewaren", hue: "peach" }],
  [/^wat je ziet/i, { label: "Kijken", hue: "sky" }],
  [/template/i, { label: "Template", hue: "lavender" }],
  [/^kwaliteit/i, { label: "Kwaliteit", hue: "rose" }],
  [/^controleer/i, { label: "Check", hue: "rose" }],
  [/^samengevat/i, { label: "Samenvatting", hue: "sky" }],
  [/^volgende les/i, { label: "Volgende", hue: "lemon" }],
];

function badgeFor(title: string): Badge {
  return badges.find(([re]) => re.test(title))?.[1] ?? { label: "Stap", hue: "sky" };
}

function slugify(text: string) {
  return (
    text
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "stap"
  );
}

function stepFromHash() {
  const m = /^#stap-(\d+)$/.exec(window.location.hash);
  return m ? Math.max(0, Number(m[1]) - 1) : 0;
}

function isEditable(el: EventTarget | null) {
  if (!(el instanceof HTMLElement)) return false;
  return el.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName) || Boolean(el.closest("[role=dialog]"));
}

export function LessonPlayer({
  bodyId,
  header,
  body,
  finale,
}: {
  /** Id van het element dat de MDX-inhoud bevat. */
  bodyId: string;
  /** Vaste kop boven het podium: kruimelpad, titel, chips, video. */
  header: ReactNode;
  body: ReactNode;
  /** Alleen op de laatste stap: les afronden, notities, vorige/volgende les. */
  finale: ReactNode;
}) {
  const [steps, setSteps] = useState<Step[]>([]);
  const [outcomes, setOutcomes] = useState<string[]>([]);
  const [active, setActive] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const finaleRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const mounted = useRef(false);

  // 1. Indelen. Na de eerste schildering, zodat de server-HTML er staat.
  //    Een timer en geen requestAnimationFrame: die laatste staat stil in
  //    een tabblad op de achtergrond, en een les mag daar best al klaarstaan.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      const root = document.getElementById(bodyId);
      if (!root) return;
      const children = Array.from(root.children) as HTMLElement[];
      const found: Step[] = [];
      let current: Step | null = null;
      const seen = new Map<string, number>();

      for (const el of children) {
        if (el.tagName === "H2") {
          const title = (el.textContent ?? "").trim();
          const base = slugify(title);
          const n = seen.get(base) ?? 0;
          seen.set(base, n + 1);
          const id = n === 0 ? base : `${base}-${n + 1}`;
          el.id = id;
          current = { id, title, badge: badgeFor(title), nodes: [el], callout: null };
          found.push(current);
        } else if (current) {
          current.nodes.push(el);
        } else {
          // Inhoud vóór de eerste kop hoort bij de eerste stap.
          current = { id: "intro", title: "Introductie", badge: { label: "Start", hue: "sky" }, nodes: [el], callout: null };
          found.push(current);
        }
      }

      // De eerste notitie van een stap verhuist naar het kompas — maar alleen
      // als dat kompas naast de tekst staat. Op smallere schermen staat het
      // eronder, en dan hoort de notitie gewoon in de tekst.
      const compassBeside = window.matchMedia("(min-width: 80rem)").matches;
      for (const step of found) {
        const callout = compassBeside ? step.nodes.find((n) => n.hasAttribute("data-callout")) : undefined;
        if (callout) {
          step.callout = callout.outerHTML;
          callout.hidden = true;
          step.nodes = step.nodes.filter((n) => n !== callout);
        }
      }

      const learn = found.find((s) => /^wat je leert/i.test(s.title));
      const items = learn ? learn.nodes.flatMap((n) => Array.from(n.querySelectorAll("li")).map((li) => (li.textContent ?? "").trim())).filter(Boolean) : [];

      setSteps(found);
      setOutcomes(items);
      setActive(Math.min(stepFromHash(), Math.max(found.length - 1, 0)));
    }, 0);
    return () => window.clearTimeout(timer);
  }, [bodyId]);

  // 2. Tonen. Alleen de actieve stap is zichtbaar; de rest wacht.
  useEffect(() => {
    if (steps.length === 0) return;
    steps.forEach((step, i) => {
      const on = i === active;
      step.nodes.forEach((node, k) => {
        node.hidden = !on;
        if (on) {
          node.setAttribute("data-step", String(i));
          node.style.setProperty("--i", String(k));
          // Diagrammen bouwen onderdeel voor onderdeel op, ná hun kader.
          node.querySelectorAll<HTMLElement>("[data-build]").forEach((build) => {
            build.style.setProperty("--base", `${k * 45 + 160}ms`);
            Array.from(build.children).forEach((child, j) => (child as HTMLElement).style.setProperty("--j", String(j)));
          });
        }
      });
    });
    history.replaceState(null, "", `#stap-${active + 1}`);
    tabsRef.current[active]?.scrollIntoView({ block: "nearest", inline: "nearest" });

    if (mounted.current) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      stageRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }
    mounted.current = true;
  }, [steps, active]);

  const go = useCallback(
    (index: number, focusTab = false) => {
      const next = Math.min(Math.max(index, 0), steps.length - 1);
      setActive(next);
      if (focusTab) window.setTimeout(() => tabsRef.current[next]?.focus(), 0);
    },
    [steps.length],
  );

  // Terug/vooruit in de browser en links naar #stap-n volgen de hash.
  useEffect(() => {
    if (steps.length === 0) return;
    const onHash = () => setActive(Math.min(stepFromHash(), steps.length - 1));
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [steps.length]);

  // 3. Toetsenbord: pijlen bladeren, zolang je niet in een veld typt.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || isEditable(e.target)) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        go(active + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        go(active - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, go]);

  function onTabKey(event: React.KeyboardEvent<HTMLDivElement>) {
    const map: Record<string, number> = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: steps.length - 1 };
    const next = map[event.key];
    if (next === undefined) return;
    event.preventDefault();
    event.stopPropagation();
    go(next, true);
  }

  const last = steps.length - 1;
  const step = steps[active];
  const summaryIndex = Math.max(
    steps.findIndex((s) => /^samengevat/i.test(s.title)),
    last,
  );
  const learned = steps.length > 0 && active >= summaryIndex;
  const ready = steps.length > 0;

  return (
    <div data-wide className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_19rem] xl:gap-10">
      {/* ------------------------------------------------------------ podium */}
      <div className="min-w-0">
        {header}

        <div ref={stageRef} className={cn("step-stage scroll-mt-20", ready ? "mt-8" : "mt-10")}>
          {body}
        </div>

        {ready && (
          <div className="sticky bottom-0 z-20 -mx-4 mt-10 border-t border-line bg-bg/90 px-4 py-3 backdrop-blur-sm sm:-mx-6 sm:px-6">
            <div className="flex items-center justify-between gap-4">
              <p className="font-mono text-micro uppercase tracking-[0.14em] text-fg-subtle">In deze les</p>
              <p className="font-mono text-micro tabular-nums text-fg-subtle">
                Stap {active + 1} van {steps.length}
              </p>
            </div>
            <div className="mt-2 flex items-center gap-2">
              <button
                type="button"
                onClick={() => go(active - 1)}
                disabled={active === 0}
                aria-label="Vorige stap"
                className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-fg-muted transition-colors hover:border-line-strong hover:text-fg disabled:opacity-35"
              >
                <ChevronLeft className="size-4" aria-hidden />
              </button>
              <div role="tablist" aria-label="Stappen in deze les" onKeyDown={onTabKey} className="scroll-thin flex min-w-0 flex-1 gap-1.5 overflow-x-auto pb-1">
                {steps.map((s, i) => {
                  const on = i === active;
                  const done = i < active;
                  return (
                    <button
                      key={s.id}
                      ref={(el) => {
                        tabsRef.current[i] = el;
                      }}
                      type="button"
                      role="tab"
                      aria-selected={on}
                      aria-controls={s.id}
                      tabIndex={on ? 0 : -1}
                      onClick={() => go(i)}
                      title={s.title}
                      className={cn(
                        "flex shrink-0 items-center gap-2 rounded-full border px-3 py-1.5 text-copy transition-colors",
                        on ? "border-edge bg-bg-elevated font-medium text-fg shadow-pop" : "border-line text-fg-muted hover:border-line-strong hover:text-fg",
                      )}
                    >
                      <span
                        className={cn(
                          "grid size-5 shrink-0 place-items-center rounded-full font-mono text-micro tabular-nums",
                          on ? "bg-accent text-white" : done ? "bg-accent-soft text-accent-text" : "bg-bg-muted text-fg-subtle",
                        )}
                        aria-hidden
                      >
                        {done ? <Check className="size-3" strokeWidth={3} /> : i + 1}
                      </span>
                      <span className="max-w-[11rem] truncate">{s.title}</span>
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => go(active + 1)}
                disabled={active === last}
                aria-label="Volgende stap"
                className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-fg-muted transition-colors hover:border-line-strong hover:text-fg disabled:opacity-35"
              >
                <ChevronRight className="size-4" aria-hidden />
              </button>
            </div>
          </div>
        )}

        <div ref={finaleRef} hidden={ready && active !== last} className="scroll-mt-20">
          {finale}
        </div>
      </div>

      {/* ------------------------------------------------------------ kompas */}
      {ready && step && (
        <aside aria-label="Stapinformatie" className="min-w-0 xl:sticky xl:top-20 xl:self-start">
          <div className="surface-outline p-5">
            <div className="flex items-center justify-between gap-3">
              <p className="font-mono text-micro uppercase tracking-[0.14em] text-fg-subtle">
                Stap {active + 1} / {steps.length}
              </p>
              <span
                className="rounded-full border px-2 py-0.5 font-mono text-micro uppercase tracking-[0.12em]"
                style={{
                  backgroundColor: `var(--tint-${step.badge.hue})`,
                  borderColor: `var(--line-${step.badge.hue})`,
                  color: `var(--ink-${step.badge.hue})`,
                }}
              >
                {step.badge.label}
              </span>
            </div>
            <h2 className="mt-3 font-display text-h3 font-bold leading-snug">{step.title}</h2>

            {step.callout && <div className="step-callout mt-4" dangerouslySetInnerHTML={{ __html: step.callout }} />}

            {active < last ? (
              <p className="mt-4 text-copy text-fg-muted">
                <span className="text-fg-subtle">Hierna: </span>
                {steps[active + 1].title}
              </p>
            ) : (
              <p className="mt-4 text-copy text-fg-muted">
                <span className="text-fg-subtle">Laatste stap. </span>
                Rond de les hieronder af.
              </p>
            )}
            <div className="mt-3 flex items-center gap-2">
              <Button variant="secondary" size="sm" onClick={() => go(active - 1)} disabled={active === 0} className="shrink-0">
                <ArrowLeft className="size-3.5" aria-hidden />
                Terug
              </Button>
              {active < last ? (
                <Button size="sm" onClick={() => go(active + 1)} className="flex-1 justify-center">
                  Volgende stap
                  <ArrowRight className="size-3.5 shrink-0" aria-hidden />
                </Button>
              ) : (
                <Button size="sm" onClick={() => finaleRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })} className="flex-1 justify-center">
                  Naar afronden
                  <CornerRightDown className="size-3.5 shrink-0" aria-hidden />
                </Button>
              )}
            </div>
            <p className="mt-3 font-mono text-micro text-fg-subtle">
              <kbd className="rounded border border-line px-1 py-0.5">←</kbd> <kbd className="rounded border border-line px-1 py-0.5">→</kbd> stap
            </p>
          </div>

          {outcomes.length > 0 && (
            <div className="mt-4 px-1">
              <p className="font-mono text-micro uppercase tracking-[0.14em] text-fg-subtle">Wat je leert</p>
              <ul className="mt-2.5 space-y-2">
                {outcomes.map((o) => (
                  <li key={o} className="flex items-start gap-2.5 text-copy leading-snug">
                    <span
                      className={cn(
                        "mt-0.5 grid size-4 shrink-0 place-items-center rounded-[4px] border transition-colors duration-300",
                        learned ? "border-accent bg-accent text-white" : "border-line-strong bg-bg-elevated",
                      )}
                      aria-hidden
                    >
                      {learned && <Check className="size-3" strokeWidth={3} />}
                    </span>
                    <span className={cn(learned ? "text-fg-muted" : "text-fg")}>{o}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      )}
    </div>
  );
}
