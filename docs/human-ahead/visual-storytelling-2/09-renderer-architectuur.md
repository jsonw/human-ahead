# 09 Renderer-architectuur: SVG blijft, 3D erbij

Stand: 1 december 2026. Onderzoeker: `ha`. Uitgangspunt van de opdracht: de SVG-engine blijft de standaard. Vraag: als Human Ahead 3D toevoegt, native Three.js of React Three Fiber (R3F), en hoe ziet een gedeelde architectuur eruit die beide renderers bedient? Er zijn geen afhankelijkheden toegevoegd en er is geen code gewijzigd.

Labels: **Geverifieerd**, **Sterke aanwijzing**, **Hypothese/Afgeleid**, **Aanbevolen**, **Nog niet gevalideerd**.

## 1. Feiten over deze repo

| Onderwerp | Stand | Label |
|---|---|---|
| Framework | `next` 16.4.6, `react` en `react-dom` 19.2.8 (exact gepind), Tailwind 4, `motion` 12.43.0 | Geverifieerd (`package.json`, `node_modules`) |
| Three.js | `three` 0.187.0, `@types/three` 0.187.0; laatste versie in het register is ook 0.187.0 | Geverifieerd (`npm view three version`) |
| Huidig 3D-gebruik | één component: `src/lab/EmbeddingSpace3D.tsx`, imperatief (`WebGLRenderer`, `OrbitControls`, raycaster, `ResizeObserver`), kleuren uit CSS-tokens, autorotatie uit bij minder beweging | Geverifieerd |
| Laden | `next/dynamic(..., { ssr: false })` in een clientcomponent (`src/lab/EmbeddingSpace.tsx`); labs en exhibits zijn allemaal lazy (`src/components/content/labs.tsx`, `src/components/learn/exhibits.tsx`) | Geverifieerd |
| Grootte van de 3D-chunk | één chunk met `WebGLRenderer`: 575 kB, 140 kB gzip (three plus OrbitControls); laadt alleen in het lab | Geverifieerd (`.next/static/chunks`, productiebuild) |
| Next 16 en SSR | `ssr: false` werkt alleen vanuit een clientcomponent (`node_modules/next/dist/docs/01-app/02-guides/lazy-loading.md`) | Geverifieerd |
| SVG-engine | tijdlijn als zuivere functie `evaluate(scene, stap, basis, t)` → `SceneState`; `SceneRenderer` met `render(state)`, `setSelected(id)`, `destroy()`; camera als viewBox (`Camera`); `SceneView` stuurt de klok aan | Geverifieerd (`src/engine/timeline.ts`, `renderer.ts`, `camera.ts`, `SceneView.tsx`) |
| Tests | `tests/unit/engine.test.ts` rekent stappen deterministisch door; Playwright e2e met axe en visuele baselines | Geverifieerd |

### React Three Fiber en React 19

| Pakket | Laatste versie | Peer dependencies | Label |
|---|---|---|---|
| `@react-three/fiber` | 9.8.2 (dist-tag `latest`; v10 alleen als alpha en canary) | `react >=19 <19.4`, `react-dom >=19 <19.4`, `three >=0.156` | Geverifieerd (`npm view`, 1-12-2026) |
| `@react-three/drei` | 10.7.9 | `react ^19`, `three >=0.159`, `@react-three/fiber ^9` | Geverifieerd |
| `@react-three/test-renderer` | 9.1.1 | `react ^19`, `@react-three/fiber >=9` | Geverifieerd |

Conclusie: R3F 9 werkt met React 19.2.8 en three 0.187. De bovengrens `<19.4` betekent dat een React-update naar 19.4 moet wachten op een R3F-release (R3F levert zijn eigen reconciler mee). R3F 9 hangt verder af van onder meer `zustand`, `its-fine`, `suspend-react`, `scheduler` en `react-use-measure` (**Geverifieerd**, `npm view @react-three/fiber@9.8.2 dependencies`). Hoeveel kB dat bovenop three toevoegt, is hier niet gemeten (**Nog niet gevalideerd**).

### Wat de referenties doen

Backcountry 101 draait één WebGL-canvas met three.js r186 (het canvas draagt `data-engine="three.js r186"`, **Geverifieerd**). De bundels zijn Vite-chunks (`index`, `app`, `three`, `world`) met een kleine opstart van 10 kB; in de gedownloade bundels staan geen React-kenmerken (**Sterke aanwijzing**). Algo Lab is een SVG-app, ook zonder React-kenmerken (**Sterke aanwijzing**). Dat bewijst dat native Three.js en SVG dit soort lessen dragen; het is geen argument voor of tegen R3F in een React-codebase.

