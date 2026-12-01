# 02 Primers: vergelijking van zeven leerapps

Onderzoeker: `pr`. Datum: 1 december 2026. Backcountry 101 valt buiten dit document (apart onderzocht).

Methode: per app een Playwright-sessie (Chromium, 1440x900 en 390x844 mobiel), registratie van netwerkverzoeken, download van alle JS-bundels, zoeken in de bundels op bibliotheeksignaturen, meting van DOM-mutaties en lopende animaties (`document.getAnimations()`, MutationObserver over 2 s) voor en na een stapwissel. Ruwe data staat in de scratchpad (`scratchpad/vse2/pr/`). Screenshots: `img/pr-*.jpg`.

Labels: **[Geverifieerd]** bevestigd door bron, bundel of meting. **[Sterke aanwijzing]** reproduceerbaar technisch bewijs, maar indirect. **[Hypothese]** visueel afgeleid. **[Aanbevolen]** voorstel voor Human Ahead. **[Nog niet gevalideerd]** moet met gebruikers getest worden.

## 1. Gemeenschappelijke basis

| Kenmerk | Bevinding | Label |
|---|---|---|
| Bundler | Vite: `/assets/<naam>-<hash>.js`, Vite-modulepreload-polyfill in elke entry | Geverifieerd |
| UI-framework | Geen React-, Vue-, Svelte- of Solid-runtimemarkers in de bundels (`react.transitional.element`, `__reactFiber`, `__v_isRef`, `$$props` ontbreken). DOM wordt opgebouwd met `document.createElement`, `innerHTML` en `addEventListener` | Sterke aanwijzing (vanilla JS) |
| Hosting | Vercel (`server: Vercel`, `x-vercel-cache`) | Geverifieerd |
| Externe CDN's | Geen; fonts zelf gehost als woff2 (fontsource-achtige namen zoals `jetbrains-mono-latin-wght-normal`) | Geverifieerd |
| Taal | 20 of meer talen per app, taalbestanden als aparte lazy chunks (behalve Protocol Explorer, daar geen aparte chunk waargenomen) | Geverifieerd |
| Voortgang | `localStorage` intensief gebruikt (2 tot 18 verwijzingen per bundel); geen backendverzoeken na laden | Sterke aanwijzing |
| Navigatie | Pijltjestoetsen voor stappen in alle apps; stap staat in de URL (hash `#/big-o/4` of pad `/conductors`) | Geverifieerd |
| Stapinhoud als data | Elke app definieert lessen als objecten met tekst plus scènetoestand per stap (zie per app) | Geverifieerd |
| 3D-modellen | Geen `GLTFLoader`, geen `.glb`/`.gltf`/`.hdr`/`.ktx2`-verzoeken in de vier 3D-apps | Geverifieerd (afwezigheid); procedurele opbouw is daarmee Sterke aanwijzing |
| Branding | Vaste vermelding van de maker in de UI en als watermerk op de 3D-grond | Geverifieerd (screenshot) |

## 2. Per app

### 2.1 Algo Lab (byte-sized-algorithms.vercel.app)

