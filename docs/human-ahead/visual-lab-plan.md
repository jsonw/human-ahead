# Visual Laboratory — faseplan

Uitvoering van `handoff/CLAUDE_CODE_PROMPT.md` op branch `design/visual-lab`. Per fase: wat er concreet gebeurt, in welke bestanden, en wat "klaar" betekent. Commit per fase; na elke fase de controles uit §9.

## Fase 1 — Tokens, lettertypen, basis (uitgevoerd)

| Stap | Bestanden | Resultaat |
|---|---|---|
| `globals.css` vervangen door v2 | `src/app/globals.css` | v2-tokens, utilities en beweging; bewaard uit v1: `@keyframes draw` + `[data-build] .connector` (diagramlijnen tekenen zich uit) en het `.blur-text`-vangnet. Toegevoegd: migratie-aliassen voor klassen die v2 niet kent maar de code nog gebruikt (`accent-bright`, `ink`, `ink-2/3/4`, `paper`, `paper-2`), met opruimen in fase 4 |
| Basisregels in `@layer base` | `src/app/globals.css` | v2 zette `a { color: inherit }` buiten een laag; dat overschreef elke `text-*`-utility op link-knoppen (zwarte knop zonder tekst). In de base-laag winnen utilities weer |
| Lettertypen | `src/app/layout.tsx` | Bricolage Grotesque (koppen), Instrument Sans (tekst/UI), JetBrains Mono; variabelen `--font-display-family`, `--font-body-family`, `--font-mono-family`; `themeColor` papier/inkt |
| Vervangingen | 40 bestanden in `src/` | `*-coral*` → `*-error*`, `var(--coral*)` → `var(--error*)`; `shadow-pop` en de `active:translate` op de primaire knop weg; `bg-accent … text-white` → `text-accent-fg` (papier op inkt); `wash-themed` → `tile`, `wash` → `surface-quiet`, de wassingslaag op de homepage verwijderd, `Section tone="wash"` → `muted`; `#0066ff`/`#0a0a0a`/`#ffffff` in het OG-beeld → v2-palet (violet, inkt, papier); canvas-fallbacks in `AheadField` zonder hex; `Inter` uit de e-mail-fontstack en het OG-beeld |
| Engine | `src/engine/types.ts`, `easing.ts`, `visuals/defs.ts`, `visuals/shapes.ts` | `easeOutBack` verwijderd (geen overshoot), `hv-sheen` verwijderd, pigment `clay` in het objectschema en de verlopen |
| Cursuskleuren | `src/content/hues.ts` | `Hue` + `clay`; `ai-klantcontact` → peach, `ai-operating-system` → clay; volgorde sky · lavender · mint · peach · lemon · sky · lavender · peach · clay (geen twee buren gelijk); `hueStyle()` zet ook `--hue-mat-top/left/right` |
| Tests | `tests/e2e/demo.spec.ts`, `a11y.spec.ts`, `visual.spec.ts-snapshots` | Deeltjescontrole peilt tot 6 s in plaats van een vaste 1,5 s; axe over vier app-pagina's krijgt 150 s; visuele basislijnen opnieuw opgenomen (lettertype en kleur zijn bewust veranderd) |

**Bewust niet gedaan in fase 1**
- De Google-G in `AuthForms.tsx` houdt de vier merkkleuren (de enige hex-waarden in `src/components`). Een monochrome G is mogelijk; dat is een merkkeuze, geen tokenkwestie.
- `text-accent` (155 plekken) is nu inkt en dus gelijk aan gewone tekst; links verliezen daarmee hun kleur. Fase 4 beoordeelt per component (onderstreping, `--info-text` bij hover).
- Knoppen zijn nog pill (`rounded-full`); de radius van 10 px komt in fase 4 met `Button.tsx`.

**Open vraag voor de opdrachtgever**: `rose` is nu geen cursuskleur meer (klantcontact werd peach). Als "AI-content" rose moet worden (design en content), wijzigt de volgorde naar sky · lavender · mint · peach · rose · sky · lavender · peach · clay — ook zonder gelijke buren.

## Fase 2 — Podium-engine (uitgevoerd)

