# Opdracht voor Claude Code — Human Ahead rework naar het "Visual Laboratory"-systeem

> Plak dit bestand in Claude Code in de root van de repository (branch `design/ux-ui-redesign` of een nieuwe branch `design/visual-lab`). Lees het helemaal voor je begint. Werk fase voor fase, commit per fase, en draai na elke fase de controles uit §9.

## 0. Context

Human Ahead is een Nederlandstalig AI-leerplatform (Next.js, TypeScript, Tailwind v4, Supabase) met een eigen SVG-animatie-engine (`src/engine/`). Er is een nieuw visueel systeem ontworpen: het **Visual Laboratory**. Dit wordt de basis voor zowel het podium (scènes) als de rest van de interface en het merk.

Referentiebestanden in deze opdracht:

- `handoff/globals.v2.css`: de nieuwe tokens en utilities. Dit bestand vervangt `src/app/globals.css`.
- `Human Ahead Visual System.dc.html` met `ha-iso.js` is het ontwerpbord en de referentie-implementatie van de isometrische engine. Overzicht: 2a merk en fundament, 2b UI-componenten, 2c migratie, 1a–1i visuele taal, objectbibliotheek, motion, patronen, scènes, 3D en lesweergave. **Neem uit `ha-iso.js` de geometrie, maten, kleuren en regels over. Neem de code niet letterlijk over:** jullie engine blijft de bron, met Zod-schema, tijdlijn en camera.

## 1. Doel in één zin

Eén visuele taal voor podium, interface en merk: warm papier, inkt, zeven pigmenten met één betekenis elk, objecten uit drie primitieven op een 2:1-raster, labels in mono onder het object, en beweging die alleen uitlegt.

## 2. Wat blijft, wat verandert, wat vervalt

**Blijft**
- Tokennamen en API: `--bg`, `--fg`, `--tint-*`, `--ink-*`, `--line-*`, `--edge`, `hueStyle()`, `courseStyle()`, en de utilities `surface`, `tile`, `field`, `measure`, `rule-accent`.
- Het scène-schema met zeven lagen (`types.ts`), de tijdlijn in ms, de camera met `focus`, keuzes, `alt` per stap en reduced motion.
- De lesopbouw: cursusboom links, podium in het midden, kompas rechts, stappenbalk eronder.
- Toegankelijkheidsregels en tests.

**Verandert**
- **Lettertypen:** Outfit en Inter maken plaats voor **Bricolage Grotesque** (koppen) en **Instrument Sans** (tekst en UI). JetBrains Mono blijft.
- **Neutralen:**
  - `--bg` wordt `#f3eadd` (warm papier) en `--bg-elevated` wordt `#fbf7f0`.
  - `--fg` en `--edge` worden allebei inkt `#1e1b17`.
- **Actiekleur:** het blauwe accent `#0066ff` vervalt. De primaire knop, de actieve stap en de focusring worden **inkt**. `--info` wordt AI-violet.
- **Pigmenten:** het zevende pigment `clay` (governance) komt erbij. Elk pigment krijgt een vaste betekenis op het podium (§4) en een materiaal-triplet `--mat-{hue}-top/left/right`.
- **Radius:** knoppen worden 10 px in plaats van pill. Pill blijft alleen voor chips en statuslabels.
- **Kaarten:** diepte komt van een haarlijn (`--line`) in plaats van schaduw.
- **Podiumobjecten:** de afgeronde zeshoekige prisma's met de naam ín het blok maken plaats voor rechthoekige isometrische blokken, cilinders en bollen met een **glyph op het bovenvlak** en de **naam in mono eronder**.
- **Figuren:** voortaan romp, ronde schouders en een hoofd in huidtint.
- **Labelplaatsing:** gebeurt met botsingscontrole (§5.4).
- **Deeltjes:** kleine kubussen in de kleur van de *herkomst* van wat er reist (§5.5).
- **Logo:** het isometrische H-merk (§6).

