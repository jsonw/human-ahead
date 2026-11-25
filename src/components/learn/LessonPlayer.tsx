"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Check, X } from "lucide-react";
import { Compass, StepRail, type StepBadge } from "@/components/learn/LessonChrome";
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

type Step = { id: string; title: string; badge: StepBadge; nodes: HTMLElement[]; callout: string | null };

const badges: Array<[RegExp, StepBadge]> = [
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

function badgeFor(title: string): StepBadge {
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
  const dialogRef = useRef<HTMLDialogElement>(null);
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

    if (mounted.current) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      stageRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }
    mounted.current = true;
  }, [steps, active]);

  const go = useCallback((index: number) => setActive(Math.min(Math.max(index, 0), steps.length - 1)), [steps.length]);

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
      if (e.metaKey || e.ctrlKey || e.altKey || isEditable(e.target) || document.querySelector("dialog[open]")) return;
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
      <div className="min-w-0">
        {header}
        <div ref={stageRef} className={cn("step-stage scroll-mt-20", ready ? "mt-8" : "mt-10")}>
          {body}
        </div>
        {ready && <StepRail steps={steps} active={active} onSelect={go} className="sticky bottom-2 z-20 mt-10" />}
        {/* Afronden: dezelfde modale dialoog als bij een scèneles. Zonder stappen staat de afronding gewoon onder de tekst. */}
        {ready ? (
          <dialog
            ref={dialogRef}
            aria-labelledby="finale-title"
            onClick={(e) => e.target === dialogRef.current && dialogRef.current?.close()}
            className="m-auto max-h-[min(92dvh,56rem)] w-[min(46rem,calc(100vw-1.5rem))] overflow-hidden rounded-[16px] border border-line bg-bg p-0 text-fg shadow-float backdrop:bg-edge/45 backdrop:backdrop-blur-[2px] open:flex open:flex-col"
            data-finale
          >
            <div className="flex items-start justify-between gap-4 border-b border-line bg-bg-elevated px-6 pb-5 pt-6">
              <div>
                <p className="eyebrow text-ok-text">Les klaar</p>
                <h2 id="finale-title" className="mt-1.5 font-display text-[28px] font-semibold leading-tight">Goed gedaan. Dit neem je mee</h2>
              </div>
              <button type="button" onClick={() => dialogRef.current?.close()} className="grid size-10 shrink-0 place-items-center rounded-[10px] text-fg-muted ring-1 ring-inset ring-line hover:bg-bg-muted hover:text-fg" aria-label="Terug naar de les">
                <X className="size-4" aria-hidden />
              </button>
            </div>
            <div className="scroll-thin min-h-0 flex-1 overflow-y-auto px-6 pb-6 [&>*:first-child]:mt-5 [&>*:first-child]:border-t-0 [&>*:first-child]:pt-0">
              {outcomes.length > 0 && (
                <ul className="mt-5 space-y-2.5 rounded-[12px] border border-line bg-bg-elevated p-4">
                  {outcomes.map((o) => (
                    <li key={o} className="flex items-start gap-2.5 text-[16px] leading-[1.5]">
                      <span className="mt-1 grid size-4 shrink-0 place-items-center rounded-[4px] bg-ok text-fg-inverse" aria-hidden>
                        <Check className="size-3" strokeWidth={3} />
                      </span>
                      {o}
                    </li>
                  ))}
                </ul>
              )}
              {finale}
            </div>
          </dialog>
        ) : (
          <div ref={finaleRef} className="scroll-mt-20">
            {finale}
          </div>
        )}
      </div>

      {ready && step && (
        <Compass
          index={active}
          total={steps.length}
          badge={step.badge}
          title={step.title}
          nextTitle={steps[active + 1]?.title}
          onPrev={() => go(active - 1)}
          onNext={() => go(active + 1)}
          onFinish={() => dialogRef.current?.showModal()}
          outcomes={outcomes}
          learned={learned}
        >
          {step.callout && <div className="step-callout mt-4" dangerouslySetInnerHTML={{ __html: step.callout }} />}
        </Compass>
      )}
    </div>
  );
}
