# Storyboard — Per kanaal: wat consistent moet zijn

Scène `per-kanaal-wat-consistent-moet-zijn` · versie 1 · les: seo-geo-ai-search/per-kanaal-wat-consistent-moet-zijn · SEO + GEO: gevonden worden in Google én AI · module "Je kanalen AI-ready maken"

Gegenereerd uit `src/content/scenes/per-kanaal-wat-consistent-moet-zijn.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- De vijf elementen die op elk kanaal hetzelfde moeten zijn, en wat per kanaal juist mag verschillen.
- Hoe een bron-van-waarheid-document eruitziet dat je in tien minuten schrijft en jaren gebruikt.
- Per kanaal de drie dingen die je controleert.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `bron` | Document | Bron van waarheid | Van Dijk: acht regels | (-14.98, -6.02) | — |
| `website` | Website | Website | footer, 'Over ons', contact | (-10.5, -10.5) | — |
| `profiel` | App | Bedrijfsprofiel | categorie, diensten, gebied | (-6.02, -14.98) | — |
| `linkedin` | Team | LinkedIn | bedrijfspagina en profielen | (4.48, -4.48) | — |
| `reviews` | Beoordeling | Reviews | naam, adres, reacties | (0, 0) | — |
| `markup` | Fragmenten | Markup | Organization, zelfde naam | (-4.48, 4.48) | — |
| `systeem` | Ophalen | AI-systeem | leest alle kanalen | (10.5, 10.5) | — |

## Verbindingen

`website` → `systeem` · `profiel` → `systeem` · `linkedin` → `systeem` · `bron` → `website` · `bron` → `profiel` · `bron` → `linkedin` · `bron` → `reviews` · `markup` → `website` · `bron` → `markup` · `markup` → `systeem`

## Stappen

### 1. Vier kanalen, vier beschrijvingen

**Soort:** Probleem · **duur tijdlijn:** 6518 ms · **wat verandert:** Website, AI-systeem, Bedrijfsprofiel, LinkedIn, Website → AI-systeem, Bedrijfsprofiel → AI-systeem, LinkedIn → AI-systeem

**Uitleg**

Consistentie klinkt als een detail. Het is de basis van entiteitshelderheid, het criterium dat in de GEO-audit het zwaarst weegt. Een systeem dat op vier kanalen vier beschrijvingen vindt, kiest geen gemiddelde; het kiest een ander bedrijf als bron.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `website` | 560 | van below |
| 90 | enter | `systeem` | 560 | van below |
| 180 | enter | `profiel` | 560 | van below |
| 270 | enter | `linkedin` | 560 | van below |
| 0 | focus | `camera` | 900 | op website, systeem, profiel, linkedin |
| 578 | draw | `website>systeem` | 600 |  |
| 1178 | travel | `website>systeem` | 1300 | 1× data |
| 2558 | draw | `profiel>systeem` | 600 |  |
| 3158 | travel | `profiel>systeem` | 1300 | 1× data |
| 4538 | draw | `linkedin>systeem` | 600 |  |
| 5138 | travel | `linkedin>systeem` | 1300 | 1× data |
| 6518 | state | `systeem` | 0 | warn |

**Tekstalternatief:** Vier kanalen, vier beschrijvingen. Verschijnt: Website, AI-systeem, Bedrijfsprofiel, LinkedIn. Een pakketje data reist van Website naar AI-systeem. Een pakketje data reist van Bedrijfsprofiel naar AI-systeem. Een pakketje data reist van LinkedIn naar AI-systeem. AI-systeem wordt een waarschuwing.

### 2. Vijf elementen, overal hetzelfde

**Soort:** Idee · **duur tijdlijn:** 1468 ms · **wat verandert:** Bron van waarheid

**Uitleg**

Naam, beschrijving, diensten, locaties, bewijs. Die vijf moeten op elk kanaal letterlijk overeenkomen. Alles daarbuiten mag per kanaal verschillen in toon en lengte. Ze staan in één document: de bron van waarheid, waaruit je altijd knipt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `bron` | 560 | van below |
| 0 | focus | `camera` | 900 | op website, systeem, profiel, linkedin, bron |
| 308 | highlight | `bron` | 260 | aan |
| 308 | state | `bron` | 0 | ok |
| 308 | state | `systeem` | 0 | idle |
| 1208 | highlight | `bron` | 260 | uit |

**Tekstalternatief:** Vijf elementen, overal hetzelfde. Verschijnt: Bron van waarheid. Bron van waarheid wordt gelukt. AI-systeem wordt rustig.

### 3. Naam, kernzin, diensten, locaties

**Soort:** Techniek · **duur tijdlijn:** 6021 ms · **wat verandert:** Bron van waarheid → Website, Bron van waarheid → Bedrijfsprofiel, Bron van waarheid → LinkedIn

**Uitleg**

Eén schrijfwijze van de naam, ook in de footer en de gestructureerde data. Eén kernzin die zegt wat je doet en voor wie: de zin die een systeem letterlijk zou kunnen overnemen. Eén dienstenlijst, met dezelfde woorden. Eén formulering voor vestigingsadres en werkgebied.
Als je site 'warmtepompen' zegt, zegt je bedrijfsprofiel niet 'duurzame verwarming'. Dat is voor een mens hetzelfde en voor een systeem twee dingen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op website, systeem, profiel, linkedin, bron |
| 120 | draw | `bron>website` | 561 |  |
| 681 | travel | `bron>website` | 1300 | 1× data |
| 2061 | draw | `bron>profiel` | 600 |  |
| 2661 | travel | `bron>profiel` | 1300 | 1× data |
| 4041 | draw | `bron>linkedin` | 600 |  |
| 4641 | travel | `bron>linkedin` | 1300 | 1× data |
| 6021 | state | `website` | 0 | ok |
| 6021 | state | `profiel` | 0 | ok |
| 6021 | state | `linkedin` | 0 | ok |

**Tekstalternatief:** Naam, kernzin, diensten, locaties. Een pakketje data reist van Bron van waarheid naar Website. Een pakketje data reist van Bron van waarheid naar Bedrijfsprofiel. Een pakketje data reist van Bron van waarheid naar LinkedIn. Website wordt gelukt. Bedrijfsprofiel wordt gelukt. LinkedIn wordt gelukt.

### 4. Bewijs, en wat wél mag verschillen

**Soort:** Techniek · **duur tijdlijn:** 2288 ms · **wat verandert:** Reviews, Bron van waarheid → Reviews

**Uitleg**

Bewijs (reviews, cases, mensen met naam en rol) hoeft niet overal hetzelfde te zijn, maar moet overal naar hetzelfde verwijzen: dezelfde projecten, dezelfde mensen, geen cijfers die elkaar tegenspreken.
Wat wél mag verschillen: toon, lengte, welk voorbeeld je kiest, welke foto. LinkedIn mag zakelijker klinken dan je site. Je bedrijfsprofiel mag korter zijn. De feiten blijven gelijk.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `reviews` | 560 | van below |
| 0 | focus | `camera` | 900 | op website, systeem, profiel, linkedin, bron, reviews |
| 308 | draw | `bron>reviews` | 600 |  |
| 908 | travel | `bron>reviews` | 1300 | 1× data |
| 2288 | state | `reviews` | 0 | ok |

**Tekstalternatief:** Bewijs, en wat wél mag verschillen. Verschijnt: Reviews. Een pakketje data reist van Bron van waarheid naar Reviews. Reviews wordt gelukt.

### 5. De gestructureerde data is ook een kanaal

**Soort:** Techniek · **duur tijdlijn:** 6148 ms · **wat verandert:** Markup, Markup · Website, Bron van waarheid → Markup, Markup → AI-systeem

**Uitleg**

De Organization-markup uit module 5 is voor een systeem een directe bron over je entiteit. Hij moet dezelfde naam, beschrijving en locatie bevatten als de rest.

> **Studio Noord.** Een site waar de footer 'Studio Noord' zegt en de markup 'Studio Noord Interieurarchitecten B.V.' heeft al op de eigen pagina een inconsistentie.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `markup` | 560 | van below |
| 0 | focus | `camera` | 900 | op bron, website, markup, systeem |
| 308 | highlight | `markup` | 260 | aan |
| 308 | draw | `markup>website` | 600 |  |
| 1028 | draw | `bron>markup` | 600 |  |
| 1628 | travel | `bron>markup` | 1300 | 1× data |
| 3008 | draw | `markup>systeem` | 600 |  |
| 3608 | travel | `markup>systeem` | 1300 | 1× data |
| 4988 | state | `markup` | 0 | warn |
| 5888 | highlight | `markup` | 260 | uit |

**Tekstalternatief:** De gestructureerde data is ook een kanaal. Verschijnt: Markup. Markup hoort bij Website. Een pakketje data reist van Bron van waarheid naar Markup. Een pakketje data reist van Markup naar AI-systeem. Markup wordt een waarschuwing.

### 6. De bron van waarheid van Van Dijk

**Soort:** Voorbeeld · **duur tijdlijn:** 4040 ms · **wat verandert:** Bron van waarheid → Bedrijfsprofiel, Bron van waarheid → LinkedIn

**Uitleg**

Kernzin: 'Van Dijk Installatie plaatst en onderhoudt warmtepompen, cv-installaties en elektra voor woningen en kleine bedrijven in Amersfoort en omgeving.' Dienstenlijst, werkgebied met vijf plaatsen, twee monteurs met naam en certificering, en drie vaste stukken bewijs.

> **Van Dijk Installatie.** Acht regels. Het bedrijfsprofiel en LinkedIn zijn daarna in twintig minuten aangepast.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op website, systeem, profiel, linkedin, bron, reviews, markup |
| 120 | highlight | `bron` | 260 | aan |
| 120 | travel | `bron>profiel` | 1300 | 1× data |
| 1500 | travel | `bron>linkedin` | 1300 | 1× data |
| 2880 | state | `bron` | 0 | ok |
| 2880 | state | `markup` | 0 | ok |
| 2880 | state | `profiel` | 0 | ok |
| 2880 | state | `linkedin` | 0 | ok |
| 3780 | highlight | `bron` | 260 | uit |

**Tekstalternatief:** De bron van waarheid van Van Dijk. Een pakketje data reist van Bron van waarheid naar Bedrijfsprofiel. Een pakketje data reist van Bron van waarheid naar LinkedIn. Bron van waarheid wordt gelukt. Markup wordt gelukt. Bedrijfsprofiel wordt gelukt. LinkedIn wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je site zegt 'warmtepompen', je bedrijfsprofiel zegt 'duurzame verwarmingsoplossingen'. Is dat een probleem?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op website, systeem, profiel, linkedin, bron, reviews, markup |

**Keuze:** Twee woorden voor dezelfde dienst?

- **Ja: overal dezelfde woorden uit de dienstenlijst** ✓ — Voor een mens hetzelfde, voor een systeem twee verschillende diensten. Synoniemen zijn voor systemen verschillende dingen; knip de woorden uit de bron van waarheid. *(speelt 4 gebeurtenissen)*
- **Nee: het betekent hetzelfde, alleen de toon verschilt** ✗ — Toon en lengte mogen verschillen; de dienstenlijst moet letterlijk gelijk zijn. Anders vindt het systeem twee beschrijvingen van wat je doet. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Website, AI-systeem, Bedrijfsprofiel, LinkedIn, Bron van waarheid, Reviews, Markup.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 3500 ms · **wat verandert:** Website → AI-systeem, Bedrijfsprofiel → AI-systeem, LinkedIn → AI-systeem, Bron van waarheid → Website, Bron van waarheid → Bedrijfsprofiel, Bron van waarheid → LinkedIn, Bron van waarheid → Reviews, Markup · Website, Bron van waarheid → Markup, Markup → AI-systeem

**Uitleg**

Vijf elementen overal gelijk: naam, kernzin, dienstenlijst, locaties, bewijs. Toon en lengte mogen verschillen. Dezelfde woorden voor dezelfde diensten; synoniemen zijn voor systemen verschillende dingen. Eén bron-van-waarheid-document van acht regels, waaruit je altijd knipt. De gestructureerde data op je eigen site is ook een kanaal dat moet kloppen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op website, systeem, profiel, linkedin, bron, reviews, markup |
| 120 | travel | `website>systeem` | 1300 | 1× request |
| 380 | travel | `profiel>systeem` | 1300 | 1× request |
| 640 | travel | `linkedin>systeem` | 1300 | 1× request |
| 900 | travel | `bron>website` | 1300 | 1× request |
| 1160 | travel | `bron>profiel` | 1300 | 1× request |
| 1420 | travel | `bron>linkedin` | 1300 | 1× request |
| 1680 | travel | `bron>reviews` | 1300 | 1× request |
| 1940 | travel | `bron>markup` | 1300 | 1× request |
| 2200 | travel | `markup>systeem` | 1300 | 1× request |
| 2460 | state | `bron` | 0 | ok |
| 2460 | state | `website` | 0 | ok |
| 2460 | state | `profiel` | 0 | ok |
| 2460 | state | `linkedin` | 0 | ok |
| 2460 | state | `reviews` | 0 | ok |
| 2460 | state | `markup` | 0 | ok |
| 2460 | state | `systeem` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Website naar AI-systeem. Een vraag reist van Bedrijfsprofiel naar AI-systeem. Een vraag reist van LinkedIn naar AI-systeem. Een vraag reist van Bron van waarheid naar Website. Een vraag reist van Bron van waarheid naar Bedrijfsprofiel. Een vraag reist van Bron van waarheid naar LinkedIn. Een vraag reist van Bron van waarheid naar Reviews. Markup hoort bij Website. Een vraag reist van Bron van waarheid naar Markup. Een vraag reist van Markup naar AI-systeem. Bron van waarheid wordt gelukt. Website wordt gelukt. Bedrijfsprofiel wordt gelukt. LinkedIn wordt gelukt. Reviews wordt gelukt. Markup wordt gelukt. AI-systeem wordt gelukt.
