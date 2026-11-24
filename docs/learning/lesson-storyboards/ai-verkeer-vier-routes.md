# Storyboard — Vier routes van AI-antwoord naar je site

Scène `ai-verkeer-vier-routes` · versie 1 · les: seo-geo-ai-search/waar-komt-ai-verkeer-vandaan · SEO + GEO: gevonden worden in Google én AI · module "AI-verkeer meten"

Gegenereerd uit `src/content/scenes/ai-verkeer-vier-routes.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Langs welke vier routes een bezoeker vanuit een AI-assistent op je site komt.
- Welke daarvan je in analytics terugziet.
- Waarom AI-verkeer in je rapport altijd een ondergrens is.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `ai` | AI-assistent | AI-assistent | chatgpt.com, perplexity.ai | (-5.75, 0.38) | — |
| `klik` | Website | Klik met referrer | zichtbaar als referral | (-2.69, -2.69) | — |
| `direct` | Website | Zonder referrer | telt als direct | (0.38, -5.75) | — |
| `zoek` | Ophalen | Later googelen | telt als organisch | (5.75, -0.37) | — |
| `typen` | Telefoon | Naam onthouden | later intypen | (2.69, 2.69) | — |
| `analytics` | Dashboard | Analytics | ziet één route goed | (-0.37, 5.75) | — |

## Verbindingen

`ai` → `klik` · `klik` → `analytics` · `ai` → `direct` · `ai` → `zoek` · `ai` → `typen` · `direct` → `analytics` · `zoek` → `analytics`

## Stappen

### 1. Een assistent is een verwijzer

**Soort:** Idee · **duur tijdlijn:** 7892 ms · **wat verandert:** AI-assistent, Klik met referrer, Analytics, AI-assistent → Klik met referrer, Klik met referrer → Analytics

**Uitleg**

Klikt iemand in een antwoord op een link, dan stuurt de browser meestal het verwijzingsadres mee. Je analytics ziet dan chatgpt.com als bron. Dat is de ene route die je goed ziet.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `ai` | 560 | van below |
| 90 | enter | `klik` | 560 | van below |
| 180 | enter | `analytics` | 560 | van below |
| 0 | focus | `camera` | 900 | op ai, klik, analytics |
| 488 | draw | `ai>klik` | 555 |  |
| 1043 | travel | `ai>klik` | 2189 | 1× request |
| 3312 | draw | `klik>analytics` | 657 |  |
| 3969 | travel | `klik>analytics` | 3843 | 1× data |
| 7892 | state | `klik` | 0 | ok |

**Tekstalternatief:** Een assistent is een verwijzer. Verschijnt: AI-assistent, Klik met referrer, Analytics. Een vraag reist van AI-assistent naar Klik met referrer. Een pakketje data reist van Klik met referrer naar Analytics. Klik met referrer wordt gelukt.

### 2. Drie routes zitten verstopt

**Soort:** Probleem · **duur tijdlijn:** 15358 ms · **wat verandert:** Zonder referrer, Later googelen, Naam onthouden, AI-assistent → Zonder referrer, AI-assistent → Later googelen, AI-assistent → Naam onthouden

**Uitleg**

Zonder referrer telt het bezoek als direct. Wie de naam onthoudt en later googelt, telt als organisch. Wie het later intypt, ook als direct. Drie van de vier routes zie je niet als AI-verkeer.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `direct` | 560 | van below |
| 90 | enter | `zoek` | 560 | van below |
| 180 | enter | `typen` | 560 | van below |
| 0 | focus | `camera` | 900 | op ai, klik, analytics, direct, zoek, typen |
| 488 | draw | `ai>direct` | 690 |  |
| 1178 | travel | `ai>direct` | 4379 | 1× request |
| 5637 | draw | `ai>zoek` | 690 |  |
| 6327 | travel | `ai>zoek` | 4375 | 1× request |
| 10782 | draw | `ai>typen` | 657 |  |
| 11439 | travel | `ai>typen` | 3839 | 1× request |
| 15358 | state | `direct` | 0 | warn |
| 15358 | state | `zoek` | 0 | warn |
| 15358 | state | `typen` | 0 | warn |

**Tekstalternatief:** Drie routes zitten verstopt. Verschijnt: Zonder referrer, Later googelen, Naam onthouden. Een vraag reist van AI-assistent naar Zonder referrer. Een vraag reist van AI-assistent naar Later googelen. Een vraag reist van AI-assistent naar Naam onthouden. Zonder referrer wordt een waarschuwing. Later googelen wordt een waarschuwing. Naam onthouden wordt een waarschuwing.

### 3. AI-verkeer is altijd een ondergrens

**Soort:** Techniek · **duur tijdlijn:** 10405 ms · **wat verandert:** Zonder referrer → Analytics, Later googelen → Analytics

**Uitleg**

Wat je meet, is het deel met een herkenbare referrer. Rapporteer het ook zo: "minstens". Leg je definitie (domeinen, parameters, datum) vast vóór je gaat meten.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op ai, klik, analytics, direct, zoek, typen |
| 120 | draw | `direct>analytics` | 690 |  |
| 810 | travel | `direct>analytics` | 4375 | 1× data |
| 5265 | draw | `zoek>analytics` | 689 |  |
| 5954 | travel | `zoek>analytics` | 4371 | 1× data |
| 10405 | state | `analytics` | 0 | warn |

**Tekstalternatief:** AI-verkeer is altijd een ondergrens. Een pakketje data reist van Zonder referrer naar Analytics. Een pakketje data reist van Later googelen naar Analytics. Analytics wordt een waarschuwing.

### 4. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je AI-referral-verkeer is 2% van je bezoek. Wat zeg je in de directievergadering?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op ai, klik, analytics, direct, zoek, typen |

**Keuze:** Wat is de eerlijke zin?

- **"Minstens 2% komt herkenbaar uit AI-assistenten"** ✓ — Een ondergrens, zo benoemd. De andere drie routes zitten in direct en organisch. *(speelt 2 gebeurtenissen)*
- **"2% van ons verkeer komt uit AI"** ✗ — Dat is het zichtbare deel. Zonder "minstens" onderschat iedereen in de kamer het echte aandeel. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: AI-assistent, Klik met referrer, Analytics, Zonder referrer, Later googelen, Naam onthouden.

### 5. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 6051 ms · **wat verandert:** AI-assistent → Klik met referrer, Klik met referrer → Analytics, AI-assistent → Zonder referrer, AI-assistent → Later googelen, AI-assistent → Naam onthouden, Zonder referrer → Analytics, Later googelen → Analytics

**Uitleg**

Vier routes, één goed zichtbaar. AI-referral-verkeer is een ondergrens; rapporteer het zo en leg je definitie vast vóór je meet.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op ai, klik, analytics, direct, zoek, typen |
| 120 | travel | `ai>klik` | 2189 | 1× request |
| 380 | travel | `klik>analytics` | 3843 | 1× request |
| 640 | travel | `ai>direct` | 4379 | 1× request |
| 900 | travel | `ai>zoek` | 4375 | 1× request |
| 1160 | travel | `ai>typen` | 3839 | 1× request |
| 1420 | travel | `direct>analytics` | 4375 | 1× request |
| 1680 | travel | `zoek>analytics` | 4371 | 1× request |
| 1940 | state | `analytics` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van AI-assistent naar Klik met referrer. Een vraag reist van Klik met referrer naar Analytics. Een vraag reist van AI-assistent naar Zonder referrer. Een vraag reist van AI-assistent naar Later googelen. Een vraag reist van AI-assistent naar Naam onthouden. Een vraag reist van Zonder referrer naar Analytics. Een vraag reist van Later googelen naar Analytics. Analytics wordt gelukt.
