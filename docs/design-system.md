# Designsysteem

Korte referentie voor wie een pagina, component of scène bouwt. De waarheid staat in de code; dit bestand vertelt wat je waar moet pakken.

| Laag | Waar |
|---|---|
| Tokens (kleur, type, radius, schaduw, licht/donker) | `src/app/globals.css` — `@theme` en de `:root` / `[data-theme="dark"]`-blokken |
| Utilities (`surface`, `tile`, `wash`, `field`, …) | `src/app/globals.css` — `@utility`-blokken |
| UI-componenten | `src/components/ui/` (Button, Card, Badge, Nav, Progress, Section, Logo, ThemeToggle, Reveal, CountUp) |
| Leeromgeving: schil, lesweergave, cursusboom, zoekpalet | `src/components/learn/` (AppShell, LessonPlayer, ScenePlayer, LessonChrome, LessonSidebar, CommandMenu, Curriculum) |
| Kleur per cursus | `src/content/hues.ts` (`courseHue`, `courseStyle`) |
| Visuele bibliotheek van het podium (bouwstenen, iconen, pijlen, deeltjes) | `src/engine/visuals/` + `src/engine/primitives.ts`; uitleg in [learning/visual-library.md](learning/visual-library.md), catalogus [learning/visual-library.svg](learning/visual-library.svg) |
| Scènes schrijven | [human-ahead/scene-authoring.md](human-ahead/scene-authoring.md) |

## Uitgangspunten

1. **Bauhaus ontmoet aquarel.** Strakke compositie, één radius, één lijnstijl; kleur als zachte wassing (tint) met een eigen inkt en randlijn, nooit als harde vlakvulling.
2. **Kleur is oriëntatie.** Elke cursus heeft één pigment dat overal terugkeert: kaart, cursusboom, voortgang, scène. Modules krijgen in de boom een eigen pigment uit dezelfde zes. Kleur die niets betekent, laten we weg.
3. **Papier als canvas.** De pagina (`--bg`, warm gebroken wit) verschilt van een blok (`--bg-elevated`). Een wit vlak leest daardoor al als groep; een rand is de uitzondering.
4. **Eén primaire actie per scherm.** Al het andere is secundair of ghost.
5. **Beweging betekent iets.** Alleen transform/opacity, 150–400 ms, en uit bij `prefers-reduced-motion`. Op het podium draagt beweging de uitleg (iets verschijnt, reist, licht op); verder is ze schaars.

## Kleur

Zes pigmenten, elk met drie tokens die bij elkaar horen en samen gebruikt worden:

| Pigment | Wassing | Inkt (tekst, ≥ 4,5:1 op de wassing) | Randlijn |
|---|---|---|---|
| sky | `--tint-sky` | `--ink-sky` | `--line-sky` |
| peach | `--tint-peach` | `--ink-peach` | `--line-peach` |
| mint | `--tint-mint` | `--ink-mint` | `--line-mint` |
| lavender | `--tint-lavender` | `--ink-lavender` | `--line-lavender` |
| lemon | `--tint-lemon` | `--ink-lemon` | `--line-lemon` |
| rose | `--tint-rose` | `--ink-rose` | `--line-rose` |

Gebruik ze via `hueStyle(hue)` / `courseStyle(slug)`: die zetten `--hue-tint`, `--hue-ink`, `--hue-line` (en `--wash`, `--rule`) op een element, zodat `tile`, `wash-themed` en `rule-accent` de kleur van het onderwerp aannemen zonder dynamische klassenamen. Tailwind-klassen bestaan ook (`bg-tint-mint`, `text-ink-rose`, `border-line-sky`).

Daarnaast: `--accent` (blauw, één primaire actie en de actieve stap), `--coral` (fout, destructief), `--info`, `--edge` (de donkere contourlijn van het systeem: `shadow-pop`, omlijning op het podium, geselecteerde items) en de deeltjeskleuren van het podium `--pkt-request` / `--pkt-response` / `--pkt-event`. Het donkere thema definieert alle tokens opnieuw (bewust ontworpen, niet geïnverteerd) — gebruik dus nooit een losse hex in een component.

## Oppervlakken en utilities

