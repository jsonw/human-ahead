# Human Ahead 2.0 — architectuur en migratieplan

## Doelarchitectuur

Eén principe: **een les is data, het podium is code.** Een geanimeerde les wordt geschreven als een scène (objecten, verbindingen, stappen, tijdlijn, camera, uitleg, tekstalternatief) in `src/content/scenes/`. De engine in `src/engine/` speelt elke scène af. Er wordt geen animatie per les geprogrammeerd.

```
src/engine/
  types.ts       scène-schema (zod) — 7 lagen, gevalideerd bij het laden
  easing.ts      zes curves; één bewegingstaal voor alle lessen
  iso.ts         isometrische projectie (x,y,z → scherm), dieptesleutel
  timeline.ts    (scène, stap, tijd) → toestand: zuiver en deterministisch; Clock
  camera.ts      viewBox-camera: automatisch kader, glijden, slepen, zoomen, grenzen
  primitives.ts  18 originele bouwstenen (mens, model, chat, document, kennisbank, …)
  renderer.ts    SVG-DOM-renderer: één keer bouwen, per frame attributen bijwerken
  SceneView.tsx  React-schil: rAF-lus, bediening, toetsen, volledig scherm, reduced motion

src/content/scenes/   scènes als data; index.ts als register
src/components/learn/
  LessonChrome.tsx   StepRail + Compass, gedeeld door beide lessoorten
  LessonPlayer.tsx   tekstles (koppen → stappen)
  ScenePlayer.tsx    scèneles (scène → stappen), synchroon beeld + tekst + meetwaarden
```

### Waarom deze keuzes

- **Zuivere tijdlijn.** De toestand wordt per frame uit de data berekend en nergens opgeteld. Daardoor is springen, herhalen, pauzeren en snel klikken altijd veilig: er bestaat geen halve toestand. De unittest "springen geeft dezelfde toestand als afspelen" bewaakt dit.
- **SVG, geen canvas of WebGL.** Gemeten aan de referentie (geen canvas, geen SMIL) en passend bij de eisen: schaalbaar, thema-bewust via CSS-variabelen, toegankelijk (`role="img"` met tekstalternatief per stap), en licht genoeg voor 60 fps. WebGL is niet nodig en wordt niet ingevoerd.
- **Geen React in de frame-lus.** De renderer schrijft rechtstreeks naar DOM-attributen; React beheert alleen de schil. Gemeten: p50 16,7 ms, p95 16,8 ms, geen frame boven 34 ms tijdens de zwaarste stap (vier pakketjes, bewegende camera, acht objecten).
- **Deeltjes langs het echte pad.** `getPointAtLength` op het gerenderde pad, met de lengte gecachet per padwijziging. Klopt dus ook terwijl een verbinding nog wordt getekend of een object beweegt.
- **Camera beweegt alleen als het helpt.** Een nieuw kader dat minder dan 4% in breedte of 3% in positie verschilt wordt genegeerd.
- **Milliseconden in de data, frames in de browser.** De tijdlijn is in ms geconfigureerd; de klok volgt `performance.now()` en respecteert snelheid, pauze en achtergrondtab.

### Integratie met de bestaande app

- `Lesson.scene?: string` is het enige nieuwe contentveld. Lessen zonder scène gedragen zich exact als voorheen.
- Afronden, notities, bladwijzers, XP en quizzen draaien via de bestaande server actions; de scèneles wisselt alleen het podium.
- De publieke previewroute speelt dezelfde scène zonder account; na registratie keert de bezoeker terug in de les via `?next=`.
- De homepage-hero gebruikt dezelfde scène in een autoplay-lus, gepauzeerd buiten beeld.

## Gefaseerde migratie

| Fase | Inhoud | Status |
|---|---|---|
| 0 | Audit, preservatiematrix, referentie-inventaris, dit plan | Klaar |
| 1 | Tokens, gedeelde leschrome, bewegingstaal (easings, duur-afspraken: binnenkomen 480 ms, tekenen 440 ms, reizen 650–850 ms, camera 650–800 ms) | Klaar |
| 2 | Engine: primitieven, renderer, tijdlijn, deeltjes, camera, bediening | Klaar; 13 unittests |
| 3 | Verticale plak: home → interactieve les (publiek) → registratie met terugkeer → les in de app → afronden → hervatten | Klaar; e2e-dekking |
| 4 | Academy: meer scènes voor bestaande lessen (prioriteit: de 35 lessen zonder diagram en de eerste les van elke cursus), kennischecks als scènestap | Volgende, na beoordeling van fase 3 |
| 5 | Marketing: scènes op cursuspagina's en de "Zo werkt het"-sectie; conversiemeting | Daarna |
| 6 | Playground: dezelfde primitieven voor prompt-vergelijking en agent-flows; echte modelaanroepen alleen server-side met limieten | Daarna |
| 7 | QA, prestaties, toegankelijkheid, lancering | Doorlopend per fase |

## Risico's en beheersing

- **Scène-authoring kost tijd.** Een scène van acht stappen is ~250 regels data. Beheersing: het schema valideert; onbekende objecten breken de build, niet de les.
- **Zwakke apparaten.** De engine rendert ~70 SVG-knopen en hooguit 12 deeltjes; geen filters of blur. Nog te meten op een laag geprijsd Android-toestel (open punt).
- **Twee lessoorten.** Beide gebruiken dezelfde chrome; het verschil zit alleen in het podium. Geen tweede navigatiemodel.
- **Content en animatie uit elkaar lopen.** De uitleg staat in dezelfde stap als de tijdlijn; er is geen aparte tekstbron die kan verouderen.

## Wat bewust niet is gedaan

- Geen nieuw framework, geen WebGL, geen externe animatiebibliotheek.
- Geen databasewijziging in deze fase.
- Geen vervanging van de 171 bestaande tekstlessen door scènes: ze blijven leesbaar en krijgen een scène waar dat de uitleg echt verbetert.
