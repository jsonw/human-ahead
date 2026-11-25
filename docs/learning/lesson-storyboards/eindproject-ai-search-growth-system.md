# Storyboard — Eindproject: AI Search Growth System

Scène `eindproject-ai-search-growth-system` · versie 1 · les: seo-geo-ai-search/eindproject-ai-search-growth-system · SEO + GEO: gevonden worden in Google én AI · module "GEO-audit en groeisysteem"

Gegenereerd uit `src/content/scenes/eindproject-ai-search-growth-system.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Zeven onderdelen, één document, één dashboard. Geen nieuw werk; alles op één plek in herhaalbare vorm.
- Vijf dimensies los van elkaar, elk met steekproef, 'minstens' of datum. Nooit één samengesteld getal.
- Het plan heeft drie blokken met een verwachte beweging per blok, opgeschreven vóór je begint.
- Drie tests: overdracht, maand, bewijs. Her-audit op dag 91.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `seo` | Rapport | SEO-baseline | Studio Noord: ruim 1.500 | (-8.55, 1.05) | — |
| `referral` | Website | AI-referral | minstens 312 | (-5.35, -2.15) | — |
| `visibility` | Spreadsheet | AI-visibility | genoemd 12 van 60 | (-2.15, -5.35) | — |
| `benchmark` | Klanten | Benchmark | verliest op onderwerpdekking | (1.05, -8.55) | — |
| `audit` | Test | GEO-audit | 68, 54 en 71 | (6.95, 0.55) | — |
| `plan` | Agenda | 90-dagenplan | drie blokken, dag 91 | (3.75, 3.75) | — |
| `dashboard` | Dashboard | Meetdashboard | één rij per maand | (0.55, 6.95) | — |

## Verbindingen

`benchmark` → `visibility` · `audit` → `plan` · `benchmark` → `plan` · `seo` → `dashboard` · `referral` → `dashboard` · `visibility` → `dashboard` · `audit` → `dashboard` · `plan` → `dashboard`

## Stappen

### 1. Zeven onderdelen, één document

**Soort:** Idee · **duur tijdlijn:** 920 ms · **wat verandert:** SEO-baseline, AI-referral, AI-visibility, Benchmark, GEO-audit

**Uitleg**

Het AI Search Growth System is geen nieuw werk; het is alles wat je al hebt gemaakt, op één plek, in een vorm die iemand anders kan lezen en jij over negentig dagen kunt herhalen. Bovenaan: de datum, de methode in één zin per meting, en 'Alle cijfers zijn ondergrenzen of interne meetlatten; dit document voorspelt geen rankings.'

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `seo` | 560 | van below |
| 90 | enter | `referral` | 560 | van below |
| 180 | enter | `visibility` | 560 | van below |
| 270 | enter | `benchmark` | 560 | van below |
| 360 | enter | `audit` | 560 | van below |
| 0 | focus | `camera` | 900 | op seo, referral, visibility, benchmark, audit |

**Tekstalternatief:** Zeven onderdelen, één document. Verschijnt: SEO-baseline, AI-referral, AI-visibility, Benchmark, GEO-audit.

### 2. Stap 1 tot 3: drie baselines

**Soort:** Techniek · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

SEO-baseline: klikken en vertoningen per maand, de tien sterkste pagina's en zoekopdrachten, en de technische status in vier regels. Het referentiepunt waar de rest tegen afsteekt.
AI-referral-baseline: sessies in 90 dagen, per bron, met 'minstens' voor elk aantal. AI-visibility-baseline: het document uit module 7, ongewijzigd, met vermelding en citatie als 'x van 60 (y%)'.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op seo, referral, visibility, benchmark, audit |
| 120 | state | `seo` | 0 | ok |
| 120 | state | `referral` | 0 | ok |
| 120 | state | `visibility` | 0 | ok |

**Tekstalternatief:** Stap 1 tot 3: drie baselines. SEO-baseline wordt gelukt. AI-referral wordt gelukt. AI-visibility wordt gelukt.

### 3. Stap 4 en 5: benchmark en audit

**Soort:** Techniek · **duur tijdlijn:** 900 ms · **wat verandert:** Benchmark · AI-visibility

**Uitleg**

Het raster uit module 10, met de cellen 'onverklaard' erin, plus één alinea die het verbindt met de visibility baseline: wie wint op de vraag die jij het liefst wint, en wat heeft zijn geciteerde pagina dat de jouwe niet heeft?
De GEO-audit voor je drie pagina's, met datum en één interpretatiezin per pagina: 'Op onze checklist van zichtbare factoren slaagt x%.' Geen vergelijking met concurrenten; daar is het raster voor.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op seo, referral, visibility, benchmark, audit |
| 120 | draw | `benchmark>visibility` | 561 |  |
| 801 | state | `benchmark` | 0 | ok |
| 801 | state | `audit` | 0 | ok |

**Tekstalternatief:** Stap 4 en 5: benchmark en audit. Benchmark hoort bij AI-visibility. Benchmark wordt gelukt. GEO-audit wordt gelukt.

### 4. Stap 6: het plan in drie blokken

**Soort:** Techniek · **duur tijdlijn:** 2869 ms · **wat verandert:** 90-dagenplan, GEO-audit · 90-dagenplan, Benchmark · 90-dagenplan

**Uitleg**

Verdeel de actielijst over drie blokken van dertig dagen, per blok met de meting die zou moeten bewegen. Blok 1 meestal entiteit en vindbaarheid: minder onjuiste beweringen. Blok 2 de pagina voor je waardevolste vraag: citatie op die vraag. Blok 3 het cluster en de kanalen: vermelding over de hele set. Schrijf de verwachting op vóór je begint.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `plan` | 560 | van below |
| 0 | focus | `camera` | 900 | op seo, referral, visibility, benchmark, audit, plan |
| 308 | highlight | `plan` | 260 | aan |
| 308 | draw | `audit>plan` | 561 |  |
| 989 | draw | `benchmark>plan` | 600 |  |
| 1709 | state | `plan` | 0 | ok |
| 2609 | highlight | `plan` | 260 | uit |

**Tekstalternatief:** Stap 6: het plan in drie blokken. Verschijnt: 90-dagenplan. GEO-audit hoort bij 90-dagenplan. Benchmark hoort bij 90-dagenplan. 90-dagenplan wordt gelukt.

### 5. Stap 7: het meetdashboard

**Soort:** Techniek · **duur tijdlijn:** 8909 ms · **wat verandert:** Meetdashboard, SEO-baseline → Meetdashboard, AI-referral → Meetdashboard, AI-visibility → Meetdashboard, GEO-audit → Meetdashboard, 90-dagenplan · Meetdashboard

**Uitleg**

Eén rij per maand, vijf kolommen: organisch zoekverkeer, AI-referral (minstens), vermelding (x van 60), citatie (x van 60), auditscore per pagina. Vul de eerste rij met de baselines en hang het aan de maandafspraak. Bovenaan: 'Conclusies na drie rijen, niet na één.'

> **Vijf losse getallen.** Niet optellen, niet middelen, geen 'AI-score van 61'. Verkeer en zichtbaarheid zijn verschillende dingen, en de auditscore is een meetlat voor je pagina's, geen uitkomst.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `dashboard` | 560 | van below |
| 0 | focus | `camera` | 900 | op seo, referral, visibility, benchmark, audit, plan, dashboard |
| 308 | draw | `seo>dashboard` | 600 |  |
| 908 | travel | `seo>dashboard` | 1300 | 1× data |
| 2288 | draw | `referral>dashboard` | 600 |  |
| 2888 | travel | `referral>dashboard` | 1300 | 1× data |
| 4268 | draw | `visibility>dashboard` | 600 |  |
| 4868 | travel | `visibility>dashboard` | 1300 | 1× data |
| 6248 | draw | `audit>dashboard` | 600 |  |
| 6848 | travel | `audit>dashboard` | 1300 | 1× data |
| 8228 | draw | `plan>dashboard` | 561 |  |
| 8909 | state | `dashboard` | 0 | ok |

**Tekstalternatief:** Stap 7: het meetdashboard. Verschijnt: Meetdashboard. Een pakketje data reist van SEO-baseline naar Meetdashboard. Een pakketje data reist van AI-referral naar Meetdashboard. Een pakketje data reist van AI-visibility naar Meetdashboard. Een pakketje data reist van GEO-audit naar Meetdashboard. 90-dagenplan hoort bij Meetdashboard. Meetdashboard wordt gelukt.

### 6. Het systeem van Studio Noord

**Soort:** Voorbeeld · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

Eerste rij: organisch ruim 1.500 sessies per maand, AI-referral minstens 312, vermelding 12 van 60, citatie 5 van 60, audit 68, 54 en 71. Plan: blok 1 bedrijfsbeschrijving en schema, blok 2 drie clusterpagina's met de besparingscijfers, blok 3 reviews en branchevermeldingen. Her-audit dag 91.

> **Studio Noord, drie maanden later.** Vermelding 38%, citatie 24%, de clusterpagina's twee keer geciteerd. Niet elke verwachting klopte; de reviews leverden in de metingen niets zichtbaars op. Dat stond ook in het document, en daarom was het bruikbaar.

**Meetwaarden:** Vermelding = 12 van 60, later 38% · Citatie = 5 van 60, later 24%

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op seo, referral, visibility, benchmark, audit, plan, dashboard |
| 120 | highlight | `dashboard` | 260 | aan |
| 1020 | highlight | `dashboard` | 260 | uit |

**Tekstalternatief:** Het systeem van Studio Noord. In beeld: SEO-baseline, AI-referral, AI-visibility, Benchmark, GEO-audit, 90-dagenplan, Meetdashboard.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

De overdrachtstest: je geeft het document aan je webbouwer. Hij kan taak 1 van blok 1 niet uitvoeren zonder jou iets te vragen. Wat betekent dat?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op seo, referral, visibility, benchmark, audit, plan, dashboard |

**Keuze:** De overdrachtstest slaagt niet.

- **De taak mist een controleerbaar resultaat of een les** ✓ — Het document is pas af als alle drie de tests slagen: overdracht, maand en bewijs. Maak de taak controleerbaar en zet de les erachter. *(speelt 4 gebeurtenissen)*
- **De webbouwer moet eerst de cursus volgen** ✗ — Het document is bedoeld voor iemand die de cursus niet heeft gevolgd. Als hij het niet kan uitvoeren, ligt het aan de taak, niet aan de lezer. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: SEO-baseline, AI-referral, AI-visibility, Benchmark, GEO-audit, 90-dagenplan, Meetdashboard.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2200 ms · **wat verandert:** Benchmark · AI-visibility, GEO-audit · 90-dagenplan, Benchmark · 90-dagenplan, SEO-baseline → Meetdashboard, AI-referral → Meetdashboard, AI-visibility → Meetdashboard, GEO-audit → Meetdashboard, 90-dagenplan · Meetdashboard

**Uitleg**

Zeven onderdelen, één document, één dashboard. Geen nieuw werk; alles op één plek in herhaalbare vorm. Vijf dimensies los van elkaar, elk met steekproef, 'minstens' of datum. Nooit één samengesteld getal. Het plan heeft drie blokken met een verwachte beweging per blok, opgeschreven vóór je begint. Drie tests: overdracht, maand, bewijs. Her-audit op dag 91.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op seo, referral, visibility, benchmark, audit, plan, dashboard |
| 120 | travel | `seo>dashboard` | 1300 | 1× request |
| 380 | travel | `referral>dashboard` | 1300 | 1× request |
| 640 | travel | `visibility>dashboard` | 1300 | 1× request |
| 900 | travel | `audit>dashboard` | 1300 | 1× request |
| 1160 | state | `seo` | 0 | ok |
| 1160 | state | `referral` | 0 | ok |
| 1160 | state | `visibility` | 0 | ok |
| 1160 | state | `benchmark` | 0 | ok |
| 1160 | state | `audit` | 0 | ok |
| 1160 | state | `plan` | 0 | ok |
| 1160 | state | `dashboard` | 0 | ok |

**Tekstalternatief:** Samengevat. Benchmark hoort bij AI-visibility. GEO-audit hoort bij 90-dagenplan. Benchmark hoort bij 90-dagenplan. Een vraag reist van SEO-baseline naar Meetdashboard. Een vraag reist van AI-referral naar Meetdashboard. Een vraag reist van AI-visibility naar Meetdashboard. Een vraag reist van GEO-audit naar Meetdashboard. 90-dagenplan hoort bij Meetdashboard. SEO-baseline wordt gelukt. AI-referral wordt gelukt. AI-visibility wordt gelukt. Benchmark wordt gelukt. GEO-audit wordt gelukt. 90-dagenplan wordt gelukt. Meetdashboard wordt gelukt.