1. `iso.ts`: 2:1-dimetrische projectie met `az`/`el` per camera, `s = 24`; vaste footprints (token 0,8 · S 2 · M 2,6 · L 3 · rail 5,2) en hoogtes (kaart 0,16 · plaat 0,3 · blok 0,8–1,1 · toren 2,4). `project()` blijft de API; `TILE` wordt afgeleid.
2. `visuals/shapes.ts`: `box`, `cyl`, `sph`, `ground` met backface culling, materiaal-triplet per vlak (`--mat-*`), rand `--edge` 1,15 px; glyphs als polylijnen in vlakcoördinaten (`visuals/glyphs.ts`, overgenomen uit `GLY`), één `<path>` per vlak. Geen filters, verlopen of glans.
3. `primitives.ts` + `types.ts`: 71 soorten in zeven families volgens `LIB`; aliassen `human`→user, `app`→tool, `website`→browser, `result`→output, `security`→guardrail; Nederlandse `KIND_LABEL`. Figuren: romp-cilinder, schouderbol, hoofd in huidtint, rol via accessoire.
4. Labels: mono 10,5 px kapitalen onder het laagste schermpunt (+18 px), halo in `--stage`, ondertitel alleen bij toestand; botsingscontrole met de vaste offsetreeks en aanwijslijn; linklabels op t = .5/.35/.65/…; `layout.ts` en `scripts/scene-layout-check.ts` rekenen met deze maten.
5. Verbindingen op de vloer, orthogonaal (x dan y), groef `--groove` 7 px, deeltjes als kubussen 0,34 (2,8 u/s, vervagen bij de uiteinden), tonen `request/response/data/event/ok/error`; statische lagen gememoïseerd, alleen deeltjes per frame.
6. Toestanden als vloerring (laag −1,5) + badges; mapping `busy`→processing, `ok`→success, `warn`→warning, `waiting`→dim.
7. Motion-tokens in `easing.ts`/`timeline.ts` (enter 560, stagger 90, exit 380, draw 420 + 22/u, move 700, camera 900, state 260); camera auto-kader met 34 u padding, mobiel `focus`.

**Uitgevoerd.** `iso.ts` (2:1, az/el, 24 px per eenheid, lineaire projectie zodat objecten eenmalig getekend en daarna verschoven worden); `visuals/shapes.ts` (box met backface culling en materiaal-triplet, cilinder met één omtrek, bol met lichtvlek, vloervorm; glyphs als één pad per vlak; geen filters of verlopen); `visuals/glyphs.ts` (de glyphset van het bord als data); `visuals/library.ts` (74 soorten in zeven families met Nederlandse namen, aliassen voor oude namen); `primitives.ts` (footprint, onderdelen, top, hoeken); `labels.ts` (plaatsing met botsingscontrole, gedeeld door renderer en lay-outcontrole); `renderer.ts` (lagen: groef en verbindingen op de vloer, vloerringen, objecten op diepte, kubusdeeltjes in de kleur van hun herkomst, labels/badges/aanwijslijnen); camera past op breedte en hoogte, 34 px marge, zoom tussen 0,8× en 1,8×. Scènes zijn naar eenheden geschaald (×2,4) en met de lay-outcontrole op 0 overlappingen gebracht. Bewust nog niet: per-onderdeel dieptesortering tussen objecten (nu per object), vrije azimut voor de 3D-verkenner (patroon G), linklabels en notities met aanwijslijn.

## Fase 3 — Merk en logo

Soort `logo` (twee inktpilaren, violette brug, amberen bol) in de bibliotheek; `scripts/visual-catalogue.ts` schrijft `public/icon.svg` en `public/logo.svg`; `Logo.tsx` met inline SVG en woordmerk in Bricolage 600; OG-beeld met merk en mini-scène.

## Fase 4 — UI-componenten en schermen (lespagina uitgevoerd)

