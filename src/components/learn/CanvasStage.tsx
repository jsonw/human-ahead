"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ArrowRight, Check, ChevronDown, Maximize, PanelRightClose, PanelRightOpen, Pause, Play, RotateCcw, Target, X, FileText } from "lucide-react";
import { SceneView } from "@/engine/SceneView";
import { familyOf, labelOf } from "@/engine/primitives";
import { FAMILY_LABEL } from "@/engine/visuals/library";
import type { SceneDef, StepDef, StoryBeat, TimelineEvent } from "@/engine/types";
import { ExhibitSlot, hasExhibit } from "@/components/learn/exhibits";
import { Rich, WorkCard, workVersionsUpTo } from "./WorkCard";
import { WorkplaceStage } from "@/engine/workplace/WorkplaceStage";
import { ExampleCard, exampleFor } from "@/components/learn/ExampleCard";
import { beatSchedule, readTime } from "@/engine/beats";
import { PracticeCompose } from "@/components/learn/PracticeCompose";
import { PracticeCompare } from "@/components/learn/PracticeCompare";
import { PracticeClassify } from "@/components/learn/PracticeClassify";
import { PracticeDefine } from "@/components/learn/PracticeDefine";
import { SCENE_BADGES } from "@/components/learn/LessonChrome";
import { ProductTour, tourSeen } from "@/components/learn/ProductTour";
import type { PracticeState } from "@/components/learn/practice-ui";
import { cn } from "@/lib/utils";

/**
 * Canvasweergave van een les (wireframe-voorstel A, "Canvas eerst"; docs/human-ahead/canvas-eerst-voorstel.html).
 *
 * - Het model krijgt de volle hoogte. Kijkwijzer, bediening en legenda zweven erin.
 * - De camera kadert de focus van de stap (dichterbij dan het hele model) en de rest dimt.
 * - De podiumkaart staat ernaast en zit met een lijntje vast aan het object waar ze over gaat.
 * - Elke zin van de kijkwijzer heeft een nummer; hetzelfde nummer staat bij het object in het model.
 *
 * Gebaseerd op ruimtelijke nabijheid, gelijktijdigheid en signaleren (Mayer): uitleg naast wat ze
 * uitlegt, op het moment dat het gebeurt, en het belangrijke deel aangelicht.
 */


/** Soort materiaal bij een leermoment: in woorden, met een rustige tint. */
/** Het bestand dat een les opbouwt, genoemd naar wat het is: op de knop en boven de kaart. */
const WORK_NOUN: Record<string, { button: string; header: string }> = {
  prompt: { button: "De prompt", header: "De prompt die in deze les ontstaat" },
  content: { button: "De tekst", header: "De tekst die in deze les ontstaat" },
  plan: { button: "Het plan", header: "Het plan dat in deze les ontstaat" },
  workflow: { button: "De workflow", header: "De workflow die in deze les ontstaat" },
  checklist: { button: "De checklist", header: "De checklist die in deze les ontstaat" },
  message: { button: "Het bericht", header: "Het bericht dat in deze les ontstaat" },
  data: { button: "De tabel", header: "De tabel die in deze les ontstaat" },
};

const STORY_TAG = {
  voorbeeld: { label: "Voorbeeld", cls: "bg-bg-elevated text-ink-sky" },
  definitie: { label: "Begrip", cls: "bg-tint-lavender text-fg" },
  "let-op": { label: "Let op", cls: "bg-warn-soft text-warn-text" },
  vraag: { label: "Vraag", cls: "bg-tint-mint text-ink-mint" },
  meting: { label: "Meting", cls: "bg-tint-lemon text-fg" },
} as const;

/** De les op het podium: de kop staat boven het podium, dus bovenin is minder marge nodig. */
/** De bedieningsbalk onderin heeft zijn eigen vrije strook (reserveBottom); hier alleen lucht. */
const PACED_INSET = { top: 24, bottom: 40 };
/** Met een kaart rechts (voorbeeld of werkstuk) en de vertelkaart erbij: ruimere marges, zodat de buren niet onder de kaarten schuiven. */
const CARD_INSET = { top: 28, bottom: 84 };

/** Secundaire actie: een rustig grijs vlak (de primaire actie is inkt, één per plek). */
// Tweede acties in lavendel, niet grijs (feedback 02-12-2026); de hoofdactie blijft inkt.
const SECONDARY_BTN = "inline-flex h-9 items-center gap-1.5 rounded-[9px] bg-tint-lavender px-3 text-[14px] font-medium text-ink-lavender hover:bg-[var(--mat-lavender-left)] pointer-coarse:h-11";
/** "Bekijk het voorbeeld": in de kleur van het voorbeeldpaneel. */
const EXAMPLE_BTN = "inline-flex h-9 items-center gap-1.5 rounded-[9px] bg-tint-sky px-3 text-[14px] font-medium text-ink-sky hover:bg-[var(--mat-sky-left)] pointer-coarse:h-11";

/**
 * Leesklokje (feedback 29-11-2026: een rond klokje in plaats van een balk): de ring loopt in de
 * leestijd rond en de les gaat daarna vanzelf verder. Stil (gepauzeerd) zodra de leerling de kaart
 * aanwijst, op pauze drukt, de uitleg opent of het tabblad verlaat.
 */
function ReadRing({ ms, running, onEnd }: { ms: number; running: boolean; onEnd: () => void }) {
  return (
    <svg viewBox="0 0 20 20" className="size-[18px] shrink-0 -rotate-90" aria-hidden data-read-ring={running ? "run" : "stop"}>
      <circle cx="10" cy="10" r="7.5" fill="none" stroke="currentColor" strokeOpacity="0.28" strokeWidth="2.2" />
      <circle
        cx="10"
        cy="10"
        r="7.5"
        pathLength={1}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeDasharray="1"
        className="read-ring"
        style={{ animationDuration: `${ms}ms`, ["--auto-ms" as string]: `${ms}ms`, animationPlayState: running ? "running" : "paused" }}
        onAnimationEnd={onEnd}
      />
    </svg>
  );
}

function focusOf(timeline: TimelineEvent[]): string[] {
  const f = [...timeline].reverse().find((e) => e.action === "focus");
  return f && f.action === "focus" ? f.on : [];
}