## 2. Vergelijking voor déze repo

| Criterium | Native Three.js | React Three Fiber |
|---|---|---|
| React 19 / Next 16 | geen koppeling met React-versies; mount in een clientcomponent via `useEffect`, zoals `EmbeddingSpace3D` nu | werkt (peer `>=19 <19.4`); React-minor-updates worden afhankelijk van R3F |
| Bundel | alleen `three` en losse `examples/jsm`-modules; bestaande chunk 140 kB gzip | three plus R3F-runtime en de afhankelijkheden hierboven; met drei snel meer. Niet gemeten |
| SSR | client-only via `dynamic(..., { ssr: false })`; al in gebruik | idem; `<Canvas>` is client-only. Geen verschil |
| Eigen tijdlijn | past direct: dezelfde `evaluate()` levert per frame een `SceneState`, een adapter zet die op meshes. Precies wat `SceneRenderer` voor SVG doet | de tijdlijn moet per frame buiten React om in `useFrame` op refs worden gezet, anders rendert React 60 keer per seconde. R3F wordt dan vooral een mount-laag |
| Eigen camera | eigen camera-rig die het kader per stap uit dezelfde stapdata haalt, met dezelfde easing en duur als `Camera` | R3F en drei hebben eigen camera-conventies (standaardcamera, `CameraControls`); die naast de eigen regie houden is dubbel werk |
| Interactie | raycaster en eigen events, zoals nu in `EmbeddingSpace3D` | pointer-events per mesh als JSX-props; prettig bij veel losse klikbare objecten |
| Testbaarheid | `Object3D`, `Mesh` en `Scene` bestaan zonder WebGL; de adapter (state → scènegraaf) is in vitest in `node` te testen. Beeld via Playwright | `@react-three/test-renderer` als extra pakket; de tijdlijn blijft hoe dan ook apart getest |
| Toegankelijkheid | canvas is voor hulpmiddelen ondoorzichtig; toegankelijkheid komt uit een DOM-laag (zie 3.7) | idem; een a11y-pakket bestaat (`@react-three/a11y` 3.0.0), maar lost het principe niet op |
| Onderhoud | één afhankelijkheid die er al is; stijl gelijk aan `renderer.ts` en `EmbeddingSpace3D.tsx` (imperatief, klasse met `render(state)`) | meer pakketten en een extra versieketen (three ↔ fiber ↔ react ↔ drei); declaratieve stijl die afwijkt van de rest van de engine |
| Snelheid van bouwen | meer handwerk voor resize, dispose, events | sneller prototypen; drei biedt veel kant-en-klare helpers |

## 3. Aanbeveling

**Aanbevolen: native Three.js, achter dezelfde rendererinterface als de SVG-engine.**

Onderbouwing:

1. **De engine is al zo gebouwd.** De tijdlijn is een zuivere functie en `SceneRenderer` is een dunne imperatieve laag met `render(state)`. Een `ThreeRenderer` met dezelfde vorm hergebruikt tijdlijn, klok, beats, tempo, keuzes en oefeningen zonder wijziging. R3F zou om diezelfde reden grotendeels omzeild worden (`useFrame` plus refs), en voegt dan vooral afhankelijkheden toe.
2. **Geen nieuwe versieketen.** `three` staat er al; R3F koppelt React-updates aan zijn eigen releases (`<19.4`).
3. **Bewezen patroon in de repo.** `EmbeddingSpace3D` laat zien hoe lazy laden, tokens, minder beweging en opruimen al werken.
4. **Testbaar zonder browser.** De adapter van `SceneState` naar de scènegraaf is in `node` te testen; de tijdlijntests blijven gelden voor beide renderers.

Wanneer R3F opnieuw bekijken: als een 3D-lestype veel React-UI ín de 3D-ruimte nodig heeft (formulieren of kaarten die aan meshes vastzitten en mee bewegen), of als er meerdere 3D-lessen per maand bijkomen en de bouwsnelheid de doorslag geeft. Dan eerst meten wat R3F aan bundel toevoegt (**Nog niet gevalideerd**).

## 4. Gedeelde architectuur

Eén lesdefinitie, één tijdlijn, twee renderers. Alles boven de renderer is renderer-onafhankelijk en blijft data.