**Vervalt**
- **Aquarelwassingen:** `wash`, `wash-quiet` en `wash-themed` worden aliassen naar vlakke kleur en daarna verwijderd.
- **`shadow-pop`:** vervalt, zowel de harde offset-schaduw als de *translate* op `:active`.
- **Losse hex-waarden in componenten en scènes.**
- **Glans en verloop op objecten:** `hv-sheen`, de witte randlijnen en de radiale vloerschaduw.
- **Tekst ín blokken op het podium.**

## 3. Fase 1 — Tokens, lettertypen, basis

1. Vervang `src/app/globals.css` door `handoff/globals.v2.css`. Behoud bovenaan eventuele project-specifieke blokken die niet in v1 stonden; vergelijk met git diff.
2. In `src/app/layout.tsx`:
   ```ts
   import { Bricolage_Grotesque, Instrument_Sans, JetBrains_Mono } from "next/font/google";
   const display = Bricolage_Grotesque({ variable: "--font-display-family", subsets: ["latin"], weight: ["400","500","600","700"], display: "swap" });
   const sans = Instrument_Sans({ variable: "--font-body-family", subsets: ["latin"], weight: ["400","500","600"], display: "swap" });
   const mono = JetBrains_Mono({ variable: "--font-mono-family", subsets: ["latin"], weight: ["400","500"], display: "swap" });
   ```
   `themeColor`: licht `#f3eadd`, donker `#16140f`.
3. **Vervangingen in de hele codebase:** zoek op de oude namen en vervang ze.
   - `font-inter` en `--font-inter` worden `--font-body-family`.
   - `--font-jetbrains` wordt `--font-mono-family`.
   - `shadow-pop` gaat weg.
   - `wash*` wordt `tile` of `surface-quiet`.
   - `text-coral*` wordt `text-error*`.
   - `bg-accent` op niet-primaire elementen moet je per geval beoordelen.
4. `src/content/hues.ts`:
   - Voeg `"clay"` toe aan het type `Hue`.
   - Ken `ai-klantcontact` → `peach` toe (mensen en klantcontact) en `ai-operating-system` → `clay`.
   - Laat de overige toekenningen staan, maar zorg dat geen twee naastgelegen cursuskaarten hetzelfde pigment hebben.
   - Voeg `--hue-mat-top/left/right` toe aan `hueStyle()`.

**Klaar als:**
- er geen enkele `#0066ff`, `Outfit` of `Inter` meer in `src/` voorkomt;
- de site opbouwt en licht en donker allebei werken;
- het axe-contrast slaagt.

## 4. Pigmenten en betekenis (vast)

| Pigment | Betekenis op het podium | Voorbeelden | Cursuskleur |
|---|---|---|---|
| lavender | AI | model, assistent, agent, beslissing, triage, output | ja |
| peach | mensen | mens, klant, KCC-medewerker, team, eigenaar | ja |
| sky | data en kennis | document, kennisbank, database, retrieval, archief | ja |
| mint | apps en kanalen | e-mail, chat, telefoon, ticket, CRM, spreadsheet, browser | ja |
| lemon | gebeurtenissen en automatisering | trigger, workflow-stap, wachtrij-event | ja |
| rose | design en content | canvas, palet, artikel, beeld, video | ja |
| clay | governance | goedkeuring, guardrail, kluis, permissiegrens | ja |
| paper | infrastructuur (neutraal) | server, cloud, gateway, monitoring | nee |
| ink | contrastdetail | knoppen op objecten, sokkels, pinnen | nee |

**Regel:** de kleur van een object komt uit zijn *soort*, niet uit de les. Een scène mag `hue` alleen overschrijven voor tokens en deeltjes, waar kleur herkomst aangeeft.

**Kaarten** (prompt, output, document) zijn dezelfde papieren kaart. Een strip aan de linkerrand toont de herkomst:
- peach: door een mens geschreven
- lavender: door AI gegenereerd
- sky: brondocument

