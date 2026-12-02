"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Maximize2, Minimize2, Pause, Play, RotateCcw, Scan, ZoomIn, ZoomOut, MoreHorizontal, Gauge } from "lucide-react";
import { createPortal } from "react-dom";
import { Camera } from "./camera";
import { SceneRenderer } from "./renderer";
import { toDiagram } from "./diagram";
import { Clock, endState, evaluate, evaluateEvents, eventsDuration, extentOf, frameFor, initialState, stepDuration } from "./timeline";
import type { CameraState, SceneDef, SceneState, TimelineEvent } from "./types";
import { cn } from "@/lib/utils";

/**
 * Het podium.
 *
 * Speelt één stap van een scène af en laat zich van buiten besturen: de
 * les bepaalt welke stap, het podium bepaalt hoe die eruitziet. Per frame
 * wordt de toestand opnieuw uit de data berekend; de renderer werkt alleen
 * attributen bij. React komt in de frame-lus niet voor.
 *
 * Spelregels:
 *  - Een nieuwe stap annuleert alles van de vorige. Omdat de toestand een
 *    functie van (stap, tijd) is, bestaan er geen halfafgemaakte deeltjes.
 *  - prefers-reduced-motion: de eindtoestand staat er meteen; de camera
 *    springt in plaats van te glijden.
 *  - Tab op de achtergrond: de klok pauzeert en loopt door waar hij was.
 */
/** Met een gedokte balk en de kijkwijzer buiten het podium: alleen ruimte voor het modellabel bovenin. */
const DOCK_INSET = { top: 30, bottom: 8 };
/** Canvas: bovenin de kijkwijzer, onderin de smalle balk. */
const RAIL_INSET = { top: 84, bottom: 84 };
/**
 * Vertelkaart naast een breed model op een smalle laptop (bug 01-12-2026, 1280 × 720): bij de vaste
 * schaal van het canvas (0.9) past het model niet naast de kaart, en dan valt de kaart over objecten.
 * Alleen dan mag de camera verder uitzoomen, tot deze ondergrens (de schaal van een gewoon diagram).
 */
const NOTE_MIN_SCALE = 0.7;
/** Ruimte rechts voor alleen een vertelkaart: 24rem (smaller op een heel smal podium) plus rand en afstand tot het model. */
const noteReserve = (width: number) => Math.min(384, width - 32) + 40;
/** Canvas: het model op minstens deze schaal (grotere labels). */
const RAIL_MIN_SCALE = 0.9;
/** Tempi van de afspeelbalk, in de volgorde van de knop. */
const TEMPI = [1, 0.75, 0.5, 1.25];
const TEMPO_KEY = "ha-tempo";