| Utility | Gebruik |
|---|---|
| `surface` | standaardblok: wit, zachte schaduw, `radius-card` |
| `surface-raised` | het ene blok dat mag opvallen op een scherm |
| `surface-outline` | groep die alleen begrensd hoeft te worden (kompas, stappenbalk) |
| `surface-quiet` | terzijde: gedempte vulling, geen rand |
| `tile` | gekleurd vlak in het pigment van het onderwerp: wassing plus bijpassende randlijn, één klasse |
| `wash` / `wash-quiet` / `wash-themed` | aquarelwassing als achtergrond van een sectie; `-themed` volgt `--wash` |
| `rule-accent` | linkerstreep in `--rule` voor een uitgelicht citaat of notitie |
| `grid-paper` | ruitjesachtergrond voor speelse vlakken |
| `measure` | leesbreedte van 68 tekens |
| `field` | elk tekstveld, textarea en select; focusring zit erin |
| `shadow-pop` | 2 px harde schaduw in `--edge`: actieve knop, geselecteerd item, actieve les in de boom |

Radius: `radius-sm` (klein), `radius-field` (invoer), `radius-card` (blok), `radius-xl` (groot vlak). Schaduw: `shadow-card` → `shadow-raised` → `shadow-float`, hooguit één niveau per scherm; `shadow-pop` is geen hoogte maar nadruk.

## Typografie

Drie families: **Outfit** (`font-display`) voor koppen en namen, **Inter** (`font-sans`) voor lopende tekst, **JetBrains Mono** (`font-mono`) voor labels, metagegevens, tellers en nummers. Gebruik de semantische schaal, nooit een losse maat:

`text-display` · `text-h1` · `text-h2` · `text-h3` · `text-lead` · `text-copy` · `text-label` · `text-micro`

Regelhoogte en letterafstand zitten in het token; `text-micro` in mono met `uppercase tracking-[0.12em]` is het vaste "kopje"-patroon (In deze les, Wat je leert, Voortgang).

## Componenten

| Component | Waarvoor |
|---|---|
| `Card` | het groepeerelement; varianten `plain quiet outline card raised` |
| `Section` / `SectionHeading` | paginasectie met toon `default surface muted inverse` |
| `Breadcrumbs` (`ui/Nav`) | zodra een pagina genest is |
| `Button` | varianten `primary secondary ghost inverse coral`, maten `sm md lg` |
| `Badge` | labels zonder extra kader |
| `Progress` | ring of balk, in het pigment van de cursus |
| `Curriculum` | modulelijst; `mode="preview"` publiek, `mode="learn"` in de app |
| `AppShell` | topbalk Vandaag/Leren/Bouwen/Meten, zoekknop, demo-banner; zet `--shell-offset` voor lesblokken op één scherm |
| `LessonSidebar` | cursusboom: genummerde, gekleurde mappen per module, lessen aan een boomlijn met icoon per lessoort, voortgang onderaan |
| `StepRail` / `Compass` (`LessonChrome`) | stappenbalk als tijdlijn en het kompas rechts; gedeeld door tekst- en scènelessen |
| `LessonPlayer` | tekstles: H2's worden stappen, één stap tegelijk |
| `ScenePlayer` + `SceneView` | scèneles op één scherm: podium vult de hoogte, legenda en meetwaarden eronder, keuzes in het kompas |
| `CommandMenu` | ⌘K-zoeken, gegroepeerd per cursus in cursuskleur |

## Het podium

Alles wat op het podium staat komt uit de visuele bibliotheek en volgt dezelfde regels als de rest: pigmenten uit de tabel hierboven, contour in `--edge`, mono voor pillen en ondertitels, iconen op een 24-raster met lijndikte 1,9. Vijf families (blok, cilinder, vellen, figuur, menigte), elk met een eigen silhouet; details, maten en de catalogus in [learning/visual-library.md](learning/visual-library.md). Nieuwe soorten voeg je toe in `PRIMITIVE_KINDS` (`src/engine/types.ts`), `KIND_FAMILY`/`KIND_HUE`/`KIND_LABEL` (`primitives.ts`) en `ICONS` (`visuals/icons.ts`); `npx tsx scripts/visual-catalogue.ts` tekent ze in de catalogus en `scripts/scene-layout-check.ts` bewaakt overlap.

## Toegankelijkheid

- Elke pagina heeft precies één `<h1>`.
- De focusring komt uit `:focus-visible` in `globals.css`. Zet nooit `focus:outline-none` op een bedienbaar element zonder eigen ring.
- Kleur draagt nooit alleen de betekenis: statusstippen hebben een label of tekst, keuzes tonen ✓/✗ plus tekst, deeltjes hebben een legenda.
- Scènes hebben per stap een tekstalternatief (`alt`) en tonen bij `prefers-reduced-motion` de eindtoestand direct.
- `tests/e2e/responsive.spec.ts` bewaakt horizontaal scrollen op 390, 768 en 1280 px; `tests/e2e/a11y.spec.ts` draait axe op de belangrijkste pagina's en de RAG-les; `tests/unit/engine.test.ts` faalt bij overlappende labels op het podium.