## 5. Fase 2 — Podium-engine (`src/engine/`)

### 5.1 Projectie en raster (`iso.ts`)
- Gebruik een 2:1-dimetrische projectie.
  - Scherm-x is `(x − y) · cos(az) · s`.
  - Scherm-y is `((x + y) · sin(az)) · sin(el) − z · cos(el)) · s`.
  - De standaard is `az = 45°`, `el = 30°` en `s = 24 px per eenheid`.
- Maak `az` en `el` optioneel per camera. De 3D-verkenner (patroon G) gebruikt een vrije azimut en een elevatie van 12–70°.
- Houd een vaste tegelmaat aan: 1 eenheid. Footprints vallen in vaste maten:

  | Maat | Footprint (eenheden) | Wat |
  |---|---|---|
  | token | 0,8 | |
  | S | 2 | figuren en kleine objecten |
  | M | 2,6 | |
  | L | 3 | model, agent |
  | rail | 5,2 | workflow |

- Ook hoogtes zijn vast: kaart 0,16 · plaat 0,3 · blok 0,8–1,1 · toren 2,4.

### 5.2 Primitieven (`visuals/shapes.ts`)
Vervang `prism`, `cylinder`, `sheetStack`, `figure` en `crowd` door drie primitieven plus een vloervorm:
- **box**(x,y,z,w,d,h, mat, glyphs per vlak).
  - Vlakken worden met backface culling weggelaten.
  - De schaduw van een vlak volgt de geroteerde normaal: top = `mat-top`, linkervlak = `mat-left`, rechtervlak = `mat-right`, en daartussen geïnterpoleerd.
  - Rand: `--edge` 1,15 px, `stroke-linejoin: round`, geen afgeronde geometrie.
- **cyl**(cx,cy,z,r,h, mat, glyph top): 24 segmenten zonder rand per segment, één convex-hull-omtrek met rand, en een topellips met rand.
- **sph**(x,y,z,r, mat): de schermcirkel in `mat-left`, met een lichtvlek in `mat-top` (r·0,62, offset −0,22r/−0,24r). Geen verlopen.
- **ground**: een gestippelde rechthoek op de vloer, voor permissiegrenzen.
- **Diepte:**
  - Elk onderdeel krijgt een laag:

    | Laag | Wat |
    |---|---|
    | −3 | raster |
    | −2,5 | grenzen |
    | −2 | verbindingen |
    | −1,5 | statusring |
    | −1 | platte onderdelen op de vloer |
    | 0 | vaste objecten |

  - Binnen een laag sorteer je op diepte `(x·sin az + y·cos az)·cos el + z·sin el`.
- **Glyphs** zijn polylijnen in vlak-lokale 0–1-coördinaten (zie `GLY` in `ha-iso.js`). Lijndikte 1,1, kleur `--edge`, of papier op een ink-materiaal.
- **Prestaties:** voeg glyph-lijnen samen tot één `<path>` per vlak. Gebruik geen SVG-filters, geen `<animate>` en geen verlopen per object.

### 5.3 Bibliotheek (`types.ts` → `PRIMITIVE_KINDS`, `primitives.ts`)
Breid uit naar de 71 soorten uit bord 1b, in zeven families. Neem per soort de onderdelen en maten over uit `LIB` in `ha-iso.js`.