export function SceneView({
  scene: source,
  step,
  onStepChange,
  autoplay = false,
  loop = false,
  controls = true,
  compact = false,
  fill = false,
  frameless = false,
  hud,
  dock = false,
  rail = false,
  frameIds,
  maxZoom = 1.35,
  selected = null,
  marked = null,
  onSelect,
  className,
  variant = null,
  variantKey = "",
  beats = null,
  onBeat,
  cardRight = false,
  noteRoom = 0,
  reserveBottom = 0,
  subOverride = null,
  quiet = false,
  railExtra,
  railWork,
  railSteps,
  onSettled,
  replayKey = 0,
  pace = "auto",
  advanceKey = 0,
  beatJump = null,
  onBeatWait,
  hold = false,
  railInset,
  onUserPause,
  onReducedChange,
  noteOnly = false,
}: {
  /** Canvas: rechts staat alleen de vertelkaart (24rem), geen voorbeeldkaart: minder vrije ruimte nodig. */
  noteOnly?: boolean;
  /** Meldt of het podium zonder beweging speelt (systeeminstelling of de knop "Minder beweging"). */
  onReducedChange?: (reduced: boolean) => void;
  /** Meldt of de leerling zelf op pauze drukte (dan gaat ook een automatisch "Verder" niet door). */
  onUserPause?: (paused: boolean) => void;
  /** Canvas: eigen marges boven en onder het model (de les op het podium heeft haar kop buiten het podium). */
  railInset?: { top: number; bottom: number };
  /** Even stilzetten van buitenaf (verdiepingsblad open): de klok pauzeert en loopt daarna verder. */
  hold?: boolean;
  scene: SceneDef;
  step: number;
  onStepChange?: (next: number) => void;
  /**
   * Regie van de kijkwijzer (canvasweergave): per zin het moment op de tijdlijn waarop hij begint
   * (null = zodra de vorige gelezen is) en hoe lang hij minstens leesbaar blijft (ms bij tempo 1).
   * De klok wacht op een zin die nog niet gelezen kan zijn: beweging en tekst lopen samen.
   */
  beats?: { at: Array<number | null>; hold: number[] } | null;
  /** Meldt de zin die nu aan de beurt is (0 bij elke nieuwe start). */
  onBeat?: (i: number) => void;
  /** Canvas: rechts ligt een kaart over het podium (laptop); de camera kadert het model links daarvan.
   *  De breedte volgt uit dezelfde maat als de kaart (min(26rem, 40%) plus marge), zodat de camera
   *  meteen goed kadert en niet na een meting nog eens verschuift. */
  cardRight?: boolean;
  /** Canvas: naast de kaart rechts ook een vrije strook van zoveel px voor de vertelkaart (alleen als het model dan breed genoeg blijft). */
  noteRoom?: number;
  /** Canvas: zoveel px onderin ligt een oefening over het podium; het model staat erboven. */
  reserveBottom?: number;
  /** Oefening: de keuze van de leerling als ondertitel onder een object. */
  subOverride?: Record<string, string> | null;
  /** Oefening: geen verbindingslabels (rust op het podium). */
  quiet?: boolean;
  /** Canvas: extra knop in dezelfde rij als de legenda (bijvoorbeeld "Hele model"), zodat ze nooit overlappen. */
  railExtra?: ReactNode;
  /** Canvas: de knop van het werkstuk, naast de legenda (ook op een telefoon). */
  railWork?: ReactNode;
  /** Canvas: de stapnummers van de les, in de bedieningsbalk (één bedieningsplek, feedback 30-11-2026). */
  railSteps?: ReactNode;
  /** Meldt of de stap uitgespeeld is (beweging en kijkwijzer klaar); voor een inzicht dat pas daarna verschijnt. */
  onSettled?: (settled: boolean, step: number) => void;
  /** Verandert deze waarde, dan speelt de stap opnieuw (knop "Bekijk opnieuw" buiten het podium). */
  replayKey?: number;
  /**
   * Tempo van de zinnen (masterrework 28-11-2026). "auto": de volgende zin komt na de leestijd.
   * "user": de klok wacht op elk rustpunt tot de leerling verder wil (`advanceKey`); niemand hoeft
   * de animatie bij te houden.
   */
  pace?: "auto" | "user";
  /** Bij `pace="user"`: verandert deze waarde, dan gaat de stap naar de volgende zin. */
  advanceKey?: number;
  /** Speel één zin opnieuw (of spring terug naar een eerdere zin); `n` maakt elk verzoek uniek. */
  beatJump?: { i: number; n: number } | null;
  /** Bij `pace="user"`: meldt of de huidige zin uitgespeeld is en op de leerling wacht. */
  onBeatWait?: (waiting: boolean) => void;
  /** Keuze-tijdlijn: speelt vanuit de eindtoestand van de stap. `variantKey` wisselt af. */
  variant?: TimelineEvent[] | null;
  variantKey?: string;
  /** Speelt na afloop van een stap automatisch de volgende; met `loop` opnieuw vanaf het begin. */
  autoplay?: boolean;
  loop?: boolean;
  controls?: boolean;
  compact?: boolean;
  /** Vult de hoogte van de ouder in plaats van een vaste verhouding (lespagina op één scherm). */
  fill?: boolean;
  /** Zonder eigen rand en achtergrond: het podium is dan de kolom zelf (bord 1h). */
  frameless?: boolean;
  /** Extra uitleg linksonder naast de toestandspil, bijvoorbeeld de legenda. */
  hud?: ReactNode;
  /** Bediening en toestand ónder het podium in plaats van eroverheen (podium met een kaart eronder). */
  dock?: boolean;
  /** Canvasweergave: smalle zwevende balk onderin, legenda achter een knop, kader vrij van kijkwijzer. */
  rail?: boolean;
  /** Kader op deze objecten in plaats van op alles wat zichtbaar is (canvasweergave: de focus van de stap). */
  frameIds?: string[];
  /** Grootste zoom; standaard 1,35. Een canvas dat op een paar blokken inzoomt, mag verder. */
  maxZoom?: number;
  /** Geselecteerd object (inktpil achter het label); een klik op een object of op de vloer meldt de wissel. */
  selected?: string | null;
  /** Gemarkeerd object zonder selectie (het object waar het open voorbeeld bij hoort): alleen de markeerkleur achter het label. */
  marked?: string | null;
  onSelect?: (id: string | null) => void;
  className?: string;
}) {
  // Het podium tekent als diagram; een scène buiten het register wordt hier rechtgezet (idempotent).
  const scene = useMemo(() => toDiagram(source), [source]);
  const wrapRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const renderer = useRef<SceneRenderer | null>(null);
  const pickRef = useRef<string | null>(null);
  const camera = useRef<Camera | null>(null);
  const clock = useRef(new Clock());
  const linkKey = useRef("");
  const base = useRef<SceneState>(initialState(scene));
  const reduced = useRef(false);
  /** Breed podium (≥ 600 px): de camera kadert alles wat zichtbaar is; smal: alleen de focus van de stap (bord 1h, responsive). */
  const wide = useRef(true);
  const stepRef = useRef(step);
  const holdUntil = useRef<number | null>(null);
  const autoplayRef = useRef(autoplay);
  const loopRef = useRef(loop);
  const onStepRef = useRef(onStepChange);
  const drag = useRef<{ x: number; y: number; moved: boolean; hit: string | null } | null>(null);
  const variantRef = useRef<TimelineEvent[] | null>(null);

  const [playing, setPlaying] = useState(true);
  // Canvas: het menu "Meer" in de balk (tempo, minder beweging, hele model, volledig scherm).
  const [menuOpen, setMenuOpen] = useState(false);
  const menuBox = useRef<HTMLDivElement>(null);
  const menuPop = useRef<HTMLDivElement>(null);
  const [menuAt, setMenuAt] = useState<{ right: number; bottom: number } | null>(null);
  useEffect(() => {
    if (!menuOpen) return;
    const btn = menuBox.current?.getBoundingClientRect();
    if (btn) setMenuAt({ right: Math.max(8, window.innerWidth - btn.right), bottom: window.innerHeight - btn.top + 12 });
    const close = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!menuBox.current?.contains(t) && !menuPop.current?.contains(t)) setMenuOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [menuOpen]);
  // Canvas: de bedieningsbalk komt in beeld zodra je beweegt, tikt of een toets gebruikt, en gaat na
  // een paar seconden rust weer weg (feedback 30-11-2026). Met de muis op de balk of de focus erin blijft hij staan,
  // zodat hij met muis, toetsenbord en schermlezer bruikbaar blijft (WCAG 1.4.13, 2.4.7).
  const [barShown, setBarShown] = useState(true);
  const legendRef = useRef(false);
  legendRef.current = menuOpen;
  const barTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const barHold = useRef(false);
  const hideBarSoon = useCallback((ms = 2600) => {
    if (barTimer.current) clearTimeout(barTimer.current);
    barTimer.current = setTimeout(() => {
      if (!barHold.current && !legendRef.current) setBarShown(false);
    }, ms);
  }, []);
  const wakeBar = useCallback(() => {
    if (!rail) return;
    setBarShown(true);
    hideBarSoon();
  }, [rail, hideBarSoon]);
  useEffect(() => {
    if (!rail || !controls) return;
    // Bij de start (en na de opening) even zichtbaar, zodat je ziet waar de bediening zit.
    setBarShown(true);
    hideBarSoon(4000);
    return () => {
      if (barTimer.current) clearTimeout(barTimer.current);
    };
  }, [rail, controls, hideBarSoon]);
  // Tempo: lezen en kijken gaan samen; wie langzamer leest, zet de beweging lager.
  const [rate, setRate] = useState(1);
  // De les op eigen tempo: de beweging loopt rustiger (pijlen, data die verstuurd wordt), zodat ze
  // gelijk opgaat met de kaart van het moment en niet al voorbij is (feedback 29-11-2026).
  // 30-11-2026: de bouwer zelf is rustiger en sequentieel geworden; de extra vertraging is daarom kleiner.
  const motion = pace === "user" ? 0.7 : 1;
  const cycleRate = () => {
    const next = TEMPI[(TEMPI.indexOf(rate) + 1) % TEMPI.length] ?? 1;
    clock.current.setRate(next * motion);
    setRate(next);
    try {
      localStorage.setItem(TEMPO_KEY, String(next));
    } catch {}
  };
  // Het gekozen tempo geldt voor elke les (voorkeur van de lezer, alleen in deze browser).
  useEffect(() => {
    let saved = 1;
    try {
      saved = Number(localStorage.getItem(TEMPO_KEY) ?? 1);
    } catch {}
    if (!TEMPI.includes(saved) || saved === 1) return;
    const t = window.setTimeout(() => {
      clock.current.setRate(saved * motion);
      setRate(saved);
    }, 0);
    return () => window.clearTimeout(t);
  }, [motion]);
  // Regie: welke zin nu staat, hoe lang hij al leesbaar is, en of de lezer zelf pauzeerde.
  const beatsRef = useRef(beats);
  const reserveRef = useRef(cardRight);
  const noteRoomRef = useRef(noteRoom);
  const reserveBRef = useRef(reserveBottom);
  const noteOnlyRef = useRef(noteOnly);
  const railInsetRef = useRef(railInset);
  const onUserPauseRef = useRef(onUserPause);
  const onReducedRef = useRef(onReducedChange);
  const onBeatRef = useRef(onBeat);
  const beat = useRef({ i: 0, shown: 0, last: 0 });
  const userPaused = useRef(false);
  // Tempo van de leerling: de volgende zin is aangevraagd; en of de zin nu wacht (alleen bij een wissel melden).
  const paceRef = useRef(pace);
  const advance = useRef(false);
  const waiting = useRef(false);
  const onBeatWaitRef = useRef(onBeatWait);
  const setWait = (w: boolean) => {
    if (waiting.current === w) return;
    waiting.current = w;
    onBeatWaitRef.current?.(w);
  };
  /** De stap die het laatst uitgespeeld is (voor onSettled). */
  const settledStep = useRef(-1);
  const beatsPending = () => !reduced.current && !userPaused.current && beat.current.i + 1 < (beatsRef.current?.hold.length ?? 0);
  const restartBeats = useCallback(() => {
    beat.current = { i: 0, shown: 0, last: performance.now() };
    userPaused.current = false;
    advance.current = false;
    if (waiting.current) {
      waiting.current = false;
      onBeatWaitRef.current?.(false);
    }
    onBeatRef.current?.(0);
  }, []);
  const [forceReduced, setForceReduced] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  /** De stap is tot het einde gespeeld (of staat meteen in zijn eindtoestand). */
  const [finished, setFinished] = useState(false);
  // Ingezoomd: dan zegt het podium dat je kunt slepen en biedt het "passend maken" aan.
  const [zoomed, setZoomed] = useState(false);
  const zoom = (factor: number) => {
    camera.current?.zoomBy(factor);
    setZoomed((camera.current?.userZoom ?? 1) > 1.01);
  };
  const fit = () => {
    camera.current?.resetUser();
    setZoomed(false);
  };

  const playingRef = useRef(true);

  // Props en state die de frame-lus nodig heeft, zonder de lus te herstarten.
  useEffect(() => {
    autoplayRef.current = autoplay;
    loopRef.current = loop;
    onStepRef.current = onStepChange;
    beatsRef.current = beats;
    reserveRef.current = cardRight;
    noteRoomRef.current = noteRoom;
    reserveBRef.current = reserveBottom;
    noteOnlyRef.current = noteOnly;
    railInsetRef.current = railInset;
    onUserPauseRef.current = onUserPause;
    onReducedRef.current = onReducedChange;
    onBeatRef.current = onBeat;
    paceRef.current = pace;
    onBeatWaitRef.current = onBeatWait;
    stepRef.current = step;
    playingRef.current = playing;
  });

  const duration = useMemo(() => stepDuration(scene.steps[step] ?? scene.steps[0]), [scene, step]);
  const current = scene.steps[Math.min(step, scene.steps.length - 1)];
  const selectable = Boolean(onSelect);

  // Opbouwen en afbreken.
  useEffect(() => {
    const svg = svgRef.current;
    // Met een gedokte balk meet de camera alleen het vlak van het diagram, niet de balk eronder.
    const wrap = (dock ? svg?.parentElement : wrapRef.current) as HTMLElement | null;
    if (!svg || !wrap) return;
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    renderer.current = new SceneRenderer(svg, scene, { selectable });
    // Een selectie of markering van vóór het (opnieuw) opbouwen meteen meenemen.
    renderer.current.setSelected(pickRef.current);
    mountedAt.current = performance.now();
    linkKey.current = "";
    const aspect = Math.max(wrap.clientWidth, 1) / Math.max(wrap.clientHeight, 1);
    const firstState = evaluate(scene, 0, initialState(scene), Number.POSITIVE_INFINITY);
    const firstVisible = Object.keys(firstState.objects).filter((id) => firstState.objects[id].opacity > 0.01);
    const first = (wrap.clientWidth >= 600 && firstVisible.length ? frameFor(scene, firstState, firstVisible, 1, rail ? RAIL_INSET : dock ? DOCK_INSET : undefined) : firstState.camera) ?? { cx: 0, cy: 0, w: 640 };
    camera.current = new Camera(first, aspect);

    camera.current.setLegibility(wrap.clientWidth, rail ? RAIL_MIN_SCALE : 0.7, maxZoom);
    wide.current = wrap.clientWidth >= 600;
    const ro = new ResizeObserver(() => {
      camera.current?.setAspect(Math.max(wrap.clientWidth, 1) / Math.max(wrap.clientHeight, 1));
      camera.current?.setLegibility(wrap.clientWidth, rail ? RAIL_MIN_SCALE : 0.7, maxZoom);
      wide.current = wrap.clientWidth >= 600;
    });
    ro.observe(wrap);

    const onVis = () => {
      if (document.hidden) clock.current.pause();
      else if (playingRef.current) clock.current.resume();
    };
    document.addEventListener("visibilitychange", onVis);

    // Eerste beeld meteen tekenen: in een verborgen tabblad komt er geen
    // animatieframe, en dan hoort het podium niet leeg te staan.
    renderer.current.render(evaluate(scene, 0, initialState(scene), 0));
    svg.setAttribute("viewBox", camera.current.update(performance.now()));

    let raf = 0;
    const frame = () => {
      const now = performance.now();
      const r = renderer.current;
      const cam = camera.current;
      if (r && cam) {
        const t = clock.current.elapsed();
        const idx = stepRef.current;
        const v = variantRef.current;
        let state = v ? evaluateEvents(scene, v, base.current, t) : evaluate(scene, idx, base.current, t);
        // Canvas: alleen de labels van lijnen die in deze stap (of keuze) iets doen.
        if (rail) {
          const key = `${idx}:${v ? "v" : ""}`;
          if (linkKey.current !== key) {
            linkKey.current = key;
            const events = [...(scene.steps[idx]?.timeline ?? []), ...(v ?? [])];
            r.labelLinks = new Set(events.filter((e) => e.action === "draw" || e.action === "travel").map((e) => e.target));
            r.badgeObjects = new Set(events.filter((e) => e.action === "state").map((e) => e.target));
          }
        }
        // Regie: de volgende zin begint pas als de huidige gelezen kan zijn. Valt hij op een moment in
        // de tijdlijn, dan wacht de klok daar (seek houdt de tijd vast zonder te pauzeren).
        const dur = v ? eventsDuration(v) : stepDuration(scene.steps[idx] ?? scene.steps[0]);
        const B = beatsRef.current;
        if (B && B.hold.length > 1 && !reduced.current) {
          const bt = beat.current;
          const dt = Math.min(Math.max(now - bt.last, 0), 100);
          bt.last = now;
          // Leestijd telt pas als de zin zelf aan de beurt is (zijn moment op de tijdlijn is bereikt).
          const from = B.at[bt.i];
          // Vangnet: staat de klok stil op het moment van de volgende zin, dan telt de leestijd ook.
          const pinnedAt = B.at[bt.i + 1];
          const reached = from === null || from === undefined || t >= from || (pinnedAt !== null && pinnedAt !== undefined && t >= pinnedAt);
          if (!userPaused.current && !document.hidden && reached) bt.shown += dt * clock.current.rate;
          const next = bt.i + 1;
          const byUser = paceRef.current === "user";
          if (next < B.hold.length) {
            const at = B.at[next];
            const due = at === null || at === undefined || t >= at;
            // Tempo van de leerling: de leestijd is geen deadline; de zin blijft staan tot "Verder".
            const ready = byUser ? advance.current : bt.shown >= (B.hold[bt.i] ?? 0);
            if (byUser) setWait(due && !ready);
            if (due && ready) {
              bt.i = next;
              bt.shown = 0;
              advance.current = false;
              if (byUser) setWait(false);
              onBeatRef.current?.(next);
              // Laatste zin na het einde van de beweging: nu is de stap echt uitgespeeld.
              if (next === B.hold.length - 1 && !clock.current.isRunning && t >= dur && !autoplayRef.current) setPlaying(false);
            } else if (due && at !== null && at !== undefined && clock.current.isRunning && t > at) {
              clock.current.seek(at);
              // Teken het rustpunt zelf, niet het frame erna: anders schemert het volgende object al door.
              state = v ? evaluateEvents(scene, v, base.current, at) : evaluate(scene, idx, base.current, at);
            }
          }
        }

        r.render(state);
        svg.setAttribute("viewBox", cam.update(now));

        if (clock.current.isRunning && t >= dur) {
          clock.current.pause();
          settledStep.current = idx;
          setFinished(true);
          if (autoplayRef.current) holdUntil.current = now + 1100;
          else if (!beatsPending()) setPlaying(false);
        }
        if (holdUntil.current !== null && now >= holdUntil.current) {
          holdUntil.current = null;
          const last = scene.steps.length - 1;
          if (idx < last) onStepRef.current?.(idx + 1);
          else if (loopRef.current) onStepRef.current?.(0);
          else setPlaying(false);
        }
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      renderer.current?.destroy();
      renderer.current = null;
    };
  }, [scene, selectable, dock, rail, maxZoom]);

  // frameIds als tekst: een nieuwe array met dezelfde ids is geen nieuw kader.
  const frameKey = (frameIds ?? []).join("|");
  /** Het kader voor een eindtoestand: op een breed podium alles wat zichtbaar is, anders de focus van de stap. */
  const targetCamera = useCallback(
    (state: SceneState) => {
      const inset = rail ? (railInsetRef.current ?? RAIL_INSET) : dock ? DOCK_INSET : undefined;
      // Een kaart rechts over het podium: verbreed het kader en schuif het model naar het vrije deel.
      const keepLeft = (f: CameraState | null) => {
        const el = wrapRef.current;
        if (!f || !el || !f.h) return f;
        // Alleen op een laptop liggen kaart en oefening over het podium; op een telefoon staan ze eronder.
        const lg = typeof window !== "undefined" && window.matchMedia("(min-width: 64rem)").matches;
        // Alleen een vertelkaart (24rem) houdt minder ruimte vrij dan een voorbeeldkaart (26rem): meer model.
        const noteOnly = noteOnlyRef.current;
        // Lage laptop (tot 820 px hoog): de oefening ligt dan rechts (practice-ui DOCK), dus ruimte rechts in plaats van onder.
        // Met alleen een vertelkaart ligt er rechts geen oefening: dan geldt de ruimte voor de kaart, ook op een lage laptop
        // (de 60 px onderin is dan alleen de balk, geen oefening).
        const short = lg && !noteOnly && window.matchMedia("(max-height: 820px)").matches && reserveBRef.current > 0;
        // De vertelkaart is 24rem breed (smaller alleen op een heel smal podium): houd die breedte vrij, plus de
        // marge tot de rand en de afstand tot het model, ook op een laptop van 1280 px.
        const cardPx = short ? Math.min(416, el.clientWidth * 0.44) + 64 + 16 : lg && reserveRef.current ? (noteOnly ? noteReserve(el.clientWidth) : Math.min(416, el.clientWidth * 0.4) + 64 + 16) : 0;
        // Een open kaart én een vertelkaart: ook ruimte voor de vertelkaart tussen model en kaart, zodat
        // de tekst niet over andere objecten valt. Alleen als er dan nog minstens 560 px model overblijft.
        const nr = noteRoomRef.current;
        const px = cardPx && nr && el.clientWidth - cardPx - nr >= 560 ? cardPx + nr : cardPx;
        const pb = lg && !short ? reserveBRef.current : 0;
        if (!px && !pb) return f;
        const frac = Math.min(px / Math.max(el.clientWidth, 1), 0.6);
        const fracB = Math.min(pb / Math.max(el.clientHeight, 1), 0.6);
        const aspect = Math.max(el.clientWidth, 1) / Math.max(el.clientHeight, 1);
        // Onderin ruimte: de hoogte groeit en het model schuift omhoog; rechts ruimte: idem in de breedte.
        const H = f.h / (1 - fracB);
        const W = Math.max(f.w / (1 - frac), H * aspect);
        const Hfit = Math.max(H, W / aspect);
        // De zichtbare breedte (ook als de hoogte het kader bepaalt): daarmee staat het model midden in het vrije deel.
        const Wfit = Hfit * aspect;
        let cx = f.cx + (frac * Wfit) / 2;
        let minScale: number | undefined;
        if (rail && noteOnly && lg && px > 0) {
          // Alleen een vertelkaart (bug 01-12-2026): past het model bij de vaste schaal niet naast de kaart, zoom dan
          // voor dit kader iets verder uit (niet verder dan NOTE_MIN_SCALE), zodat de kaart naast het model staat.
          const fit = el.clientWidth / (f.w / (1 - frac));
          if (fit < RAIL_MIN_SCALE) minScale = Math.max(NOTE_MIN_SCALE, fit);
          // Wat de camera echt laat zien. Is dat smaller dan het kader, dan houdt ze de linkerrand vast: zet het
          // model dan midden in het vrije deel daarvan, of tegen de linkerrand als het daar niet in past.
          const shown = Math.min(Wfit, el.clientWidth / (minScale ?? RAIL_MIN_SCALE));
          if (shown < Wfit) cx = f.cx - Math.max(shown * (1 - frac), f.w) / 2 + Wfit / 2;
        }
        return { cx, cy: f.cy + (fracB * Hfit) / 2, w: Wfit, h: Hfit, left: px > 0, minScale };
      };
      // Kaart en vertelkaart tegelijk: kader het hele zichtbare model, anders vullen de buren van de
      // focus de vrijgehouden strook en valt de tekst er alsnog overheen.
      const wrapEl = wrapRef.current;
      const roomy =
        !!wrapEl &&
        noteRoomRef.current > 0 &&
        reserveRef.current &&
        typeof window !== "undefined" &&
        window.matchMedia("(min-width: 64rem)").matches &&
        wrapEl.clientWidth - (Math.min(416, wrapEl.clientWidth * 0.4) + 80) - noteRoomRef.current >= 560;
      // Alleen een vertelkaart: valt een ander zichtbaar object (buiten de focus) in de strook van de kaart,
      // kader dan het hele zichtbare model, zoals hierboven (bug 01-12-2026: de kaart lag over een buurobject).
      const stray = (frame: CameraState | null, ids: string[]) => {
        const el = wrapRef.current;
        if (!frame || !el || !rail || !noteOnlyRef.current || !reserveRef.current || !window.matchMedia("(min-width: 64rem)").matches) return false;
        const cw = Math.max(el.clientWidth, 1);
        const aspect = cw / Math.max(el.clientHeight, 1);
        const fitW = Math.max(frame.w, (frame.h ?? 0) * aspect);
        const shown = Math.max(Math.min(fitW, cw / (frame.minScale ?? RAIL_MIN_SCALE)), cw / maxZoom);
        const left = frame.left && shown < fitW ? frame.cx - fitW / 2 : frame.cx - shown / 2;
        const stripLeft = left + (shown * (cw - noteReserve(cw))) / cw;
        const top = frame.cy - shown / aspect / 2;
        const bottom = frame.cy + shown / aspect / 2;
        return Object.keys(state.objects).some((id) => {
          if (ids.includes(id) || state.objects[id].opacity <= 0.01) return false;
          const b = extentOf(scene, state, [id]);
          return b.maxX > stripLeft && b.minX < left + shown && b.maxY > top && b.minY < bottom;
        });
      };
      let wider = false;
      if (frameKey && !roomy) {
        const ids = frameKey.split("|").filter((id) => (state.objects[id]?.opacity ?? 0) > 0.01);
        if (ids.length) {
          const framed = keepLeft(frameFor(scene, state, ids, rail && noteOnlyRef.current ? 0.7 : 1, inset));
          wider = stray(framed, ids);
          if (!wider) return framed;
        }
      }
      if (!wide.current && !roomy && !wider) return state.camera;
      const visible = Object.keys(state.objects).filter((id) => state.objects[id].opacity > 0.01);
      return visible.length ? keepLeft(frameFor(scene, state, visible, rail && noteOnlyRef.current ? 0.7 : 1, inset)) : state.camera;
    },
    [scene, dock, rail, frameKey, maxZoom],
  );

  // Het kader van de camera voor de stapwissel staat in een ref: een ander kader (inzoomen op het
  // werkstuk, "Hele model") mag de stap niet opnieuw laten beginnen.
  const targetCameraRef = useRef(targetCamera);
  // Vóór de stapwissel-effecten (volgorde van effecten), zodat die het actuele kader gebruiken.
  useEffect(() => {
    targetCameraRef.current = targetCamera;
  }, [targetCamera]);
  const frameSeen = useRef(frameKey);
  // De stap waarvoor de stapwissel al gekaderd heeft; bij een nieuwe stap kadert die zelf.
  const framedStep = useRef(-1);
  useEffect(() => {
    if (frameSeen.current === frameKey) return;
    frameSeen.current = frameKey;
    if (framedStep.current !== step) return;
    const cam = camera.current;
    if (!cam) return;
    const v = variantRef.current;
    const final = v ? evaluateEvents(scene, v, base.current, Number.POSITIVE_INFINITY) : evaluate(scene, stepRef.current, base.current, Number.POSITIVE_INFINITY);
    const target = targetCamera(final);
    if (target) cam.request(target, performance.now(), reduced.current ? 0 : 900);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [frameKey, scene, targetCamera]);

  // De kaart gaat open of dicht (of verandert van breedte): kader opnieuw, zonder de stap te herstarten.
  useEffect(() => {
    const cam = camera.current;
    if (!cam || !rail) return;
    const v = variantRef.current;
    const final = v ? evaluateEvents(scene, v, base.current, Number.POSITIVE_INFINITY) : evaluate(scene, step, base.current, Number.POSITIVE_INFINITY);
    const target = targetCamera(final);
    if (target) cam.request(target, performance.now(), reduced.current ? 0 : 450);
    // Alleen bij een andere ruimte voor de kaart; stap en keuze hebben hun eigen kader.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cardRight, noteRoom, reserveBottom, noteOnly]);

  // Het venster passeert de grens van een lage laptop (oefening rechts of onder): opnieuw kaderen.
  useEffect(() => {
    if (!rail || typeof window === "undefined") return;
    const mq = window.matchMedia("(max-height: 820px)");
    const onChange = () => {
      const cam = camera.current;
      if (!cam) return;
      const v = variantRef.current;
      const final = v ? evaluateEvents(scene, v, base.current, Number.POSITIVE_INFINITY) : evaluate(scene, stepRef.current, base.current, Number.POSITIVE_INFINITY);
      const target = targetCamera(final);
      if (target) cam.request(target, performance.now(), reduced.current ? 0 : 450);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [rail, scene, targetCamera]);

  // Het podium krijgt een andere maat (bijvoorbeeld de kop van de stap verschijnt erboven): opnieuw kaderen.
  // Anders rekent het kader met de oude verhouding, ziet de camera het als te hoog, en schuift het model
  // naar rechts onder de vertelkaart (bug 01-12-2026, 1280 × 720).
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!rail || !wrap || typeof ResizeObserver === "undefined") return;
    let size = { w: wrap.clientWidth, h: wrap.clientHeight };
    let timer = 0;
    const ro = new ResizeObserver(() => {
      const w = wrap.clientWidth;
      const h = wrap.clientHeight;
      if (Math.abs(w - size.w) < 8 && Math.abs(h - size.h) < 8) return;
      size = { w, h };
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        const cam = camera.current;
        if (!cam) return;
        const v = variantRef.current;
        const final = v ? evaluateEvents(scene, v, base.current, Number.POSITIVE_INFINITY) : evaluate(scene, stepRef.current, base.current, Number.POSITIVE_INFINITY);
        const target = targetCamera(final);
        if (target) cam.request(target, performance.now(), reduced.current ? 0 : 450);
      }, 120);
    });
    ro.observe(wrap);
    return () => {
      window.clearTimeout(timer);
      ro.disconnect();
    };
  }, [rail, scene, targetCamera]);

  // Oefening: keuzes als ondertitel, verbindingslabels uit.
  const subKey = subOverride ? JSON.stringify(subOverride) : "";
  useEffect(() => {
    const r = renderer.current;
    if (!r) return;
    r.subOverride = subKey ? new Map(Object.entries(JSON.parse(subKey) as Record<string, string>)) : null;
    r.hideLinkLabels = quiet;
  }, [subKey, quiet]);

  /** Moment van opbouwen: een stapwissel vlak daarna (deep link, hash) kadert meteen. */
  const mountedAt = useRef(0);
  // Nieuwe stap: basis herberekenen, camera aansturen, klok opnieuw starten.
  useEffect(() => {
    const cam = camera.current;
    if (!cam) return;
    variantRef.current = null;
    base.current = step === 0 ? initialState(scene) : endState(scene, step - 1);
    const final = evaluate(scene, step, base.current, Number.POSITIVE_INFINITY);
    final.camera = targetCameraRef.current(final);
    const focus = scene.steps[step]?.timeline.find((e) => e.action === "focus");
    const now = performance.now();
    holdUntil.current = null;

    if (reduced.current) {
      clock.current.start(Number.MAX_SAFE_INTEGER);
      clock.current.pause();
      if (final.camera) cam.jump(final.camera);
      settledStep.current = step;
      setPlaying(false);
      setFinished(true);
      return;
    }
    // De eerste keer (een les die midden in een stap opent): meteen goed kaderen, niet vanaf het
    // kader van stap 1 inzoomen. Daarna beweegt de camera mee met elke stapwissel.
    if (final.camera) {
      if (now - mountedAt.current < 600) cam.jump(final.camera);
      // Rustig naar het nieuwe kader: iets langer dan een gewone beweging.
      else cam.request(final.camera, now + (focus?.start ?? 0), Math.max(focus?.duration ?? 0, 950));
    }
    clock.current.rate = rate * motion;
    clock.current.start(0);
    restartBeats();
    setFinished(false);
    setPlaying(true);
    frameSeen.current = frameKey;
    framedStep.current = step;
    // `rate` hoort bij de klok, niet bij de stapwissel; het kader volgt via targetCameraRef.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scene, step]);

  useEffect(() => {
    clock.current.rate = rate * motion;
  }, [rate, motion]);

  useEffect(() => {
    pickRef.current = selected ?? marked;
    renderer.current?.setSelected(selected ?? marked);
  }, [selected, marked]);

  // Keuze gemaakt: speel het gevolg vanuit de eindtoestand van de stap.
  useEffect(() => {
    const cam = camera.current;
    if (!cam) return;
    if (!variant) {
      variantRef.current = null;
      return;
    }
    const stepEnd = evaluate(scene, step, step === 0 ? initialState(scene) : endState(scene, step - 1), Number.POSITIVE_INFINITY);
    base.current = stepEnd;
    variantRef.current = variant;
    const final = evaluateEvents(scene, variant, stepEnd, Number.POSITIVE_INFINITY);
    final.camera = targetCamera(final);
    const focus = variant.find((e) => e.action === "focus");
    holdUntil.current = null;
    if (reduced.current) {
      clock.current.start(Number.MAX_SAFE_INTEGER);
      clock.current.pause();
      if (final.camera) cam.jump(final.camera);
      setPlaying(false);
      setFinished(true);
      return;
    }
    if (final.camera) cam.request(final.camera, performance.now() + (focus?.start ?? 0), focus?.duration ?? 650);
    clock.current.start(0);
    restartBeats();
    setFinished(false);
    setPlaying(true);
  }, [scene, step, variant, variantKey, targetCamera, restartBeats]);

  const replay = useCallback(() => {
    const cam = camera.current;
    if (!cam) return;
    const v = variantRef.current;
    const final = v ? evaluateEvents(scene, v, base.current, Number.POSITIVE_INFINITY) : evaluate(scene, step, base.current, Number.POSITIVE_INFINITY);
    final.camera = targetCamera(final);
    const focus = (v ?? scene.steps[step]?.timeline ?? []).find((e) => e.action === "focus");
    holdUntil.current = null;
    // Minder beweging: opnieuw = meteen de eindtoestand, zonder beweging.
    if (reduced.current) {
      if (final.camera) cam.jump(final.camera);
      clock.current.start(Number.MAX_SAFE_INTEGER);
      clock.current.pause();
      settledStep.current = step;
      restartBeats();
      setPlaying(false);
      setFinished(true);
      return;
    }
    const start = base.current.camera ?? final.camera;
    if (start) cam.jump(start);
    if (final.camera) cam.request(final.camera, performance.now() + (focus?.start ?? 0), focus?.duration ?? 650);
    clock.current.start(0);
    restartBeats();
    setFinished(false);
    setPlaying(true);
  }, [scene, step, targetCamera, restartBeats]);

  const onSettledRef = useRef(onSettled);
  useEffect(() => {
    onSettledRef.current = onSettled;
  }, [onSettled]);
  // Uitgespeeld geldt voor de stap waarin het gebeurde (settledStep), zodat een nieuwe stap niet even "klaar" meldt.
  useEffect(() => {
    onSettledRef.current?.(finished && !playing && settledStep.current === step, step);
  }, [finished, playing, step]);
  // Tempo van de leerling: "Verder" vraagt de volgende zin aan; de frame-lus voert hem uit zodra
  // de huidige beweging klaar is.
  const firstAdvance = useRef(advanceKey);
  useEffect(() => {
    if (advanceKey === firstAdvance.current) return;
    firstAdvance.current = advanceKey;
    advance.current = true;
    if (!clock.current.isRunning && !reduced.current && clock.current.elapsed() < duration) {
      clock.current.resume();
      userPaused.current = false;
      setPlaying(true);
    }
  }, [advanceKey, duration]);
  // Eén zin opnieuw: terug naar het moment waarop hij begon, de eerdere zinnen blijven staan.
  const jumpN = useRef(beatJump?.n ?? 0);
  useEffect(() => {
    if (!beatJump || beatJump.n === jumpN.current) return;
    jumpN.current = beatJump.n;
    const B = beatsRef.current;
    if (!B || reduced.current) return;
    const i = Math.max(0, Math.min(beatJump.i, B.hold.length - 1));
    const from = i === 0 ? 0 : (B.at[i] ?? 0);
    beat.current = { i, shown: 0, last: performance.now() };
    advance.current = false;
    userPaused.current = false;
    setWait(false);
    onBeatRef.current?.(i);
    holdUntil.current = null;
    clock.current.start(from);
    setFinished(false);
    setPlaying(true);
    // setWait leest alleen refs.
  }, [beatJump]);
  // Van buitenaf stilzetten: alleen wat er liep, loopt daarna weer; de toestand blijft precies staan.
  const heldRunning = useRef(false);
  useEffect(() => {
    const c = clock.current;
    if (hold) {
      if (c.isRunning) {
        // Net begonnen (opening van de les): terug naar het allereerste beeld, niets schemert al door.
        if (c.elapsed() < 400) c.seek(0);
        c.pause();
        heldRunning.current = true;
      }
    } else if (heldRunning.current) {
      heldRunning.current = false;
      c.resume();
    }
  }, [hold]);
  const firstReplay = useRef(replayKey);
  useEffect(() => {
    if (replayKey === firstReplay.current) return;
    firstReplay.current = replayKey;
    replay();
  }, [replayKey, replay]);

  // Minder beweging op verzoek van de lezer: elke stap toont meteen zijn eindtoestand.
  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches || forceReduced;
    onReducedRef.current?.(reduced.current);
    if (forceReduced) replay();
  }, [forceReduced, replay]);

  const togglePlay = useCallback(() => {
    const c = clock.current;
    const zinnenOver = !reduced.current && beat.current.i + 1 < (beatsRef.current?.hold.length ?? 0);
    if (c.isRunning || (playingRef.current && zinnenOver)) {
      // Pauze: ook de kijkwijzer staat stil (ook na het einde van de beweging, zolang er zinnen volgen).
      c.pause();
      userPaused.current = true;
      setPlaying(false);
      onUserPauseRef.current?.(true);
    } else {
      if (c.elapsed() >= duration && !zinnenOver) {
        c.start(0);
        restartBeats();
      }
      c.resume();
      userPaused.current = false;
      setFinished(false);
      setPlaying(true);
      onUserPauseRef.current?.(false);
    }
  }, [duration, restartBeats]);

  const toggleFullscreen = useCallback(async () => {
    const el = wrapRef.current;
    if (!el) return;
    if (document.fullscreenElement) await document.exitFullscreen();
    else await el.requestFullscreen?.();
  }, []);

  useEffect(() => {
    const onFs = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    // Een object heeft de focus (Tab): Enter of spatie bekijkt het, zoals een klik.
    const obj = (e.target as Element | null)?.closest?.("[data-object]");
    if (obj && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      const id = obj.getAttribute("data-object");
      onSelect?.(id === selected ? null : id);
      return;
    }
    const k = e.key.toLowerCase();
    if (k === "r") {
      e.preventDefault();
      replay();
    } else if (k === " ") {
      e.preventDefault();
      togglePlay();
    } else if (k === "f") {
      e.preventDefault();
      void toggleFullscreen();
    } else if (k === "+" || k === "=") {
      zoom(1.2);
    } else if (k === "-") {
      zoom(1 / 1.2);
    } else if (k === "0") {
      fit();
    }
  }

  function onPointerDown(e: React.PointerEvent) {
    // Het object onder de aanwijzer nu onthouden: na setPointerCapture komt pointerup op het SVG-element zelf.
    const hit = (e.target as Element | null)?.closest?.("[data-object]")?.getAttribute("data-object") ?? null;
    drag.current = { x: e.clientX, y: e.clientY, moved: false, hit };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  }
  function onPointerMove(e: React.PointerEvent) {
    if (!drag.current || !camera.current || !wrapRef.current) return;
    const dx = e.clientX - drag.current.x;
    const dy = e.clientY - drag.current.y;
    if (Math.hypot(dx, dy) > 3) drag.current.moved = true;
    if (!drag.current.moved) return;
    camera.current.pan(dx, dy, wrapRef.current.clientWidth);
    drag.current = { x: e.clientX, y: e.clientY, moved: true, hit: drag.current.hit };
  }
  function onPointerUp() {
    const d = drag.current;
    drag.current = null;
    if (!d || d.moved || !onSelect) return;
    // Een klik (geen sleep): het object onder de aanwijzer, of niets.
    onSelect(d.hit === selected ? null : d.hit);
  }
  function onWheel(e: React.WheelEvent) {
    // Alleen met ctrl/cmd (of pinch): een gewone scroll hoort de pagina te scrollen.
    if (!(e.ctrlKey || e.metaKey)) return;
    e.preventDefault();
    zoom(e.deltaY < 0 ? 1.1 : 1 / 1.1);
  }

  const total = scene.steps.length;
  const goStep = (i: number) => onStepChange?.(Math.min(Math.max(i, 0), total - 1));
  // 38 px op het bord; op een aanraakscherm 44 px (WCAG 2.5.5), het icoon blijft even groot.
  // Canvas: een compacte balk (32 px, ruim boven de 24 px van WCAG 2.5.8); aanraken houdt 44 px.
  const iconBtn = cn("grid place-items-center rounded-[8px] text-fg transition-colors disabled:opacity-35 disabled:hover:bg-transparent pointer-coarse:size-11", rail ? "size-8 hover:bg-bg-elevated" : "size-[38px] hover:bg-bg-muted");
  const menuItem = "flex h-10 w-full items-center gap-2.5 rounded-[8px] px-3 text-left text-[14px] font-medium text-fg hover:bg-bg-muted";
  const zoomBtn = "grid size-[38px] place-items-center rounded-[8px] border border-line-strong bg-bg-elevated text-fg transition-colors hover:bg-bg-muted pointer-coarse:size-11";
  const status = forceReduced ? "Minder beweging" : playing ? "Speelt" : finished ? "Stap klaar" : "Pauze";

  const svgEl = (
      <svg
      ref={svgRef}
      // Met selecteerbare objecten is het podium een groep knoppen; anders één afbeelding.
      role={selectable ? "group" : "img"}
      aria-label={current?.alt ?? scene.title}
      className="block h-full w-full cursor-grab touch-none active:cursor-grabbing"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onWheel={onWheel}
    />
  );

  return (
    <div
      ref={wrapRef}
      data-scene={scene.id}
      data-step={step}
      data-playing={playing ? "true" : "false"}
      tabIndex={0}
      onKeyDown={(e) => {
        wakeBar();
        onKeyDown(e);
      }}
      onPointerMove={rail ? wakeBar : undefined}
      onPointerDown={rail ? wakeBar : undefined}
      onPointerLeave={rail ? () => hideBarSoon(900) : undefined}
      className={cn(
        "scene relative isolate select-none overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-edge",
        frameless ? "stage" : "stage rounded-[10px] border border-line",
        // Het podium heeft altijd een vaste hoogte: anders stuurt de viewBox (die per frame
        // verandert) de hoogte van de SVG en gaat de hele pagina meebewegen.
        dock ? "flex min-h-0 w-full flex-1 flex-col" : fill ? "aspect-[4/5] w-full sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[22rem]" : compact ? "aspect-[16/10]" : "aspect-[4/5] sm:aspect-[16/10] lg:aspect-[3/2]",
        fullscreen && "aspect-auto h-full w-full",
        className,
      )}
    >
      {dock ? <div className="relative min-h-0 flex-1">{svgEl}</div> : svgEl}
      <p className="sr-only" aria-live="polite">
        {current?.title}. {current?.alt}
      </p>

      {controls && (
        <>
          {/* Zoom, verticaal rechtsboven: 38 px, hoekradius 8, op de verhoogde laag. Op het canvas (laptop) zit zoom in de balk onderin. */}
          <div className={cn("absolute flex flex-col gap-1.5", frameless ? "right-[18px] top-[18px]" : "right-3 top-3", rail && "lg:hidden")}>
            <button type="button" onClick={() => zoom(1.2)} className={zoomBtn} aria-label="Inzoomen (+)">
              <ZoomIn className="size-[18px]" strokeWidth={1.8} aria-hidden />
            </button>
            <button type="button" onClick={() => zoom(1 / 1.2)} className={zoomBtn} aria-label="Uitzoomen (−)">
              <ZoomOut className="size-[18px]" strokeWidth={1.8} aria-hidden />
            </button>
            {zoomed && (
              <button type="button" onClick={fit} className={zoomBtn} aria-label="Passend maken (0)" title="Passend maken (0)">
                <Scan className="size-4" strokeWidth={1.8} aria-hidden />
              </button>
            )}
            <button type="button" onClick={() => void toggleFullscreen()} className={zoomBtn} aria-label={fullscreen ? "Volledig scherm sluiten (F)" : "Volledig scherm (F)"}>
              {fullscreen ? <Minimize2 className="size-4" strokeWidth={1.8} aria-hidden /> : <Maximize2 className="size-4" strokeWidth={1.8} aria-hidden />}
            </button>
          </div>

          {/* Toestand van het podium linksonder, boven de balk (bord 1h, podiumtoestanden). */}
          <div className={cn("pointer-events-none z-10 flex flex-wrap items-center gap-3", rail ? "absolute bottom-[70px] left-[18px]" : dock ? "relative shrink-0 px-[18px] pb-2" : frameless ? "absolute bottom-[90px] left-[18px]" : "absolute bottom-[4.25rem] left-3")}>
            <span
              data-status={status}
              className={cn(
                "inline-flex h-6 items-center gap-1.5 rounded-full px-2.5 text-[12.5px] font-medium",
                // Canvas: de afspeelknop zegt al of het speelt; de status blijft voor schermlezers.
                rail && "sr-only",
                status === "Stap klaar" ? "bg-ok-soft text-ok-text" : status === "Speelt" ? "bg-bg-inverse text-fg-inverse" : "bg-bg-elevated text-fg-muted ring-1 ring-inset ring-line",
              )}
            >
              {status === "Speelt" && <Play className="size-2.5 fill-current" aria-hidden />}
              {status === "Pauze" && <Pause className="size-2.5 fill-current" aria-hidden />}
              {status === "Stap klaar" && "✓ "}
              {status}
            </span>
            {zoomed && <span className="inline-flex h-6 items-center rounded-full bg-bg-elevated px-2.5 text-[12.5px] text-fg-muted ring-1 ring-inset ring-line font-medium">Sleep om te verschuiven</span>}
            {/* De legenda staat altijd linksonder bij het model (feedback 30-11-2026). */}
            {rail && hud ? <div className={cn("opacity-70 transition-opacity hover:opacity-100 max-lg:hidden", hold && "invisible")} data-stage-legend>{hud}</div> : hud}
          </div>

          {/* Zwevende bedieningsbalk onderin: vorige, afspelen, volgende, stappen, teller, tempo, opnieuw, minder beweging
              en (canvas) zoom. Eén bedieningsplek (feedback 30-11-2026): stappen en zoom staan niet meer los op het podium. */}
          <div
            data-stage-bar
            data-shown={rail ? (barShown ? "true" : "false") : undefined}
            onPointerEnter={rail ? () => { barHold.current = true; setBarShown(true); } : undefined}
            onPointerLeave={rail ? () => { barHold.current = false; hideBarSoon(); } : undefined}
            onFocus={rail ? () => { barHold.current = true; setBarShown(true); } : undefined}
            onBlur={rail ? (e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) { barHold.current = false; hideBarSoon(); } } : undefined}
            className={cn(
            "flex items-center",
            rail
              ? cn(
                  // Zonder rand: een grijs vlak op het witte podium, met een zachte schaduw. Verdwijnt met een korte fade.
                  "absolute inset-x-0 bottom-[14px] z-[12] mx-auto h-11 gap-1 rounded-[12px] bg-toolbar px-1.5 shadow-raised transition-[opacity,translate] duration-200 motion-reduce:transition-none focus-within:pointer-events-auto focus-within:translate-y-0 focus-within:opacity-100 pointer-coarse:h-[52px]",
                  !barShown && "pointer-events-none translate-y-1.5 opacity-0",
                  railSteps ? "w-[min(640px,calc(100%-36px))] lg:w-fit lg:max-w-[calc(100%-36px)]" : "w-[min(640px,calc(100%-36px))]",
                )
              : "surface-raised h-[60px] gap-3 rounded-[12px] p-2", !rail && (dock ? "relative mx-[18px] mb-[14px] shrink-0" : frameless ? "absolute inset-x-[18px] bottom-[18px]" : "absolute inset-x-3 bottom-3"),
            )}
          >
            <button type="button" onClick={() => goStep(step - 1)} disabled={step === 0} className={iconBtn} aria-label="Vorige stap">
              <ChevronLeft className="size-5" strokeWidth={1.8} aria-hidden />
            </button>
            <button
              type="button"
              onClick={togglePlay}
              className={cn("grid shrink-0 place-items-center rounded-full transition-colors pointer-coarse:size-11", rail ? "size-9" : "size-[42px]", pace === "user" ? (rail ? "bg-bg-elevated text-fg hover:ring-1 hover:ring-inset hover:ring-line-strong" : "bg-bg-muted text-fg ring-1 ring-inset ring-line hover:ring-line-strong") : "bg-bg-inverse text-fg-inverse hover:opacity-85")}
              aria-label={playing ? "Pauzeren (spatie)" : "Afspelen (spatie)"}
            >
              {playing ? <Pause className="size-[18px]" aria-hidden /> : <Play className="size-[18px] translate-x-px" aria-hidden />}
            </button>
            <button type="button" onClick={() => goStep(step + 1)} disabled={step >= total - 1} className={iconBtn} aria-label="Volgende stap">
              <ChevronRight className="size-5" strokeWidth={1.8} aria-hidden />
            </button>
            {/* De les op eigen tempo (laptop): de stapnummers zelf. Op een telefoon staan ze bovenaan het podium. */}
            {railSteps && <div className="mx-1.5 hidden min-w-0 flex-1 items-center justify-center lg:flex [&_[role=tab][aria-selected=false]]:bg-bg-elevated">{railSteps}</div>}
            {(
              <>
                <div className={cn("mx-1 flex min-w-0 flex-1 items-center gap-1.5 pointer-coarse:pointer-events-none", rail && pace === "user" && "invisible", railSteps && "lg:hidden")} aria-hidden>
                  {scene.steps.map((s, i) => (
                    <button key={s.id} type="button" tabIndex={-1} onClick={() => goStep(i)} title={s.title} className={cn("h-[3px] min-w-0 flex-1 rounded-full transition-colors", i <= step ? "bg-edge" : "bg-line-strong hover:bg-fg-subtle")} />
                  ))}
                </div>
                <span className={cn("shrink-0 text-[13px] tabular-nums text-fg-muted font-medium", railSteps && "max-sm:hidden lg:hidden")}>
                  {step + 1} / {total}
                </span>
              </>
            )}
            {!rail && (
              <>
                <button type="button" onClick={replay} className={iconBtn} aria-label="Stap opnieuw afspelen (R)" title="Opnieuw (R)">
                  <RotateCcw className="size-[18px]" strokeWidth={1.8} aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={() => setForceReduced((v) => !v)}
                  aria-pressed={forceReduced}
                  className={cn("hidden h-8 shrink-0 items-center rounded-[8px] border px-2.5 text-[12.5px] transition-colors sm:inline-flex font-medium", forceReduced ? "border-edge bg-bg-inverse text-fg-inverse" : "border-line-strong text-fg hover:bg-bg-muted")}
                  title="Minder beweging: toon elke stap meteen in de eindtoestand"
                >
                  Minder beweging {forceReduced ? "aan" : "uit"}
                </button>
              </>
            )}
            {rail && (
              <>
                <button type="button" onClick={replay} className={iconBtn} aria-label="Stap opnieuw afspelen (R)" title="Stap opnieuw afspelen (R)">
                  <RotateCcw className="size-[18px]" strokeWidth={1.8} aria-hidden />
                </button>
                {railWork}
                <div className="hidden shrink-0 items-center gap-0.5 lg:flex" role="group" aria-label="Zoom">
                  <button type="button" onClick={() => zoom(1 / 1.2)} className={iconBtn} aria-label="Uitzoomen (−)" title="Uitzoomen (−)">
                    <ZoomOut className="size-[18px]" strokeWidth={1.8} aria-hidden />
                  </button>
                  <button type="button" onClick={() => zoom(1.2)} className={iconBtn} aria-label="Inzoomen (+)" title="Inzoomen (+)">
                    <ZoomIn className="size-[18px]" strokeWidth={1.8} aria-hidden />
                  </button>
                  {zoomed && (
                    <button type="button" onClick={fit} className={iconBtn} aria-label="Passend maken (0)" title="Passend maken (0)">
                      <Scan className="size-4" strokeWidth={1.8} aria-hidden />
                    </button>
                  )}
                </div>
                {/* Wat je zelden nodig hebt, zit achter "Meer" (feedback 30-11-2026: minder om op te letten). */}
                <div ref={menuBox} className="relative shrink-0">
                  <button
                    type="button"
                    onClick={() => setMenuOpen((v) => !v)}
                    aria-expanded={menuOpen}
                    aria-controls={`${scene.id}-meer`}
                    aria-label="Meer opties"
                    title="Meer opties"
                    className={cn(iconBtn, menuOpen && "bg-bg-elevated")}
                  >
                    <MoreHorizontal className="size-[18px]" strokeWidth={1.8} aria-hidden />
                  </button>
                  {menuOpen && menuAt && createPortal(
                    <div
                      ref={menuPop}
                      id={`${scene.id}-meer`}
                      role="group"
                      aria-label="Meer opties"
                      // In een portaal: boven kaarten en panelen, die buiten het podium liggen.
                      className="fixed z-[80] w-64 space-y-0.5 rounded-[12px] bg-bg-elevated p-1.5 shadow-raised"
                      style={{ right: menuAt.right, bottom: menuAt.bottom }}
                      onKeyDown={(e) => {
                        if (e.key === "Escape") {
                          e.stopPropagation();
                          setMenuOpen(false);
                          menuBox.current?.querySelector("button")?.focus();
                        }
                      }}
                    >
                      <button type="button" onClick={cycleRate} className={menuItem} aria-label={`Tempo ${String(rate).replace(".", ",")} keer; klik om te wisselen`}>
                        <Gauge className="size-4" aria-hidden />
                        Tempo
                        <span className="ml-auto tabular-nums text-fg-muted">{String(rate).replace(".", ",")}×</span>
                      </button>
                      <button type="button" onClick={() => setForceReduced((v) => !v)} aria-pressed={forceReduced} className={menuItem} title="Toon elke stap meteen in de eindtoestand">
                        <Pause className="size-4" aria-hidden />
                        Minder beweging
                        <span className="ml-auto text-fg-muted">{forceReduced ? "aan" : "uit"}</span>
                      </button>
                      {railExtra}
                      <button type="button" onClick={() => void toggleFullscreen()} className={menuItem} aria-label={fullscreen ? "Volledig scherm sluiten (F)" : "Volledig scherm (F)"}>
                        {fullscreen ? <Minimize2 className="size-4" aria-hidden /> : <Maximize2 className="size-4" aria-hidden />}
                        {fullscreen ? "Volledig scherm sluiten" : "Volledig scherm"}
                      </button>
                    </div>,
                    document.body,
                  )}
                </div>
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
}
