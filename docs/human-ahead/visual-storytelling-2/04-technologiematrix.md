# 04 Technologiematrix Primers en dilum.dev

Onderzoeker: `pr`. Datum: 1 december 2026. Backcountry 101 is apart onderzocht; hier alleen opgenomen als derde-partijclaim.

Bewijsmethode: Playwright-sessie met `page.on("response")`, download van alle JS-bundels, tekstzoektocht in de bundels, `canvas[data-engine]` en `window.__THREE__` uitgelezen (beide worden door Three.js zelf gezet), HTTP-headers met `curl -I`. Bestandsgroottes zijn bytes van de ongecomprimeerde inhoud zoals de browser die ontving.

Labels als in `02-primers-vergelijking.md`.

## 1. Matrix

| App | Renderer | Framework | Bibliotheken | Assets | Laadstrategie | Bewijs | Label |
|---|---|---|---|---|---|---|---|
| Algo Lab | SVG (inline, isometrisch, eigen `project()`) | geen (vanilla JS), Vite | geen externe; eigen tween op attributen | 2 woff2-fonts (Inter, JetBrains Mono); geen beelden | entry `index-CIekwtG8.js` 255.128 B; `later-*.js` 220.517 B; 40 lazy taalchunks (eerste scherm en "later" apart); inline theme-script | bundelinhoud, 0 React-markers, mutatiemeting `path@d`, `g@transform`, `viewBox` | Geverifieerd (renderer, laden); Sterke aanwijzing (geen framework) |
| System Design | SVG (isometrisch, entities/links/flows) | geen, Vite | geen externe; eigen engineklasse (`tick`, `refit`, `layoutOf`); `speechSynthesis` voor voorlezen | 1 woff2 (JetBrains Mono) | entry 792.190 B; lessen per taal als JSON-modules via `import.meta.glob` (145 unieke lazy modules) | bundelinhoud, importkaart `./de/lessons/cap.json` | Geverifieerd |
| Protocol Explorer | SVG (netwerkdiagram, ~930 elementen) | geen, Vite | geen externe | 1 woff2 (Noto Sans Mono) | één bundel 506.463 B, geen dynamische imports; CSP via meta-tag | bundel, `<meta http-equiv="Content-Security-Policy">` | Geverifieerd |
| Electronics 101 | WebGL via Three.js r186 + SVG-overlay voor labels + SVG-schema | geen, Vite | three r186 (eigen chunk), Web Audio | fonts via CSS 210 KB (Barlow); geen 3D-modellen; miniaturen runtime als blob-PNG | HTML 118.813 B (met JSON-LD 69 `LearningResource`); `index-*.js` 699.141 B; `three-*.js` 584.442 B; 19 lazy taalchunks | `data-engine="three.js r186"`, `__THREE__="186"`, blob-verzoeken, `toBlob` | Geverifieerd |
| Learn Arduino | WebGL via Three.js r186 + SVG-overlay | geen, Vite | three r186 (in `main`), eigen sketch-interpretatie | Asap + JetBrains Mono; geen modellen; blob-PNG-miniaturen | entry 7.169 B, dan `main-*.js` 874.226 B; 21 lazy taalchunks | `data-engine`, strings `digitalWrite`, `analogWrite`, `webglcontextlost` | Geverifieerd (renderer); Sterke aanwijzing (simulator) |
| Learn ESP32 | WebGL via Three.js r186 + SVG-overlay + SVG-schema | geen, Vite | three r186 (in `stage`) | Barlow + JetBrains Mono; geen modellen; blob-PNG-miniaturen uit `readPixels` | entry 166.178 B, dan `stage-*.js` 791.574 B via `import()`; constante `Bn=2e4` | `data-engine`, code voor miniaturen gelezen | Geverifieerd |
| RoverKit | WebGL via Three.js r187 | geen, Vite | three r187 (chunk bevat ook `WebGPURenderer`, `OrbitControls`) | Roboto Condensed, Oswald, JetBrains Mono; `steps-*.webp` 87.592 B; geen modellen | entry 298.649 B; `three-*.js` 769.405 B; 20 lazy taalchunks | `data-engine="three.js r187"`, `__THREE__="187"` | Geverifieerd (r187); WebGPU-gebruik niet vastgesteld |
| dilum.dev (portfolio) | HTML/CSS, `next/image` webp | Next.js met Turbopack, React (App Router, RSC) | React (`react.transitional.element`, `__reactFiber`) | webp-miniaturen | `_next/static/immutable/chunks`, `?_rsc=`-prefetch | bundels en verzoeken | Geverifieerd |
| Handwerk (bijv. jet-engine-threejs) | WebGL via Three.js 0.125 | geen, Vite 4 | alleen three | geen modellen; volledig procedureel | één `main.js` 14 KB | GitHub-broncode | Geverifieerd |

Niet aangetroffen in enige Primer-bundel: GSAP, Framer Motion/Motion, D3 (alleen een toevallige string in de Three-chunk), anime.js, Lottie, PixiJS, Konva, Matter.js, cannon/rapier, React Three Fiber, `GLTFLoader`, `DRACOLoader`, `KTX2Loader`. [Geverifieerd: afwezigheid van strings; kan geminificeerde code niet volledig uitsluiten, maar loaders en bibliotheken laten doorgaans herkenbare strings achter]

## 2. Toetsing van de derde-partijanalyse (lijianfei.com, 29-11-2026)