- **Mensen & klantcontact:** `human`(user), `employee`, `customer`, `caller`, `crowd`, `kcc-agent`(headset), `kcc-desk`, `owner`, `learner`, `coach`, `team`, `meeting`, `org`
- **AI:** `ai-model`, `assistant`, `agent`, `prompt`, `context-window`, `memory`, `decision`, `classifier`, `result`(output), `summary`
- **Kennis, documenten & archief:** `document`, `doc-stack`, `chunks`, `knowledge-base`, `database`, `retrieval`, `embedding`, `reranker`, `archive`, `archive-box`, `folder`, `calendar`, `report`, `package`
- **Apps & kanalen:** `email`, `chat`, `phone`, `voice`, `ticket`, `csat`, `crm`, `spreadsheet`, `browser`(website), `api`, `tool`(app)
- **Architectuur:** `server`, `cloud`, `cluster`, `gateway`, `mcp-hub`, `monitor`, `eval`, `api-key`
- **Design & content:** `canvas`, `palette`, `layers`, `wireframe`, `article`, `image`, `video`
- **Automatisering & governance:** `trigger`, `workflow`, `queue`, `approval`, `guardrail`, `vault`, `boundary`, `warning`
- **Hulpvormen:** `token` (0,8-kubus in de kleur van de herkomst) en `platform` (vloerplaat).

Behoud de bestaande `kind`-namen als alias, zodat bestaande scènes blijven werken: `human`→user, `app`→tool, `website`→browser, `result`→output, `security`→guardrail. Werk `KIND_LABEL` bij met Nederlandse namen.

**Figuren:** romp `cyl(r .46, h .62)`, schouders `sph(r .46)` op de romp en hoofd `sph(r .30)` in huidtint op z + 1,46. De rol blijkt alleen uit een accessoire (badge, headset, pakket, vraagwolk, sokkel). Nooit gezichten.

### 5.4 Labels
- Er staat nooit tekst in een object.
- Het label komt onder het object: het centrum ligt onder het laagste schermpunt van de footprint, 18 px lager. Gebruik JetBrains Mono 500, 10,5 px, kapitalen, letterafstand 0,08em, in `--fg`.
- De ondertitel (`sub`) staat in Instrument Sans 11,5 px in `--fg-subtle`, 17 px onder het label. Toon hem alleen bij de toestand active, selected, processing, success, error of warning, of als de scène `subs: "all"` zet.
- Elke tekst krijgt een halo: `stroke: var(--stage); stroke-width: 3.2; paint-order: stroke`.
- Geselecteerd: een inktpil (`rx 3`) met papieren tekst.
- **Botsingscontrole**, met de prioriteit selected > error/warn/processing/active > success > default > dim:
  - Probeer voor elk label de offsets (0,0), (0,14), (0,28), (±0,6·w, 8), (0,44) en (±0,9·w, 22).
  - Weiger elke rechthoek die een eerder geplaatst label raakt (marge 3) of het silhouet van een ander object.
  - Lukt het niet, herhaal dan zonder ondertitel, en daarna zonder de objectcontrole.
  - Bij een verschoven label trek je een gestippelde aanwijslijn (`--fg-subtle`, 0,8 px).
- **Labels op verbindingen** proberen de posities t = .5, .35, .65, .22, .78, .12, .88 langs het pad. Zijn die allemaal bezet, dan valt het label weg.
- **Notities met aanwijslijn** gebruiken hetzelfde systeem.
- Breid `scripts/scene-layout-check.ts` uit met deze maten. De unittest faalt bij overlap.

### 5.5 Verbindingen en deeltjes
- **Verbindingen:**
  - Leg ze op de vloer (z = 0), orthogonaal langs het raster, standaard eerst x en dan y.
  - Onder elke verbinding ligt een groef in `--groove` van 7 px.
  - Een inactieve lijn is `--fg-subtle`, 1,1 px. Een actieve (stromende) lijn is `--edge`, 1,4 px.
  - Een citaat- of bronlijn is gestippeld (4/4).
- **Pijlpunten** zijn niet nodig: de richting blijkt uit de deeltjes. Behoud `arrow` als optie.
- **Deeltjes:**
  - Kubussen van 0,34 eenheid, één per 2,6–3,2 eenheden, met een snelheid van 2,8 eenheden per seconde.
  - Ze vervagen binnen 0,8 eenheid van elk uiteinde.
  - Per frame teken je alleen de deeltjes opnieuw; de statische lagen worden gememoïseerd (zie `IsoStage` in `ha-iso.js`: `floor` / `flows` / `upper`).