export function CanvasStage({
  scene,
  step,
  sceneStep,
  variant,
  variantKey,
  onStepChange,
  selected,
  onSelect,
  legend,
  guide,
  marks,
  picked = null,
  onPick,
  onFinish,
  finale,
  finaleOn = false,
  onFinaleClose,
  onReadMore,
  hold = false,
  onMoment,
  lessonMeta = null,
  introHref = null,
  derivedOpening = null,
  stepNav = null,
}: {
  /** De stappen van de les als compacte nummers, bovenaan het podium (in plaats van in de lesbalk). */
  stepNav?: ReactNode;
  /** Opening afgeleid uit de cursusdata, voor lessen zonder geschreven opening. */
  derivedOpening?: SceneDef["opening"] | null;
  /** Opening van de les: waar je bent en hoe lang de les duurt. */
  lessonMeta?: { where: string; minutes: number } | null;
  /** Eerste les van de cursus: link naar de cursusintroductie (als die nog niet gezien is). */
  introHref?: string | null;
  /** Verdiepingsblad open: de les staat stil (geen beweging, geen voortgang). */
  hold?: boolean;
  /** Meldt het leermoment van nu (voor "Hoort bij stap 3, moment 2" in het verdiepingsblad). */
  onMoment?: (m: { step: number; i: number; n: number; say: string }) => void;
  /** Podium vertelt de les: de volledige uitleg openen op schermen zonder paneelbalk (lg tot xl). */
  onReadMore?: () => void;
  /** Walkthrough: de gekozen optie van een controlevraag (de vraag staat op het podium). */
  picked?: string | null;
  onPick?: (id: string) => void;
  /** Walkthrough: "Rond de les af" op het laatste inzicht (opent de afronding). */
  onFinish?: () => void;
  /** Afronden op het podium (feedback 01-12-2026): wat je meeneemt, de quiz en het materiaal, groot in beeld. */
  finale?: ReactNode;
  finaleOn?: boolean;
  onFinaleClose?: () => void;
  scene: SceneDef;
  step: StepDef;
  sceneStep: number;
  variant: TimelineEvent[] | null;
  variantKey: string;
  onStepChange: (i: number) => void;
  selected: string | null;
  onSelect: (id: string | null) => void;
  legend?: ReactNode;
  guide: string[];
  /** Per zin van de kijkwijzer het object met dat nummer ("" = geen). */
  marks: string[];
  /** Niet meer gebruikt: de canvasweergave toont haar eigen objectinspector naast het object. */
  inspect?: ReactNode;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLElement>(null);
  const leader = useRef<SVGPathElement>(null);
  const noteLeader = useRef<SVGPathElement>(null);
  /** De gekozen uitwijkplek van de vertelkaart (past ze niet naast het model): per moment, zodat ze niet heen en weer springt. */
  const noteSpot = useRef<{ key: string; spot: string } | null>(null);
  // Verdiepingsblad open: niets van de les mag eronder uit piepen.
  const holdRef = useRef(hold);
  holdRef.current = hold;
  const noteDot = useRef<SVGCircleElement>(null);
  const pins = useRef<Array<HTMLSpanElement | null>>([]);
  // Verbergen geldt voor deze stap: bij de volgende stap staat de kaart weer open, zodat je een oefening niet mist.
  const [hiddenAt, setHiddenAt] = useState<number | null>(null);
  const exhibit = hasExhibit(step.exhibit) ? step.exhibit : null;
  // Oefenstap: de oefening ís het podium. Geen kaart, geen ondertitel, geen nummers.
  const practice = step.practice ?? null;
  const [pState, setPState] = useState<{ key: string; s: PracticeState } | null>(null);
  const onPractice = useCallback((s: PracticeState) => setPState({ key: `${sceneStep}`, s }), [sceneStep]);
  const ps = practice && pState?.key === `${sceneStep}` ? pState.s : null;
  // Tijdens het oefenen opent een klik op een object geen inspector (de renderer blijft dezelfde).
  const ignoreSelect = useCallback(() => {}, []);
  const example = exhibit || practice ? null : (exampleFor(scene, step)?.example ?? null);
  const hasCard = !practice && Boolean(exhibit || example);
  // Walkthrough (uitlegstap): titel en "wat je gaat zien" bovenaan het podium, dan de beweging, dan het inzicht.
  // Een voorbeeldkaart komt pas als de stap uitgespeeld is, op verzoek ("Bekijk het voorbeeld").
  const walk = scene.walkthrough && !practice;
  const [settled, setSettled] = useState<{ step: number; on: boolean }>({ step: -1, on: false });
  const done = walk && settled.step === sceneStep && settled.on;
  // Ooit uitgespeeld in deze stap (een keuze speelt daarna nog, maar de vraag blijft staan).
  const [everDone, setEverDone] = useState(-1);
  const onSettled = useCallback((on: boolean, at: number) => {
    setSettled({ step: at, on });
    if (on) setEverDone(at);
  }, []);
  // De les op het podium (masterrework 28-11-2026): leermomenten naast hun object, in het tempo van de leerling.
  // Geschreven leermomenten, of (alle andere lessen) de zinnen van de kijkwijzer als momenten bij hun object.
  const story = useMemo((): StoryBeat[] | null => {
    if (!walk) return null;
    if (step.story?.length) return step.story;
    if (scene.pace !== "user" || step.choice || !guide.length) return null;
    const beats = guide.map((say, i): StoryBeat => ({ say, at: marks[i] || undefined }));
    // Na de beweging de uitleg zelf: de eerste zinnen uit de volledige uitleg, bij het laatste object.
    const text = (step.body[0] ?? "").split(/(?<=[.!?])\s+/).slice(0, 2).join(" ");
    if (text) beats.push({ say: text, at: [...marks].reverse().find(Boolean) || undefined });
    return beats;
  }, [walk, step, scene.pace, guide, marks]);
  // Na een keuze speelt het gevolg (een eigen tijdlijn); dan geen leermomenten meer.
  const paced = Boolean(story) && scene.pace === "user" && !variant;
  const [advanceKey, setAdvanceKey] = useState(0);
  const [beatJump, setBeatJump] = useState<{ i: number; n: number } | null>(null);
  const [waitFor, setWaitFor] = useState<{ key: string; on: boolean }>({ key: "", on: false });
  const [localBeat, setLocalBeat] = useState<{ key: string; i: number }>({ key: "", i: 0 });
  const [revealedAt, setRevealedAt] = useState<number | null>(null);
  const note = useRef<HTMLDivElement>(null);
  const notePos = useRef<{ key: string; x: number; y: number; side: "r" | "l" | "b" | "a" | "s" | "k" | "f"; moved?: number } | null>(null);
  const stageArea = useRef<HTMLDivElement>(null);
  // Opening van de les (rework 4.0): een rustige staat vóór de eerste beweging; de cursist start zelf.
  // Niet bij een deep link naar een latere stap. Hervatten: de laatst bekeken stap in deze browser.
  const opening = scene.walkthrough ? (scene.opening ?? derivedOpening ?? null) : null;
  // Meteen bij het laden (geen flits van de les zelf); een directe link naar een latere stap verbergt hem.
  const [openingOn, setOpeningOn] = useState(() => Boolean(opening) && sceneStep === 0);
  const [resumeAt, setResumeAt] = useState(0);
  const [introUnseen, setIntroUnseen] = useState(false);
  const stepKey = `ha-les-stap-${scene.id}`;
  const firstStep = useRef(sceneStep);
  // Pas schrijven nadat de opening de opgeslagen stap gelezen heeft (anders overschrijft stap 1 hem).
  const decided = useRef(false);
  const hasOpening = Boolean(opening);
  useEffect(() => {
    // Eén keer per les beslissen (de afgeleide opening is bij elke render een nieuw object).
    if (!hasOpening || decided.current) return;
    const t = window.setTimeout(() => {
      decided.current = true;
      const hashStep = Number(/^#stap-(\d+)$/.exec(window.location.hash)?.[1] ?? "1");
      if (firstStep.current > 0 || hashStep > 1) {
        setOpeningOn(false);
        return;
      }
      try {
        const saved = Number(window.localStorage.getItem(stepKey) ?? "0");
        setResumeAt(saved > 1 && saved <= scene.steps.length ? saved : 0);
        const slug = introHref?.split("/").slice(-2, -1)[0];
        setIntroUnseen(Boolean(introHref && slug && window.localStorage.getItem(`ha-intro-${slug}`) !== "1"));
      } catch {}
      setOpeningOn(true);
    }, 0);
    return () => window.clearTimeout(t);
  }, [hasOpening, stepKey, scene.steps.length, introHref]);
  // Wie via de stappenbalk naar een andere stap springt, is begonnen: de opening gaat weg.
  useEffect(() => {
    if (sceneStep > 0 && decided.current) setOpeningOn(false);
  }, [sceneStep]);
  // Waar je gebleven was (alleen in deze browser; de voortgang van de les zelf staat in het LMS).
  useEffect(() => {
    if (!opening || openingOn || !decided.current) return;
    try {
      window.localStorage.setItem(stepKey, String(sceneStep + 1));
    } catch {}
  }, [opening, openingOn, sceneStep, stepKey]);
  // "Over deze les" staat in de volledige uitleg (niet op het podium); die vraagt de opening via een event.
  useEffect(() => {
    if (!opening) return;
    const show = () => setOpeningOn(true);
    window.addEventListener("ha:opening", show);
    return () => window.removeEventListener("ha:opening", show);
  }, [opening]);
  const startLesson = (at = 0) => {
    setOpeningOn(false);
    if (at > 0) onStepChange(at);
    else setReplayKey((k) => k + 1);
  };
  const capNote = useRef<HTMLDivElement>(null);
  const capPos = useRef<{ key: string; x: number; y: number; side: "r" | "l" | "b" | "a" | "s" | "k" | "f"; moved?: number } | null>(null);
  const [cardAt, setCardAt] = useState<number | null>(null);
  const [replayKey, setReplayKey] = useState(0);
  const takeaway = step.takeaway ?? (example && "takeaway" in example ? example.takeaway : undefined) ?? null;
  const badgeLabel = SCENE_BADGES[step.badge]?.label ?? "";
  // Producttour: één keer, in de eerste uitlegstap die iemand ziet (of opnieuw via "Zo werkt Human Ahead").
  const [tourOn, setTourOn] = useState(false);
  useEffect(() => {
    if (!walk) return;
    const t = window.setTimeout(() => setTourOn(!tourSeen()), 0);
    const again = () => setTourOn(true);
    window.addEventListener("ha:tour", again);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("ha:tour", again);
    };
  }, [walk]);
  const toggleCard = () => setHiddenAt((h) => (h === sceneStep ? null : sceneStep));
  // Hele model in beeld, alleen voor deze stap (overzichtskaartje).
  const [overviewAt, setOverviewAt] = useState<number | null>(null);
  const overview = overviewAt === sceneStep;
  // Telefoon: het voorbeeld als onderblad. Elke nieuwe stap begint half open.
  // Een stap met een keuze begint ingeklapt: de knoppen in het paneel moeten bereikbaar zijn.
  const sheetStart = step.choice ? "peek" : "half";
  const [sheetFor, setSheetFor] = useState<{ step: number; mode: "peek" | "half" | "full" }>({ step: -1, mode: "half" });
  const sheet = sheetFor.step === sceneStep ? sheetFor.mode : sheetStart;
  const setSheet = (mode: "peek" | "half" | "full") => setSheetFor({ step: sceneStep, mode });
  const cycleSheet = () => setSheet(sheet === "peek" ? "half" : sheet === "half" ? "full" : "peek");
  const drag = useRef<number | null>(null);
  const [inView, setInView] = useState(true);
  useEffect(() => {
    const frame = wrap.current?.closest("section");
    if (!frame || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.02 });
    io.observe(frame);
    return () => io.disconnect();
  }, []);
  // Voorspellingen per stap; blijven staan als je terugbladert.
  const [predicted, setPredicted] = useState<Record<number, string>>({});
  // Voorspelling gelezen: de leerling koos "Verder met de les"; dan wijkt de kaart voor de momenten.
  const [predictAck, setPredictAck] = useState<Record<number, boolean>>({});
  const mini = useRef<SVGSVGElement>(null);
  const miniRects = useRef(new Map<string, SVGRectElement>());
  const miniView = useRef<SVGRectElement>(null);
  const miniBtn = useRef<HTMLButtonElement>(null);
  const inspector = useRef<HTMLDivElement>(null);
  const diagram = useRef<HTMLDivElement>(null);

  // Kijkwijzer in beats: één zin tegelijk, op het moment dat het gebeurt. Met minder beweging: alle zinnen meteen.
  const beatKey = `${sceneStep}:${variantKey}`;
  const [beatFor, setBeatFor] = useState<{ key: string; i: number; manual: boolean }>({ key: "", i: 0, manual: false });
  const beat = beatFor.key === beatKey ? beatFor.i : 0;
  const manual = beatFor.key === beatKey && beatFor.manual;
  const [reduced, setReduced] = useState(false);
  const [allLines, setAllLines] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches), 0);
    return () => window.clearTimeout(t);
  }, []);
  // De speler meldt welke zin aan de beurt is; wie zelf een zin kiest, neemt de regie over.
  const onBeat = (i: number) => setBeatFor((b) => (b.key === beatKey && b.manual ? b : { key: beatKey, i, manual: false }));
  // Eigen tempo: een eerdere zin opnieuw afspelen in plaats van de regie over te nemen.
  const goBeat = (i: number) => {
    if (paced) {
      setRevealedAt(null);
      if (reduced) setLocalBeat({ key: beatKey, i });
      else setBeatJump((j) => ({ i, n: (j?.n ?? 0) + 1 }));
      return;
    }
    setBeatFor({ key: beatKey, i, manual: true });
  };
  const onBeatWait = useCallback((on: boolean) => setWaitFor({ key: beatKey, on }), [beatKey]);
  const lastBeat = (story?.length ?? 1) - 1;
  const curBeat = paced && reduced ? (localBeat.key === beatKey ? localBeat.i : 0) : beat;
  // Op de werkplek meldt het podium zelf of een moment klaar is, ook bij minder beweging: een opdracht
  // (aanvinken, kiezen) moet eerst af zijn.
  const wpStep = Boolean(scene.workplace && story?.length && story.every((b) => b.wp));
  const beatWaiting = paced && ((reduced && !wpStep) || (waitFor.key === beatKey && waitFor.on));
  const revealed = !paced || revealedAt === sceneStep;
  const storyBeat = story ? story[Math.min(curBeat, lastBeat)] : null;
  // Werkstuk (feedback 29-11-2026): het bestand dat de les opbouwt. Aan het eind van een stap met een
  // nieuwe versie opent het vanzelf naast het object waar het bij hoort; het object licht op en de
  // camera zoomt erop in. Daarbuiten opent de leerling het zelf ("Werkstuk").
  const work = scene.work ?? null;
  // Wat het werkstuk écht is, in gewone woorden (feedback 30-11-2026: "werkstuk" en "Wat je bouwt" zeiden niets).
  const workNoun = WORK_NOUN[work?.kind ?? "content"] ?? WORK_NOUN.content;
  const workVersions = useMemo(() => (work ? workVersionsUpTo(scene, work, sceneStep) : []), [scene, work, sceneStep]);
  const workNow = workVersions[workVersions.length - 1] ?? null;
  const workFresh = workNow && workNow.step === step.id ? workNow : null;
  const [workOpen, setWorkOpen] = useState<{ step: number; on: boolean } | null>(null);
  const workManual = workOpen && workOpen.step === sceneStep ? workOpen.on : null;
  // Een interactieve kaart (exhibit) of voorspelling gaat voor: dan opent het werkstuk alleen op verzoek.
  // Aan het eind van de stap staat het werkstuk in "Dit neem je mee", met wat er in deze stap bijkwam
  // (feedback 01-12-2026). Daarbuiten opent de leerling het zelf, rechts op het podium.
  const insightOpen = Boolean(walk && done && revealed && !step.choice && !finaleOn);
  // De leerling kan "Dit neem je mee" inklappen om het model te bekijken of objecten aan te klikken.
  const [insightMinAt, setInsightMinAt] = useState<number | null>(null);
  const insightMin = insightMinAt === sceneStep;
  const workInInsight = Boolean(insightOpen && workFresh && workManual !== false && !practice);
  const workShow = walk && !practice && Boolean(workNow) && workManual === true && !insightOpen;
  const workAt = workShow && workNow?.at ? workNow.at : null;
  // Het object van het werkstuk met zijn directe buren: daarop zoomt de camera in.
  const workFocus = useMemo(() => {
    if (!workAt) return null;
    const near = scene.connections.filter((c) => c.from === workAt || c.to === workAt).map((c) => (c.from === workAt ? c.to : c.from));
    return [workAt, ...near.slice(0, 2)];
  }, [scene, workAt]);
  /** "Verder": de volgende zin, of na de laatste zin het inzicht van de stap. */
  const onward = () => {
    if (curBeat < lastBeat) {
      if (reduced) setLocalBeat({ key: beatKey, i: curBeat + 1 });
      else setAdvanceKey((k) => k + 1);
    } else setRevealedAt(sceneStep);
  };
  const canOnward = paced && !revealed && (curBeat < lastBeat ? beatWaiting : done);
  // De vertelkaart wacht op de beweging van haar moment; bij minder beweging en na de stap meteen.
  // Werkplek: een moment met een opdracht (aanvinken, kiezen) toont de kaart zodra de beweging klaar is;
  // "Verder" wacht tot de opdracht klaar is.
  const [wpMoved, setWpMoved] = useState<{ key: string; i: number } | null>(null);
  const noteReady = !paced || reduced || canOnward || (wpMoved?.key === beatKey && wpMoved.i === curBeat);
  // Automatisch verder (feedback 28-11-2026: te veel klikken): de knop vult zich in de leestijd en gaat
  // dan zelf verder. Stopt zolang je de kaart aanwijst of erin werkt, op pauze drukt, of de uitleg opent.
  const [noteHover, setNoteHover] = useState(false);
  // De kop boven het podium (titel en "wat je gaat zien"): de kaart rechts begint eronder, niet erover.
  const walkHead = useRef<HTMLElement>(null);
  const [headH, setHeadH] = useState(0);
  // De controlevraag onderin: de camera houdt precies haar hoogte vrij (niet een vaste schatting).
  const choiceBox = useRef<HTMLDivElement>(null);
  const [choiceH, setChoiceH] = useState(0);
  const choiceOn = Boolean(step.choice) && everDone === sceneStep && revealed;
  useEffect(() => {
    const el = choiceBox.current;
    if (!choiceOn || !el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => setChoiceH(Math.round(el.getBoundingClientRect().height)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [choiceOn, sceneStep]);
  const [userPausedNow, setUserPausedNow] = useState(false);
  const [tempo, setTempo] = useState(1);
  useEffect(() => {
    const t = window.setTimeout(() => {
      try {
        const v = Number(window.localStorage.getItem("ha-tempo") ?? "1");
        if (v > 0) setTempo(v);
      } catch {}
    }, 0);
    return () => window.clearTimeout(t);
  }, []);
  const words = (t: string) => (t.trim() ? t.trim().split(/\s+/).length : 0);
  // Leestijd (B1, rustig lezen: ~180 woorden per minuut) plus een moment om naar het beeld te kijken.
  // Materiaal (citaat, regels) leest langzamer dan uitleg. Nooit korter dan 5 s, nooit langer dan 16 s.
  const noteMs = storyBeat ? Math.round(Math.min(16000, Math.max(5000, 2200 + 330 * words(storyBeat.say) + 380 * words((storyBeat.lines ?? []).join(" ")))) / tempo) : 0;
  // Met een nieuwe versie van het werkstuk naast het inzicht: ook die regels lezen.
  const freshWords = workFresh ? words([workFresh.say, ...workFresh.lines.filter((l) => l.mark === "new" || l.mark === "changed").map((l) => l.text)].join(" ")) : 0;
  const insightMs = Math.round(Math.min(26000, Math.max(6000, 2600 + 340 * words(takeaway ?? "") + 300 * freshWords)) / tempo);
  // Verlaat de leerling het tabblad, dan staat het klokje stil.
  const [docHidden, setDocHidden] = useState(false);
  useEffect(() => {
    const on = () => setDocHidden(document.visibilityState === "hidden");
    document.addEventListener("visibilitychange", on);
    return () => document.removeEventListener("visibilitychange", on);
  }, []);
  // Eén paneel rechts tegelijk (feedback 30-11-2026: kaarten op elkaar gestapeld was te druk).
  // Tijdens de leermomenten staat alleen de vertelkaart rechts. Een voorbeeld of interactieve kaart
  // (exhibit) komt na de momenten, bij het inzicht, of eerder als de leerling erom vraagt. Een voorspelling
  // gaat vóór: eerst kiezen en de uitleg lezen, dan met "Verder met de les" naar de momenten.
  // Wat de leerling zelf opent ("Wat je bouwt", "Voorbeeld bekijken") neemt de plek van de vertelkaart in
  // en de momenten wachten tot het weer dicht is.
  // Openingsdia van de stap (feedback 30-11-2026): eerst de vraag of het probleem in lopende tekst, dan het
  // model. Eigen tekst (`intro`), of bij de eerste stap de eerste alinea's van de uitleg. Eén keer per stap.
  // De leerling kan de dia's uitzetten (Meer > Openingsdia's); bewaard in deze browser.
  const [introsOff, setIntrosOff] = useState(false);
  useEffect(() => {
    try {
      setIntrosOff(window.localStorage.getItem("ha-step-intros") === "off");
    } catch {}
  }, []);
  const toggleIntros = () => {
    setIntrosOff((v) => {
      try {
        window.localStorage.setItem("ha-step-intros", v ? "on" : "off");
      } catch {}
      return !v;
    });
  };
  const introText = paced && !practice && !introsOff ? (step.intro ?? (sceneStep === 0 && step.body?.length ? step.body.slice(0, 2) : null)) : null;
  const [introSeen, setIntroSeen] = useState<Record<string, true>>({});
  // Niet onder het uitlegblad of de afronding: die staan er dan bovenop (feedback 02-12-2026).
  const introOn = Boolean(introText && !openingOn && !hold && !introSeen[`${scene.id}:${sceneStep}`]);
  useEffect(() => {
    const el = walkHead.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => setHeadH(Math.round(el.getBoundingClientRect().height)));
    ro.observe(el);
    return () => ro.disconnect();
    // Ook na de openingsdia: dan staat de kop pas in beeld.
  }, [sceneStep, openingOn, introOn]);
  const finaleTitle = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (finaleOn) finaleTitle.current?.focus();
  }, [finaleOn]);
  const closeIntro = () => setIntroSeen((v) => ({ ...v, [`${scene.id}:${sceneStep}`]: true }));
  // Afloper op de openingsdia: ruime leestijd (ongeveer 170 woorden per minuut, plus 3 s), tussen 9 en 40 s.
  // Pauze geldt per stap: een volgende dia loopt weer vanzelf.
  const [introPausedAt, setIntroPausedAt] = useState<number | null>(null);
  const introPaused = introPausedAt === sceneStep;
  const introWords = introText ? `${step.title} ${introText.join(" ")}`.split(/\s+/).length : 0;
  const introMs = Math.min(40000, Math.max(9000, Math.round((introWords / 170) * 60000) + 3000));
  // Een open paneel of inspector houdt de dia vast.
  const introHold = Boolean(hold);
  // Focus naar de dia (toetsenbord en schermlezer beginnen bij de tekst), en de dia in beeld.
  const introTitle = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (!introOn) return;
    const t = window.setTimeout(() => {
      introTitle.current?.focus({ preventScroll: true });
      introTitle.current?.closest("[data-step-intro]")?.firstElementChild?.scrollIntoView({ block: "nearest" });
    }, 60);
    return () => window.clearTimeout(t);
  }, [introOn, sceneStep]);
  const momentsOn = Boolean(paced && storyBeat && !revealed && !openingOn && !introOn);
  const predictOpen = Boolean(step.predict) && !predictAck[sceneStep];
  // Tijdens de opening van de les geen voorbeeld erachter (het stak half onder de openingskaart uit).
  const showCard = !introOn && !openingOn && (
    workShow ||
    (walk
      ? Boolean(hasCard && (cardAt === sceneStep || ((exhibit || step.predict) && hiddenAt !== sceneStep && (!momentsOn || predictOpen) && !(insightOpen && story?.length))))
      : Boolean(hasCard && hiddenAt !== sceneStep)));
  const noteYields = (momentsOn && showCard) || introOn;
  const closePanel = () => {
    if (workShow) setWorkOpen({ step: sceneStep, on: false });
    else if (cardAt === sceneStep) setCardAt(null);
    else if (step.predict) setPredictAck((p) => ({ ...p, [sceneStep]: true }));
  };
  // Een werkplekmoment met een opdracht gaat niet vanzelf verder: na aanvinken of kiezen lees je eerst de uitleg.
  const autoRun = paced && canOnward && !noteHover && !userPausedNow && !hold && !openingOn && !selected && !docHidden && !noteYields && !introOn && !storyBeat?.wp?.wait;
  const sayNow = (storyBeat?.say ?? "").replace(/\*\*/g, "");
  useEffect(() => {
    if (onMoment && story) onMoment({ step: sceneStep, i: curBeat, n: story.length, say: sayNow });
  }, [onMoment, story, sceneStep, curBeat, sayNow]);
  // Leermomenten met een vast begin (buildScene): precies daar wachten. Anders afgeleid uit de tijdlijn.
  const baseSchedule = useMemo(() => {
    const st = step.story;
    if (!variant && st?.length === guide.length && st.every((b) => typeof b.t === "number")) return { at: st.map((b) => b.t as number), hold: guide.map(readTime) };
    return beatSchedule(scene, variant ?? step.timeline, guide, marks);
  }, [scene, step, variant, guide, marks]);
  // Afgeleide momenten kunnen één moment langer zijn dan de kijkwijzer (de uitleg aan het eind): dat wacht na de beweging.
  const schedule = useMemo(() => {
    const extra = story && !variant ? story.length - baseSchedule.hold.length : 0;
    if (extra <= 0) return baseSchedule;
    return { at: [...baseSchedule.at, ...Array.from({ length: extra }, () => null)], hold: [...baseSchedule.hold, ...story!.slice(-extra).map((b) => readTime(b.say))] };
  }, [baseSchedule, story, variant]);
  // Plek van de inspector: één kant kiezen en daarna rustig meebewegen.
  const inspPos = useRef<{ key: string; x: number; y: number; side: "r" | "l" | "b" | "a" | "s" | "k" | "f"; moved?: number } | null>(null);

  // Objectinspector: Esc sluit, en de focus gaat naar de kaart zodra hij opent.
  const selectedDef = selected ? scene.objects.find((o) => o.id === selected) ?? null : null;
  useEffect(() => {
    if (!selectedDef) return;
    inspector.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onSelect(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedDef, onSelect]);

  const focusIds = useMemo(() => {
    const own = variant ? focusOf(variant) : [];
    return own.length ? own : focusOf(step.timeline);
  }, [step, variant]);
  // Het object van de zin van nu: het nummer van de auteur, anders het object dat de zin noemt, anders de focus.
  const capTarget = useMemo(() => {
    const own = marks[beat];
    if (own) return own;
    const text = guide[beat] ?? "";
    const named = scene.objects.filter((o) => o.label && text.includes(o.label)).sort((a, b) => (b.label?.length ?? 0) - (a.label?.length ?? 0))[0];
    return named?.id ?? focusIds[focusIds.length - 1] ?? null;
  }, [marks, beat, guide, scene, focusIds]);
  // Het lijntje hoort bij een kaart die over een object gaat: een eigen kaart (exhibit) of een voorbeeld met `at`.
  const anchorWanted = practice ? null : workShow ? (workAt ?? focusIds[0] ?? null) : (step.anchor ?? (example ? (example.at ?? null) : (focusIds[0] ?? null)));
  // Het voorbeeld verwijst naar een object dat je in deze stap ook ziet (feedback 02-12-2026: "bij concept" terwijl
  // Concept gedimd buiten beeld stond). Valt het gekozen object buiten de focus, dan het eerste object in focus.
  const anchor = anchorWanted && focusIds.length && !focusIds.includes(anchorWanted) ? focusIds[0] : anchorWanted;
  // Een interactieve kaart (exhibit) of een voorspelling ís de opdracht van de stap: die staat meteen open.

  // Dimmen buiten de focus: objecten, hun labels en lijnen die niet tussen twee focusobjecten lopen.
  // In de oefening: alleen de objecten van de oefening scherp.
  const stageFocus = practice
    ? practice.kind === "compose"
      ? [...practice.parts.map((p) => p.object), practice.result.object]
      : practice.kind === "compare"
        ? [practice.subject, practice.against]
        : practice.kind === "define"
          ? [practice.object, ...practice.fields.map((f) => f.object).filter((o): o is string => Boolean(o))]
          : [practice.target, ...practice.categories.map((c) => c.object).filter((o): o is string => Boolean(o)), ...(practice.resultObject ? [practice.resultObject] : [])]
    : workAt
      ? [workAt]
      : focusIds;
  const stageFocusKey = stageFocus.join("|");
  const dimCss = useMemo(() => {
    const focusIds = stageFocusKey ? stageFocusKey.split("|") : [];
    if (!focusIds.length || focusIds.length >= scene.objects.length) return "";
    const f = new Set(focusIds);
    const keepObj = focusIds.map((id) => `[data-object="${id}"]`).join(",");
    const keepLabel = focusIds.map((id) => `[data-label-for="${id}"]`).join(",");
    const links = scene.connections.filter((c) => f.has(c.from) && f.has(c.to)).map((c) => `[data-link="${c.id}"]`);
    const sel = [`[data-canvas] [data-object]:not(${keepObj})`, `[data-canvas] [data-label-for]:not(${keepLabel})`, `[data-canvas] [data-link]${links.length ? `:not(${links.join(",")})` : ""}`];
    return `${sel.join(",")}{filter:opacity(.28) saturate(.5);transition:filter .45s ease}`;
  }, [stageFocusKey, scene]);

  // Wat de oefening op het podium laat gebeuren (verbinden, oplichten): een eigen tijdlijn, zoals bij een keuze.
  const practiceKey = ps?.key ?? "";
  const practiceLinks = ps ? JSON.stringify([ps.links, ps.states, ps.animate ?? null]) : "";
  // Lijnen die er al stonden (eerdere keuze in dezelfde oefening) staan er meteen; alleen nieuwe tekenen zich (`animate`).
  const practiceVariant = useMemo<TimelineEvent[] | null>(() => {
    if (!practice || !practiceLinks) return null;
    const [links, states, animate] = JSON.parse(practiceLinks) as [Array<[string, string]>, Record<string, "ok" | "warn" | "error">, Array<[string, string]> | null];
    if (!links.length && !Object.keys(states).length) return null;
    const ev: TimelineEvent[] = [];
    const isNew = (a: string, b: string) => !animate || animate.some(([x, y]) => x === a && y === b);
    let fresh = 0;
    links.forEach(([from, to]) => {
      const c = scene.connections.find((x) => (x.from === from && x.to === to) || (x.from === to && x.to === from));
      if (!c) return;
      if (!isNew(from, to)) ev.push({ action: "draw", target: c.id, start: 0, duration: 0, easing: "linear" });
      else ev.push({ action: "draw", target: c.id, start: fresh++ * 320, duration: 460, easing: "easeInOutCubic" });
    });
    const t = fresh * 320 + 200;
    for (const [id, st] of Object.entries(states)) {
      ev.push({ action: "state", target: id, start: t, duration: 0, easing: "linear", state: st });
      ev.push({ action: "highlight", target: id, start: t, duration: 320, easing: "easeOutCubic", on: true });
    }
    return ev;
  }, [practice, practiceLinks, scene]);

  // Na het resultaat van een oefening: één duidelijke volgende handeling (walkthrough).
  const practiceNext =
    scene.walkthrough && sceneStep + 1 < scene.steps.length ? (
      <button type="button" onClick={() => onStepChange(sceneStep + 1)} className="inline-flex h-9 items-center gap-1.5 rounded-[9px] bg-bg-inverse px-3.5 text-[14px] font-medium text-fg-inverse hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-edge pointer-coarse:h-11" data-walk-next>
        Volgende stap
        <ArrowRight className="size-4" aria-hidden />
      </button>
    ) : null;

  // Ruimte voor de oefening onderin het podium (laptop): een vaste maat, zodat de camera in één beweging kadert.
  // Vergelijken heeft na de keuze een hogere dock (tegenpartijen en betekenis) dan samenstellen.
  const DOCK_RESERVE = practice?.kind === "compare" || practice?.kind === "classify" || practice?.kind === "define" ? 350 : 310;

  // Lijntje en nummers volgen de objecten op het scherm (camera, zoom, slepen): elk frame meten, direct in de DOM zetten.
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const root = wrap.current;
      if (root) {
        const c = root.getBoundingClientRect();
        const rectOf = (id: string) => {
          const el = root.querySelector<SVGGraphicsElement>(`[data-scene] [data-object="${CSS.escape(id)}"]`);
          if (!el) return null;
          const r = el.getBoundingClientRect();
          return r.width > 1 ? r : null;
        };
        // Aanwijslijn: van de rechterkant van het object naar de linkerkant van de kaart.
        const path = leader.current;
        const k = card.current?.getBoundingClientRect();
        const a = anchor ? rectOf(anchor) : null;
        if (path) {
          // Met een vertelkaart wijst die al naar het object; een tweede lange lijn over het model is ruis.
          if (a && k && k.left > a.right + 8 && showCard && !note.current && !holdRef.current && k.left - a.right < 260) {
            const x1 = a.right - c.left + 6;
            const y1 = a.top + a.height / 2 - c.top;
            const x2 = k.left - c.left;
            const y2 = Math.min(Math.max(y1, k.top - c.top + 28), k.top - c.top + 120);
            const mx = (x1 + x2) / 2;
            path.setAttribute("d", `M${x1.toFixed(1)} ${y1.toFixed(1)} C${mx.toFixed(1)} ${y1.toFixed(1)} ${mx.toFixed(1)} ${y2.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`);
            path.style.opacity = "1";
          } else path.style.opacity = "0";
        }
        // Overzichtskaartje: alle zichtbare objecten in het klein, met het beeld van de camera als kader.
        const svg = mini.current;
        if (svg) {
          const items: Array<{ id: string; r: DOMRect }> = [];
          root.querySelectorAll<SVGGElement>("[data-scene] [data-object]").forEach((g) => {
            if (Number(g.getAttribute("opacity") ?? "1") < 0.05) return;
            const r = g.getBoundingClientRect();
            if (r.width > 1) items.push({ id: g.dataset.object ?? "", r });
          });
          const view = root.querySelector("[data-scene]")?.getBoundingClientRect();
          // Alleen nodig als er iets buiten de focus valt (of als het hele model al aan staat).
          if (miniBtn.current) miniBtn.current.style.display = overview || items.some((i) => !focusIds.includes(i.id)) ? "" : "none";
          if (items.length && view) {
            const x0 = Math.min(...items.map((i) => i.r.left));
            const y0 = Math.min(...items.map((i) => i.r.top));
            const x1 = Math.max(...items.map((i) => i.r.right));
            const y1 = Math.max(...items.map((i) => i.r.bottom));
            const W = 156;
            const H = 70;
            const k = Math.min(W / Math.max(x1 - x0, 1), H / Math.max(y1 - y0, 1));
            const ox = 6 + (W - (x1 - x0) * k) / 2;
            const oy = 6 + (H - (y1 - y0) * k) / 2;
            const map = (x: number, y: number) => [ox + (x - x0) * k, oy + (y - y0) * k];
            const seen = new Set<string>();
            for (const it of items) {
              seen.add(it.id);
              let el = miniRects.current.get(it.id);
              if (!el) {
                el = document.createElementNS("http://www.w3.org/2000/svg", "rect");
                el.setAttribute("rx", "1.5");
                svg.insertBefore(el, miniView.current);
                miniRects.current.set(it.id, el);
              }
              const [x, y] = map(it.r.left, it.r.top);
              el.setAttribute("x", x.toFixed(1));
              el.setAttribute("y", y.toFixed(1));
              el.setAttribute("width", Math.max(it.r.width * k, 2).toFixed(1));
              el.setAttribute("height", Math.max(it.r.height * k, 2).toFixed(1));
              el.setAttribute("fill", focusIds.includes(it.id) ? "var(--fg-subtle)" : "var(--line)");
            }
            for (const [id, el] of miniRects.current) el.style.display = seen.has(id) ? "" : "none";
            const v = miniView.current;
            if (v) {
              const [vx, vy] = map(Math.max(view.left, x0 - 40), Math.max(view.top, y0 - 40));
              const [vx2, vy2] = map(Math.min(view.right, x1 + 40), Math.min(view.bottom, y1 + 40));
              v.setAttribute("x", Math.max(vx, 1).toFixed(1));
              v.setAttribute("y", Math.max(vy, 1).toFixed(1));
              v.setAttribute("width", Math.max(Math.min(vx2, 167) - Math.max(vx, 1), 4).toFixed(1));
              v.setAttribute("height", Math.max(Math.min(vy2, 81) - Math.max(vy, 1), 4).toFixed(1));
            }
          }
        }
        // Nummers: linksboven op het object; het nummer van de huidige zin is groot, de rest klein.
        marks.forEach((id, i) => {
          const pin = pins.current[i];
          if (!pin) return;
          const r = id ? rectOf(id) : null;
          if (!r) {
            pin.style.visibility = "hidden";
            return;
          }
          pin.style.visibility = "visible";
          // Positie via `translate`, niet via `transform`: de eigen schaal van het nummer (verleden: 0,86)
          // zou anders ook de positie verkleinen, en dan zweeft het nummer naast zijn object.
          pin.style.translate = `${(r.left - c.left - 11).toFixed(1)}px ${(r.top - c.top - 11).toFixed(1)}px`;
        });
        // Ondertitel naast het object van de huidige zin. De kant (rechts, links, eronder) wordt per zin
        // één keer gekozen; daarna volgt de kaart het object rustig (camera, zoom) zonder te springen.
        // Een object dat nog binnenkomt, wacht: de zin verschijnt als het object er is.
        // Zonder object staat de zin als ondertitel onderin het model.
        const d = (stageArea.current ?? diagram.current)?.getBoundingClientRect();
        const place = (el: HTMLElement | null, id: string | null, key: string, mem: { current: { key: string; x: number; y: number; side: "r" | "l" | "b" | "a" | "s" | "k" | "f"; moved?: number } | null }, avoid: string[] = [], relocate = false, column = false) => {
          if (!el || !d) return;
          const w = el.offsetWidth;
          const h = el.offsetHeight;
          const L = d.left - c.left;
          const kc = card.current?.getBoundingClientRect();
          const R = kc && kc.width > 1 && kc.left > d.left + 200 && window.matchMedia("(min-width: 64rem)").matches ? kc.left - c.left - 8 : d.right - c.left;
          const T = d.top - c.top;
          const B = d.bottom - c.top;
          let m = mem.current && mem.current.key === key ? mem.current : null;
          const g = id ? root.querySelector<SVGGElement>(`[data-scene] [data-object="${CSS.escape(id)}"]`) : null;
          // Het object met zijn naam eronder: de kaart mag ook het label niet bedekken.
          const r0 = id ? rectOf(id) : null;
          const lb = id ? root.querySelector<SVGGElement>(`[data-scene] [data-label-for="${CSS.escape(id)}"]`)?.getBoundingClientRect() : null;
          const r = r0 && lb && lb.width > 1 ? new DOMRect(Math.min(r0.left, lb.left), Math.min(r0.top, lb.top), Math.max(r0.right, lb.right) - Math.min(r0.left, lb.left), Math.max(r0.bottom, lb.bottom) - Math.min(r0.top, lb.top)) : r0;
          // Klaar = binnengekomen; een gedimd object (wachtend, dekking 0,3) telt ook.
          const ready = r && Number(g?.getAttribute("opacity") ?? "1") > 0.2;
          if (id && !ready && !m) {
            el.style.visibility = "hidden";
            return;
          }
          let tx: number;
          let ty: number;
          // Kant kiezen: rechts, links, eronder of erboven, de eerste die binnen het model valt en geen
          // ander object bedekt. Lukt dat nergens, dan de plek die het minst bedekt.
          // De vrije strook rechts naast het hele zichtbare model (tussen model en kaart): daar bedekt de
          // vertelkaart nooit een buur van haar object. Alleen als de kaart er helemaal in past.
          let modelRight = -Infinity;
          root.querySelectorAll<SVGGraphicsElement>("[data-scene] [data-object], [data-scene] [data-label-for], [data-scene] [data-connection-label]").forEach((o) => {
            const g0 = o.closest<SVGGElement>("[data-object]") ?? o;
            if (Number(g0.getAttribute("opacity") ?? "1") < 0.05) return;
            const b = o.getBoundingClientRect();
            if (b.width > 1) modelRight = Math.max(modelRight, b.right);
          });
          const stripX = modelRight - c.left + 28;
          const strip = Number.isFinite(modelRight) && stripX + w <= R - 8;
          // Geen vrije strook (smal podium) maar wel een kaart rechts: de vertelkaart mag dan bovenaan in de
          // kolom van de kaart staan, en de kaart schuift eronder. Eén leeskolom, en het model blijft vrij.
          const cardTop = walk ? 60 : 14;
          // De kolom begint waar de kaart van zichzelf begint (gemeten tegen haar eigen ouder).
          const op = card.current?.offsetParent?.getBoundingClientRect();
          // Niet over de kop van de stap (titel en ondertitel staan gecentreerd en kunnen tot in de kolom lopen).
          const headText = [...root.querySelectorAll<HTMLElement>("[data-walk-head] h2, [data-walk-head] p")].reduce((b, e) => {
            const q = e.getBoundingClientRect();
            return kc && q.right > kc.left && q.width > 1 ? Math.max(b, q.bottom) : b;
          }, -Infinity);
          const colTop = Math.max((op ? op.top - c.top : T) + cardTop, Number.isFinite(headText) ? headText - c.top + 10 : -Infinity);
          const colOk = column && !strip && !!kc && R < d.right - c.left - 1 && colTop + h + 12 + 100 + 84 <= B;
          const spot = (sd: "r" | "l" | "b" | "a" | "s" | "k", q: DOMRect) => {
            if (sd === "k") return [kc!.left - c.left, colTop] as const;
            const x = sd === "s" ? stripX : sd === "r" ? q.right - c.left + 14 : sd === "l" ? q.left - c.left - 14 - w : q.left - c.left + q.width / 2 - w / 2;
            const y = sd === "b" ? q.bottom - c.top + 10 : sd === "a" ? q.top - c.top - 10 - h : q.top - c.top + q.height / 2 - h / 2;
            return [x, y] as const;
          };
          // Kosten per kant: buiten het model is uitgesloten, daarna zo min mogelijk objecten bedekken
          // (het eigen object telt drie keer), en bij gelijke kosten de vaste volgorde r, l, b, a.
          const top = T + (walk ? 12 : 60);
          // Wat de kaart liever niet bedekt, één keer per plaatsing gemeten: de andere kaarten (vier keer),
          // andere objecten, ook die nog binnenkomen (twee keer), en de namen van objecten en verbindingen
          // (twee keer; een kaart over een label maakt het model onleesbaar).
          let measured: Array<{ r: DOMRect; w: number }> | null = null;
          const measure = () => {
            const obstacles: Array<{ r: DOMRect; w: number }> = [];
            root.querySelectorAll<HTMLElement>("[data-story-note], [data-walk-insight], [data-example-card], [data-exhibit], [data-stage-choice], [data-practice], [data-anchored-caption], [data-inspect]").forEach((o) => {
              if (o === el || o.style.visibility === "hidden") return;
              const b = o.getBoundingClientRect();
              if (b.width > 1) obstacles.push({ r: b, w: 4 });
            });
            root.querySelectorAll<SVGGElement>("[data-scene] [data-object]").forEach((o) => {
              if (o.dataset.object === id || (Number(o.getAttribute("opacity") ?? "1") < 0.05 && !avoid.includes(o.dataset.object ?? ""))) return;
              const b = o.getBoundingClientRect();
              if (b.width > 1) obstacles.push({ r: b, w: 2 });
            });
            root.querySelectorAll<SVGGraphicsElement>("[data-scene] [data-label-for], [data-scene] [data-connection-label]").forEach((o) => {
              if (o.getAttribute("data-label-for") === id) return;
              const b = o.getBoundingClientRect();
              if (b.width > 1 && Number(getComputedStyle(o).opacity) > 0.05) obstacles.push({ r: b, w: 2 });
            });
            return obstacles;
          };
          const costOf = (sd: "r" | "l" | "b" | "a" | "s" | "k", q: DOMRect, k: number) => {
            // De kolom bedekt niets, maar staat verder van het object: alleen als naast het object iets bedekt wordt.
            if (sd === "k") return 2500 + k;
            // Eerst langs de vrije as binnen het podium schuiven (zoals de echte plaatsing doet), dan pas oordelen.
            let [x, y] = spot(sd, q);
            if (sd === "b" || sd === "a") x = Math.max(L + 8, Math.min(x, R - w - 8));
            else y = Math.max(top, Math.min(y, B - h - 88));
            const out = x < L + 8 || x + w > R - 8 || y < top || y + h > B - 88;
            const ax = x + c.left;
            const ay = y + c.top;
            const area = (o: DOMRect) => Math.max(0, Math.min(ax + w, o.right) - Math.max(ax, o.left)) * Math.max(0, Math.min(ay + h, o.bottom) - Math.max(ay, o.top));
            let cover = 3 * area(q);
            measured ??= measure();
            for (const o of measured) cover += o.w * area(o.r);
            return (out ? 1e7 : 0) + cover + k;
          };
          const pick = (q: DOMRect): "r" | "l" | "b" | "a" | "s" | "k" => {
            let best: "r" | "l" | "b" | "a" | "s" | "k" = "b";
            let bestCost = Infinity;
            // De strook gaat voor zodra de plek naast het object iets bedekt (kosten boven de volgorde-toeslag).
            const sides: Array<"r" | "l" | "b" | "a" | "s" | "k"> = ["r", "l", "b", "a"];
            if (strip) sides.push("s");
            if (colOk) sides.push("k");
            sides.forEach((sd, k) => {
              const cost = costOf(sd, q, k);
              if (cost < bestCost) {
                bestCost = cost;
                best = sd;
              }
            });
            return best;
          };
          // De camera kan nog bewegen als de kant gekozen wordt: wordt de gekozen kant duidelijk slechter
          // dan een andere (bijvoorbeeld omdat de kaart over het object valt), dan wisselt hij één keer.
          if (m && relocate && id && r && ready && m.side !== "f" && (m.moved ?? 0) < 4) {
            const nowSide = m.side as "r" | "l" | "b" | "a" | "s" | "k";
            const better = pick(r);
            // Uit de kolom (of de strook) terug naast het object zodra daar niets meer bedekt wordt.
            const freeNow = (nowSide === "k" || nowSide === "s") && better !== "k" && better !== "s" && costOf(better, r, 0) < 400;
            if (better !== nowSide && (freeNow || costOf(nowSide, r, 0) > 2 * costOf(better, r, 0) + 4000)) {
              m.side = better;
              m.moved = (m.moved ?? 0) + 1;
            }
          }
          const side = m?.side ?? (!id ? "f" : pick(r!));
          if (side === "f" || !r || !ready) {
            if (side === "f") {
              tx = L + (R - L - w) / 2;
              ty = B - h - 116;
            } else {
              tx = m!.x;
              ty = m!.y;
            }
          } else if (side === "k" && colOk) {
            [tx, ty] = spot("k", r);
          } else {
            [tx, ty] = spot(side === "k" ? "b" : (side as "r" | "l" | "b" | "a" | "s"), r);
            ty = Math.max(T + (walk ? 12 : 60), Math.min(ty, B - h - 88));
            tx = Math.max(L + 8, Math.min(tx, R - w - 8));
          }
          // De kaart schuift onder de vertelkaart (of terug naar boven).
          if (column && card.current) {
            const inCol = side === "k" && colOk;
            const below = colTop + h + 12 - (op ? op.top - c.top : T);
            const top = inCol ? `${Math.round(below)}px` : "";
            if (card.current.style.top !== top) {
              card.current.style.top = top;
              card.current.style.maxHeight = inCol ? `calc(100% - ${Math.round(below) + 84}px)` : "";
            }
          }
          if (!m) m = { key, x: tx, y: ty, side };
          else {
            // Rustig meebewegen (feedback 29-11-2026: niet springen).
            m.x += (tx - m.x) * 0.16;
            m.y += (ty - m.y) * 0.16;
          }
          mem.current = m;
          el.style.transform = `translate(${m.x.toFixed(1)}px, ${m.y.toFixed(1)}px)`;
          const was = el.style.visibility === "visible";
          el.style.visibility = "visible";
          // Pas een beeld later "getoond": dan loopt de zachte entree (story-note) echt.
          if (was && !el.dataset.shown) el.dataset.shown = "1";
        };
        if (selected) place(inspector.current, selected, `${sceneStep}:${selected}`, inspPos, [], true);
        // Kijkwijzer (canvas zonder walkthrough): de zin van nu naast zijn object, niet linksboven.
        if (capNote.current && window.matchMedia("(min-width: 64rem)").matches) place(capNote.current, capTarget, `cap:${beatKey}:${beat}`, capPos, focusIds, true);
        // Vertelkaart van het leermoment: naast zijn object (laptop); op een telefoon onder het model.
        const lg = window.matchMedia("(min-width: 64rem)").matches;
        // Geen vertelkaart (meer) of telefoon: de kaart staat weer op haar eigen plek.
        if ((!note.current || !lg) && card.current?.style.top) {
          card.current.style.top = "";
          card.current.style.maxHeight = "";
        }
        if (note.current) {
          // Eén vaste plek (feedback 29-11-2026: de kaart sprong steeds): rechtsboven op het podium,
          // onder de kop, waar ook het werkstuk opent. Met een voorbeeldkaart erbij: naast het object.
          const sa = stageArea.current?.getBoundingClientRect();
          if (lg && sa && !showCard) {
            const nw = note.current.offsetWidth;
            const nh = note.current.offsetHeight;
            // Naast het model, niet tegen de rand (feedback 01-12-2026: "de blauwe kaart staat te ver van de visual").
            // De rechterkant van wat zichtbaar is, plus een kleine marge; nooit buiten het podium.
            let mRight = -Infinity;
            let mLeft = Infinity;
            let mTop = Infinity;
            let mBottom = -Infinity;
            // Wat de kaart niet mag bedekken: objecten (zwaar), hun labels en de lijnen ertussen (licht).
            const seen: Array<{ r: DOMRect; w: number }> = [];
            const target = marks[curBeat];
            // Objecten, hun labels en de lijnen ertussen: alles wat zichtbaar is.
            stageArea.current?.querySelectorAll<SVGGraphicsElement>("[data-object], [data-label-for], [data-link]").forEach((g) => {
              if (g.style.display === "none" || Number(g.getAttribute("opacity") ?? "1") < 0.05) return;
              if (g.closest("[data-object]") && !g.hasAttribute("data-object")) return;
              const r = g.getBoundingClientRect();
              if (!r.width) return;
              mRight = Math.max(mRight, r.right);
              mLeft = Math.min(mLeft, r.left);
              mTop = Math.min(mTop, r.top);
              mBottom = Math.max(mBottom, r.bottom);
              const obj = g.getAttribute("data-object");
              seen.push({ r, w: obj ? (obj === target ? 40 : 6) : g.hasAttribute("data-link") ? 0.5 : 1 });
            });
            const minX = sa.left + 18;
            const maxX = sa.right - nw - 18;
            const minY = sa.top + 12;
            const maxY = sa.bottom - nh - 96;
            const clampY = (v: number) => Math.max(minY, Math.min(maxY, v));
            let x = Number.isFinite(mRight) ? Math.max(minX, Math.min(maxX, mRight + 32)) : maxX;
            let y = Number.isFinite(mTop) ? clampY(mTop - 8) : minY;
            // Past de kaart niet rechts naast het model (bug 01-12-2026: op 1280 × 720 schoof de grens haar terug
            // over het model), kies dan de plek op het podium die het minst bedekt: nooit het object van dit moment.
            if (Number.isFinite(mRight) && mRight + 32 > maxX) {
              const cover = (px: number, py: number) => {
                let sum = 0;
                for (const o of seen) sum += o.w * Math.max(0, Math.min(px + nw, o.r.right) - Math.max(px, o.r.left)) * Math.max(0, Math.min(py + nh, o.r.bottom) - Math.max(py, o.r.top));
                return sum;
              };
              const xs: Array<[string, number]> = [["r", maxX], ["l", minX]];
              if (mLeft - 32 - nw >= minX) xs.push(["vl", mLeft - 32 - nw]);
              const ys: Array<[string, number]> = [["m", y], ["t", minY], ["b", Math.max(minY, maxY)]];
              if (mBottom + 24 <= maxY) ys.push(["o", mBottom + 24]);
              if (mTop - 24 - nh >= minY) ys.push(["a", mTop - 24 - nh]);
              const key = `${beatKey}:${curBeat}`;
              const spots = xs.flatMap(([kx, vx]) => ys.map(([ky, vy]) => ({ spot: `${kx}${ky}`, x: vx, y: vy, cost: cover(vx, vy) + (kx === "r" ? 0 : 50) + (ky === "m" ? 0 : 20) })));
              let best = spots[0];
              for (const sp of spots) if (sp.cost < best.cost) best = sp;
              // Rustig: de vorige plek van dit moment blijft staan tot een andere duidelijk minder bedekt.
              const prev = noteSpot.current?.key === key ? spots.find((sp) => sp.spot === noteSpot.current!.spot) : undefined;
              if (prev && prev.cost <= best.cost + 400) best = prev;
              noteSpot.current = { key, spot: best.spot };
              x = best.x;
              y = best.y;
            }
            note.current.style.transform = `translate(${(x - c.left).toFixed(1)}px, ${(y - c.top).toFixed(1)}px)`;
            if (note.current.style.visibility === "visible") note.current.dataset.shown = "1";
            note.current.style.visibility = "visible";
          } else if (lg) place(note.current, marks[curBeat] || null, `${beatKey}:${curBeat}`, notePos, focusIds, true, true);
          else {
            note.current.style.transform = "";
            if (note.current.style.visibility === "visible") note.current.dataset.shown = "1";
            note.current.style.visibility = "visible";
          }
        }
        // Een dun lijntje van de vertelkaart (of de kijkwijzerzin) naar haar object: tekst en beeld horen zichtbaar bij elkaar.
        const nl = noteLeader.current;
        const nd = noteDot.current;
        if (nl && nd) {
          const el = note.current ?? capNote.current;
          const id = note.current ? marks[curBeat] : capTarget;
          const nb = el && el.style.visibility !== "hidden" ? el.getBoundingClientRect() : null;
          const ob = id ? rectOf(id) : null;
          if (lg && nb && nb.width > 1 && ob && !holdRef.current && !selected) {
            const ncy = nb.top + nb.height / 2;
            const ocx = ob.left + ob.width / 2;
            const ocy = ob.top + ob.height / 2;
            let x1: number, y1: number, x2: number, y2: number;
            if (nb.left >= ob.right - 4 || nb.right <= ob.left + 4) {
              const right = nb.left >= ob.right - 4;
              x1 = right ? nb.left : nb.right;
              y1 = Math.min(Math.max(ocy, nb.top + 18), nb.bottom - 18);
              x2 = right ? ob.right + 4 : ob.left - 4;
              y2 = ocy;
            } else {
              const below = ncy > ocy;
              // Onder het object staat het label: het lijntje begint onder die naam, niet erdoorheen.
              const lab = below && id ? root.querySelector<SVGGElement>(`[data-scene] [data-label-for="${CSS.escape(id)}"]`)?.getBoundingClientRect() : null;
              const bottom = lab && lab.height > 1 && lab.top < ob.bottom + 40 ? Math.max(ob.bottom, lab.bottom) : ob.bottom;
              x1 = Math.min(Math.max(ocx, nb.left + 18), nb.right - 18);
              y1 = below ? nb.top : nb.bottom;
              x2 = ocx;
              y2 = below ? bottom + 4 : ob.top - 4;
            }
            const gap = Math.hypot(x2 - x1, y2 - y1);
            // Alleen een kort lijntje: een lange lijn dwars over het model maakt het beeld onrustig.
            if (gap > 6 && gap < 150) {
              nl.setAttribute("d", `M${(x1 - c.left).toFixed(1)} ${(y1 - c.top).toFixed(1)} L${(x2 - c.left).toFixed(1)} ${(y2 - c.top).toFixed(1)}`);
              nd.setAttribute("cx", (x2 - c.left).toFixed(1));
              nd.setAttribute("cy", (y2 - c.top).toFixed(1));
              nl.style.opacity = "1";
              nd.style.opacity = "1";
            } else {
              nl.style.opacity = "0";
              nd.style.opacity = "0";
            }
          } else {
            nl.style.opacity = "0";
            nd.style.opacity = "0";
          }
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [anchor, marks, showCard, sceneStep, focusIds, overview, beat, beatKey, allLines, reduced, selected, curBeat, paced, revealed, walk, capTarget]);

  const anchorDef = anchor ? scene.objects.find((o) => o.id === anchor) : null;

  const guideList = (
    <>
      <p className="flex items-center gap-2 text-[12.5px] text-fg-muted font-medium">
        Kijk mee
        {scene.model && <span data-model className="rounded-full px-2 py-0.5 text-[10px] bg-bg-muted">{scene.model}</span>}
      </p>
      <ol className="mt-1.5 space-y-1">
        {guide.map((g, i) => (
          <li key={g} className="flex items-start gap-2 text-[14px] leading-[1.4] text-fg">
            <span className={cn("mt-px grid size-[18px] shrink-0 place-items-center rounded-full text-[12.5px] font-medium", marks[i] ? "bg-bg-inverse text-fg-inverse" : "text-fg-muted bg-bg-muted")} aria-hidden>
              {i + 1}
            </span>
            {g}
          </li>
        ))}
      </ol>
    </>
  );
  const beats = !reduced && !allLines && guide.length > 0;
  // Canvas zonder walkthrough: de zin van nu staat bij zijn object (als hij er een heeft).
  const anchoredCaption = beats && !practice && !walk && Boolean(capTarget) && Boolean(guide[beat]);

  // De knop van het werkstuk in de bedieningsbalk (diagram en werkplek).
  const railWorkEl =
    // Het werkstuk is er vanaf de eerste versie: één knop opent of sluit het, op elk moment.
    !practice && workNow && !openingOn ? (
      <button
        type="button"
        onClick={() => setWorkOpen({ step: sceneStep, on: insightOpen ? !workInInsight : !workShow })}
        aria-pressed={workShow || workInInsight}
        title="Het bestand dat je in deze les stap voor stap opbouwt"
        className={cn("pointer-events-auto inline-flex h-8 shrink-0 items-center gap-1.5 rounded-[8px] px-2.5 text-[13px] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-edge pointer-coarse:h-11", workShow || workInInsight ? "bg-bg-inverse text-fg-inverse" : "bg-bg-elevated text-fg hover:bg-bg-muted")}
        data-work-toggle
      >
        <FileText className="size-3.5" aria-hidden />
        {workNoun.button}
      </button>
    ) : null;
  // Werkplek (Visual Storytelling 2.0): een stap met werkplekmomenten speelt op de werkplek, niet op het diagram.
  const wpOn = Boolean(wpStep && walk && !practice && !variant);

  return (
    <div ref={wrap} className="relative flex min-w-0 flex-col bg-stage max-lg:flex-none lg:mb-2 lg:min-h-0 lg:flex-1 lg:flex-row lg:overflow-hidden lg:rounded-[14px]" data-canvas>
      {dimCss && !wpOn && <style>{dimCss}</style>}

      {/* Het model, over de volle hoogte. Op een telefoon blijft het bovenin staan terwijl de kaart eronder scrolt. */}
      <div ref={diagram} className={cn("relative min-h-0 min-w-0 max-lg:shrink-0 max-lg:border-b max-lg:border-line lg:flex-1", walk ? (paced ? "flex flex-col max-lg:h-auto" : "flex flex-col max-lg:h-[min(76vh,40rem)]") : "max-lg:h-[min(58vh,32rem)]")}>
        {walk && !openingOn && !introOn && (
          /* Bovenaan het podium: waar je bent, wat je gaat zien, en (rustig) de zin van nu. */
          <header ref={walkHead} className={cn("relative z-10 shrink-0 px-5 pb-1 pt-4 lg:px-6", paced && "lg:text-center", paced && showCard && "lg:pr-[calc(min(26rem,40%)+40px)]")} data-walk-head>
            <div className={cn("flex items-center gap-3 pr-12", paced ? "justify-between lg:justify-center lg:pr-0" : "justify-between")}>
              {stepNav && paced ? (
                // Laptop: de stapnummers staan in de bedieningsbalk onderin (feedback 30-11-2026); hier alleen het
                // soort stap. Telefoon: de nummers blijven hier, de balk is daar te smal.
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="sr-only">
                    Stap {sceneStep + 1} van {scene.steps.length}
                    {badgeLabel ? ` · ${badgeLabel}` : ""}
                  </span>
                  <div className="min-w-0 lg:hidden">{stepNav}</div>
                  {badgeLabel && <span className="hidden shrink-0 text-[12.5px] font-medium text-fg-muted sm:inline" aria-hidden>{badgeLabel}</span>}
                </div>
              ) : (
                <p className="text-[12.5px] text-fg-muted font-medium">
                  Stap {sceneStep + 1} van {scene.steps.length}
                  {badgeLabel ? ` · ${badgeLabel}` : ""}
                </p>
              )}
              <span className={cn("flex items-center gap-2", paced && "lg:absolute lg:right-6 lg:top-4")}>
              {onReadMore && (
                <button type="button" onClick={onReadMore} className="hidden h-8 items-center rounded-full bg-bg-muted px-3 text-[12.5px] font-medium text-fg-muted hover:text-fg lg:inline-flex xl:hidden" data-read-more>
                  Volledige uitleg
                </button>
              )}
              </span>
            </div>
            <h2 className={cn("mt-1 max-w-[40rem] font-display font-semibold leading-[1.15] tracking-[-0.01em] text-fg", paced ? "text-[22px] lg:mx-auto lg:text-[24px]" : "text-[24px] lg:text-[26px]")}>{step.title}</h2>
            {(step.lead ?? step.goal) && <p className={cn("mt-1 max-w-[40rem] leading-[1.5]", paced ? "text-[15px] text-fg-muted lg:mx-auto" : "text-[15.5px] text-fg")}>{step.lead ?? step.goal}</p>}
            {beats && !paced && guide.length > 1 && !(scene.pace === "user" && variant) && (
              <div className="mt-2 flex max-w-[40rem] items-start gap-2">
                <span className="mt-px flex shrink-0 items-center gap-1" role="group" aria-label="Zinnen van de kijkwijzer">
                  {guide.map((g, i) => (
                    <button key={g} type="button" onClick={() => goBeat(i)} disabled={paced && i > curBeat} aria-label={paced ? `Moment ${i + 1} opnieuw: ${g}` : `Zin ${i + 1}: ${g}`} aria-current={i === curBeat ? "step" : undefined} className={cn("grid size-6 place-items-center rounded-full text-[12px] font-semibold tabular-nums transition-colors disabled:cursor-default", i === curBeat ? "bg-fg text-bg" : i < curBeat ? "bg-bg-muted text-fg hover:ring-1 hover:ring-inset hover:ring-line-strong" : "text-fg-muted enabled:hover:text-fg bg-bg-muted")}>
                      {i + 1}
                    </button>
                  ))}
                </span>
                {paced && <span className="mt-0.5 text-[13px] text-fg-muted">Moment {curBeat + 1} van {guide.length}</span>}
                {!paced && guide[beat] && (
                  <p key={`${beatKey}:${beat}`} className="canvas-caption text-[14px] leading-snug text-fg-muted" aria-live="polite" data-caption>
                    {guide[beat]}
                  </p>
                )}
              </div>
            )}
          </header>
        )}
        <div ref={walk ? stageArea : undefined} className={walk ? cn("relative min-h-0 flex-1", paced && "max-lg:h-[min(52vh,26rem)] max-lg:flex-none", openingOn && "max-lg:hidden") : "h-full"}>
        {wpOn ? (
          <WorkplaceStage
            scene={scene}
            step={sceneStep}
            onStepChange={onStepChange}
            advanceKey={advanceKey}
            beatJump={beatJump}
            onBeat={onBeat}
            onBeatWait={onBeatWait}
            onMoved={(i) => setWpMoved({ key: beatKey, i })}
            onSettled={onSettled}
            hold={hold || openingOn || introOn}
            replayKey={replayKey}
            reduced={reduced}
            reducedBeat={curBeat}
            noteRoom={!openingOn && (!revealed || showCard) ? 444 : 0}
            controls={!openingOn}
            railSteps={stepNav && paced ? stepNav : undefined}
            railWork={railWorkEl}
          />
        ) : (
          <SceneView
            scene={scene}
            step={sceneStep}
            onStepChange={onStepChange}
            variant={practice ? practiceVariant : variant}
            variantKey={practice ? `practice:${practiceKey}` : variantKey}
            fill
            frameless
            rail
            frameIds={practice ? stageFocus : workFocus ? workFocus : overview ? undefined : focusIds}
            maxZoom={scene.pace === "user" ? 3.2 : 2.2}
            hud={practice ? undefined : legend}
            selected={practice ? (ps?.target ?? null) : selected}
            marked={!practice && showCard && !workShow ? anchor : null}
            onSelect={practice ? ignoreSelect : onSelect}
            beats={paced ? (!reduced && (story?.length ?? 0) > 1 ? schedule : null) : !practice && !manual && !reduced && !allLines && guide.length > 1 ? schedule : null}
            pace={paced || (walk && scene.pace === "user") || (Boolean(practice) && scene.pace === "user") ? "user" : "auto"}
            advanceKey={advanceKey}
            beatJump={beatJump}
            onBeatWait={paced ? onBeatWait : undefined}
            hold={hold || openingOn || introOn}
            onUserPause={setUserPausedNow}
            onReducedChange={setReduced}
            controls={!openingOn}
            // De les op het podium: een vaste tekstruimte rechts, zodat de vertelkaart naast het model staat en het niet bedekt.
            cardRight={showCard || (paced && !openingOn)}
            noteRoom={paced && showCard && !openingOn && !revealed && !noteYields && story?.length ? 444 : 0}
            noteOnly={Boolean(paced && !showCard && !openingOn && !revealed && story?.length)}
            // Een controlevraag krijgt pas ruimte onderin als ze in beeld komt; tijdens de momenten staat het model gewoon in het midden (feedback 01-12-2026).
            reserveBottom={practice ? DOCK_RESERVE : walk && step.choice && (choiceOn || !paced) ? (choiceOn && choiceH ? choiceH + 116 + 20 : 420) : paced ? (revealed ? 228 : 60) : walk ? 150 : 0}
            railInset={scene.pace === "user" ? (showCard ? CARD_INSET : PACED_INSET) : undefined}
            onSettled={walk ? onSettled : undefined}
            replayKey={replayKey}
            subOverride={ps?.subs ?? null}
            quiet={Boolean(practice)}
            railExtra={
              // In het menu "Meer": het hele model (alleen als er iets buiten de focus valt; de frame-lus zet
              // hem aan of uit) en de openingsdia's per stap aan of uit. Niet tijdens het oefenen.
              !practice && (
                <>
                {paced && (
                  <button type="button" onClick={toggleIntros} aria-pressed={!introsOff} className="flex h-10 w-full items-center gap-2.5 rounded-[8px] px-3 text-left text-[14px] font-medium text-fg hover:bg-bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-edge" data-intro-toggle>
                    <FileText className="size-4" aria-hidden />
                    Openingsdia's
                    <span className="ml-auto text-fg-muted">{introsOff ? "uit" : "aan"}</span>
                  </button>
                )}
                <button
                  ref={miniBtn}
                  type="button"
                  onClick={() => setOverviewAt((o) => (o === sceneStep ? null : sceneStep))}
                  aria-pressed={overview}
                  aria-label={overview ? "Terug naar de stap" : "Hele diagram tonen"}
                  title={overview ? "Terug naar de stap" : "Hele diagram tonen"}
                  className="pointer-events-auto flex h-10 w-full items-center gap-2.5 rounded-[8px] px-3 text-left text-[14px] font-medium text-fg hover:bg-bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-edge"
                  data-minimap
                >
                  {overview ? <Target className="size-4" aria-hidden /> : <Maximize className="size-4" aria-hidden />}
                  {overview ? "Terug naar de stap" : "Hele diagram tonen"}
                </button>
                </>
              )
            }
            railSteps={stepNav && paced ? stepNav : undefined}
            railWork={railWorkEl}
            onBeat={onBeat}
            className="aspect-auto h-full sm:aspect-auto lg:min-h-0"
          />
        )}
        </div>
        {/* Kijkwijzer linksboven: de stand (puntjes) en de zin van nu. Het nummer staat bij het object;
            geen zwevende ondertitel over het model (walkthrough-audit 27-11-2026). */}
        <div className={cn("pointer-events-none absolute left-[14px] right-20 top-[14px] z-10 hidden flex-col items-start gap-2", !practice && !walk && "lg:flex")}>
          <div className="surface-raised pointer-events-auto max-w-[30rem] px-3 py-2" data-guide>
            {beats ? (
              <div className="flex items-center gap-2">
                <p className="text-[12.5px] text-fg-muted font-medium">Kijk mee</p>
                {scene.model && <span data-model className="rounded-full px-2 py-0.5 text-[12.5px] text-fg-muted font-medium bg-bg-muted">{scene.model}</span>}
                <span className="flex items-center gap-1" role="group" aria-label="Zinnen van de kijkwijzer">
                  {guide.map((g, i) => (
                    <button key={g} type="button" onClick={() => goBeat(i)} aria-label={`Zin ${i + 1}: ${g}`} aria-current={i === beat ? "step" : undefined} className={cn("grid size-6 place-items-center rounded-full text-[12.5px] transition-colors font-medium", i === beat ? "bg-bg-inverse text-fg-inverse" : i < beat ? "bg-bg-muted text-fg" : "text-fg-muted hover:text-fg bg-bg-muted")}>
                      {i + 1}
                    </button>
                  ))}
                </span>
                <button type="button" onClick={() => setAllLines(true)} className="inline-flex h-6 items-center gap-0.5 rounded-full px-1.5 text-[12px] text-fg-muted hover:text-fg" aria-label="Alle zinnen tonen">
                  <ChevronDown className="size-3.5" aria-hidden />
                </button>
              </div>
            ) : null}
            {beats && guide[beat] ? (
              anchoredCaption ? null : (
                <p key={`${beatKey}:${beat}`} className="canvas-caption mt-1.5 text-[14.5px] leading-snug text-fg" aria-live="polite" data-caption>
                  {guide[beat]}
                </p>
              )
            ) : (
              <div>
                {guideList}
                {!reduced && (
                  <button type="button" onClick={() => setAllLines(false)} className="mt-1.5 text-[12.5px] font-medium text-fg-muted underline underline-offset-4 hover:text-fg">
                    Eén zin tegelijk
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
        {/* Objectinspector naast het aangeklikte object. */}
        {selectedDef && (
          <div
            ref={inspector}
            tabIndex={-1}
            role="dialog"
            aria-modal="false"
            aria-label={`Over ${selectedDef.label ?? labelOf(selectedDef.kind)}`}
            // Popover op een donker vlak, net niet zwart (feedback 02-12-2026): los van het witte podium, zonder rand.
            className="absolute left-0 top-0 z-[14] w-[min(20rem,calc(100%-24px))] rounded-[16px] bg-popover p-4 text-popover-fg shadow-float outline-none focus-visible:ring-2 focus-visible:ring-mark"
            style={{ visibility: "hidden" }}
            data-inspect={selectedDef.id}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[12.5px] font-medium text-popover-muted">{FAMILY_LABEL[familyOf(selectedDef.kind)]}</p>
                <p className="mt-1 inline-block rounded-[5px] bg-mark px-1.5 py-0.5 font-display text-[17px] font-semibold leading-tight text-mark-fg">{selectedDef.label ?? labelOf(selectedDef.kind)}</p>
              </div>
              <button type="button" onClick={() => onSelect(null)} className="grid size-8 shrink-0 place-items-center rounded-[8px] bg-popover-fg/10 text-popover-fg hover:bg-popover-fg/20" aria-label="Sluiten (Esc)">
                <X className="size-4" aria-hidden />
              </button>
            </div>
            <p className="mt-2.5 text-[14.5px] leading-snug text-popover-fg">{selectedDef.about ?? selectedDef.sub ?? labelOf(selectedDef.kind)}</p>
            {step.roles?.[selectedDef.id] && (
              <p className="mt-2.5 rounded-[10px] bg-popover-fg/10 px-3 py-2 text-[13.5px] leading-snug text-popover-fg">
                <span className="text-[12.5px] font-medium text-popover-muted">In deze stap · </span>
                {step.roles[selectedDef.id]}
              </p>
            )}
            {selectedDef.example && (
              <p className="mt-2 text-[13px] leading-snug text-popover-muted">
                <span className="font-semibold text-popover-fg">Voorbeeld: </span>
                {selectedDef.example}
              </p>
            )}
            {(() => {
              const rel = scene.connections.filter((c) => c.from === selectedDef.id || c.to === selectedDef.id).slice(0, 3);
              if (!rel.length) return null;
              const nm = (id: string) => scene.objects.find((o) => o.id === id)?.label ?? id;
              return (
                <p className="mt-2 text-[13px] leading-snug text-popover-muted">
                  <span className="font-semibold text-popover-fg">Hangt samen met: </span>
                  {rel.map((c) => (c.from === selectedDef.id ? nm(c.to) : nm(c.from))).join(", ")}
                </p>
              );
            })()}
          </div>
        )}

        {/* Openingsdia van de stap: het probleem of de vraag, goed uitgelegd, vóór het model begint. */}
        {introOn && introText && (
          // Feedback 01-12-2026 (2): het model blijft zichtbaar achter een lichte laag, de dia staat hoger op het
          // podium. De lichte laag zegt "hier is nu de focus" zonder het model weg te nemen.
          <div className="z-[20] px-4 py-4 lg:absolute lg:inset-0 lg:flex lg:items-start lg:justify-center lg:bg-bg-elevated/40 lg:px-8 lg:pb-8 lg:pt-[clamp(16px,6vh,64px)]" data-step-intro>
            {/* Donker vlak zonder rand (feedback 01-12-2026): trekt de aandacht, goed leesbaar (contrast > 12:1). */}
            <div className="example-in group/intro relative max-h-full w-full max-w-[38rem] overflow-hidden rounded-[20px] bg-bg-inverse text-fg-inverse shadow-float">
              <div className="max-h-[calc(100dvh-220px)] overflow-y-auto p-6 lg:p-9">
                <p className="text-[13px] font-medium text-fg-inverse/75">
                  Stap {sceneStep + 1} van {scene.steps.length}
                  {badgeLabel ? ` · ${badgeLabel}` : ""}
                </p>
                <h2 ref={introTitle} tabIndex={-1} className="mt-1.5 font-display text-[26px] font-bold leading-[1.15] tracking-[-0.015em] text-fg-inverse outline-none lg:text-[30px]" data-step-intro-title>
                  {step.title}
                </h2>
                {/* Vet op het donkere vlak: licht AI-violet uit de stijlgids, anders valt wit-vet op zwart niet op. */}
                <div className="mt-4 space-y-3 text-[17px] leading-[1.6] text-fg-inverse [&_strong]:font-bold [&_strong]:text-accent-on-inverse">
                  {introText.map((para) => (
                    <p key={para}>
                      <Rich text={para} />
                    </p>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button type="button" onClick={closeIntro} className="inline-flex h-11 items-center gap-1.5 rounded-[10px] bg-tint-lavender px-5 text-[15px] font-semibold text-ink-lavender hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fg-inverse" data-step-intro-go>
                    Bekijk het in het diagram
                    <ArrowRight className="size-4" aria-hidden />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIntroPausedAt(introPaused ? null : sceneStep)}
                    aria-pressed={introPaused}
                    className="inline-flex h-11 items-center gap-1.5 rounded-[10px] px-3 text-[14px] font-medium text-fg-inverse/80 hover:text-fg-inverse focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fg-inverse"
                    data-step-intro-pause
                  >
                    {introPaused ? <Play className="size-4" aria-hidden /> : <Pause className="size-4" aria-hidden />}
                    {introPaused ? "Laat doorlopen" : "Pauzeer"}
                  </button>
                </div>
              </div>
              {/* Afloper (feedback 01-12-2026): de dia gaat na een ruime leestijd vanzelf naar het model. Stopt met
                  "Pauzeer" of zolang je met het toetsenbord in de dia werkt. */}
              <div className="absolute inset-x-0 bottom-0 h-1.5 bg-fg-inverse/15" aria-hidden>
                <div
                  key={`${scene.id}:${sceneStep}`}
                  className={cn(
                    "intro-timer h-full origin-left bg-accent-on-inverse",
                    // Alleen "Pauzeer" en toetsenbordfocus houden hem tegen (01-12-2026): de titel krijgt bij het openen
                    // de focus, en een muis die op de dia rust mag het doorlopen niet blokkeren.
                    (introPaused || introHold) && "[animation-play-state:paused]",
                    "group-has-[:focus-visible]/intro:[animation-play-state:paused]",
                  )}
                  style={{ animationDuration: `${introMs}ms` }}
                  onAnimationEnd={closeIntro}
                  data-step-intro-timer
                />
              </div>
              <p className="sr-only" aria-live="polite">
                {introPaused ? "De dia staat stil." : `De dia gaat na ongeveer ${Math.round(introMs / 1000)} seconden vanzelf naar het diagram.`}
              </p>
            </div>
          </div>
        )}

        {/* Opening van de les: rustig, zonder beweging; de cursist start de les zelf. */}
        {openingOn && opening && (
          <div className="z-[20] px-4 py-4 lg:absolute lg:inset-0 lg:grid lg:place-items-center lg:bg-scrim lg:p-8" data-lesson-opening>
            <div className="example-in max-h-full w-full max-w-[38rem] overflow-y-auto rounded-[22px] bg-bg-elevated p-6 shadow-modal lg:p-8">
              {lessonMeta && (
                <p className="text-[13px] font-medium text-fg-muted">
                  {lessonMeta.where} · ongeveer {lessonMeta.minutes} minuten · {scene.steps.length} stappen
                </p>
              )}
              <h2 tabIndex={-1} className="mt-1.5 font-display text-[28px] font-bold leading-[1.12] tracking-[-0.015em] text-fg outline-none lg:text-[32px]" data-opening-title>
                {scene.title}
              </h2>
              <p className="mt-2 text-[17px] leading-[1.5] text-fg">{opening.about}</p>
              {/* Onder elkaar, één kolom: dat leest rustiger dan een raster (feedback 29-11-2026). */}
              <dl className="mt-5 space-y-4 border-t border-line pt-4">
                {opening.why && (
                  <div>
                    <dt className="text-[13px] font-semibold text-fg-muted">Waarom nu</dt>
                    <dd className="mt-0.5 text-[15px] leading-snug text-fg">{opening.why}</dd>
                  </div>
                )}
                <div>
                  <dt className="text-[13px] font-semibold text-fg-muted">Wat je leert</dt>
                  <dd className="mt-0.5">
                    <ul className="space-y-0.5 text-[15px] leading-snug text-fg">
                      {opening.learn.map((l) => (
                        <li key={l} className="flex gap-2 before:mt-[0.55em] before:size-1.5 before:shrink-0 before:rounded-full before:bg-fg-subtle">{l}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
                {opening.doing && (
                  <div>
                    <dt className="text-[13px] font-semibold text-fg-muted">Wat je zelf doet</dt>
                    <dd className="mt-0.5 text-[15px] leading-snug text-fg">{opening.doing}</dd>
                  </div>
                )}
                {opening.takeaway && (
                  <div>
                    <dt className="text-[13px] font-semibold text-fg-muted">{scene.opening ? "Wat je meeneemt" : "Hierna"}</dt>
                    <dd className="mt-0.5 text-[15px] leading-snug text-fg">{opening.takeaway}</dd>
                  </div>
                )}
              </dl>
              <p className="mt-4 text-[13.5px] leading-snug text-fg-muted">Zo werkt het: elk moment gaat na de leestijd vanzelf verder. Wijs de kaart aan om stil te staan, of klik eerder op Verder. Met Nog eens zie je een moment opnieuw, en een klik op een object laat zien wat het is.</p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {resumeAt > 1 ? (
                  <>
                    <button type="button" onClick={() => startLesson(resumeAt - 1)} className="inline-flex h-10 items-center gap-1.5 rounded-[10px] bg-bg-inverse px-4 text-[14.5px] font-medium text-fg-inverse hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-edge pointer-coarse:h-11" data-opening-resume>
                      Ga verder bij stap {resumeAt}
                      <ArrowRight className="size-4" aria-hidden />
                    </button>
                    <button type="button" onClick={() => startLesson(0)} className={SECONDARY_BTN} data-opening-start>
                      Begin bij stap 1
                    </button>
                  </>
                ) : (
                  <button type="button" onClick={() => startLesson(0)} className="inline-flex h-10 items-center gap-1.5 rounded-[10px] bg-bg-inverse px-4 text-[14.5px] font-medium text-fg-inverse hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-edge pointer-coarse:h-11" data-opening-start>
                    Start de les
                    <ArrowRight className="size-4" aria-hidden />
                  </button>
                )}
                {introUnseen && introHref && (
                  <a href={introHref} className="ml-auto text-[14px] font-medium text-fg-muted underline underline-offset-4 hover:text-fg" data-opening-intro>
                    Eerst de introductie van de cursus (1 minuut)
                  </a>
                )}
              </div>
            </div>
          </div>
        )}

        {/* De zin van de kijkwijzer naast zijn object (laptop), met het nummer dat ook bij het object staat. */}
        {anchoredCaption && (
          <div ref={capNote} key={`cap:${beatKey}:${beat}`} className="pointer-events-none absolute left-0 top-0 z-[12] hidden max-w-[19rem] items-start gap-2 rounded-[12px] border border-line-strong bg-bg-elevated px-3 py-2.5 shadow-raised lg:flex" style={{ visibility: "hidden" }} data-anchored-caption>
            <span className="mt-px grid size-[20px] shrink-0 place-items-center rounded-full bg-bg-inverse text-[11.5px] font-semibold tabular-nums text-fg-inverse" aria-hidden>
              {beat + 1}
            </span>
            <p className="canvas-caption text-[15px] leading-snug text-fg" aria-live="polite" data-caption>
              {guide[beat]}
            </p>
          </div>
        )}

        {/* Vertelkaart: het leermoment van nu, naast zijn object. Blijft staan tot de leerling verder gaat. */}
        {paced && storyBeat && !revealed && !openingOn && !noteYields && (
          <div
            ref={note}
            key={`${beatKey}:${curBeat}`}
            className={cn(
              "z-[13] mx-4 mb-3 shrink-0 rounded-[16px] border border-fg/15 bg-note p-5 text-fg shadow-raised story-note transition-opacity duration-300 lg:absolute lg:left-0 lg:top-0 lg:m-0 motion-reduce:transition-none",
              showCard ? "lg:w-[min(26rem,calc(100%-32px))]" : "lg:w-[min(24rem,calc(100%-32px))]",
              (hold || selected) && "lg:pointer-events-none lg:opacity-0",
              // Eerst kijken, dan lezen (feedback 30-11-2026): de kaart komt pas als de beweging van dit moment klaar is.
              !noteReady && "pointer-events-none opacity-0",
            )}
            data-ready={noteReady ? "true" : "false"}
            onPointerEnter={() => setNoteHover(true)}
            onPointerLeave={() => setNoteHover(false)}
            onFocus={() => setNoteHover(true)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setNoteHover(false);
            }}
            style={{ visibility: "hidden" }}
            role="group"
            aria-label={`Moment ${curBeat + 1} van ${story!.length}`}
            data-story-note={curBeat}
          >
            <div className="flex items-center gap-2">
              {/* De stand van de momenten, in de kaart zelf: één plek om te lezen. Een eerder moment opnieuw kan. */}
              <span className="flex items-center gap-1" role="group" aria-label="Momenten in deze stap">
                {story!.map((b, i) => (
                  <button key={i} type="button" onClick={() => goBeat(i)} disabled={i > curBeat} aria-label={`Moment ${i + 1} opnieuw: ${b.say.replace(/\*\*/g, "")}`} aria-current={i === curBeat ? "step" : undefined} className={cn("h-1.5 rounded-full transition-all disabled:cursor-default", i === curBeat ? "w-6 bg-fg" : i < curBeat ? "w-3 bg-fg/45 hover:bg-fg/70" : "w-3 bg-fg/15")} />
                ))}
              </span>
              <span className="text-[13px] font-medium tabular-nums text-fg-muted">
                {curBeat + 1} van {story!.length}
              </span>
              {storyBeat.tag && <span className={cn("ml-auto rounded-full px-2.5 py-0.5 text-[12.5px] font-semibold", STORY_TAG[storyBeat.tag].cls)}>{STORY_TAG[storyBeat.tag].label}</span>}
            </div>
            <p className="canvas-caption mt-2.5 text-[18px] font-medium leading-[1.45] text-fg" aria-live="polite" data-caption>
              <Rich text={storyBeat.say} />
            </p>
            {storyBeat.lines && (
              <ul className="mt-3 space-y-1.5 rounded-[12px] bg-bg-elevated px-3.5 py-2.5">
                {storyBeat.lines.map((l) => (
                  <li key={l} className={cn("text-[16px] leading-snug text-fg", storyBeat.lines!.length > 1 && "flex gap-2 before:mt-[0.55em] before:size-1.5 before:shrink-0 before:rounded-full before:bg-fg-subtle")}>
                    <span>
                      <Rich text={l} />
                    </span>
                  </li>
                ))}
              </ul>
            )}
            {storyBeat.tag === "meting" && <p className="mt-2 text-[13px] text-fg-muted">Voorbeeldcijfers, verzonnen voor deze les.</p>}
            <div className="mt-3 flex items-center gap-2">
              {!reduced && (
                <button type="button" onClick={() => goBeat(curBeat)} className="inline-flex h-9 items-center gap-1.5 rounded-[9px] px-2 text-[13.5px] font-medium text-fg-muted hover:bg-fg/10 hover:text-fg pointer-coarse:h-11" data-story-replay>
                  <RotateCcw className="size-3.5" aria-hidden />
                  Nog eens
                </button>
              )}
              {/* Het voorbeeld van deze stap komt na de momenten; wie het nu al wil zien, opent het hier. */}
              {hasCard && !step.predict && (
                <button type="button" onClick={() => setCardAt(sceneStep)} className="inline-flex h-9 items-center gap-1.5 rounded-[9px] px-2 text-[13.5px] font-medium text-fg-muted hover:bg-fg/10 hover:text-fg pointer-coarse:h-11" data-story-example>
                  <PanelRightOpen className="size-3.5" aria-hidden />
                  Voorbeeld
                </button>
              )}
              <button
                type="button"
                onClick={onward}
                disabled={!canOnward}
                className="relative ml-auto inline-flex h-9 items-center gap-1.5 overflow-hidden rounded-[9px] bg-bg-inverse px-3.5 text-[14px] font-medium text-fg-inverse transition-opacity hover:opacity-90 disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-edge pointer-coarse:h-11"
                aria-label={canOnward ? (autoRun ? "Verder (gaat zo vanzelf verder)" : "Verder") : "Verder (de beweging is nog bezig)"}
                data-story-next
                data-auto={autoRun ? "run" : "stop"}
              >
                {/* Het klokje: hoe lang het nog duurt tot de les vanzelf verder gaat. */}
                {canOnward ? <ReadRing key={`${beatKey}:${curBeat}`} ms={noteMs} running={autoRun} onEnd={onward} /> : null}
                <span className="relative">Verder</span>
                <ArrowRight className="relative size-4" aria-hidden />
              </button>
            </div>
          </div>
        )}

        {/* Nummers bij de objecten; verschijnen na elkaar, in de volgorde van de kijkwijzer. */}
        <div key={`${sceneStep}:${variantKey}`} className={cn("pointer-events-none absolute inset-0 z-[5]", (practice || openingOn) && "hidden")} aria-hidden>
          {marks.map((id, i) => (
            <span
              key={`${i}:${id}`}
              ref={(el) => {
                pins.current[i] = el;
              }}
              className="canvas-pin absolute left-0 top-0 grid size-[22px] place-items-center rounded-full bg-bg-inverse text-[12.5px] text-fg-inverse shadow-raised font-medium"
              data-on={paced ? (i === curBeat && !revealed ? "now" : "off") : !beats ? "now" : i === beat ? "now" : i < beat ? "past" : "off"}
              style={{ visibility: "hidden" }}
            >
              {i + 1}
            </span>
          ))}
        </div>
      </div>

      {/* Walkthrough: het inzicht pas als de stap uitgespeeld is, met de volgende handeling erbij. */}
      {/* Afronden op het podium: één groot paneel over de hele hoogte, met de quiz voorop. */}
      {finaleOn && finale && <div className="pointer-events-none absolute inset-0 z-[21] hidden bg-scrim lg:block" aria-hidden data-scrim />}
      {finaleOn && finale && (
        // Breder en minder hoog (feedback 02-12-2026): de quiz staat links met de vragenlijst en rechts de vraag.
        <div className="z-[22] px-4 pb-4 lg:absolute lg:inset-x-0 lg:mx-auto lg:flex lg:w-[min(70rem,calc(100%-64px))] lg:items-center lg:p-0" style={{ top: 16, bottom: 16 }} data-stage-finale>
          <div className="example-in flex max-h-full w-full flex-col rounded-[22px] bg-bg-elevated shadow-modal lg:max-h-[min(46rem,100%)]" role="region" aria-labelledby="stage-finale-title">
            <div className="flex shrink-0 items-start justify-between gap-4 px-6 pb-3 pt-5 lg:px-7">
              <div>
                <p className="text-[13.5px] font-semibold text-ok-text">Afronden</p>
                <h2 id="stage-finale-title" ref={finaleTitle} tabIndex={-1} className="mt-1 font-display text-[26px] font-semibold leading-tight text-fg outline-none">
                  {scene.title}
                </h2>
              </div>
              <button type="button" onClick={onFinaleClose} className={SECONDARY_BTN} data-stage-finale-close>
                Terug naar de les
              </button>
            </div>
            <div className="scroll-thin min-h-0 flex-1 overflow-y-auto px-6 pb-6 lg:px-7 [&_[data-finale-body]]:mt-0">{finale}</div>
          </div>
        </div>
      )}

      {walk && done && revealed && !step.choice && !finaleOn && !(showCard || insightMin) && <div className="pointer-events-none absolute inset-0 z-[11] hidden bg-scrim lg:block" aria-hidden data-scrim />}
      {walk && done && revealed && !step.choice && !finaleOn && (
        // "Dit neem je mee" (feedback 01-12-2026): het belangrijkste moment van de stap. Groot en centraal in de vrije
        // ruimte, met een uitleg en, als er een werkstuk is, het stuk dat er in deze stap bijkwam.
        // Is het voorbeeld open (de leerling koos "Bekijk het voorbeeld"), dan wordt dit een smalle balk onderin.
        <div
          className={cn(
            "z-[12] px-4 pb-4 lg:absolute lg:p-0",
            showCard || insightMin ? cn("lg:bottom-[84px]", showCard ? "lg:left-6 lg:right-[calc(min(26rem,40%)+88px)]" : "lg:left-1/2 lg:w-[min(40rem,calc(100%-140px))] lg:-translate-x-1/2") : cn("lg:flex lg:items-center", workInInsight ? "lg:left-1/2 lg:w-[min(60rem,calc(100%-96px))] lg:-translate-x-1/2" : "lg:left-1/2 lg:w-[min(44rem,calc(100%-140px))] lg:-translate-x-1/2"),
          )}
          // Groot (feedback 01-12-2026, 2): de hele hoogte van het podium, boven de bedieningsbalk. De inhoud scrolt
          // binnen het paneel; de knoppen staan altijd onderin in beeld.
          style={showCard || insightMin ? undefined : { top: 12, bottom: 72 }}
          data-walk-insight
          data-insight-mode={showCard || insightMin ? "compact" : "full"}
        >
          <div className={cn("example-in flex max-h-full w-full flex-col rounded-[22px] bg-bg-elevated", showCard || insightMin ? "p-4 shadow-float" : "p-6 shadow-modal lg:p-7")} onPointerEnter={() => setNoteHover(true)} onPointerLeave={() => setNoteHover(false)}>
            <div className={cn("min-h-0 flex-1 overflow-y-auto", workInInsight && work && !showCard && !insightMin && "lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-7")}>
              <div>
                {takeaway && (
                  <>
                    <p className="text-[13.5px] font-semibold text-ok-text">Onthoud dit</p>
                    <p className={cn("mt-1.5 font-display font-semibold leading-[1.3] text-fg", showCard || insightMin ? "text-[17px]" : "text-[22px]")}>
                      <Rich text={takeaway} />
                    </p>
                  </>
                )}
                {step.takeawayNote && !showCard && !insightMin && (
                  <p className="mt-3 text-[16px] leading-[1.6] text-fg">
                    <Rich text={step.takeawayNote} />
                  </p>
                )}
              </div>
              {workInInsight && work && !showCard && !insightMin && (
                <div className="mt-5 lg:mt-0" data-work-card>
                  <p className="mb-2 text-[13px] font-semibold text-fg-muted">{workNoun.header}</p>
                  <WorkCard key={`work:${sceneStep}`} scene={scene} work={work} stepIndex={sceneStep} />
                </div>
              )}
            </div>
            <div className={cn("flex shrink-0 flex-wrap items-center gap-2", showCard || insightMin ? "mt-3" : "mt-5 pt-1")}>
              <button
                type="button"
                onClick={() => {
                  setRevealedAt(null);
                  setReplayKey((k) => k + 1);
                }}
                className={SECONDARY_BTN}
              >
                <RotateCcw className="size-3.5" aria-hidden />
                Speel de stap opnieuw af
              </button>
              {!showCard && (
                <button type="button" onClick={() => setInsightMinAt((v) => (v === sceneStep ? null : sceneStep))} aria-pressed={insightMin} className={SECONDARY_BTN} data-insight-toggle>
                  {insightMin ? "Toon wat je onthoudt" : "Bekijk het diagram"}
                </button>
              )}
              {hasCard && (
                <button type="button" onClick={() => setCardAt((c) => (c === sceneStep ? null : sceneStep))} aria-pressed={showCard} className={EXAMPLE_BTN} data-walk-example>
                  {showCard ? "Verberg het voorbeeld" : "Bekijk het voorbeeld"}
                </button>
              )}
              {sceneStep + 1 < scene.steps.length && (
                <button type="button" onClick={() => onStepChange(sceneStep + 1)} className="relative ml-auto overflow-hidden inline-flex h-9 items-center gap-1.5 rounded-[9px] bg-bg-inverse px-3.5 text-[14px] font-medium text-fg-inverse hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-edge pointer-coarse:h-11" data-walk-next data-auto={paced && !noteHover && !userPausedNow && !hold && !selected && !docHidden ? "run" : "stop"}>
                  {/* Ook hier vanzelf verder, na de leestijd van het inzicht; aanwijzen of pauze houdt het tegen. */}
                  {paced && <ReadRing key={`next:${sceneStep}`} ms={insightMs} running={!noteHover && !userPausedNow && !hold && !selected && !docHidden} onEnd={() => onStepChange(sceneStep + 1)} />}
                  <span className="relative">Volgende stap</span>
                  <ArrowRight className="relative size-4" aria-hidden />
                </button>
              )}
              {sceneStep + 1 >= scene.steps.length && onFinish && (
                <button type="button" onClick={onFinish} className="ml-auto inline-flex h-9 items-center gap-1.5 rounded-[9px] bg-bg-inverse px-3.5 text-[14px] font-medium text-fg-inverse hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-edge pointer-coarse:h-11" data-walk-finish>
                  Rond de les af
                  <ArrowRight className="size-4" aria-hidden />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Walkthrough: de controlevraag op het podium, met het gevolg van je keuze in het model. */}
      {walk && step.choice && everDone === sceneStep && revealed && onPick && (
        <div className={cn("z-[12] px-4 pb-4 lg:absolute lg:bottom-[116px] lg:p-0", showCard ? "lg:left-6 lg:right-[calc(min(26rem,40%)+88px)]" : "lg:left-1/2 lg:w-[min(42rem,calc(100%-140px))] lg:-translate-x-1/2")} data-stage-choice ref={choiceBox}>
          <div className="example-in rounded-[18px] border border-line-strong bg-bg-elevated p-5 shadow-raised">
            <p className="text-[13px] font-medium text-fg-muted">Controleer jezelf</p>
            {!story && step.body[0] && <p className="mt-1 text-[15px] leading-snug text-fg">{step.body[0]}</p>}
            <div data-choice>
            <p className="mt-2 text-[17px] font-semibold leading-snug text-fg">{step.choice.prompt}</p>
            <div className="mt-2 grid gap-2" role="group" aria-label={step.choice.prompt}>
              {step.choice.options.map((o) => {
                const on = o.id === picked;
                const tone = on ? (o.correct === false ? "bg-error-soft" : o.correct ? "bg-ok-soft" : "bg-tint-sky") : "bg-bg-muted hover:bg-line";
                return (
                  <button key={o.id} type="button" onClick={() => onPick(o.id)} aria-pressed={on} className={cn("flex min-h-11 items-start gap-3 rounded-[12px] px-3.5 py-2.5 text-left text-[16px] leading-snug text-fg transition-colors", tone)}>
                    <span className={cn("mt-0.5 grid size-4 shrink-0 place-items-center rounded-full border", on ? "border-edge" : "border-line-strong")} aria-hidden>
                      {on && (o.correct === false ? <X className="size-3" strokeWidth={3} /> : <Check className="size-3" strokeWidth={3} />)}
                    </span>
                    {o.label}
                  </button>
                );
              })}
            </div>
            </div>
            {(() => {
              const o = step.choice.options.find((x) => x.id === picked);
              if (!o) return null;
              return (
                <>
                  <div data-choice>
                    <p className="mt-3 text-[15.5px] leading-snug text-fg" role="status">
                      {o.correct === true && <span className="font-semibold text-ok-text">Klopt. </span>}
                      {o.correct === false && <span className="font-semibold text-error-text">Niet helemaal. </span>}
                      {o.note}
                    </p>
                  </div>
                  {sceneStep + 1 < scene.steps.length && (
                    <div className="mt-3 flex">
                      <button type="button" onClick={() => onStepChange(sceneStep + 1)} className="ml-auto inline-flex h-9 items-center gap-1.5 rounded-[9px] bg-bg-inverse px-3.5 text-[14px] font-medium text-fg-inverse hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-edge pointer-coarse:h-11" data-walk-next>
                        Volgende stap
                        <ArrowRight className="size-4" aria-hidden />
                      </button>
                    </div>
                  )}
                </>
              );
            })()}
          </div>
        </div>
      )}
      {walk && tourOn && !openingOn && scene.pace !== "user" && <ProductTour stage={wrap} target={anchor ?? stageFocus[0] ?? scene.objects[0]?.id ?? null} selected={selected} onDone={() => setTourOn(false)} />}

      {/* Oefenstap: opdracht en bouwstenen op het podium (laptop) of eronder (telefoon). */}
      {practice?.kind === "compose" && <PracticeCompose key={sceneStep} practice={practice} stage={wrap} onState={onPractice} lessonId={scene.id} stepId={step.id} next={practiceNext} />}
      {practice?.kind === "compare" && <PracticeCompare key={sceneStep} practice={practice} stage={wrap} onState={onPractice} lessonId={scene.id} stepId={step.id} next={practiceNext} />}
      {practice?.kind === "classify" && <PracticeClassify key={sceneStep} practice={practice} stage={wrap} onState={onPractice} lessonId={scene.id} stepId={step.id} next={practiceNext} />}
      {practice?.kind === "define" && <PracticeDefine key={sceneStep} practice={practice} stage={wrap} onState={onPractice} lessonId={scene.id} stepId={step.id} next={practiceNext} />}

      {/* Op een telefoon staat de kijkwijzer onder het model, zodat hij het niet bedekt. */}
      {!practice && !paced && !(walk && step.choice) && (
        <div className="border-b border-line bg-bg-elevated px-4 py-3 lg:hidden" data-guide-mobile>
          {guideList}
        </div>
      )}

      {/* Aanwijslijn tussen object en kaart. */}
      <svg className="pointer-events-none absolute inset-0 z-[6] hidden h-full w-full lg:block" aria-hidden>
        <path ref={leader} fill="none" stroke="var(--edge)" strokeWidth="1.2" strokeDasharray="3 3" style={{ opacity: 0, transition: "opacity .3s" }} />
        <path ref={noteLeader} fill="none" stroke="var(--edge)" strokeWidth="1.3" style={{ opacity: 0, transition: "opacity .25s" }} data-note-leader />
        <circle ref={noteDot} r="3" fill="var(--edge)" style={{ opacity: 0, transition: "opacity .25s" }} />
      </svg>

      {/* De kaart: het voorbeeld van deze stap, naast het model. */}
      {(hasCard || workShow) && showCard && (
        <aside
          ref={card}
          className={cn(
            // Laptop: een kaart op het podium, rechts (zoom zit in de balk onderin); het model blijft de achtergrond.
            "relative min-w-0 bg-panel lg:absolute lg:right-[18px] lg:z-[11]", walk ? (paced && headH ? "lg:max-h-[calc(100%-12px-72px)] lg:top-[12px]" : "lg:top-[60px] lg:max-h-[calc(100%-150px)]") : "lg:top-[14px] lg:max-h-[calc(100%-112px)]", "lg:w-[min(26rem,40%)] lg:overflow-y-auto lg:rounded-[18px] lg:bg-panel lg:shadow-float lg:transition-opacity lg:duration-200",
            hold && "lg:pointer-events-none lg:opacity-0",
            // Telefoon: tijdens het afronden geen voorbeeldblad over de quiz.
            finaleOn && "max-lg:hidden",
            // Telefoon: onderblad over de pagina, met drie standen.
            "max-lg:fixed max-lg:inset-x-0 max-lg:bottom-0 max-lg:z-[70] max-lg:rounded-t-[18px] max-lg:shadow-modal max-lg:transition-[height] max-lg:duration-300 motion-reduce:transition-none",
            sheet === "peek" ? "max-lg:h-[68px] max-lg:overflow-hidden" : sheet === "half" ? "max-lg:h-[40dvh] max-lg:overflow-y-auto" : "max-lg:h-[86dvh] max-lg:overflow-y-auto",
            !inView && "max-lg:hidden",
          )}
          data-exhibit={exhibit ?? undefined}
          data-example-card={workShow ? undefined : example ? example.kind : undefined}
          data-work-card={workShow ? "" : undefined}
          style={paced && headH ? ({ ["--card-top" as string]: `${headH + 8}px` } as React.CSSProperties) : undefined}
          data-sheet={sheet}
          aria-label={workShow ? workNoun.header : "Voorbeeld bij deze stap"}
        >
          {/* Greep: tikken wisselt de stand, vegen omhoog of omlaag ook. */}
          <button
            type="button"
            onClick={cycleSheet}
            onPointerDown={(e) => {
              drag.current = e.clientY;
            }}
            onPointerUp={(e) => {
              const start = drag.current;
              drag.current = null;
              if (start === null) return;
              const dy = e.clientY - start;
              if (Math.abs(dy) < 30) return;
              e.preventDefault();
              setSheet(dy < 0 ? (sheet === "peek" ? "half" : "full") : sheet === "full" ? "half" : "peek");
            }}
            aria-expanded={sheet !== "peek"}
            aria-label={sheet === "full" ? "Voorbeeld kleiner" : "Voorbeeld groter"}
            className="sticky top-0 z-20 flex w-full touch-none justify-center bg-panel pb-1 pt-2.5 lg:hidden"
          >
            <span className="h-1.5 w-12 rounded-full bg-line-strong" aria-hidden />
          </button>
          <div className="sticky top-0 z-10 flex items-center justify-between gap-3 bg-panel px-4 py-3 max-lg:top-[22px]">
            {/* De kop verwijst naar het object op het canvas, in dezelfde markeerkleur als het label daar (feedback 02-12-2026). */}
            <p className="flex min-w-0 items-center gap-1.5 text-[13.5px] font-semibold text-fg">
              {workShow ? (
                <span className="truncate">{workNoun.header}</span>
              ) : (
                <>
                  <span className="shrink-0">Voorbeeld{anchorDef ? " bij" : ""}</span>
                  {anchorDef && <span className="truncate rounded-[5px] bg-mark px-1.5 py-0.5 text-mark-fg">{anchorDef.label ?? labelOf(anchorDef.kind)}</span>}
                </>
              )}
            </p>
            {sheet !== "peek" && (
              <button type="button" onClick={() => setSheet("peek")} className="h-8 shrink-0 rounded-[8px] bg-bg-elevated px-2.5 text-[13px] text-fg-muted hover:text-fg lg:hidden">
                Inklappen
              </button>
            )}
            <button type="button" onClick={workShow ? () => setWorkOpen({ step: sceneStep, on: false }) : toggleCard} className="hidden h-8 shrink-0 items-center gap-1.5 rounded-[8px] bg-bg-elevated px-2 text-[13px] text-fg-muted hover:text-fg lg:inline-flex" aria-label={workShow ? "Sluiten, terug naar de les" : "Voorbeeld verbergen, diagram groter"}>
              <PanelRightClose className="size-4" aria-hidden />
              Verberg
            </button>
          </div>
          <div className="@container space-y-4 p-4">
            {workShow && work ? <WorkCard key={`work:${sceneStep}`} scene={scene} work={work} stepIndex={sceneStep} /> : null}
            {!workShow && step.predict && (
              <Predict
                key={sceneStep}
                predict={step.predict}
                picked={predicted[sceneStep] ?? null}
                onPick={(id) => setPredicted((p) => ({ ...p, [sceneStep]: id }))}
              />
            )}
            {!workShow && (!step.predict || predicted[sceneStep] !== undefined) && (exhibit ? <ExhibitSlot key={exhibit} id={exhibit} /> : example ? <ExampleCard key={`${sceneStep}:${example.title}`} example={example} /> : null)}
            {/* Deze kaart staat op de plek van de vertelkaart: één knop terug naar de les. */}
            {noteYields && !(step.predict && !workShow && cardAt !== sceneStep && predicted[sceneStep] === undefined) && (
              <button
                type="button"
                onClick={closePanel}
                className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-[10px] bg-bg-inverse px-4 text-[14px] font-medium text-fg-inverse hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-edge pointer-coarse:h-11"
                data-panel-back
              >
                Verder met de les
                <ArrowRight className="size-4" aria-hidden />
              </button>
            )}
          </div>
        </aside>
      )}
      {hasCard && !showCard && !walk && (
        <button type="button" onClick={toggleCard} className="absolute right-[18px] top-[14px] z-10 hidden h-9 items-center gap-1.5 rounded-[10px] border border-line-strong bg-bg-elevated px-3 text-[13px] font-medium text-fg hover:bg-bg-muted lg:inline-flex">
          <PanelRightOpen className="size-4" aria-hidden />
          Toon voorbeeld
        </button>
      )}
    </div>
  );
}

/**
 * Voorspel eerst (Nicky Case, "place your bets"): kies wat je verwacht, dan pas het voorbeeld.
 * Overslaan mag; dan zie je het voorbeeld meteen. De uitleg verschijnt pas na een keuze.
 */
function Predict({ predict, picked, onPick }: { predict: NonNullable<StepDef["predict"]>; picked: string | null; onPick: (id: string) => void }) {
  const done = picked !== null;
  const right = picked === predict.answer;
  return (
    <section className={cn("rounded-[12px] p-4", done ? (picked === "skip" ? "bg-bg-elevated" : right ? "bg-ok-soft" : "bg-warn-soft") : "bg-bg-elevated")} data-predict>
      <p className="text-[12.5px] text-fg-muted font-medium">Voorspel eerst</p>
      <h3 className="mt-1 font-display text-[17px] font-semibold leading-snug text-fg">{predict.prompt}</h3>
      <div className="mt-3 grid gap-1.5" role="group" aria-label={predict.prompt}>
        {predict.options.map((o) => {
          const on = picked === o.id;
          return (
            <button
              key={o.id}
              type="button"
              onClick={() => onPick(o.id)}
              aria-pressed={on}
              disabled={done}
              className={cn(
                "flex min-h-11 items-center gap-2.5 rounded-[10px] px-3 text-left text-[14.5px] leading-snug ring-1 ring-inset transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-edge disabled:cursor-default",
                // Gekozen: groen als het klopt (functionele kleur), oker als het anders uitpakt; nooit zwart (feedback 01-12-2026).
                on ? (o.id === predict.answer ? "bg-ok-text text-fg-inverse ring-ok-text" : "bg-bg-muted text-fg ring-2 ring-warn") : done && o.id === predict.answer ? "bg-bg-muted text-fg ring-2 ring-ok" : "bg-bg-muted text-fg ring-transparent enabled:hover:bg-[var(--control-hover)]",
              )}
            >
              {done && o.id === predict.answer && <Check className={cn("size-4 shrink-0", on ? "text-fg-inverse" : "text-ok-text")} aria-label="uitkomst" />}
              {o.label}
            </button>
          );
        })}
      </div>
      <div aria-live="polite">
        {done ? (
          <p className="mt-3 text-[14px] leading-snug text-fg">
            {picked !== "skip" && <strong>{right ? "Goed voorspeld. " : "Anders dan je dacht. "}</strong>}
            {predict.explain} Bekijk het voorbeeld hieronder.
          </p>
        ) : (
          <button type="button" onClick={() => onPick("skip")} className="mt-2 min-h-11 text-[13.5px] font-medium text-fg-muted underline underline-offset-4 hover:text-fg">
            Overslaan en meteen kijken
          </button>
        )}
      </div>
    </section>
  );
}
