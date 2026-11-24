# Storyboard — Vermelding, citatie, zichtbaarheid, verkeer, conversie

Scène `vermelding-citatie-zichtbaarheid` · versie 1 · les: seo-geo-ai-search/verkeer-vermelding-citatie-zichtbaarheid-conversie · SEO + GEO: gevonden worden in Google én AI · module "AI-zichtbaarheid meten"

Gegenereerd uit `src/content/scenes/vermelding-citatie-zichtbaarheid.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Vijf begrippen die door elkaar worden gebruikt, scherp uit elkaar.
- Waarom verkeer en zichtbaarheid twee werelden zijn die je nooit optelt.
- Antwoord op "hoe doen we het in AI?" met twee getallen.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `vraag` | Klantvraag | Vraag aan AI |  | (-8.16, 2.14) | — |
| `antwoord` | Antwoord | Antwoord |  | (-4.72, -1.29) | — |
| `vermelding` | Artikel | Vermelding | je naam staat erin | (-1.29, -4.72) | — |
| `citatie` | Document | Citatie | je pagina is bron | (2.14, -8.16) | — |
| `zichtbaarheid` | Rapport | Zichtbaarheid | aandeel over de monitorset | (6.44, -0.42) | — |
| `verkeer` | Website | Verkeer | in analytics | (3.01, 3.01) | — |
| `conversie` | Goedkeuring | Conversie | iemand doet iets | (-0.42, 6.44) | — |

## Verbindingen

`vraag` → `antwoord` · `antwoord` → `vermelding` · `antwoord` → `citatie` · `vermelding` → `zichtbaarheid` · `citatie` → `zichtbaarheid` · `citatie` → `verkeer` · `verkeer` → `conversie`

## Stappen

### 1. Het begint in het antwoord

**Soort:** Idee · **duur tijdlijn:** 12490 ms · **wat verandert:** Vraag aan AI, Antwoord, Vermelding, Citatie, Vraag aan AI → Antwoord, Antwoord → Vermelding, Antwoord → Citatie

**Uitleg**

Een systeem noemt je (vermelding) of wijst je pagina aan als bron (citatie). Citatie is sterker: je content is gebruikt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `vraag` | 560 | van below |
| 90 | enter | `antwoord` | 560 | van below |
| 180 | enter | `vermelding` | 560 | van below |
| 270 | enter | `citatie` | 560 | van below |
| 0 | focus | `camera` | 900 | op vraag, antwoord, vermelding, citatie |
| 578 | draw | `vraag>antwoord` | 571 |  |
| 1149 | travel | `vraag>antwoord` | 2454 | 1× request |
| 3683 | draw | `antwoord>vermelding` | 571 |  |
| 4254 | travel | `antwoord>vermelding` | 2450 | 1× response |
| 6784 | draw | `antwoord>citatie` | 722 |  |
| 7506 | travel | `antwoord>citatie` | 4904 | 1× response |
| 12490 | state | `citatie` | 0 | ok |

**Tekstalternatief:** Het begint in het antwoord. Verschijnt: Vraag aan AI, Antwoord, Vermelding, Citatie. Een vraag reist van Vraag aan AI naar Antwoord. Een antwoord reist van Antwoord naar Vermelding. Een antwoord reist van Antwoord naar Citatie. Citatie wordt gelukt.

### 2. Zichtbaarheid: een aandeel, geen gevoel

**Soort:** Techniek · **duur tijdlijn:** 10434 ms · **wat verandert:** Zichtbaarheid, Vermelding → Zichtbaarheid, Citatie → Zichtbaarheid

**Uitleg**

Over een vaste set vragen (de monitorset): in hoeveel antwoorden kom je voor? Dat aandeel is je zichtbaarheid. Het meet het antwoord, niet je site.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `zichtbaarheid` | 560 | van below |
| 0 | focus | `camera` | 900 | op vraag, antwoord, vermelding, citatie, zichtbaarheid |
| 308 | draw | `vermelding>zichtbaarheid` | 685 |  |
| 993 | travel | `vermelding>zichtbaarheid` | 4296 | 1× data |
| 5369 | draw | `citatie>zichtbaarheid` | 685 |  |
| 6054 | travel | `citatie>zichtbaarheid` | 4300 | 1× data |
| 10434 | state | `zichtbaarheid` | 0 | ok |

**Tekstalternatief:** Zichtbaarheid: een aandeel, geen gevoel. Verschijnt: Zichtbaarheid. Een pakketje data reist van Vermelding naar Zichtbaarheid. Een pakketje data reist van Citatie naar Zichtbaarheid. Zichtbaarheid wordt gelukt.

### 3. Verkeer en conversie: de andere wereld

**Soort:** Techniek · **duur tijdlijn:** 8564 ms · **wat verandert:** Verkeer, Conversie, Citatie → Verkeer, Verkeer → Conversie

**Uitleg**

Een deel van de mensen klikt door (verkeer, in analytics) en een deel daarvan doet iets (conversie). Verkeer en zichtbaarheid meten verschillende momenten en kunnen los van elkaar bewegen. Optellen vernietigt de informatie.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `verkeer` | 560 | van below |
| 90 | enter | `conversie` | 560 | van below |
| 0 | focus | `camera` | 900 | op vraag, antwoord, vermelding, citatie, zichtbaarheid, verkeer, conversie |
| 398 | draw | `citatie>verkeer` | 685 |  |
| 1083 | travel | `citatie>verkeer` | 4300 | 1× request |
| 5463 | draw | `verkeer>conversie` | 571 |  |
| 6034 | travel | `verkeer>conversie` | 2450 | 1× ok |
| 8564 | state | `verkeer` | 0 | ok |
| 8564 | state | `conversie` | 0 | ok |

**Tekstalternatief:** Verkeer en conversie: de andere wereld. Verschijnt: Verkeer, Conversie. Een vraag reist van Citatie naar Verkeer. Een bevestiging reist van Verkeer naar Conversie. Verkeer wordt gelukt. Conversie wordt gelukt.

### 4. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

"Hoe doen we het in AI?" vraagt je compagnon. Wat antwoord je?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op vraag, antwoord, vermelding, citatie, zichtbaarheid, verkeer, conversie |

**Keuze:** Welk antwoord klopt?

- **Twee getallen: zichtbaarheid én verkeer** ✓ — Eén getal verbergt altijd de helft. Zichtbaarheid zegt wat AI doet; verkeer zegt wat mensen doen. *(speelt 5 gebeurtenissen)*
- **Eén totaalcijfer** ✗ — Een totaal telt twee werelden op die los van elkaar bewegen. Je weet dan niet meer welke kant omhoog ging. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Vraag aan AI, Antwoord, Vermelding, Citatie, Zichtbaarheid, Verkeer, Conversie.

### 5. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 5720 ms · **wat verandert:** Vraag aan AI → Antwoord, Antwoord → Vermelding, Antwoord → Citatie, Vermelding → Zichtbaarheid, Citatie → Zichtbaarheid, Citatie → Verkeer, Verkeer → Conversie

**Uitleg**

Vermelding en citatie in het antwoord, zichtbaarheid als aandeel over de monitorset, verkeer en conversie in analytics. Twee werelden; altijd twee getallen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op vraag, antwoord, vermelding, citatie, zichtbaarheid, verkeer, conversie |
| 120 | travel | `vraag>antwoord` | 2454 | 1× request |
| 380 | travel | `antwoord>vermelding` | 2450 | 1× request |
| 640 | travel | `antwoord>citatie` | 4904 | 1× request |
| 900 | travel | `vermelding>zichtbaarheid` | 4296 | 1× request |
| 1160 | travel | `citatie>zichtbaarheid` | 4300 | 1× request |
| 1420 | travel | `citatie>verkeer` | 4300 | 1× request |
| 1680 | travel | `verkeer>conversie` | 2450 | 1× request |

**Tekstalternatief:** Samengevat. Een vraag reist van Vraag aan AI naar Antwoord. Een vraag reist van Antwoord naar Vermelding. Een vraag reist van Antwoord naar Citatie. Een vraag reist van Vermelding naar Zichtbaarheid. Een vraag reist van Citatie naar Zichtbaarheid. Een vraag reist van Citatie naar Verkeer. Een vraag reist van Verkeer naar Conversie.
