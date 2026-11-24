# Designsysteem

Korte referentie voor wie een pagina, component of scène bouwt. De waarheid staat in de code; dit bestand vertelt wat je waar moet pakken.

| Laag | Waar |
|---|---|
| Tokens (kleur, type, radius, schaduw, licht/donker) | `src/app/globals.css` (v2, uit `handoff/globals.v2.css`) — `@theme` en de `:root` / `[data-theme="dark"]`-blokken |
| Utilities (`surface`, `tile`, `wash`, `field`, …) | `src/app/globals.css` — `@utility`-blokken |
| UI-componenten | `src/components/ui/` (Button, Card, Badge, Nav, Progress, Section, Logo, ThemeToggle, Reveal, CountUp) |
| Labs (interactieve begrippen) | `src/lab/` (tokens, primitieven, speelgoedmodel, vier labs) en `src/components/content/labs.tsx`; zie [human-ahead/visualization-system.md](human-ahead/visualization-system.md) |
| Merk en mini-scènes | `src/components/ui/Logo.tsx` (soort `logo` uit de engine, `--mark-ink-*` voor het donkere thema), `src/components/brand/MiniScene.tsx` + `src/content/mini-scenes.ts` (stilstaande scènes voor kaarten en lege staten), `src/engine/tokens.ts` (de enige plek met letterlijke kleurwaarden, voor losse SVG's en het OG-beeld) |
| Leeromgeving: schil, lesweergave, cursusboom, zoekpalet | `src/components/learn/` (AppShell, LessonPlayer, ScenePlayer, LessonChrome, LessonSidebar, CommandMenu, Curriculum) |
| Kleur per cursus | `src/content/hues.ts` (`courseHue`, `courseStyle`) |
| Visuele bibliotheek van het podium (bouwstenen, iconen, pijlen, deeltjes) | `src/engine/visuals/` + `src/engine/primitives.ts`; uitleg in [learning/visual-library.md](learning/visual-library.md), catalogus [learning/visual-library.svg](learning/visual-library.svg) |
| Scènes schrijven | [human-ahead/scene-authoring.md](human-ahead/scene-authoring.md) |

## Uitgangspunten (Visual Laboratory)

1. **Warm papier en inkt.** De pagina is papier (`--bg` #f3eadd), een blok is lichter papier (`--bg-elevated`), tekst en de enige actiekleur zijn inkt (`--fg`, `--accent`). Diepte komt van een haarlijn (`--line`), niet van schaduw; schaduw alleen voor wat echt zweeft (menu, popover).
2. **Zeven pigmenten met één betekenis.** lavender = AI, peach = mensen, sky = data en kennis, mint = apps en kanalen, lemon = gebeurtenissen en automatisering, rose = design en content, clay = governance. Daarnaast paper (infrastructuur) en ink (contrastdetail). Hetzelfde pigment is cursuskleur, modulemap, badge en objectkleur op het podium. Kleur die niets betekent, laten we weg; geen verloop, geen glans.
3. **Rechte hoeken op het podium, zachte in de interface.** Knoppen 10 px (`--radius-control`), kaarten 10 px, velden 8 px. Pill alleen voor chips en statuslabels.
4. **Eén primaire actie per scherm.** Inktknop; al het andere is omlijnd of ghost.
5. **Beweging legt uit.** Enter 560 ms, exit 380, move 700, camera 900, micro 120; `--ease-settle` voor binnenkomst, `--ease-move` voor verplaatsing; niets pulseert in rust; uit bij `prefers-reduced-motion`.

## Kleur

| Pigment | Wassing | Inkt (tekst, ≥ 4,5:1 op de wassing) | Randlijn | Materiaal podium |
|---|---|---|---|---|
| lavender · AI | `--tint-lavender` | `--ink-lavender` | `--line-lavender` | `--mat-lavender-top/left/right` |
| peach · mensen | `--tint-peach` | `--ink-peach` | `--line-peach` | `--mat-peach-*` |
| sky · data en kennis | `--tint-sky` | `--ink-sky` | `--line-sky` | `--mat-sky-*` |
| mint · apps en kanalen | `--tint-mint` | `--ink-mint` | `--line-mint` | `--mat-mint-*` |
| lemon · gebeurtenissen | `--tint-lemon` | `--ink-lemon` | `--line-lemon` | `--mat-lemon-*` |
| rose · design en content | `--tint-rose` | `--ink-rose` | `--line-rose` | `--mat-rose-*` |
| clay · governance | `--tint-clay` | `--ink-clay` | `--line-clay` | `--mat-clay-*` |
| paper · infrastructuur | — | — | — | `--mat-paper-*` |
| ink · contrastdetail | — | — | — | `--mat-ink-*` |

Gebruik ze via `hueStyle(hue)` / `courseStyle(slug)`: die zetten `--hue-tint`, `--hue-ink`, `--hue-line` en `--hue-mat-top/left/right` op een element, zodat `tile` en `rule-accent` de kleur van het onderwerp aannemen zonder dynamische klassenamen. Tailwind-klassen bestaan ook (`bg-tint-mint`, `text-ink-rose`, `border-line-sky`).

Status: `--ok`, `--warn`, `--error` (elk met `-soft` en `-text`); `--info` is AI-violet voor uitleg-callouts en "bezig". Podiumtokens: `--stage` (vloer), `--groove` (groef onder verbindingen), `--edge` (contour). Het donkere thema definieert alle tokens opnieuw: papier wordt inkt, objecten houden hun materiaal. Nooit een losse hex in een component.

## Oppervlakken en utilities

| Utility | Gebruik |
|---|---|
| `surface` | standaardblok: papier met haarlijn, radius 10 |
| `surface-raised` | wat echt zweeft: menu, popover, dialoog (`--shadow-raised`) |
| `surface-outline` | groep die alleen begrensd hoeft te worden |
| `surface-quiet` | terzijde: gedempte vulling, geen rand |
| `surface-inverse` | inktvlak met papieren tekst; één keer per pagina |
| `tile` | gekleurd vlak in het pigment van het onderwerp: platte tint plus bijpassende randlijn |
| `stage` | de podiumvloer: papier met een fijn 2:1-raster |
| `eyebrow` | het kopje-patroon: mono, 11 px, kapitalen, 0,08 em (IN DEZE LES, WAT JE LEERT) |
| `rule-accent` | linkerstreep in `--rule` voor een uitgelicht citaat of notitie |
| `field` | elk tekstveld, textarea en select; focusring in inkt zit erin |
| `measure` | leesbreedte van 68 tekens |
| `grid-paper` | ruitjesachtergrond voor speelse vlakken |

`wash*` en `shadow-pop` zijn vervallen (aliassen tonen een vlakke tint tot de laatste gebruiker weg is). Radius: `radius-sm` 6 · `radius-field` 8 · `radius-control`/`radius-card` 10 · `radius-xl` 14.

## Typografie

Drie families: **Bricolage Grotesque** (`font-display`) voor koppen, **Instrument Sans** (`font-sans`) voor tekst en interface, **JetBrains Mono** (`font-mono`) voor labels, metagegevens, tellers en nummers. Gebruik de semantische schaal, nooit een losse maat:

`text-display` · `text-h1` · `text-h2` · `text-h3` · `text-lead` · `text-copy` · `text-ui` · `text-label` · `text-micro`

Regelhoogte en letterafstand zitten in het token; koppen zijn Bricolage 600 (`font-semibold`), het kopje-patroon is de utility `eyebrow`.

## Componenten

| Component | Waarvoor |
|---|---|
| `Card` | het groepeerelement; varianten `plain quiet outline card raised` |
| `Section` / `SectionHeading` | paginasectie met toon `default surface muted inverse` |
| `Breadcrumbs` (`ui/Nav`) | zodra een pagina genest is |
| `Button` | radius 10, varianten `primary` (inkt) `secondary` (omlijnd) `ghost` `inverse` `danger`, maten 36/44/52 px |
| `Badge` | pill, mono-kapitalen; `hue` = pigment (stapsoorten: probleem clay · idee lavender · techniek sky · voorbeeld mint · check lemon · samenvatting peach) |
| `Progress` | ring of balk, in het pigment van de cursus |
| `Curriculum` | modulelijst; `mode="preview"` publiek, `mode="learn"` in de app |
| `AppShell` | topbalk Vandaag/Leren/Bouwen/Meten, zoekknop, demo-banner; zet `--shell-offset` voor lesblokken op één scherm |
| `LessonSidebar` | cursusboom: genummerde mappen in inkt met pigmentblokje, lessen aan een boomlijn met icoon per lessoort, actieve les in lavendel, voortgang onderaan |
| `StepRail` / `Compass` (`LessonChrome`) | stappenbalk als tijdlijn en het kompas rechts; gedeeld door tekst- en scènelessen |
| `LessonPlayer` | tekstles: H2's worden stappen, één stap tegelijk |
| `ScenePlayer` + `SceneView` | scèneles in één kader (bord 1h): kop met stappillen, boom, podium met zwevende bediening, paneel met uitleg en keuze |
| `CommandMenu` | ⌘K-zoeken, gegroepeerd per cursus in cursuskleur |

## Het podium

Alles op het podium komt uit de objectbibliotheek (Visual Laboratory, bord 1a–1e): drie primitieven (box, cilinder, bol) op een 2:1-raster met azimut 45°, elevatie 30° en 24 px per eenheid; materiaal-triplet per pigment (`--mat-{hue}-top/left/right`), rand in `--edge` van 1,15 px, glyphs op het bovenvlak, de naam in mono-kapitalen eronder met botsingscontrole, verbindingen op de vloer met een groef, kubusdeeltjes in de kleur van hun herkomst, vloerringen en badges voor toestanden. Geen verloop, glans of filter. Details, families en maten in [learning/visual-library.md](learning/visual-library.md); catalogus [learning/visual-library.svg](learning/visual-library.svg). Nieuwe soorten komen in `src/engine/visuals/library.ts`; `npx tsx scripts/visual-catalogue.ts` tekent ze en `scripts/scene-layout-check.ts` bewaakt overlap.

## De lespagina (bord 1h)

Eén kader op één scherm: kop met cursus en les links en de stappen als pillen in het midden; daaronder de cursusboom (288 px), het podium met de utility `stage` en een zwevende bedieningsbalk (vorige · afspelen · volgende · stapsegmenten · teller · opnieuw · reduced motion) en zoomknoppen rechtsboven, en het paneel (360 px) met `STAP n VAN m` in info-violet, de stapsoort als badge, de uitleg, een callout in peach-tint, de keuze, en onderaan vast één brede inktknop "Volgende stap" met de vorige en volgende les eronder. Verdieping en afronden staan onder het kader.

## Toegankelijkheid

- Elke pagina heeft precies één `<h1>`.
- De focusring komt uit `:focus-visible` in `globals.css`. Zet nooit `focus:outline-none` op een bedienbaar element zonder eigen ring.
- Kleur draagt nooit alleen de betekenis: statusstippen hebben een label of tekst, keuzes tonen ✓/✗ plus tekst, deeltjes hebben een legenda.
- Scènes hebben per stap een tekstalternatief (`alt`) en tonen bij `prefers-reduced-motion` de eindtoestand direct.
- `tests/e2e/responsive.spec.ts` bewaakt horizontaal scrollen op 390, 768 en 1280 px; `tests/e2e/a11y.spec.ts` draait axe op de belangrijkste pagina's en de RAG-les; `tests/unit/engine.test.ts` faalt bij overlappende labels op het podium.
