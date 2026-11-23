# Visuele bibliotheek (Visual Laboratory)

De bouwstenen van het podium, als ontwerpsysteem. Code in `src/engine/visuals/` (bibliotheek, vormen, glyphs) en `src/engine/primitives.ts`. Catalogus: [visual-library.svg](visual-library.svg), gegenereerd door `npx tsx scripts/visual-catalogue.ts` (dat script schrijft ook `public/icon.svg` en `public/logo.svg`).

## Uitgangspunten (bord 1a–1b)

1. **Drie primitieven.** Elk object is opgebouwd uit boxen, cilinders en bollen op hetzelfde raster, plus een vloervorm voor grenzen. Daardoor kloppen verhoudingen, randen en schaduw overal.
2. **2:1-projectie.** Azimut 45°, elevatie 30°, 24 px per eenheid. Vaste maten: token 0,8 · S 2 · M 2,6 · L 3 · rail 5,2; hoogtes kaart 0,16 · plaat 0,3 · blok 0,8–1,1 · toren 2,4.
3. **Materiaal, geen verloop.** Elk pigment heeft drie vlakken: `--mat-{hue}-top/left/right`. Rand in inkt (`--edge`, 1,15 px), glyphs als lijnen van 1,1 px op het bovenvlak (of een zijvlak) die met het vlak mee projecteren. Geen filters, glans of verlopen.
4. **Kleur is betekenis.** De kleur van een object komt uit zijn familie, niet uit de les:

   | Pigment | Familie | Voorbeelden |
   |---|---|---|
   | lavender | AI | `ai-model`, `assistant`, `agent`, `prompt`, `context-window`, `memory`, `decision`, `classifier`, `output`, `summary`, `token` |
   | peach | mensen | `user`, `employee`, `customer`, `caller`, `crowd`, `kcc-agent`, `kcc-desk`, `owner`, `learner`, `coach`, `team`, `meeting`, `org` |
   | sky | data en kennis | `document`, `doc-stack`, `chunks`, `knowledge-base`, `database`, `retrieval`, `embedding`, `reranker`, `archive`, `archive-box`, `folder`, `calendar`, `report`, `package` |
   | mint | apps en kanalen | `email`, `chat`, `phone`, `voice`, `ticket`, `csat`, `crm`, `spreadsheet`, `browser`, `api`, `tool` |
   | lemon | gebeurtenissen en automatisering | `trigger`, `workflow`, `queue` |
   | rose | design en content | `canvas`, `palette`, `layers`, `wireframe`, `article`, `image`, `video` |
   | clay | governance | `approval`, `guardrail`, `vault`, `boundary`, `warning` |
   | paper | infrastructuur (neutraal) | `server`, `cloud`, `cluster`, `gateway`, `mcp-hub`, `monitor`, `eval`, `api-key`, `platform` |

   Kaarten (prompt, antwoord, document) zijn dezelfde papieren kaart met een strip aan de linkerrand die de herkomst toont: peach = door een mens geschreven, lavender = door AI, sky = brondocument.
5. **Figuren.** Romp (cilinder r 0,46 · h 0,62), schouders (bol r 0,46) en hoofd in huidtint (bol r 0,30). De rol blijkt uit een accessoire: badge, headset, pakket, vraagwolk, sokkel. Nooit gezichten.
6. **Nooit tekst in een object.** De naam staat eronder in JetBrains Mono 500, 10,5 px, kapitalen, letterafstand 0,08 em, met een halo in de podiumkleur. De ondertitel (`sub`, Instrument Sans 11,5 px) verschijnt alleen bij een actieve toestand, of altijd met `subs: "all"` op de scène.

## Oude namen

Bestaande scènes blijven werken via aliassen: `human` → `user`, `app` → `tool`, `website` → `browser`, `result` → `output`, `security` → `guardrail`.

## Labels en botsingscontrole (`src/engine/labels.ts`)

Eén zuivere functie, gedeeld door de renderer en de lay-outcontrole. Het label staat 18 px onder het laagste schermpunt van de footprint. Past het niet, dan probeert het de offsets (0,0), (0,14), (0,28), (±0,6·w, 8), (0,44), (±0,9·w, 22); daarna zonder ondertitel; daarna zonder de controle op andere objecten. Een uitgeweken label krijgt een gestippelde aanwijslijn. Prioriteit: fout/let op/bezig/actief > gelukt > standaard > gedimd. `scripts/scene-layout-check.ts` en `tests/unit/engine.test.ts` falen als een label ook na alle rondes nog iets raakt, of als twee lichamen elkaar overlappen.

## Verbindingen, deeltjes, toestanden

- Verbindingen liggen op de vloer (z = 0), orthogonaal langs het raster (`shape: "route"`: eerst x, dan y) of recht. Eronder een groef in `--groove` van 7 px. Inactief `--fg-subtle` 1,1 px; stromend `--edge` 1,4 px; citaat of bron gestippeld (`style: "dashed"`). Pijlpunten zijn standaard uit: de richting blijkt uit de deeltjes.
- Deeltjes zijn kubussen van 0,34 eenheid in de kleur van hun **herkomst**: `request` peach (mens), `response` lavender (AI), `data` sky, `event` lemon, `ok` mint, `error` rood. Ze vervagen binnen 0,8 eenheid van elk uiteinde. Legenda onder het podium.
- Toestanden als vloerring (footprint + 0,35): `busy` → info-violet, gestippeld; `ok` → `--ok` met vinkje-badge; `warn`/`error` → badge met uitroepteken; `waiting` → opacity 0,3; `highlight` → ring in het familiepigment en 0,12 omhoog.

## Camera

Auto-kader van de objecten van de stap (`focus`) met 34 px marge en ruimte voor labels en de bedieningsbalk; past op breedte én hoogte. Scènes worden herkaderd, niet geschaald: de camera zoomt nooit verder in dan 1,8× en nooit verder uit dan 0,8× (labels ≥ 8,4 px); daarbuiten toont ze een uitsnede en kan de lezer slepen en zoomen.

## Nieuwe soort toevoegen

1. Onderdelen en footprint in `visuals/library.ts` (familie, Nederlandse naam, glyph, `fp`, `build`).
2. Zo nodig een glyph in `visuals/glyphs.ts` (polylijnen in 0–1-coördinaten).
3. `npx tsx scripts/visual-catalogue.ts` → controleer de catalogus; `npx tsx scripts/scene-layout-check.ts` → geen overlap.
4. Documenteer de soort hier en in `docs/human-ahead/scene-authoring.md`.