```
LessonDef ──► SceneDef (objecten, zones, verbindingen, werkstukken)
   │               │
   │               └─► compile()  →  StepDef[] met beats en TimelineEvent[]   (buildScene, bestaat)
   │
   ├─ leerdoelen (objective, outcomes, goal per stap)                         (bestaat)
   ├─ interactie (predict, choice, practice)                                   (bestaat)
   └─ renderer: "svg-diagram" | "svg-iso" | "three"                            (nieuw)

Klok (Clock) ─► evaluate(scene, stap, basis, t) ─► SceneState ─► StageRenderer.render(state)
                                                        │              ├─ SvgRenderer   (SceneRenderer, bestaat)
                                                        │              └─ ThreeRenderer (nieuw, lazy)
                                                        └─► DomOverlay (labels, vertelkaart, focusbare objectlijst, live-regio)

InteractionStore (stap, beat, pauze, keuzes, oefenantwoorden) ─► events ─► voortgang (lokaal + server)
```

### 4.1 Scènedefinitie (Aanbevolen)

Bovenop het huidige schema, zonder bestaande scènes te breken:

| Veld | Doel |
|---|---|
| `renderer` op scèneniveau | standaard `"svg-diagram"`; `"svg-iso"` voor situatiescènes; `"three"` alleen waar diepte informatie is |
| `zones` | benoemde gebieden met betekenis ("klant", "kanaal", "backoffice", "buiten het bedrijf"); objecten krijgen `zone` in plaats van een vrije plek. De lay-outbouwer plaatst binnen de zone en mag een object niet uit zijn zone schuiven |
| `artifact` op een object | het werkstuk dat het object draagt (mail, ticket, factuur): titel en regels, zichtbaar óp het object in plaats van alleen in de kaart |
| nieuwe tijdlijnacties | `carry` (een artefact verplaatst zich van object A naar B, met zijn inhoud), `write` (regels verschijnen in een artefact), `mark` (een regel of woord licht op). `move` bestaat al maar wordt nergens gebruikt |

### 4.2 Leerdoelen en beats

Ongewijzigd: `objective`, `outcomes`, `goal`, `story` met `say`, `at`, `lines`, `tag`, `t`. Twee regels erbij (**Aanbevolen**): het eerste moment van een stap heeft altijd een object (`at`), en een beat heeft een minimale beweging die iets aan een object verandert (niet alleen oplichten), behalve in samenvattingen.

### 4.3 Tijdlijn

`evaluate()` blijft de enige bron van toestand. `SceneState` krijgt per object optioneel `artifact: { at: string; lines: number; marked: number[] }` en per object `zone`. Beide renderers lezen dezelfde toestand. De leestijd (`readTime`) rekent met alle woorden van een moment (`say` en `lines`) en zonder plafond van 6 s (zie 06, vraag 8).

### 4.4 Camera

Eén regie, twee uitvoeringen. De stap levert een kader als lijst object-id's plus marge (`frameFor`, bestaat). De SVG-renderer zet dat om in een viewBox (`Camera`, bestaat); de Three-renderer in een positie en doel voor een orthografische of perspectiefcamera, met dezelfde duur (900 ms) en easing. Vrij draaien alleen waar het lestype dat vraagt, en de regie neemt bij een nieuwe stap het kader weer over, zoals nu.

### 4.5 Interactiestatus

Een serialiseerbare store los van de renderer: `{ step, beat, paused, tempo, predict, choice, practice: { [stepId]: antwoorden } }`. De speler stuurt events (`beat_started`, `beat_replayed`, `predict_answered`, `choice_made`, `practice_result`, `step_completed`). Nu staan stap, tempo en oefenkeuzes verspreid in `localStorage` (`CanvasStage.tsx`, `SceneView.tsx`).

### 4.6 Feedback

Bestaat en blijft: keuze-opties en oefeningen met een eigen tijdlijn en toon (`ok`, `warn`, `weak`), deterministisch terug naar de basistoestand van de stap. In de nieuwe vorm schrijft feedback ook in het artefact (bijvoorbeeld de gekozen zin verschijnt in het concept van de klantmail).

### 4.7 Voortgang

Nu bewaart het LMS alleen `lesson_progress.completed_at` en één tekstveld in `exercise_submissions` (`supabase/migrations/0001_schema.sql`). **Aanbevolen** (niet uitgevoerd): een tabel voor stapvoortgang of lesevents per gebruiker en les (`step_id`, `beat`, `event`, `payload jsonb`, `created_at`) met dezelfde RLS-regel "own", zodat zichtbaar wordt waar leerlingen afhaken en welke keuzes ze maken. Oefentekst blijft lokaal tenzij de leerling hem bewaart (zoals nu bij de probleemkaart).

