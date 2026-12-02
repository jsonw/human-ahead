"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Check, ExternalLink, PanelRightClose, PanelRightOpen, RotateCcw, X } from "lucide-react";
import { FocusToggle, NavColumn, frameClass, useLessonChrome } from "@/components/learn/LessonLayout";
import { stepGuideItems } from "@/engine/guide";
import { ExampleCard, exampleFor } from "@/components/learn/ExampleCard";
import { cn } from "@/lib/utils";
import { KeyHints, SCENE_BADGES } from "@/components/learn/LessonChrome";
import { LessonBar } from "@/components/learn/LessonBar";
import { Badge } from "@/components/ui/Badge";
import { SceneView } from "@/engine/SceneView";
import { familyOf, labelOf } from "@/engine/primitives";
import { CONNECTOR_LABEL, TONE, TONE_LABEL } from "@/engine/renderer";
import { FAMILY_LABEL } from "@/engine/visuals/library";
import type { SceneDef } from "@/engine/types";
import type { Resource } from "@/content/types";
import { ResourceList } from "@/components/learn/ResourceList";
import { ExhibitSlot, hasExhibit } from "@/components/learn/exhibits";
import { CanvasStage } from "@/components/learn/CanvasStage";

/**
 * Lesspeler voor een geanimeerde les, naar bord 1h: de scène leidt, de
 * interface blijft stil.
 *
 * Eén kader op één scherm. Bovenin de lesbalk: merkteken, cursus en les
 * links, de stappen als pillen in het midden, zoeken en account rechts.
 * Daaronder drie kolommen: de cursusboom (288), het podium op papier met
 * het doel linksboven en de zwevende bediening onderin, en het paneel
 * (360) met het inzicht van de stap, de keuze en één brede knop naar de
 * volgende stap.
 *
 * De laatste stap is de afronding (brief §10): het podium toont de
 * eindtoestand, de middenkolom de notities, het materiaal, de bronnen en
 * de verdieping; het paneel wat je meeneemt, "Rond deze les af" en de
 * volgende les. Niets staat meer onder het kader.
 */

function stepFromHash() {
  const m = /^#stap-(\d+)$/.exec(window.location.hash);
  return m ? Math.max(0, Number(m[1]) - 1) : 0;
}

function isEditable(el: EventTarget | null) {
  if (!(el instanceof HTMLElement)) return false;
  return el.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName) || Boolean(el.closest("[role=dialog], dialog"));
}

export type LessonNeighbour = { href: string; title: string } | null;
export type LessonPosition = { moduleNumber: number; moduleTitle: string; lessonIndex: number; lessonTotal: number; minutes: number };
export type ResourceItem = Resource;
export type SourceItem = { title: string; url?: string; note?: string; accessed?: string };

export type Finale = {
  /** De hoofdactie onderaan de afronding: afronden en door (of op de publieke voorproef: een account maken). */
  complete?: ReactNode;
  /** Kleine hulpmiddelen bij de afronding: bladwijzer, iets melden. */
  tools?: ReactNode;
  /** Eigen zin onder de kop (voorproef). */
  intro?: string;
  /** Vorige en volgende les. */
  prev: LessonNeighbour;
  next: LessonNeighbour;
  notes?: ReactNode;
  resources?: ResourceItem[];
  /** Mag de lezer het materiaal downloaden (leden)? */
  paid?: boolean;
  sources?: SourceItem[];
  /** Verdieping: de volledige uitleg als tekst, ingeklapt. */
  extra?: ReactNode;
  /** Module-quiz, als deze les de laatste van de module is. */
  quiz?: LessonNeighbour;
};