- **Tonen:**

  | Toon | Kleur | Betekenis |
  |---|---|---|
  | `request` | `--pkt-request` (peach) | mens |
  | `response` | `--pkt-response` (lavender) | door AI gegenereerd |
  | `data` | `--pkt-data` (sky) | data (nieuw) |
  | `event` | `--pkt-event` (lemon) | gebeurtenis |
  | `ok` | `--pkt-ok` | gelukt |
  | `error` | `--pkt-error` | fout |

  Werk de legenda onder het podium bij.

### 5.6 Toestanden
Vervang de statusstip door een **vloerring**: de footprint plus 0,35 eenheid, getekend op laag −1,5.

| Toestand | Vloerring | Overig |
|---|---|---|
| active | accentkleur van de familie, gevuld met 10 % | object 0,12 omhoog |
| selected | inkt, gestippeld 5/3 | inverse labelpil |
| processing | info-violet, gestippeld 3/4, statisch | geen animatie: die kost te veel |
| success | `--ok` | badge met vinkje boven het object |
| error | `--error` | badge met uitroepteken; verbindingen naar het object stoppen |
| warning | `--warn` | badge met uitroepteken |
| dim | | opacity 0,3 |

Map het bestaande `state`-event als volgt: `busy`→processing, `ok`→success, `warn`→warning, `error`→error, `waiting`→dim, `idle`→default.

### 5.7 Motion-tokens (in `easing.ts` / `timeline.ts` als standaardwaarden)

| Token | Waarde | Easing |
|---|---|---|
| enter | 560 ms, object valt 1,3 eenheid; opacity is klaar op 55 % | settle `cubic-bezier(.25,1,.5,1)` |
| stagger | 90 ms | |
| exit | 380 ms, stijgt 0,6 eenheid | `(.5,0,.75,0)` |
| draw | 420 ms + 22 ms per eenheid, begint na de landing van beide objecten | move `(.65,0,.35,1)` |
| move | 700 ms | move |
| camera | 900 ms | move |
| state | 260 ms | |
| micro | 120 ms | |

- `easeOutBack` vervalt: geen overshoot.
- **Camera:** standaard het auto-kader van alle zichtbare objecten van de stap, met 34 eenheden padding en gelijke beeldverhouding. Op mobiel focust de camera op de actieve objecten van de stap (`focus`-veld per stap). Labels blijven minstens 10 px.

## 6. Fase 3 — Merk en logo

- **Het beeldmerk** is een isometrische H:
  - twee inktpilaren (0,9 × 0,9 × 2,6);
  - een violette AI-brug (1,7 × 0,6 × 0,6 op z 1,0);
  - een amberen bol, het hoofd (r 0,45), boven en vóór de tweede pilaar.

  De betekenis: de mens staat boven de technologie, een stap vóór.
- **Bouw het merk als podiumsoort `logo`**, zodat het met dezelfde engine wordt getekend.
  - Voeg aan `scripts/visual-catalogue.ts` een export toe die `public/icon.svg` (32 px) en `public/logo.svg` (merk met woordmerk) schrijft.
  - De donkere variant heeft papieren pilaren.
- **`src/components/ui/Logo.tsx`:** vervang de A-met-pijl door het gegenereerde SVG (inline, `aria-hidden`).
  - Woordmerk "Human Ahead" in Bricolage Grotesque 600, −0,025em, op hetzelfde gewicht (geen vet/normaal-splitsing).
  - Ruimte rond het merk: één pilaarbreedte. Minimale maat 16 px.
- **OG-beeld (`src/lib/og`):** papieren achtergrond, merk links boven, kop in Bricolage, en een mini-scène (assistent, model, antwoord) rechts.

## 7. Fase 4 — UI-componenten

