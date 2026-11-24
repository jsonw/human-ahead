# Storyboard — Crawlen, lezen, indexeren

Scène `crawlen-lezen-indexeren` · versie 1 · les: seo-geo-ai-search/crawlbaarheid-interne-links-en-paginakwaliteit · SEO + GEO: gevonden worden in Google én AI · module "SEO-fundamenten blijven belangrijk"

Gegenereerd uit `src/content/scenes/crawlen-lezen-indexeren.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- De drie stappen waarmee een systeem je pagina vindt, leest en opslaat.
- Wat robots.txt, canonical, sitemap en noindex doen, en wat niet.
- Waarom interne links de goedkoopste verbetering zijn.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `crawler` | Ophalen | Crawler |  | (-5.75, 0.38) | — |
| `sitemap` | Document | Sitemap | een lijst | (-2.69, -2.69) | — |
| `robots` | Grens | robots.txt | mag ophalen? | (0.38, -5.75) | — |
| `pagina` | Website | Pagina | tekst in HTML | (5.75, -0.37) | — |
| `index` | Database | Index | canonical, noindex | (2.69, 2.69) | — |
| `link` | Artikel | Interne link | beschrijvende tekst | (-0.37, 5.75) | — |

## Verbindingen

`sitemap` → `crawler` · `crawler` → `robots` · `robots` → `pagina` · `pagina` → `crawler` · `crawler` → `index` · `link` → `pagina`

## Stappen

### 1. Stap 1: crawlen

**Soort:** Techniek · **duur tijdlijn:** 13127 ms · **wat verandert:** Sitemap, Crawler, robots.txt, Pagina, Sitemap → Crawler, Crawler → robots.txt, robots.txt → Pagina

**Uitleg**

De crawler moet weten dat de URL bestaat (via een link of je sitemap) en hem mogen ophalen (robots.txt). Een pagina zonder inkomende links en buiten de sitemap wordt zelden gevonden.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `sitemap` | 560 | van below |
| 90 | enter | `crawler` | 560 | van below |
| 180 | enter | `robots` | 560 | van below |
| 270 | enter | `pagina` | 560 | van below |
| 0 | focus | `camera` | 900 | op sitemap, crawler, robots, pagina |
| 578 | draw | `sitemap>crawler` | 555 |  |
| 1133 | travel | `sitemap>crawler` | 2189 | 1× data |
| 3402 | draw | `crawler>robots` | 690 |  |
| 4092 | travel | `crawler>robots` | 4379 | 1× request |
| 8551 | draw | `robots>pagina` | 657 |  |
| 9208 | travel | `robots>pagina` | 3839 | 1× ok |
| 13127 | state | `robots` | 0 | ok |

**Tekstalternatief:** Stap 1: crawlen. Verschijnt: Sitemap, Crawler, robots.txt, Pagina. Een pakketje data reist van Sitemap naar Crawler. Een vraag reist van Crawler naar robots.txt. Een bevestiging reist van robots.txt naar Pagina. robots.txt wordt gelukt.

### 2. Stap 2: renderen en lezen

**Soort:** Techniek · **duur tijdlijn:** 5265 ms · **wat verandert:** Pagina → Crawler

**Uitleg**

De crawler haalt HTML op en leest de tekst. Googlebot kan JavaScript uitvoeren, met vertraging; veel AI-crawlers doen dat beperkt of niet. Staat je kerntekst alleen in content die pas na JavaScript verschijnt, dan lezen ze een lege pagina.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op sitemap, crawler, robots, pagina |
| 120 | draw | `pagina>crawler` | 690 |  |
| 810 | travel | `pagina>crawler` | 4375 | 1× data |
| 5265 | state | `pagina` | 0 | ok |

**Tekstalternatief:** Stap 2: renderen en lezen. Een pakketje data reist van Pagina naar Crawler. Pagina wordt gelukt.

### 3. Stap 3: indexeren

**Soort:** Techniek · **duur tijdlijn:** 4884 ms · **wat verandert:** Index, Crawler → Index

**Uitleg**

De pagina wordt opgeslagen en gekoppeld aan onderwerpen en aan jouw bedrijf als entiteit. Canonical kiest de voorkeurs-URL, noindex houdt hem uit de index. Geen van de vier instrumenten is een rankingknop.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `index` | 560 | van below |
| 0 | focus | `camera` | 900 | op sitemap, crawler, robots, pagina, index |
| 308 | draw | `crawler>index` | 657 |  |
| 965 | travel | `crawler>index` | 3839 | 1× data |
| 4884 | state | `index` | 0 | ok |

**Tekstalternatief:** Stap 3: indexeren. Verschijnt: Index. Een pakketje data reist van Crawler naar Index. Index wordt gelukt.

### 4. Interne links: de goedkoopste verbetering

**Soort:** Voorbeeld · **duur tijdlijn:** 5448 ms · **wat verandert:** Interne link, Interne link → Pagina

**Uitleg**

Een link met beschrijvende tekst vanaf een pagina die al gevonden wordt, brengt de crawler bij de volgende. Niet "klik hier", maar "onze warmtepompen voor jaren-80-woningen".

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `link` | 560 | van below |
| 0 | focus | `camera` | 900 | op sitemap, crawler, robots, pagina, index, link |
| 308 | draw | `link>pagina` | 689 |  |
| 997 | travel | `link>pagina` | 4371 | 1× data |
| 5448 | state | `link` | 0 | ok |

**Tekstalternatief:** Interne links: de goedkoopste verbetering. Verschijnt: Interne link. Een pakketje data reist van Interne link naar Pagina. Interne link wordt gelukt.

### 5. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Een pagina staat in de sitemap, maar de kerntekst laadt pas na JavaScript. Wat ziet een AI-crawler?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op sitemap, crawler, robots, pagina, index, link |

**Keuze:** Wat gebeurt er?

- **Vaak een lege pagina** ✓ — Gevonden wel, gelezen niet. De tekst die ertoe doet hoort in de HTML die de server stuurt. *(speelt 2 gebeurtenissen)*
- **Niets aan de hand: de sitemap regelt het** ✗ — De sitemap is een lijst; hij helpt bij vinden, niet bij lezen. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Sitemap, Crawler, robots.txt, Pagina, Index, Interne link.

### 6. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 5791 ms · **wat verandert:** Sitemap → Crawler, Crawler → robots.txt, robots.txt → Pagina, Pagina → Crawler, Crawler → Index, Interne link → Pagina

**Uitleg**

Crawlen, lezen, indexeren; pas daarna speelt kwaliteit. Kerntekst in HTML, en interne links met beschrijvende tekst.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op sitemap, crawler, robots, pagina, index, link |
| 120 | travel | `sitemap>crawler` | 2189 | 1× request |
| 380 | travel | `crawler>robots` | 4379 | 1× request |
| 640 | travel | `robots>pagina` | 3839 | 1× request |
| 900 | travel | `pagina>crawler` | 4375 | 1× request |
| 1160 | travel | `crawler>index` | 3839 | 1× request |
| 1420 | travel | `link>pagina` | 4371 | 1× request |
| 1680 | state | `pagina` | 0 | ok |
| 1680 | state | `index` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Sitemap naar Crawler. Een vraag reist van Crawler naar robots.txt. Een vraag reist van robots.txt naar Pagina. Een vraag reist van Pagina naar Crawler. Een vraag reist van Crawler naar Index. Een vraag reist van Interne link naar Pagina. Pagina wordt gelukt. Index wordt gelukt.