| Claim in het artikel | Eigen bevinding | Oordeel |
|---|---|---|
| Primers combineren native SVG-apps met native Three.js-apps | 3 SVG-apps, 4 Three.js-apps (plus Backcountry, niet zelf getoetst) | Bevestigd |
| Geen React in de acht apps | Geen runtime-markers van React of andere frameworks gevonden; DOM via vanilla API's | Bevestigd (Sterke aanwijzing) |
| Vite bouwt alle apps | Vite-assetnamen en modulepreload-polyfill in alle zeven | Bevestigd |
| Elke app een aparte SPA op een eigen vercel.app-domein | Ja, Vercel-headers | Bevestigd |
| Voortgang in de browser, geen backend | `localStorage` aanwezig, geen API-verzoeken waargenomen | Bevestigd (Sterke aanwijzing) |
| Algo Lab: 41 dynamische i18n-chunks, eerste scherm en later | 40 taalchunks plus één `later`-chunk = 41 dynamische chunks | Bevestigd (telling hangt af van of `later` meetelt) |
| Algo Lab: inline script zet thema via `algolab:theme` | Gevonden in de HTML | Bevestigd |
| System Design main JS 784.539 B | Nu 792.190 B (`index-BjdPFbgR.js`); nieuwere deploy | Achterhaald, niet tegengesproken |
| Protocol Explorer: strikte CSP | CSP als meta-tag, niet als HTTP-header | Bevestigd, met nuance |
| Protocol Explorer 506.463 B, 39 protocollen | Zelfde bestand en grootte; 39 protocollen in de UI | Bevestigd |
| Electronics 101: HTML 118.607 B met 69 JSON-LD-blokken | HTML 118.813 B; één JSON-LD-script met 69 `LearningResource`-vermeldingen | Bevestigd in strekking; "69 blokken" is preciezer 69 items in één blok |
| Electronics 101: solver berekent knoopspanningen en takstromen | Gevonden: per les een pure `solve(state)` die stroom, leds, flows en label teruggeeft. Een algemene knooppuntsolver is niet aangetoond | Gedeeltelijk bevestigd |
| Electronics 101 en anderen gebruiken `AudioContext` | Gevonden (square-oscillator) | Bevestigd |
| Learn ESP32: twee-traps laden, `stage` via `import()`, `Bn=2e4` | Chunks, groottes en constante identiek | Bevestigd (betekenis 20 s time-out niet zelf getest) |
| Learn ESP32: WebGL-uitval toont melding, tekst blijft bruikbaar | `webglcontextlost`/`creationerror`-handlers gevonden; uitvalgedrag niet getest | Niet getoetst |
| Learn Arduino: entry 7.169 B, main 874.226 B, taal vóór 3D | Identiek; volgorde van laden waargenomen | Bevestigd |
| Learn Arduino: regex vertaalt `//`-commentaar in sketches | Niet gezocht | Niet getoetst |
| RoverKit: 298.649 B en 769.405 B; `digitalWrite`, PWM, dubbele MCU | Identiek; strings aanwezig; Uno/ESP32-keuze in UI | Bevestigd |
| Backcountry 101: lichte bootstrap, ~40 lazy chunks | Buiten mijn deel | Zie collega-rapport |
| Een door AI gegenereerde cursus-DSL plus eigen engine | Een data-DSL plus eigen engine bestaat aantoonbaar per app; dat AI de DSL genereerde is nergens door de maker bevestigd | DSL bevestigd; AI-herkomst niet verifieerbaar |
| AI comprimeerde maanden werk tot dagen | Geen uitspraak van de maker gevonden | Niet verifieerbaar |
| AI nam de architectuurbeslissingen niet | Geen uitspraak van de maker gevonden | Niet verifieerbaar |
| 93 handgemaakte demo's | Telling op de site: 19+16+12+8+5+8+7+8+10 = 93 | Bevestigd |
| Medium-reeks over React Three Fiber | Twee artikelen op de postspagina | Bevestigd |

Opmerking: het artikel noemt geen bibliotheekversies. De Three.js-revisies (r186, r187) komen uit eigen meting.

## 3. Afwegingen voor Human Ahead

| Keuze bij de maker | Human Ahead nu | Advies | Label |
|---|---|---|---|
| Vanilla JS per app, geen framework | Next 16, React 19, één platform | Niet overnemen; Human Ahead heeft één platform met accounts en betaling. Wel overnemen: de scène-engine framework-onafhankelijk houden (data in, DOM/SVG uit) | Aanbevolen |
| Three.js-chunk pas na UI en taal | `EmbeddingSpace3D` lazy | Zelfde patroon handhaven; 3D nooit in de eerste chunk van een les | Aanbevolen |
| Lessen als JSON-modules per taal, lazy | scènes in TypeScript in `src/content` | Scènedata per les apart laden houdt de lesbundel klein bij 170 scènes; meten vóór invoeren | Aanbevolen, Nog niet gevalideerd (effect op laadtijd) |
| Runtime-miniaturen uit de 3D-scène | statische of geen miniaturen | Voor SVG-scènes kunnen miniaturen bij build uit dezelfde scènedata gerenderd worden | Aanbevolen |
| Procedurele geometrie, geen modellen | SVG-objecten in code | Al in lijn; vasthouden | Aanbevolen |
| Strikte CSP als meta-tag | onbekend in dit onderzoek | Apart toetsen; niet in mijn scope | Hypothese |