De specificatie staat op bord 2b.

- **`Button.tsx`:**
  - Radius `--radius-control` (10 px), geen pill.
  - De primaire knop heeft een `bg-bg-inverse text-fg-inverse` vulling; hover op opacity 0,88. Er komt geen schaduw en geen translate.
  - Secundair: `ring-1 ring-line-strong`.
  - Ghost blijft.
  - `coral` wordt `danger` (`bg-error`).
  - Maten sm 36, md 44, lg 52 px hoog.
- **`Badge.tsx`:** pill, mono 10,5 px, kapitalen, `tint` + `ink` van het pigment. Stapsoorten:

  | Stapsoort | Pigment |
  |---|---|
  | probleem | clay |
  | idee | lavender |
  | techniek | sky |
  | voorbeeld | mint |
  | check | lemon |
  | samenvatting | peach |

- **`Card.tsx`:** de varianten blijven. `card` heeft een haarlijn en geen schaduw; `raised` krijgt `--shadow-raised` en is alleen voor popover en zwevende elementen.
- **`Progress.tsx`:** ring en balk in de `ink` van het cursuspigment, op het spoor `--line`. De balkhoogte is 3 px.
- **`LessonSidebar.tsx`:**
  - Behoud de boomstructuur, met genummerde mappen, tellers, boomlijn en icoon per lessoort.
  - De kleur wordt rustiger: het map-icoon in `--fg` met een **klein pigmentblokje** (6 × 6 px, `--line-{hue}`) rechtsonder in plaats van een gekleurde map.
  - De actieve les krijgt `--tint-lavender` met een `--line-lavender`-rand, zonder `shadow-pop`.
  - Afgeronde lessen krijgen een vinkje in `--ok`.
- **`LessonChrome.tsx`:**
  - In de stappenbalk is de huidige stap een inkt-gevulde cirkel met papieren cijfer, een afgeronde stap een vinkje in inkt, en een komende stap een omlijnde cirkel.
  - In het kompas komen bovenaan het eyebrow `STAP 2 / 8` en de badge, en een callout in `--info-soft` met `--info-text` kop.
- **`ScenePlayer.tsx`:**
  - De podiumvloer gebruikt de utility `stage`.
  - De bedieningsbalk zweeft onderin het podium (surface, 10 px radius) met: vorige, afspelen/pauze (inkt-rond 42 px), volgende, stapsegmenten, teller in mono, opnieuw, reduced motion.
  - Zoomknoppen staan verticaal rechtsboven.
  - Een geselecteerd object opent een inkt-tooltipkaart linksboven: eyebrow-familie, naam, één zin.
- **`CommandMenu.tsx`:** groepskop is een eyebrow met een pigmentblokje; het actieve item krijgt `--accent-soft`.
- **`AppShell.tsx`:** de topbalk wordt `--bg` met een haarlijn onderaan. De actieve nav-pill is een `surface` met inkt-tekst in plaats van een blauwe rand. Het demo-banner wordt een `surface-quiet`-strook met eyebrow en één ghost-knop.

### 7.1 Overige componenten (allemaal meenemen)