**Uitgevoerd:** `Button` (radius 10, inkt, `danger`, maten 36/44/52), `Badge` (pill, mono, `hue` = pigment; stapsoorten → pigment), `LessonSidebar` (map in inkt met pigmentblokje, lavendel actieve les, vinkje in `--ok`, voortgang onderaan), `ScenePlayer` als het leskader van bord 1h (kop met stappillen, boom 288, podium op `stage` met zwevende bedieningsbalk en zoom rechtsboven, paneel 360 met eyebrow in info-violet, badge, callout in peach, keuze, vaste voet met één inktknop en vorige/volgende les), `SceneView` (bedieningsbalk, reduced-motion-schakelaar), `StepRail` voor de tekstles (alleen de huidige titel eronder), `CommandMenu` (eyebrow met pigmentblokje, actief item in `--accent-soft`), `AppShell` (topbalk papier met haarlijn, actieve pill als `surface`, demo-banner als rustige strook).

**Uitgevoerd (24 november 2026, lesframe exact naar bord 1h):** op een lesroute houdt `AppShell` zich stil (geen navigatiebalk, geen demobanner; `--shell-offset` 2rem) en levert alleen zoeken en account via context. `LessonBar` is de balk van het kader: merkteken, cursus / les (14 px), stappillen in het midden (28 hoog, mono 11, actieve pil inkt), rechts zoeken en een account-icoon met daarin ook de vier richtingen; buiten de app (lesvoorproef op de site) staat er "Start gratis". Kader radius 14 op `--bg-elevated`; boom 288 (titel display 15, module 14/600, les 13,5, voortgangsvak mono 11); podium zonder kader op `--stage` met de doelpil ("Doel · …", 32 hoog, radius 20) linksboven, zoomknoppen 38 px radius 8 rechtsboven, toestandspil ("Speelt / Pauze / Stap klaar / Minder beweging") en legenda linksonder, bedieningsbalk 60 hoog radius 12 met 18 px inzet; paneel 360 (28/26 padding, eyebrow mono 12 in `--info-text`, titel display 32/1.08, body 18/1.55, notitievak op `--bg` radius 10, meetwaarden als lijst, één brede knop 48 en vorige/volgende les 13 px). De camera kadert op een breed podium alles wat zichtbaar is, labels inbegrepen (`frameFor` gebruikt dezelfde labelplaatsing als de renderer). Tekstlessen krijgen hetzelfde kader en dezelfde balk. Alle routes zijn op 1440 px nagelopen; `CourseVisual` verloor zijn laatste losse hex.

**Nog te doen:** `Card`, `Progress`, `Section` (`tone="tint"`), `Nav` (Breadcrumbs, PageHeader, FilterPills, EmptyState met mini-scène, Skeleton), `ThemeToggle`, `Reveal`, `CountUp`, `Curriculum`, `LessonPlayer`-definitiekaart, `CookieConsent`; de schermen uit §7.2 (Vandaag, catalogus, publieke site, Bouwen/Meten, dialogen, lege/laad/foutstaten); migratie-aliassen uit fase 1 verwijderen; `text-accent` per plek beoordelen; tooltipkaart bij een geselecteerd object.

## Fase 5 — Scènes en documentatie (deels)

**Uitgevoerd (24 november 2026):** elke module heeft een scène: 56 nieuwe scènes met `buildScene()` (`src/content/scenes/patterns.ts`), één bestand per cursus, gekoppeld aan de leadles van elke module (`scene:` + `version` opgehoogd); 64 scènes, 63 modules, 0 lay-outproblemen; storyboards, matrix, inventaris en audit opnieuw gegenereerd; zie `docs/learning/content-audit.manual.md` voor de inhoudelijke kant.

**Uitgevoerd:** scènes naar eenheden en nieuwe soorten (via aliassen), geen boogverbindingen meer, lay-out 0 overlappingen; `docs/learning/visual-library.md` en de catalogus; `docs/human-ahead/scene-authoring.md`; `docs/design-system.md`. **Nog te doen:** normscène `kcc-agent-assist`; scènes herschrijven met de rijkere soorten (`assistant`, `customer`, `kcc-agent`, `context-window`, `retrieval`) in plaats van de aliassen; `focus` per stap nalopen.

Scènes migreren naar de nieuwe soorten en tonen; normscène `kcc-agent-assist`; `docs/design-system.md`, `docs/learning/visual-library.md` + catalogus en `docs/human-ahead/scene-authoring.md` bijwerken.