### 4.8 Toegankelijkheid (voor beide renderers)

| Eis | SVG | Three |
|---|---|---|
| Tekstalternatief per stap (`alt`) en live-regio voor het moment | bestaat | zelfde bron, op de container |
| Objecten bereikbaar met toetsenbord | objecten zijn knoppen in de SVG | een DOM-overlay met een knop per zichtbaar object, gepositioneerd met de projectie van de camera; Enter selecteert, zoals nu |
| Labels | SVG-tekst | DOM-labels in de overlay (scherp, vertaalbaar, zoombaar), niet in een canvastextuur |
| Minder beweging | eindtoestand direct | eindtoestand direct, geen autorotatie (zoals `EmbeddingSpace3D`) |
| Geen WebGL of zwak toestel | n.v.t. | terugval op de SVG-weergave van dezelfde scène (`svg-iso`), met melding |

### 4.9 Prestaties en laden (Aanbevolen)

- De Three-renderer is een eigen lazy chunk die alleen laadt als `scene.renderer === "three"`, via `dynamic(..., { ssr: false })` in een clientcomponent.
- Budget: hoogstens circa 200 kB gzip extra voor een 3D-les inclusief modellen; modellen als eenvoudige geometrie uit de bestaande bibliotheek (box, cilinder, bol) of kleine glTF-bestanden; `devicePixelRatio` hoogstens 2 (zoals nu).
- Rendert alleen bij verandering (klok loopt, camera beweegt, interactie), niet continu.

### 4.10 Testen

| Laag | Test |
|---|---|
| Tijdlijn, beats, zones, nieuwe acties | vitest in `node`, deterministisch (bestaand patroon in `engine.test.ts`) |
| Three-adapter | vitest in `node`: na `render(state)` staan meshes op de juiste plek, zichtbaarheid en kleur volgen de toestand; geen WebGL nodig |
| Beeld | Playwright met een vaste tijd (springen naar het einde van een stap), screenshotvergelijking zoals `visual.spec.ts` |
| Toegankelijkheid | axe op de DOM-overlay; toetsenbordtest per object |

## 5. Welke lestypen welke renderer krijgen

| Lestype | Renderer | Waarom | Label |
|---|---|---|---|
| Architectuur en stromen (RAG, integraties, governance, workflows) | SVG diagram (huidig) | de structuur is het onderwerp; plat leest het snelst | Aanbevolen |
| Vergelijken, indelen, beslissen, meten | SVG diagram plus oefenkaart | het object is een anker voor de leerhandeling | Aanbevolen |
| Werksituaties (inbox, offerte, klantgesprek, overdracht, toon van een antwoord) | SVG isometrisch (`ISO_CAM` bestaat, nu alleen voor illustraties, merk en OG-beeld) met artefacten die bewegen en zich vullen | hier zit het grootste gat (06): het werk zelf moet zichtbaar veranderen; dat vraagt geen 3D | Aanbevolen, Nog niet gevalideerd |
| Ruimtelijke begrippen (betekenisruimte, embeddings, ophalen in een vectorruimte) | Three, lazy | diepte en draaien zijn informatie; bestaat al als lab | Aanbevolen |
| Overzicht van een bedrijf als plek (AI Operating System: afdelingen, wie gebruikt wat) | Three of SVG-iso, eerst als SVG-iso testen | de camera die tussen plekken reist kan zelf de les zijn, maar dat is onbewezen | Hypothese |

Regel bij twijfel: 3D alleen als het weghalen van diepte of camerabeweging informatie kost. Anders SVG.

## 6. Volgorde (Aanbevolen)

1. Rendererinterface vastleggen rond de bestaande `SceneRenderer` (`render`, `setSelected`, `destroy`, plus `pick` en `project` voor de overlay). Geen gedragswijziging.
2. Zones, artefacten en `carry`/`write`/`mark` in schema, bouwer en tijdlijn, eerst in SVG; twee lessen ombouwen (`ai-vier-lagen`, `wanneer-ai-overdraagt`) en testen met vijf tot acht ondernemers.
3. Pas daarna `ThreeRenderer` voor één ruimtelijke les (betekenisruimte), met dezelfde tijdlijn en de DOM-overlay.