| Component | Wijziging |
|---|---|
| `ui/Badge.tsx` → `Eyebrow` | `text-fg-subtle` in plaats van `text-accent-text`, letterafstand 0,08em (utility `eyebrow`) |
| `ui/Badge.tsx` → `MetaRow` / `MetaItem` | Iconen Lucide 1,6 px in `--fg-subtle`; cijfers in mono tabular |
| `ui/Section.tsx` | `tone="wash"` wordt `tone="tint"` (vlakke `tile` in het onderwerppigment, zonder rand op volle breedte); `inverse` blijft één keer per pagina. In `SectionHeading` vervalt `text-accent-bright` op inverse en wordt `--fg-inverse` met opacity 0,7; de kop wordt `font-semibold` in plaats van `font-bold` (Bricolage 600) |
| `ui/Nav.tsx` → `Breadcrumbs` | Separator `›` in `--fg-subtle`, huidige pagina in `--fg`, Instrument Sans `text-ui` |
| `ui/Nav.tsx` → `PageHeader` | Eyebrow, `h1` (`text-h1`), één regel `text-lead`, rechts maximaal één knop |
| `ui/Nav.tsx` → `FilterPills` | Pill blijft (chips mogen pill). Actief: `bg-bg-inverse text-fg-inverse`; inactief: `surface` met teller in mono |
| `ui/Nav.tsx` → `EmptyState` | Een mini-scène uit de bibliotheek (één object in `dim` plus één in `active`) in plaats van een los icoon; kop `text-h3`, één zin, één knop |
| `ui/Nav.tsx` → `Skeleton` | `bg-bg-muted`. Op het podium: eerst het isometrische raster, daarna de objecten (zie de stage-state "Loading" op bord 1h) |
| `ui/ThemeToggle.tsx` | Ghost-icoonknop van 36 px met radius 10. Zon/maan in Lucide 1,6 px |
| `ui/Reveal.tsx` | Afstand 16 px, 560 ms, `--ease-settle` |
| `ui/CountUp.tsx` | Mono, `tabular-nums`, 900 ms `--ease-move`; meteen eindwaarde bij reduced motion |
| `ui/Progress.tsx` | Ring 5 px, spoor `--line`, waarde in de `ink` van het cursuspigment, percentage in mono in het midden; balk 3 px |
| `learn/Curriculum.tsx` | Modulekop: nummer in mono en titel in `text-h3`, teller rechts; lessen als rij met lessoort-icoon, duur in mono en slotje voor betaald. Geen gekleurde vlakken per module, alleen het pigmentblokje |
| `learn/LessonPlayer.tsx` (tekstles) | Dezelfde schil als de scèneles. De definitiekaart ("Contextvenster") wordt `surface-quiet` met `rule-accent` in de `ink` van het cursuspigment, in plaats van een blauwe linkerrand. Bodytekst `text-lead` en `measure`; vetgedrukte inleiding per alinea blijft |
| `learn/LessonChrome.tsx` → `SCENE_BADGES` | Werk de pigmenten bij volgens §7 (probleem → clay, enzovoort) |
| `learn/LessonSidebar.tsx` → `Folder` | Map in `--fg` met een pigmentblokje van 6 px (`--line-{hue}`); `MODULE_HUES` krijgt de zeven pigmenten |
| `consent/CookieConsent` | `surface-raised` linksonder, max 380 px breed, primaire knop "Accepteren" en secundaire knop "Instellen" |

### 7.2 Schermen (controleer elk scherm na fase 4)