- **Onderwerp:** datastructuren en algoritmen; 86 lessen in 14 modules. Tabs Learn, Practice, Cheatsheets, Challenges, Progress. [Geverifieerd]
- **Lesstructuur:** les met 4 tot 7 stappen; elke stap heeft `label`, `kind` (bijv. Concept, Grow), `body` (alinea's), optionele `note`, een `state` (bijv. `{n:4}`) en afgeleide `facts`. De scène wordt uit `state` berekend. [Geverifieerd, bundel]
- **Interactievorm:** voornamelijk stap voor stap kijken; het diagram groeit mee (in Big-O groeien vier "platforms" van blokken bij n = 2, 4, 8). Oefenen in aparte Practice- en Challenges-tabs. [Geverifieerd]
- **Renderer:** inline SVG, isometrisch; ruim 1100 SVG-elementen in de lesweergave. Eigen projectiefunctie (`d.project(x,y,z)`) met schaduwberekening. [Geverifieerd]
- **Animatie:** JavaScript-tween op attributen (`path@d`, `g@transform` worden per frame gemuteerd); geen SMIL, geen WAAPI op het diagram. CSS-keyframes alleen voor UI (`fresh-in`, `page-from-right`). Camera = animatie van de SVG-`viewBox` (van 481x405 bij stap 1 naar 644x542 bij stap 4). [Geverifieerd, meting]
- **Tekst-beeldcoördinatie:** de stap bepaalt tegelijk tekst en toestand; labels in het diagram ("64 steps", "n = 8") worden uit dezelfde toestand afgeleid. [Geverifieerd]
- **Navigatie:** ← en →, stappenlijst "In this lesson", hashroute per stap. [Geverifieerd]
- **Laden:** entry 255 KB plus een `later`-chunk van 220 KB en 40 taalchunks (opgesplitst in eerste scherm en latere lessen). Thema wordt vóór de eerste paint gezet door een inline script dat `algolab:theme` uit `localStorage` leest. [Geverifieerd]
- **Mobiel:** geen horizontale scroll op 390 px; zijbalk wordt bovenbalk, uitleg komt onder het diagram. [Geverifieerd, meting]

### 2.2 System Design (designed-to-scale.vercel.app)

- **Onderwerp:** systeemontwerp; 40 lessen in 9 modules, plus Practice, Design Lab en Cheatsheets. [Geverifieerd]
- **Lesstructuur:** lesheader met duur, niveau en aantal stappen; stappen hebben een `chapter` (problem, technique, ...), `title`, `body`, `callout {kind, text}`, `metrics` (bijv. DNS, connect, total in ms) en een `scene {entities, links, flows}`. Rechterpaneel toont "What changed" per stap en een "You'll learn"-checklist. [Geverifieerd, bundel en screenshot]
- **Interactievorm:** stap voor stap met afspeelbare stroom (Replay, Pause), metriekbalk die per stap oploopt (20 ms, 60 ms, 120 ms totaal). [Geverifieerd]
- **Renderer:** inline SVG, isometrische blokken met iconen, pakketjes langs paden (`getTotalLength` aanwezig). [Geverifieerd; padvolging is Sterke aanwijzing]
- **Animatie:** eigen klasse met `requestAnimationFrame`-`tick`, `ResizeObserver` met `refit()` en een `layoutOf(entities)` die uit de declaratieve scène een opmaak berekent. Tijdens de stapwissel muteren 19 `g@transform` per 2 s; UI via CSS-keyframes (`guide-in`, `spot`). [Geverifieerd]
- **Tekst-beeld:** "What changed" benoemt expliciet wat er in de scène bij kwam. Legenda request, response, handshake onder het podium. [Geverifieerd]
- **Navigatie:** ←/→ stap, R replay, spatie pauze; stappenbalk onderaan met tien benoemde stappen. [Geverifieerd]
- **Laden:** lessen per taal als JSON via `import.meta.glob` (`./de/lessons/cap.json`), 145 unieke lazy lesmodules. Optionele voorleesfunctie via `speechSynthesis` (instelling `readAloud`). [Geverifieerd]
- **Mobiel:** geen horizontale scroll; stappenlijst versmalt tot nummers. [Geverifieerd]

### 2.3 Protocol Explorer (protocol-explorer-alpha.vercel.app)

- **Onderwerp:** 39 internetprotocollen (Core 11, Application 19, Security 9), OSI-laag als indicator. [Geverifieerd]
- **Lesstructuur:** per protocol circa 5 stappen met `title`, `desc`, `detail`, `facts` (sleutel-waarde) en een lijst `events` zoals `{type:"type-url"}` en `{type:"show", nodes:[...], frame:"local"}`. De stap is dus een script van scène-events. [Geverifieerd, bundel]
- **Interactievorm:** netwerkdiagram met pakketten die je kunt openen om byte voor byte te lezen (volgens de site); modus "Diagram only" en fullscreen. [Geverifieerd voor knoppen; byte-weergave niet zelf doorgeklikt]
- **Renderer:** inline SVG, circa 930 elementen in het hoofddiagram. [Geverifieerd]
- **Animatie:** per frame `path@d`, `circle@r`, `circle@opacity`, `g@transform`; camera via `svg@viewBox`. CSS-keyframes `step-pop`, `step-spin` voor de stapindicator. [Geverifieerd]
- **Navigatie:** protocollijst links, stappen als genummerde kaarten, sneltoetsen (dialoog "Keyboard shortcuts"). [Geverifieerd]
- **Laden en veiligheid:** een bundel van 506 KB, geen dynamische imports; strikte CSP als `<meta http-equiv>` (`default-src 'self'`, script-hash). [Geverifieerd]
- **Mobiel:** geen horizontale scroll; diagram met IP-adressen blijft zichtbaar. [Geverifieerd]

### 2.4 Electronics 101 (electronics-101-six.vercel.app)

- **Onderwerp:** elektronica vanaf nul op een 3D-werkbank; 10 modules (Basics 9, Resistors 10, LEDs 8, Capacitors 9, Switches 4, Transistors 6, Sensors 7, Op-amps 5, 555 4, Logic 6). [Geverifieerd]
- **Lesstructuur:** elke les definieert `controls` (bijv. `{key, part, label, type:"toggle"}`), `power`, `live`, `initial`, `step` en een pure functie `solve(state)` die `amps`, `leds`, `flows` en een `label` teruggeeft. Callouts in data met positie (`x`, `y`, `w`, `side`, `leg`). [Geverifieerd, bundel]
- **Interactievorm:** onderdelen in de 3D-scène aanklikken (schakelaar openen, materiaal in de opening wisselen: koper, paperclip, potloodstift, hout, rubber); stroom, lamp en meter reageren direct. Tabs Overview, Components, Circuit, Maths. [Geverifieerd, screenshot]
- **Renderer:** Three.js r186 (WebGL), `canvas[data-engine="three.js r186"]` en `window.__THREE__ = "186"`; aparte chunk `three-*.js` (584 KB). Daarboven een SVG-laag (viewBox 1672x1045) met labels waarvan de ankerpunten (`circle@cx/cy`) meebewegen, en een 2D-schema in het zijpaneel. [Geverifieerd; dat de SVG-ankers uit 3D-projectie komen is Sterke aanwijzing (`.project(` aanwezig)]
- **Stijl:** cartoonachtige materialen met contourlijnen, zachte schaduw, isometrisch gericht. [Hypothese, visueel]
- **Animatie:** rAF-lus in Three.js; UI via CSS-transitions. Geluidsfeedback via Web Audio (`AudioContext`, square-oscillator). [Geverifieerd]
- **Tekst-beeld:** het zijpaneelschema en de 3D-scène tonen dezelfde toestand (300 mA, gekozen materiaal); keuzeknoppen staan naast een uitlegkaart. [Geverifieerd]
- **Navigatie:** lessen als kaarten onderaan met miniatuur; elke les heeft een eigen pad (`/conductors`). Camerabediening: slepen of WASD, Q/E roteren, scrollen zoomen, knoppen voor draaien, zoom, reset, bovenaanzicht. [Geverifieerd]
- **Laden:** HTML van 118 KB met één JSON-LD-blok dat 69 `LearningResource`-items bevat; app 699 KB plus three 584 KB. Lesminiaturen worden in de browser gerenderd als PNG-blobs (blob-verzoeken na interactie, `toBlob` in de bundel). [Geverifieerd]
- **Mobiel:** canvas 364x488, verticaal gestapeld, geen horizontale scroll. [Geverifieerd]

### 2.5 Learn Arduino (learn-arduino-red.vercel.app)

- **Onderwerp:** Arduino Uno; Basics 0/16 en verdere modules; tabs Overview, Pinout, Example, Specifications; Simulator-sectie. [Geverifieerd]
- **Interactievorm:** 3D-bord met zes benoemde zones (USB-poort, microcontroller, digitale pinnen, voedingsaansluiting, voedingspinnen, analoge pinnen); codepaneel met Run en Stop sketch; stroomweergave en schema aan/uit. [Geverifieerd]
- **Renderer:** Three.js r186; Three zit in `main-*.js` (874 KB). Een tweede klein canvas (227x152), mogelijk een plot of seriële monitor. [Geverifieerd voor r186; functie tweede canvas is Hypothese]
- **Simulatie:** bundel bevat `digitalWrite` (27x), `analogWrite` (28x), `millis`; er is dus een eigen interpretatie van sketches. [Sterke aanwijzing]
- **Laden:** entry van 7 KB laadt eerst de taal en daarna de hoofdchunk. Handlers voor `webglcontextlost`. [Geverifieerd]
- **Mobiel:** zelfde patroon als Electronics 101. [Geverifieerd]

### 2.6 Learn ESP32 (learn-esp32.vercel.app)

- **Onderwerp:** ESP32 DevKit; Basics 0/20; van knipperende leds tot wifi en Bluetooth. [Geverifieerd]
- **Interactievorm:** als Learn Arduino, plus een schaalbaar schemapaneel (GPIO, regulator 5 V naar 3,3 V). [Geverifieerd]
- **Renderer:** Three.js r186 in een aparte `stage-*.js` (792 KB) die via dynamische import laadt na een entry van 166 KB. Constante `Bn=2e4` aanwezig (volgens derde partij een time-out van 20 s voor het 3D-podium). [Geverifieerd voor de chunks; betekenis van de time-out is Sterke aanwijzing]
- **Miniaturen:** de stage rendert de scène, leest de pixels uit, keert de rijen om, schrijft naar een 2D-canvas en maakt er een PNG-blob van (`toBlob`, `createObjectURL`). [Geverifieerd, code]
- **Mobiel:** onderste tabbalk (Home, Lessons, Components, Reference, Settings, Language), 3D-bord met gekleurde labelpunten. [Geverifieerd, `img/pr-learn-esp32-mobile.jpg`]

### 2.7 RoverKit (roverkit.vercel.app)

- **Onderwerp:** een vierwielige robotauto bouwen en simuleren; keuze tussen Arduino Uno en ESP32. [Geverifieerd]
- **Lesstructuur:** 10 bouwstappen (Parts, Motors, Decks, Driver, Controller, Sensor, Power, Wiring, Code, Drive). Stap 1 is een stuklijst met afvinkbare regels; hover op een regel markeert het onderdeel op de snijmat. [Geverifieerd]
- **Interactievorm:** exploded view (toets E), undo/reset, simulator met handmatige besturing (W/A/S/D, spatie) en automodus, optie "Real car (ESP32 Wi-Fi)". [Geverifieerd]
- **Renderer:** Three.js r187 in `three-*.js` (769 KB); de chunk bevat ook `WebGPURenderer` en `OrbitControls`. [Geverifieerd voor strings; actief gebruik van WebGPU niet vastgesteld]
- **Laden:** stapminiaturen als één `steps-*.webp` (88 KB), dus vooraf gerenderd, anders dan de blob-miniaturen van ESP32. Laadscherm "Warming up the graphics". [Geverifieerd voor het verzoek; spritegebruik is Sterke aanwijzing]
- **Mobiel:** canvas 371x312, geen horizontale scroll. [Geverifieerd]

## 3. Vergelijkingstabel

| App | Lessen | Renderer | Stapmodel in data | Interactie | Camera | Mobiel |
|---|---|---|---|---|---|---|
| Algo Lab | 86 | SVG isometrisch | `state` + `facts` | kijken, stappen | viewBox-tween | gestapeld, OK |
| System Design | 40 | SVG isometrisch | `scene {entities, links, flows}` + `metrics` | stappen, replay, pauze | viewBox, refit | OK |
| Protocol Explorer | 39 protocollen | SVG netwerkdiagram | `events [show, type-url, ...]` | stappen, pakket openen | viewBox | OK |
| Electronics 101 | 68 | Three.js r186 + SVG-overlay | `controls` + `solve(state)` | onderdelen klikken, materiaal kiezen | vrije orbit/pan, presets | gestapeld |
| Learn Arduino | 16+ | Three.js r186 | lessen + sketches | code draaien | vrij | gestapeld |
| Learn ESP32 | 20+ | Three.js r186 (lazy stage) | lessen + sketches | code draaien, schema | vrij | tabbalk |
| RoverKit | 10 bouwstappen | Three.js r187 | bouwstappen + stuklijst | afvinken, exploded view, rijden | zoom, exploded | gestapeld |

## 4. Patronen die de apps delen

1. **Stap = tekst + scènetoestand.** In alle apps staat de stap als data-object met tekstvelden naast een beschrijving van wat het beeld moet tonen; de engine leidt het beeld af. [Geverifieerd]
2. **Eén afgeleide waarheid.** Electronics 101 berekent alle zichtbare uitkomsten (stroom, lamp, label) uit één `solve(state)`. Daardoor kunnen 3D-scène, schema en tekstkaart niet uit elkaar lopen. [Geverifieerd]
3. **"What changed" per stap.** System Design benoemt het verschil met de vorige stap expliciet. [Geverifieerd]
4. **Camera als vertelmiddel.** In de SVG-apps zoomt de `viewBox` uit wanneer de scène groeit. [Geverifieerd]
5. **Labels als tweede laag.** In 3D-apps zitten labels in een SVG/DOM-laag boven het canvas, niet in WebGL. [Geverifieerd voor de laag; projectie is Sterke aanwijzing]
6. **Zware laag pas na de lichte.** Taal en UI eerst, 3D-chunk daarna (ESP32, Arduino). [Geverifieerd]
7. **Toetsenbord als eerste-klas navigatie.** Pijlen, R, spatie, WASD, E. [Geverifieerd]

## 5. Betekenis voor Human Ahead

- **[Aanbevolen]** Voeg in `buildScene` per stap een expliciet veld "wat verandert" toe en toon het in de stapkaart; de engine kan het ook gebruiken om alleen dat object te accentueren.
- **[Aanbevolen]** Laat afgeleide waarden (tellers, labels, metrieken) uit één toestandsfunctie per scène komen in plaats van ze los in tekst en beeld te schrijven; vergelijkbaar met `solve(state)`.
- **[Aanbevolen]** Gebruik een metriekbalk of teller boven het podium voor lessen met oplopende grootheden (kosten, tijd, tokens), zoals de ms-balk in System Design.
- **[Aanbevolen]** Behoud SVG als hoofdrenderer; de drie SVG-Primers tonen dat isometrische SVG met viewBox-camera genoeg is voor abstracte onderwerpen. Three.js alleen voor onderwerpen met echte ruimtelijkheid (zoals het bestaande embeddinglab).
- **[Aanbevolen]** Stap in de URL (hash of pad) zodat elke stap deelbaar en herlaadbaar is.
- **[Nog niet gevalideerd]** Of Human Ahead-cursisten (ondernemers, niet-technisch) de sneltoetsen en vrije camera waarderen, of juist een vaste camera met presets beter werkt.