export function ScenePlayer({
  scene,
  title,
  courseTitle,
  courseHref,
  position,
  summary,
  nav,
  finale,
  wide = false,
  initialStep = 0,
}: {
  scene: SceneDef;
  /** Startstap van de server (?stap=N); een #stap-N in de URL gaat voor. */
  initialStep?: number;
  /** Breed diagram: start met ingeklapte navigatie op een laptop (zie stageOverflow). */
  wide?: boolean;
  title: string;
  courseTitle: string;
  courseHref: string;
  /** Waar deze les in de cursus staat: module en lesnummer. */
  position?: LessonPosition;
  /** Samenvatting van de les (cursusdata): de opening van de les als die niet geschreven is. */
  summary?: string;
  /** De cursusboom (servercomponent). */
  nav?: ReactNode;
  finale: Finale;
}) {
  // Standaard is de afronding een extra stap met een venster. Met ending "inline" is de laatste scènestap de afronding zelf.
  const inline = scene.ending === "inline";
  const canvas = scene.presentation === "canvas";
  // Walkthrough: de les staat op het podium; het paneel is een verdieping die je zelf opent (standaard dicht).
  const walk = canvas && scene.walkthrough;
  // Het podium vertelt de les (pace "user"): het paneel is een verdiepingsblad over het podium.
  const stageLed = walk && scene.pace === "user";
  const panelKey = walk ? "ha-walk-panel" : "ha-lesson-panel";
  const [panelOpen, setPanelOpen] = useState(!walk);
  useEffect(() => {
    // Het verdiepingsblad opent alleen op verzoek, niet vanzelf bij een volgend bezoek.
    if (!canvas || stageLed) return;
    const t = window.setTimeout(() => {
      try {
        const v = window.localStorage.getItem(panelKey);
        if (v === "closed") setPanelOpen(false);
        if (v === "open") setPanelOpen(true);
      } catch {}
    }, 0);
    return () => window.clearTimeout(t);
  }, [canvas, panelKey, stageLed]);
  const opener = useRef<HTMLElement | null>(null);
  const togglePanel = () =>
    setPanelOpen((v) => {
      if (!v && typeof document !== "undefined") opener.current = document.activeElement as HTMLElement | null;
      if (!stageLed) {
        try {
          window.localStorage.setItem(panelKey, v ? "closed" : "open");
        } catch {}
      }
      return !v;
    });
  const total = inline ? scene.steps.length : scene.steps.length + 1;
  const last = total - 1;
  const [active, setActive] = useState(Math.min(Math.max(initialStep, 0), total - 1));
  // Welke stappen je echt bekeek (feedback 02-12-2026): een vinkje alleen daar, niet bij elke stap vóór de huidige.
  // Een stap telt als bekeken na een paar seconden erop; per les bewaard in deze browser.
  const seenKey = `ha-seen:${scene.id}`;
  const [seen, setSeen] = useState<number[]>([]);
  useEffect(() => {
    const load = window.setTimeout(() => {
      try {
        const stored = JSON.parse(window.localStorage.getItem(seenKey) ?? "[]") as number[];
        if (Array.isArray(stored) && stored.length) setSeen((prev) => Array.from(new Set([...stored, ...prev])));
      } catch {}
    }, 0);
    const mark = window.setTimeout(() => {
      setSeen((prev) => {
        if (prev.includes(active)) return prev;
        const next = [...prev, active].sort((a, b) => a - b);
        try {
          window.localStorage.setItem(seenKey, JSON.stringify(next));
        } catch {}
        return next;
      });
    }, 2500);
    return () => {
      window.clearTimeout(load);
      window.clearTimeout(mark);
    };
  }, [active, seenKey]);
  const [picked, setPicked] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const previous = useRef<number | null>(null);
  const isFinale = !inline && active === last;
  const atEnd = inline && active === last;
  const sceneStep = Math.min(active, scene.steps.length - 1);
  const step = scene.steps[sceneStep];
  // Het podium vertelt de les (pace "user"): de controlevraag staat op het podium en de afronding
  // opent pas via "Rond de les af" op het laatste inzicht. Anders opent het paneel vanzelf bij de
  // keuze en bij de afronding (daar staan "Rond deze les af" en de volgende les).
  // Afronden op het podium (feedback 01-12-2026): niet in de zijbalk en niet in een los venster, maar groot
  // op het podium zelf. Ook een directe link naar de afrondstap opent het daar.
  const [stageFinale, setStageFinale] = useState(false);
  const finaleOnStage = stageLed && (stageFinale || isFinale);
  const showPanel = panelOpen || (walk && !stageLed && (atEnd || Boolean(step?.choice)));
  const { navOpen, toggleNav, focus, toggleFocus } = useLessonChrome({ wide });
  // Een kolom voor het paneel alleen in de oude vorm; het verdiepingsblad ligt óver het podium,
  // zodat het podium niet van maat verandert (geen camerasprong) en de les blijft waar hij was.
  // Opening afgeleid uit de cursusdata (lessen zonder geschreven opening); stabiel per les.
  const derivedOpening = useMemo(() => (stageLed && !scene.opening && summary ? { about: summary, learn: scene.outcomes.slice(0, 3), doing: scene.steps.some((x) => x.practice) ? "Je doet een oefening op het podium en beantwoordt een controlevraag." : scene.steps.some((x) => x.choice) ? "Je kijkt mee, moment voor moment, en beantwoordt een controlevraag." : "Je kijkt mee, moment voor moment.", takeaway: finale.next ? `De volgende les: ${finale.next.title}.` : undefined } : null), [stageLed, scene, summary, finale.next]);
  const panelCol = showPanel && !stageLed;
  const sheet = stageLed && showPanel;
  const [moment, setMoment] = useState<{ step: number; i: number; n: number; say: string } | null>(null);
  const sheetRef = useRef<HTMLElement>(null);
  const closeSheet = useCallback(() => {
    setPanelOpen(false);
    window.setTimeout(() => opener.current?.focus({ preventScroll: true }), 0);
  }, []);
  useEffect(() => {
    if (!sheet) return;
    sheetRef.current?.querySelector<HTMLElement>("[data-sheet-head]")?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeSheet();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sheet, closeSheet]);

  // Startpositie uit de URL (deep link), en daarna volgt de URL de stap.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      const start = Math.min(window.location.hash ? stepFromHash() : Math.min(Math.max(initialStep, 0), last), last);
      setActive(start);
      history.replaceState(null, "", `#stap-${start + 1}`);
      previous.current = start;
    }, 0);
    const onHash = () => setActive(Math.min(stepFromHash(), last));
    window.addEventListener("hashchange", onHash);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("hashchange", onHash);
    };
  }, [last, initialStep]);

  useEffect(() => {
    if (previous.current === null || previous.current === active) return;
    history.replaceState(null, "", `#stap-${active + 1}`);
    previous.current = active;
  }, [active]);

  const frameRef = useRef<HTMLElement>(null);
  const go = useCallback(
    (index: number) => {
      setPicked(null);
      setSelected(null);
      setStageFinale(false);
      setActive(Math.min(Math.max(index, 0), last));
      // Onder lg staan podium en paneel onder elkaar: breng het podium in beeld, anders speelt de stap buiten beeld.
      if (typeof window !== "undefined" && window.innerWidth < 1024) {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        frameRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      }
    },
    [last],
  );

  // De actieve pil blijft in beeld in de (op een telefoon scrollende) strook.
  useEffect(() => {
    const el = document.querySelector<HTMLElement>('[role="tablist"][aria-label="Stappen in deze les"] [aria-selected="true"]');
    el?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [active]);
  const option = step.choice?.options.find((o) => o.id === picked) ?? null;
  const selectedDef = selected ? scene.objects.find((o) => o.id === selected) ?? null : null;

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

  // Meetwaarden tellen op over de stappen heen; een latere waarde vervangt een eerdere met hetzelfde id.
  const metrics = useMemo(() => {
    const map = new Map<string, { label: string; value: string; fresh: boolean }>();
    scene.steps.slice(0, sceneStep + 1).forEach((s, i) => {
      for (const m of s.metrics) map.set(m.id, { label: m.label, value: m.value, fresh: i === sceneStep });
    });
    for (const m of option?.metrics ?? []) map.set(m.id, { label: m.label, value: m.value, fresh: true });
    return Array.from(map.values());
  }, [scene, sceneStep, option]);

  // Legenda: de deeltjestonen en verbindingsvormen die in deze scène voorkomen.
  const tones = useMemo(() => {
    const seen = new Set<string>();
    const all = scene.steps.flatMap((s) => [...s.timeline, ...(s.choice?.options.flatMap((o) => o.timeline) ?? [])]);
    for (const e of all) if (e.action === "travel") seen.add(e.tone);
    return ["request", "response", "data", "event", "ok", "error"].filter((t) => seen.has(t));
  }, [scene]);
  const kinds = useMemo(() => Array.from(new Set(scene.connections.map((c) => c.kind))).filter((k) => k !== "flow"), [scene]);

  const summaryIndex = Math.max(
    scene.steps.findIndex((s) => s.badge === "samenvatting"),
    scene.steps.length - 1,
  );
  const learned = active >= summaryIndex;
  const badge = SCENE_BADGES[step.badge] ?? SCENE_BADGES.idee;
  const objective = scene.objective ?? scene.outcomes[0];
  // Kijkwijzer op het podium: wat je in deze stap (of na je keuze) op het diagram ziet gebeuren.
  // Een eigen kijkwijzer van de auteur gaat voor; na een keuze volgt hij wat de keuze laat gebeuren.
  // Met de zinnen komen de objecten mee die het canvas nummert: van de auteur (marks) of afgeleid uit de tijdlijn.
  const guideItems = useMemo(
    () => (step.guide && !option ? step.guide.map((text, i) => ({ text, id: step.marks?.[i] || null })) : stepGuideItems(scene, sceneStep, option?.timeline ?? [])),
    [scene, sceneStep, option, step.guide, step.marks],
  );
  const guide = useMemo(() => guideItems.map((g) => g.text), [guideItems]);
  // Canvas: staat de callout al als voorbeeldkaart naast het model, dan herhaalt het paneel hem niet.
  const calloutInCard = !hasExhibit(step.exhibit) && Boolean(exampleFor(scene, step)?.fromCallout);
  const guideMarks = useMemo(() => guideItems.map((g) => g.id ?? ""), [guideItems]);
  const exhibit = hasExhibit(step.exhibit) ? step.exhibit : null;
  const sheetExample = exhibit ? null : (exampleFor(scene, step)?.example ?? null);
  const guideBody = (
    <>
      <p className="flex items-center gap-2 text-[12.5px] text-fg-muted font-medium">
        <span className="grid h-5 min-w-5 place-items-center rounded-full bg-bg-inverse px-1.5 text-fg-inverse">{sceneStep + 1}</span>
        Kijk mee
      </p>
      <ul className="mt-2 space-y-1 text-[14px] leading-[1.45] text-fg">
        {guide.map((g) => (
          <li key={g}>{g}</li>
        ))}
      </ul>
    </>
  );

  // De les op het podium: de stappen staan als nummers bovenaan het podium, niet in de lesbalk
  // (feedback 29-11-2026: de kop was te vol, en de stappen stonden er twee keer).
  const stepsInStage = canvas && scene.walkthrough && scene.pace === "user";
  const pills = (
    <div role="tablist" aria-label="Stappen in deze les" className="scroll-thin flex max-w-full items-center gap-1.5 overflow-x-auto">
      {[...scene.steps.map((s) => s.short ?? s.title), ...(inline ? [] : ["Afronden"])].map((titleOf, i) => {
        const on = i === active;
        const done = seen.includes(i);
        return (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={on}
            tabIndex={on ? 0 : -1}
            onClick={() => go(i)}
            title={titleOf}
            aria-label={i === last && !inline ? "Afronden" : `${i + 1} · ${titleOf}`}
            className={cn(
              "flex shrink-0 items-center gap-1.5 rounded-full transition-colors pointer-coarse:h-10 font-medium",
              stepsInStage ? "h-6 text-[12px]" : "h-7 text-[12.5px]",
              on ? (stepsInStage ? "w-6 justify-center bg-bg-inverse text-fg-inverse pointer-coarse:w-10" : "bg-bg-inverse px-2.5 text-fg-inverse") : i === last && !inline ? "px-2.5 text-fg bg-bg-muted" : stepsInStage ? "w-6 justify-center text-fg pointer-coarse:w-10 bg-bg-muted" : "w-[29px] justify-center text-fg pointer-coarse:w-10 bg-bg-muted",
            )}
          >
            {on ? (
              stepsInStage ? (
                i === last && !inline ? "✓" : i + 1
              ) : (
                <>
                  {i === last && !inline ? "✓" : i + 1} · <span className="max-w-[16rem] truncate">{titleOf}</span>
                </>
              )
            ) : done ? (
              <Check className="size-3" strokeWidth={2.4} aria-hidden />
            ) : i === last && !inline ? (
              "Afronden"
            ) : (
              i + 1
            )}
          </button>
        );
      })}
    </div>
  );

  const legend = (tones.length > 0 || kinds.length > 0) && (
    <ul className="flex flex-wrap items-center gap-3" aria-label="Legenda">
      {tones.map((t) => (
        <li key={t} className="inline-flex items-center gap-1.5 text-[12.5px] text-fg-muted font-medium">
          <span className="size-2.5 rounded-[2px] border border-edge" style={{ backgroundColor: TONE[t].side }} aria-hidden />
          {TONE_LABEL[t]}
        </li>
      ))}
      {kinds.map((k) => (
        <li key={k} className="inline-flex items-center gap-1.5 text-[12.5px] text-fg-muted font-medium">
          <span className="font-sans text-[12px] leading-none text-fg" aria-hidden>
            {k === "arrow" ? "→" : k === "exchange" ? "⇄" : k === "possible" ? "⇢" : "┈"}
          </span>
          {CONNECTOR_LABEL[k]}
        </li>
      ))}
    </ul>
  );

  const orientation = position && (
    <p className="text-[12.5px] text-fg-subtle font-medium">
      Module {String(position.moduleNumber).padStart(2, "0")} · {position.moduleTitle} · les {position.lessonIndex} van {position.lessonTotal}
    </p>
  );

  return (
    <section ref={frameRef} className={cn("flex scroll-mt-4 flex-col bg-sidebar", canvas ? "overflow-hidden max-lg:overflow-y-auto max-lg:pb-[76px]" : "overflow-hidden", frameClass(focus))} aria-label={title} data-focus={focus ? "on" : "off"}>
      <h1 className="sr-only">{title}</h1>
      <LessonBar courseTitle={courseTitle} courseHref={courseHref} title={title} tree={nav} actions={<FocusToggle focus={focus} onToggle={toggleFocus} />}>
        {stepsInStage ? null : pills}
      </LessonBar>

      <div
        className={cn(
          "relative grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)]",
          canvas
            ? nav
              ? navOpen
                ? panelCol ? "lg:grid-cols-[288px_minmax(0,1fr)] xl:grid-cols-[288px_minmax(0,1fr)_330px]" : "lg:grid-cols-[288px_minmax(0,1fr)] xl:grid-cols-[288px_minmax(0,1fr)_56px]"
                : panelCol ? "lg:grid-cols-[56px_minmax(0,1fr)] xl:grid-cols-[56px_minmax(0,1fr)_330px]" : "lg:grid-cols-[56px_minmax(0,1fr)] xl:grid-cols-[56px_minmax(0,1fr)_56px]"
              : panelCol ? "xl:grid-cols-[minmax(0,1fr)_330px]" : "xl:grid-cols-[minmax(0,1fr)_56px]"
            : nav
              ? navOpen ? "lg:grid-cols-[288px_minmax(0,1fr)] xl:grid-cols-[288px_minmax(0,1fr)_380px]" : "lg:grid-cols-[56px_minmax(0,1fr)] xl:grid-cols-[56px_minmax(0,1fr)_400px]"
              : "xl:grid-cols-[minmax(0,1fr)_380px]",
        )}
      >
        {/* Cursusboom op het warme canvas; de les zelf (podium en paneel) staat op wit papier. */}
        {nav && <NavColumn nav={nav} open={navOpen} onToggle={toggleNav} courseHref={courseHref} courseTitle={courseTitle} />}

        {canvas ? (
          <CanvasStage
            scene={scene}
            step={step}
            sceneStep={sceneStep}
            variant={option?.timeline ?? null}
            variantKey={picked ?? ""}
            onStepChange={go}
            selected={selected}
            onSelect={setSelected}
            legend={legend || undefined}
            guide={guide}
            marks={guideMarks}
            picked={stageLed ? picked : null}
            onPick={stageLed ? setPicked : undefined}
            onFinish={stageLed && !finaleOnStage ? () => setStageFinale(true) : undefined}
            finale={stageLed ? <FinaleBody finale={finale} outcomes={scene.outcomes} actionFirst /> : undefined}
            finaleOn={finaleOnStage}
            onFinaleClose={() => {
              setStageFinale(false);
              if (isFinale) go(last - 1);
            }}
            derivedOpening={derivedOpening}
            stepNav={stepsInStage ? pills : null}
            onReadMore={stageLed ? togglePanel : undefined}
            hold={sheet || finaleOnStage}
            onMoment={stageLed ? setMoment : undefined}
            lessonMeta={position ? { where: `Module ${position.moduleNumber} · les ${position.lessonIndex} van ${position.lessonTotal}`, minutes: position.minutes } : null}
            introHref={position && position.moduleNumber === 1 && position.lessonIndex === 1 ? `${courseHref}/intro` : null}
            inspect={selectedDef && (
              <div className="pointer-events-auto max-w-[280px] rounded-[10px] bg-bg-inverse px-3.5 py-3 text-fg-inverse" role="status" data-inspect={selectedDef.id}>
                <p className="text-[12.5px] opacity-70 font-medium">{FAMILY_LABEL[familyOf(selectedDef.kind)]}</p>
                <p className="mt-1 font-display text-[16px] font-semibold leading-tight">{selectedDef.label ?? labelOf(selectedDef.kind)}</p>
                <p className="mt-1 text-[13.5px] leading-snug opacity-85">{selectedDef.sub ?? labelOf(selectedDef.kind)}</p>
              </div>
            )}
          />
        ) : (
          <>
        {/* Podium: het diagram, met de kijkwijzer van de stap linksboven. */}
          <div className="relative flex min-h-0 min-w-0 flex-col">
            <div className={cn("relative flex min-h-0 flex-col", exhibit ? "min-h-[22rem] flex-[1_1_56%]" : "flex-1")}>
              {scene.model && (
                <p className="pointer-events-none absolute left-[18px] top-[14px] z-10 rounded-full bg-bg-elevated px-2.5 py-1 text-[12.5px] text-fg-muted font-medium" data-model>
                  {scene.model}
                </p>
              )}
              <SceneView scene={scene} step={sceneStep} onStepChange={go} variant={option?.timeline ?? null} variantKey={picked ?? ""} fill frameless dock={Boolean(exhibit)} hud={legend || undefined} selected={selected} onSelect={setSelected} />
            </div>
            {/* Podiumkaart: het voorbeeld zelf (vraag, bronnen, antwoord, vergelijking, oefening), onder het model. */}
            {exhibit && (
              <div className="relative min-h-0 flex-[1_1_44%] overflow-y-auto bg-panel" data-exhibit={exhibit}>
                <div className="bg-panel px-5 py-3" data-guide aria-live="polite">
                  {guideBody}
                </div>
                <div className="p-4 sm:p-5">
                  <ExhibitSlot key={exhibit} id={exhibit} />
                </div>
              </div>
            )}
            <div className="pointer-events-none absolute left-[18px] right-20 top-[18px] z-10 flex flex-col items-start gap-2">
              {!exhibit && (
                <div className="surface-raised pointer-events-auto hidden max-w-[24rem] px-3.5 py-3 lg:block" data-guide aria-live="polite">
                  {guideBody}
                </div>
              )}
              {/* Geselecteerd object: inkt-tooltipkaart met familie, naam en één zin (bord 1h). */}
              {selectedDef && (
                <div className="pointer-events-auto max-w-[280px] rounded-[10px] bg-bg-inverse px-3.5 py-3 text-fg-inverse" role="status" data-inspect={selectedDef.id}>
                  <p className="text-[12.5px] opacity-70 font-medium">{FAMILY_LABEL[familyOf(selectedDef.kind)]}</p>
                  <p className="mt-1 font-display text-[16px] font-semibold leading-tight">{selectedDef.label ?? labelOf(selectedDef.kind)}</p>
                  <p className="mt-1 text-[13.5px] leading-snug opacity-85">{selectedDef.sub ?? labelOf(selectedDef.kind)}</p>
                </div>
              )}
            </div>
            {/* Op kleinere schermen staat de kijkwijzer onder het podium, zodat hij het diagram niet bedekt. */}
            <div className={cn("border-t border-line bg-bg-elevated px-5 py-3.5 lg:hidden", exhibit && "hidden")} data-guide-mobile>
              {guideBody}
            </div>
          </div>
  
            </>
        )}

        {/* Canvas: het paneel ingeklapt tot een smalle balk (alleen op brede schermen). */}
        {canvas && (!showPanel || stageLed) && (
          <div className="hidden min-h-0 flex-col items-center gap-2 py-3 xl:flex" data-panel={showPanel ? "open" : "closed"}>
            <button type="button" onClick={sheet ? closeSheet : togglePanel} className="grid size-10 place-items-center rounded-[10px] bg-bg-elevated text-fg-muted hover:text-fg" aria-label={sheet ? "Volledige uitleg sluiten" : walk ? "Lees de volledige uitleg" : "Uitleg tonen"} title={walk ? "De volledige uitleg om na te lezen, met achtergrond en bronnen" : "Uitleg tonen"} aria-expanded={showPanel}>
              <PanelRightOpen className="size-[18px]" aria-hidden />
            </button>
            <span className="text-[12.5px] font-medium tabular-nums text-fg-muted [writing-mode:vertical-rl]">{walk ? "Volledige uitleg" : `Stap ${sceneStep + 1} / ${scene.steps.length}`}</span>
            <button type="button" onClick={() => go(active + 1)} disabled={active >= last} className={cn("mt-auto grid size-10 place-items-center rounded-[10px] disabled:opacity-40", walk ? "bg-bg-muted text-fg" : "bg-bg-inverse text-fg-inverse")} aria-label="Volgende stap">
              <ArrowRight className="size-4" aria-hidden />
            </button>
          </div>
        )}

        {/* Paneel: wat de stap betekent. */}
        <aside
          ref={sheetRef}
          aria-label={stageLed ? "Volledige uitleg" : "Stapinformatie"}
          data-step-panel
          data-sheet={stageLed ? (sheet ? "open" : "closed") : undefined}
          className={cn(
            // Rechts een wit paneel naast het witte podium, los van elkaar op het grijze vlak (feedback 02-12-2026, 2).
            "flex min-h-0 min-w-0 flex-col bg-bg-elevated lg:mb-2 lg:ml-2 lg:overflow-hidden lg:rounded-[14px]",
            canvas && !showPanel && (stageLed ? "lg:hidden" : "xl:hidden"),
            // Verdiepingsblad: over het podium, rechts, zonder het podium te verkleinen.
            stageLed && "lg:absolute lg:bottom-0 lg:right-0 lg:top-0 lg:z-[40] lg:ml-0 lg:w-[min(27rem,44vw)] lg:shadow-modal xl:right-[56px]",
          )}
        >
          {sheet && (
            // Geen gekleurde kopbalk meer (feedback 02-12-2026): een knop terug en één regel over waar dit bij hoort.
            <div className="hidden shrink-0 items-center justify-between gap-3 px-5 pb-1 pt-4 lg:flex" data-sheet-context>
              <button type="button" onClick={closeSheet} className="-ml-2 inline-flex min-h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[10px] px-2 text-[14.5px] font-medium text-fg hover:bg-bg-muted" data-sheet-close>
                <ArrowLeft className="size-4" aria-hidden />
                Terug naar de les
              </button>
              <p className="min-w-0 truncate text-[13px] text-fg-muted">De les staat stil</p>
            </div>
          )}
          <div className="scroll-thin min-h-0 flex-1 overflow-y-auto px-[26px] pb-6 pt-7" tabIndex={0}>
            {orientation}
            <div className={cn("flex items-center justify-between gap-3", orientation && "mt-2")}>
              <p className="text-[13px] font-semibold text-info-text">
                Stap {sceneStep + 1} van {scene.steps.length}
              </p>
              <span className="flex items-center gap-2">
                <Badge hue={badge.hue}>{badge.label}</Badge>
                {canvas && (
                  <button type="button" onClick={sheet ? closeSheet : togglePanel} className="hidden size-8 place-items-center rounded-[8px] text-fg-muted hover:bg-[var(--control-hover)] hover:text-fg xl:grid bg-bg-muted" aria-label={walk ? "Volledige uitleg sluiten" : "Uitleg inklappen, canvas groter"} title={walk ? "Volledige uitleg sluiten" : "Uitleg inklappen"} aria-expanded>
                    <PanelRightClose className="size-4" aria-hidden />
                  </button>
                )}
              </span>
            </div>

            {walk ? (
              <>
                <p className="mt-[18px] text-[13px] font-medium text-fg-muted">{stageLed ? "Volledige uitleg om na te lezen" : "Verdieping bij deze stap"}</p>
                {stageLed && <h2 tabIndex={-1} className="mt-1 font-display text-[22px] font-semibold leading-tight outline-none" data-sheet-head>{step.title}</h2>}
              </>
            ) : (
              <h2 className="mt-[18px] font-display text-[30px] font-semibold leading-[1.1] tracking-[-0.015em]">{step.title}</h2>
            )}
            {(step.goal ?? (sceneStep === 0 ? objective : null)) && (
              <p className="mt-3 rounded-[12px] bg-tint-lemon px-3.5 py-2.5 text-[14.5px] leading-[1.45] text-fg" data-goal>
                <span className="mr-1.5 text-[12px] font-semibold text-ink-lemon">{step.goal ? "Leerdoel" : "Doel"}</span>
                {step.goal ?? objective}
              </p>
            )}
            {/* Oefenstap: het podium is de opdracht; de uitleg staat ingeklapt klaar voor wie hem wil. */}
            {canvas && step.practice ? (
              <>
              {/* Naast een oefening alleen verdieping: kort inzicht en waar je op let. De opdracht staat op het podium. */}
              {step.insights && step.insights.length > 0 && (
                <dl className="mt-[18px] space-y-3" data-insights>
                  {step.insights.map((ins) => (
                    <div key={ins.label}>
                      <dt className="eyebrow text-[10.5px]">{ins.label}</dt>
                      <dd className="mt-1 text-[16px] leading-[1.55] text-fg">{ins.text}</dd>
                    </div>
                  ))}
                </dl>
              )}
              <details className="group mt-[18px] rounded-[12px] bg-tint-lavender/55" data-more-body data-practice-panel>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-[15px] font-semibold [&::-webkit-details-marker]:hidden">
                  Meer uitleg
                  <ArrowRight className="size-4 shrink-0 text-fg-muted transition-transform group-open:rotate-90 motion-reduce:transition-none" aria-hidden />
                </summary>
                <div className="space-y-2.5 px-4 pb-4 text-[16px] leading-[1.6] text-fg">
                  {step.body.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </details>
              </>
            ) : (() => {
              const split = canvas && step.body.length > 1 && step.body.join(" ").length > 380;
              const shown = split ? step.body.slice(0, 1) : step.body;
              return (
                <>
                  <div className="mt-[18px] space-y-3 text-[17.5px] leading-[1.6] text-fg" data-body>
                    {shown.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                  {split && (
                    <details className="group mt-3 rounded-[12px] bg-tint-lavender/55" data-more-body>
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-[15px] font-semibold [&::-webkit-details-marker]:hidden">
                        Meer uitleg
                        <ArrowRight className="size-4 shrink-0 text-fg-muted transition-transform group-open:rotate-90 motion-reduce:transition-none" aria-hidden />
                      </summary>
                      <div className="space-y-2.5 px-4 pb-4 text-[16px] leading-[1.6] text-fg">
                        {step.body.slice(1).map((p) => (
                          <p key={p}>{p}</p>
                        ))}
                      </div>
                    </details>
                  )}
                </>
              );
            })()}

            {/* Uitleg en voorbeeld in één paneel, onder elkaar (feedback 02-12-2026): het zwevende voorbeeld
                verdwijnt zolang dit blad open is, dus hier staat het erbij. */}
            {stageLed && sheet && !step.practice && (exhibit || sheetExample) && (
              <section className="mt-7" aria-labelledby="sheet-example-title" data-sheet-example>
                <h3 id="sheet-example-title" className="mb-3 font-display text-[17px] font-semibold text-fg">
                  Het voorbeeld bij deze stap
                </h3>
                <div className="@container space-y-3 rounded-[16px] bg-panel p-3">{exhibit ? <ExhibitSlot key={`sheet:${exhibit}`} id={exhibit} /> : sheetExample ? <ExampleCard key={`sheet:${sceneStep}`} example={sheetExample} /> : null}</div>
              </section>
            )}

            {metrics.length > 0 && (
              <dl className="mt-[18px] grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1.5 rounded-[12px] bg-tint-sky/70 px-4 py-3" aria-label="Meetwaarden">
                {metrics.map((m) => (
                  <div key={m.label} className="contents">
                    <dt className="eyebrow self-center text-[10.5px]">{m.label}</dt>
                    <dd className={cn("text-[14px] leading-snug", m.fresh ? "font-medium text-fg" : "text-fg-muted")}>{m.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            {step.more && (
              <details className="group mt-[18px] rounded-[10px] bg-bg-muted" data-more>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-[15px] font-semibold [&::-webkit-details-marker]:hidden">
                  {step.more.title}
                  <ArrowRight className="size-4 shrink-0 text-fg-muted transition-transform group-open:rotate-90 motion-reduce:transition-none" aria-hidden />
                </summary>
                <div className="space-y-2.5 px-4 pb-4 text-[15px] leading-[1.55] text-fg">
                  {step.more.body.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </details>
            )}

            {step.callout && !(canvas && calloutInCard) && (
              <div className="mt-[18px] rounded-[10px] bg-info-soft p-4">
                <p className="eyebrow text-[11px] text-info-text">{step.callout.title}</p>
                <p className="mt-2 text-[15px] leading-[1.5] text-fg">{step.callout.body}</p>
              </div>
            )}

            {step.choice && !stageLed && (
              <div className="mt-[18px]" data-choice>
                <p className="text-[17px] font-semibold">{step.choice.prompt}</p>
                <div className="mt-2.5 grid gap-2" role="group" aria-label={step.choice.prompt}>
                  {step.choice.options.map((o) => {
                    const on = o.id === picked;
                    const isCheck = step.choice!.options.some((x) => x.correct !== undefined);
                    const tone = on && isCheck ? (o.correct ? "border-ok bg-ok-soft" : "border-error bg-error-soft") : on ? "border-edge bg-bg-muted" : "border-line-strong bg-bg-muted hover:border-edge";
                    return (
                      <button key={o.id} type="button" onClick={() => setPicked(o.id)} aria-pressed={on} className={cn("flex items-start gap-3 rounded-[10px] border px-3.5 py-3 text-left text-[16px] leading-snug transition-colors", tone)}>
                        <span className={cn("mt-0.5 grid size-4 shrink-0 place-items-center rounded-full border", on ? "border-edge" : "border-line-strong")} aria-hidden>
                          {on && isCheck ? o.correct ? <Check className="size-3" strokeWidth={3} /> : <X className="size-3" strokeWidth={3} /> : on ? <span className="size-2 rounded-full bg-edge" /> : null}
                        </span>
                        {o.label}
                      </button>
                    );
                  })}
                </div>
                {option && (
                  <p className="mt-3 text-[16px] leading-relaxed text-fg" role="status">
                    {option.correct === true && <span className="font-semibold text-ok-text">Klopt. </span>}
                    {option.correct === false && <span className="font-semibold text-error-text">Niet helemaal. </span>}
                    {option.note}
                  </p>
                )}
              </div>
            )}

            {!walk && (canvas ? sceneStep === 0 : sceneStep < 2) && <p className="mt-[18px] text-[14px] leading-[1.5] text-fg-muted">Tip: klik op een blok in het diagram om te zien wat het is en wat het hier doet.</p>}

            {atEnd && !stageLed && <FinaleBody finale={finale} outcomes={scene.outcomes} actionFirst />}

            {scene.outcomes.length > 0 && !atEnd && (canvas ? learned && !inline : sceneStep === 0 || learned) && (
              <div className="mt-6">
                <p className="eyebrow text-[11px]">Je leert</p>
                <ul className="mt-2 space-y-1.5">
                  {scene.outcomes.map((o) => (
                    <li key={o} className="flex items-start gap-2 text-[14.5px] leading-[1.5] text-fg">
                      <span className={cn("mt-1 grid size-3.5 shrink-0 place-items-center rounded-[3px] border", learned ? "border-ok bg-ok text-fg-inverse" : "border-line-strong")} aria-hidden>
                        {learned && <Check className="size-2.5" strokeWidth={3} />}
                      </span>
                      {o}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {/* Uitleg over de les en het platform: hier, niet als knoppen op het podium. */}
            {stageLed && (scene.opening || derivedOpening) && (
              <div className="mt-8 flex flex-wrap gap-2 pt-2" data-sheet-extras>
                <button type="button" onClick={() => { closeSheet(); window.dispatchEvent(new Event("ha:opening")); }} className="-ml-2 inline-flex h-9 items-center gap-1.5 rounded-[9px] px-2 text-[14px] font-medium text-fg underline underline-offset-4 hover:bg-bg-muted hover:no-underline" data-opening-again>
                  Over deze les
                </button>
              </div>
            )}
          </div>

          <div className={cn("shrink-0 px-[26px] pb-6 pt-4", stageLed && !atEnd && "hidden")}>
            {atEnd ? (
              // Eén vervolg: de afrondactie (of op de voorproef het account) staat in het paneel; hier de weg terug of door.
              <div className="flex items-center justify-between gap-3">
                <button type="button" onClick={() => go(0)} className="inline-flex h-11 items-center gap-2 rounded-[10px] bg-tint-lavender px-4 text-[15px] font-medium text-ink-lavender hover:bg-[var(--mat-lavender-left)]">
                  <RotateCcw className="size-4" aria-hidden />
                  Bekijk de les opnieuw
                </button>
                {!finale.complete && (
                  <Link href={finale.next ? finale.next.href : courseHref} className="inline-flex h-11 items-center gap-2 rounded-[10px] bg-bg-inverse px-5 text-[15px] font-medium text-fg-inverse transition-opacity hover:opacity-[0.88]">
                    {finale.next ? "Volgende les" : "Naar het cursusoverzicht"}
                    <ArrowRight className="size-4" aria-hidden />
                  </Link>
                )}
              </div>
            ) : (
              <button type="button" onClick={() => go(active + 1)} className={cn("flex h-12 w-full items-center justify-center gap-2 rounded-[10px] text-[16px] font-medium transition-opacity", walk ? "bg-bg-muted text-fg" : "bg-bg-inverse text-fg-inverse hover:opacity-[0.88]")}>
                {!inline && sceneStep === scene.steps.length - 1 ? "Naar afronden" : inline && active === last - 1 ? "Naar de afsluiting" : "Volgende stap"}
                <ArrowRight className="size-4" aria-hidden />
              </button>
            )}
            {!canvas && <KeyHints scene className="mt-3 hidden xl:flex" />}
          </div>
        </aside>
      </div>

      {!inline && !stageLed && <FinaleDialog open={isFinale} onClose={() => go(last - 1)} outcomes={scene.outcomes} courseHref={courseHref} courseTitle={courseTitle} finale={finale} />}
    </section>
  );
}

/**
 * Afronden als dialoog over de les (brief §10): wat je meeneemt, de afrondknop, en daaronder
 * in uitklapblokken je notities, het materiaal, de bronnen en de verdieping. Onderaan één
 * hoofdactie: de volgende les. Sluiten (Esc, kruisje, "Terug naar de les") brengt je terug
 * naar de laatste stap. Een echte modale dialoog: focus blijft erin, de achtergrond is inert.
 */
function FinaleDialog({ open, onClose, outcomes, finale, courseHref, courseTitle }: { open: boolean; onClose: () => void; outcomes: string[]; finale: Finale; courseHref: string; courseTitle: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      aria-labelledby="finale-title"
      onClose={() => open && onClose()}
      onClick={(e) => e.target === ref.current && onClose()}
      className="m-auto max-h-[min(92dvh,56rem)] w-[min(46rem,calc(100vw-1.5rem))] overflow-hidden rounded-[16px] border border-line-strong bg-bg p-0 text-fg shadow-float backdrop:bg-edge/45 backdrop:backdrop-blur-[2px] open:flex open:flex-col"
      data-finale
    >
      <div className="flex items-start justify-between gap-4 border-b border-line bg-bg-elevated px-6 pb-5 pt-6">
        <div>
          <p className="eyebrow text-ok-text">Afronden · {courseTitle}</p>
          <h2 id="finale-title" className="mt-1.5 font-display text-[28px] font-semibold leading-tight">Onthoud dit uit deze les</h2>
        </div>
        <button type="button" onClick={onClose} className="grid size-10 shrink-0 place-items-center rounded-[10px] text-fg-muted hover:bg-bg-muted hover:text-fg bg-bg-muted" aria-label="Terug naar de les">
          <X className="size-4" aria-hidden />
        </button>
      </div>

      <div className="scroll-thin min-h-0 flex-1 overflow-y-auto px-6 py-5">
        <FinaleBody finale={finale} outcomes={outcomes} />
      </div>

      <div className="flex flex-wrap items-center gap-3 border-t border-line bg-bg-elevated px-6 py-4">
        {finale.prev ? (
          <Link href={finale.prev.href} className="inline-flex min-w-0 items-center gap-1 text-[14px] text-fg-muted transition-colors hover:text-fg">
            <ArrowLeft className="size-3.5 shrink-0" aria-hidden />
            <span className="max-w-[14rem] truncate">Vorige les</span>
          </Link>
        ) : null}
        <button type="button" onClick={onClose} className="ml-auto inline-flex h-11 items-center rounded-[10px] px-4 text-[15px] font-medium text-fg hover:bg-bg-muted bg-bg-muted">
          Terug naar de les
        </button>
        {/* Zonder eigen hoofdactie (die staat dan in het blok erboven): door naar de volgende les. */}
        {!finale.complete && (
          <Link
            href={finale.next ? finale.next.href : courseHref}
            className="inline-flex h-11 items-center gap-2 rounded-[10px] bg-bg-inverse px-5 text-[15px] font-medium text-fg-inverse transition-opacity hover:opacity-[0.88]"
          >
            {finale.next ? "Volgende les" : "Naar het cursusoverzicht"}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        )}
      </div>
      {finale.next && <p className="sr-only">Volgende les: {finale.next.title}</p>}
    </dialog>
  );
}

/**
 * Wat je meeneemt en hoe je verdergaat: de uitkomsten, de afrondactie, en in uitklapblokken je
 * notities, het materiaal, de bronnen en de verdieping. Staat in het afrondvenster, of bij een
 * scène met ending "inline" in het paneel van de laatste stap.
 */
function FinaleBody({ finale, outcomes, actionFirst = false }: { finale: Finale; outcomes: string[]; /** In het smalle paneel: eerst de vervolgactie, dan wat je leerde. */ actionFirst?: boolean }) {
  // Elk onderdeel zijn eigen kleur (feedback 02-12-2026): notities citroen, materiaal mint, bronnen hemelsblauw.
  const section = "group rounded-[14px]";
  const summary = "flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3.5 font-display text-[16px] font-semibold [&::-webkit-details-marker]:hidden";
  const chevron = <ArrowRight className="size-4 shrink-0 text-fg-muted transition-transform group-open:rotate-90 motion-reduce:transition-none" aria-hidden />;
  return (
    <div className="mt-[18px] space-y-4" data-finale-body>
        {actionFirst && (
          <>
            {finale.intro && <p className="text-[16px] leading-[1.55] text-fg">{finale.intro}</p>}
            {finale.complete && <div className="rounded-[12px] bg-bg-elevated p-4">{finale.complete}</div>}
          </>
        )}
        {outcomes.length > 0 && (
          <ul className="space-y-2.5 rounded-[14px] bg-ok-soft p-4">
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

        {!actionFirst && (
          <>
            {finale.intro && <p className="text-[16px] leading-[1.55] text-fg">{finale.intro}</p>}
            {finale.complete && <div className="rounded-[12px] bg-bg-elevated p-4">{finale.complete}</div>}
          </>
        )}
        {finale.tools && <div className="flex flex-wrap items-center gap-3 [&_p]:mt-0">{finale.tools}</div>}

        {finale.quiz && (
          <p className="rounded-[12px] bg-info-soft px-4 py-3 text-[15px] leading-[1.5] text-fg">
            <span className="font-semibold text-info-text">Laatste les van de module. </span>
            Controleer jezelf met de modulequiz:{" "}
            <Link href={finale.quiz.href} className="font-medium underline underline-offset-4">
              {finale.quiz.title}
            </Link>
          </p>
        )}

        {finale.notes && (
          <details className={cn(section, "bg-tint-lemon/70")}>
            <summary className={summary}>Jouw notities {chevron}</summary>
            <div className="px-4 pb-4">{finale.notes}</div>
          </details>
        )}
        {finale.resources && finale.resources.length > 0 && (
          <details className={cn(section, "bg-tint-mint/70")}>
            <summary className={summary}>Materiaal bij deze cursus {chevron}</summary>
            <div className="px-4 pb-4">
              <ResourceList resources={finale.resources} paid={Boolean(finale.paid)} compact />
            </div>
          </details>
        )}
        {finale.sources && finale.sources.length > 0 && (
          <details className={cn(section, "bg-tint-sky/70")}>
            <summary className={summary}>Bronnen bij deze les {chevron}</summary>
            <ul className="space-y-1.5 px-4 pb-4 text-[14px] leading-[1.5]">
              {finale.sources.map((s) => (
                <li key={s.title} className="text-fg-muted">
                  {s.url ? (
                    <a href={s.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-fg underline underline-offset-4 hover:opacity-80">
                      {s.title}
                      <ExternalLink className="size-3" aria-hidden />
                    </a>
                  ) : (
                    <span className="text-fg">{s.title}</span>
                  )}
                  {s.note && <span> · {s.note}</span>}
                  {s.accessed && <span className="text-[12.5px] text-fg-muted font-medium"> · geraadpleegd {s.accessed}</span>}
                </li>
              ))}
            </ul>
          </details>
        )}
        {finale.extra}
          </div>
  );
}