| Scherm | Wat er moet gebeuren |
|---|---|
| **Vandaag** (`/app`) | Groet in `text-display`. Kaart "Verdergaan" als `tile` in het cursuspigment, met een mini-scène rechts in plaats van het lijnicoon. Sectiekoppen zonder gekleurde linkerstreep: eyebrow plus `text-h2`. De weekkaart wordt een `surface`, waarbij de ring in het pigment en de 28-dagenmatrix in `--line` en de `ink` van het pigment staan, niet in blauw. AI Visibility blijft `surface-inverse`, met de trend in `--ok` (licht op donker). De kaarten bij "Hierna" worden `tile` met mini-scène. Badges en prestaties worden chips in `surface` |
| **Les (scène)** | Zoals op bord 1h: boom 288 px, podium (`stage`), kompas 360 px. De legenda onder het podium toont de deeltjestonen uit §5.5. "Wat er verandert" staat in mono met een `+`. De sneltoetsen (`← → stap · R opnieuw · spatie pauze`) zijn kbd-chips in `surface-outline`, mono 10,5 px |
| **Les (onder de vouw)** | "Verdieping" is een `surface` met een accordeonkop. "Afgerond" is een secundaire knop met een vinkje in `--ok`, die na het klikken een `--ok-soft`-vulling krijgt. "Opslaan" is ghost. De notities gebruiken `field` (textarea) in een `surface` met eyebrow NOTITIES en "Privé" rechts. Het cursusmateriaal staat in `surface-quiet`. "Volgende les" is een `surface` die rechts is uitgelijnd, met eyebrow en `text-h3` |
| **Les (tekst)** | Zoals de vorige rij, met de definitiekaart volgens §7.1 |
| **Cursusoverzicht / catalogus** | Cursuskaart: `tile` bovenin met mini-scène (zie bord 1g), meta in mono, titel `text-h3`. Filter met `FilterPills` |
| **Publieke site** | Hero zoals op bord 1g: kop links en een lopende scène rechts op `stage`. Eén `surface-inverse`-CTA per pagina. Geen wassingen |
| **Bouwen / Meten** | Dezelfde componenten. Grafieken in mono-assen, lijnen in `--edge` en vlakken in pigment-tint. Geen verlopen |
| **Zoekpalet, dialogen, menu’s** | `surface-raised` met `--shadow-float`; het actieve item krijgt `--accent-soft` |
| **Lege, laad- en foutstaten** | `EmptyState` en `Skeleton` volgens §7.1. Een fout is een `--error-soft`-strook met een uitleg van één zin en een knop "Opnieuw proberen" |

Doe na fase 4 een visuele ronde langs elke route in `src/app/**/page.tsx`. Elke pagina gebruikt uitsluitend tokens en de utilities uit `globals.v2.css`, en elke rg-controle uit §9 is leeg.

## 8. Fase 5 — Scènes en documentatie

- Migreer `src/content/scenes/*.ts` naar de nieuwe soorten en tonen.
  - Labels mogen nergens meer in blokken staan.
  - Controleer per stap dat `focus` de actieve objecten noemt.
- **Nieuwe normscène** `kcc-agent-assist` (scène 7 op bord 1e): klant belt → telefoonlijn → live transcript → triage → kennisartikelen → agent-assist → KCC-medewerker (beslist) → CRM-samenvatting.
- **Werk bij:**
  - `docs/design-system.md`, met de inhoud van 2a/2b en de tabellen uit §4 en §5;
  - `docs/learning/visual-library.md` en de catalogus, opnieuw gegenereerd met `scripts/visual-catalogue.ts`;
  - `docs/human-ahead/scene-authoring.md`, met de nieuwe soorten en de labelregels.

## 9. Controles (na elke fase)

- `npx tsc --noEmit`
- `npx vitest run`, waaronder `tests/unit/engine.test.ts`: schema, eindtoestanden en **geen overlappende labels, linklabels of notities**.
- `npx playwright test`: responsive op 390/768/1280, axe op de hoofdpagina's en de RAG-les, en elke scènestap en keuze afspelen.
- Zoek met `rg` naar het volgende. Elke zoekopdracht moet leeg uitkomen buiten `globals.css` en migratie-aliassen:
  - `"#0066ff|Outfit|Inter\\b|shadow-pop|wash-|hv-sheen|easeOutBack"`
  - `"#[0-9a-fA-F]{6}"` in `src/components` en `src/content/scenes`
- **Prestaties:** een lespagina met podium moet op een middelmatige laptop rond 60 fps blijven terwijl deeltjes lopen. Statische lagen worden niet per frame opnieuw opgebouwd.

## 10. Niet doen

- Geen nieuwe bouwsteen voor één les. Elke nieuwe soort komt in de bibliotheek, de catalogus en de documentatie.
- Geen kleur die geen betekenis heeft, geen verloop en geen glans.
- Geen tekst op het podium die niet ook in `body` of `alt` staat.
- Geen beweging zonder oorzaak: niets pulseert in rust.
- Geen losse hex-waarden in componenten.
