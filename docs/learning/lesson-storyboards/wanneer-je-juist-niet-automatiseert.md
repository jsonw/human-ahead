# Storyboard — Drie stopsignalen

Scène `wanneer-je-juist-niet-automatiseert` · versie 1 · les: ai-automatiseren/wanneer-je-juist-niet-automatiseert · Automatiseren met AI, n8n & Make · module "Denk in workflows, niet in tools"

Gegenereerd uit `src/content/scenes/wanneer-je-juist-niet-automatiseert.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- De drie stopsignalen die zeggen dat je dit proces niet moet automatiseren.
- Wat je in plaats daarvan doet: checklist, afspraak, of een mens.
- Hoe je een nee opschrijft zodat je er over een half jaar nog iets aan hebt.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `proces` | Workflow | Proces | offertes van Studio Noord | (-12.23, 3.2) | — |
| `volume` | Agenda | Volume | twee tot drie per maand | (-7.09, -1.94) | — |
| `variatie` | Beslissing | Uitzonderingen | elke offerte anders opgebouwd | (-1.94, -7.09) | — |
| `foutkosten` | Waarschuwing | Foutkosten | een prijsfout ligt bij de klant | (3.2, -12.23) | — |
| `alternatief` | Test | Sjabloon of checklist | offertesjabloon met vaste blokken | (9.66, -0.63) | — |
| `mens` | Goedkeuring | Mens vóór de stap | Sam prijst zelf | (4.51, 4.51) | — |
| `oordeel` | Document | Oordeel | met datum en reden | (-0.63, 9.66) | — |

## Verbindingen

`volume` → `proces` · `variatie` → `proces` · `foutkosten` → `proces` · `foutkosten` → `mens` · `volume` → `alternatief` · `variatie` → `alternatief` · `alternatief` → `oordeel` · `mens` → `oordeel`

## Stappen

### 1. Herhaling, voorspelbaarheid, goedkope fout

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Proces, Volume, Uitzonderingen, Foutkosten

**Uitleg**

Automatisering loont bij herhaling en voorspelbaarheid, en bij een fout die goedkoop is. Valt een van de drie weg, dan is de bouwtijd, het onderhoud en het risico meestal meer dan de winst. Dat zijn de drie stopsignalen.
Een goede automatiseerder zegt vaker nee dan ja. Eén signaal is genoeg om te stoppen of eerst iets anders te doen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `proces` | 560 | van below |
| 90 | enter | `volume` | 560 | van below |
| 180 | enter | `variatie` | 560 | van below |
| 270 | enter | `foutkosten` | 560 | van below |
| 0 | focus | `camera` | 900 | op proces, volume, variatie, foutkosten |

**Tekstalternatief:** Herhaling, voorspelbaarheid, goedkope fout. Verschijnt: Proces, Volume, Uitzonderingen, Foutkosten.

### 2. Signaal 1: te weinig volume

**Soort:** Techniek · **duur tijdlijn:** 1928 ms · **wat verandert:** Volume · Proces

**Uitleg**

Reken het uit met je procestekening: handelingen × seconden × keren per week. Een proces dat twintig minuten per maand kost en een dag bouwen plus een uur onderhoud per kwartaal vraagt, heeft een terugverdientijd van jaren.
Vuistregel: automatiseer pas wat je minstens wekelijks doet, of wat per keer een uur of meer kost.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op proces, volume, variatie, foutkosten |
| 120 | highlight | `volume` | 260 | aan |
| 120 | draw | `volume>proces` | 528 |  |
| 768 | state | `volume` | 0 | warn |
| 1668 | highlight | `volume` | 260 | uit |

**Tekstalternatief:** Signaal 1: te weinig volume. Volume hoort bij Proces. Volume wordt een waarschuwing.

### 3. Signaal 2: te veel uitzonderingen

**Soort:** Techniek · **duur tijdlijn:** 2000 ms · **wat verandert:** Uitzonderingen · Proces

**Uitleg**

Vond je bij het uittekenen meer uitzonderingen dan handelingen, dan is het geen proces maar een reeks losse gevallen die op elkaar lijken. Een workflow die voor elk geval een zijtak nodig heeft, wordt onhoudbaar: elke nieuwe situatie is een wijziging in de bouw.
Het signaal: de uitvoerder zegt 'dat hangt ervan af' bij meer dan de helft van de stappen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op proces, volume, variatie, foutkosten |
| 120 | highlight | `variatie` | 260 | aan |
| 120 | draw | `variatie>proces` | 600 |  |
| 840 | state | `variatie` | 0 | warn |
| 1740 | highlight | `variatie` | 260 | uit |

**Tekstalternatief:** Signaal 2: te veel uitzonderingen. Uitzonderingen hoort bij Proces. Uitzonderingen wordt een waarschuwing.

### 4. Signaal 3: te hoge foutkosten

**Soort:** Probleem · **duur tijdlijn:** 1748 ms · **wat verandert:** Mens vóór de stap, Foutkosten · Proces, Foutkosten → Mens vóór de stap

**Uitleg**

Wat gebeurt er als de automatisering één keer verkeerd gaat, en wie merkt het als eerste? Is het antwoord 'de klant', 'de boekhouding' of 'de belastingdienst', dan is de winst het risico niet waard, tenzij er een mens vóór de onomkeerbare stap zit.
Dat is geen nee, maar een nee tegen het volledig automatiseren. Verzenden, betalen, publiceren, verwijderen: altijd met een mens ervoor.

> **Een vierde signaal dat vaak meespeelt.** Een proces dat je nu slecht doet, wordt door automatisering sneller slecht. Automatiseren bevriest een proces. Bevries alleen wat goed is.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `mens` | 560 | van below |
| 0 | focus | `camera` | 900 | op proces, volume, variatie, foutkosten, mens |
| 308 | draw | `foutkosten>proces` | 600 |  |
| 1028 | draw | `foutkosten>mens` | 600 |  |
| 1748 | state | `foutkosten` | 0 | error |
| 1748 | state | `mens` | 0 | ok |

**Tekstalternatief:** Signaal 3: te hoge foutkosten. Verschijnt: Mens vóór de stap. Foutkosten hoort bij Proces. Foutkosten leidt naar Mens vóór de stap. Foutkosten wordt een fout. Mens vóór de stap wordt gelukt.

### 5. Een nee is een ja tegen iets anders

**Soort:** Techniek · **duur tijdlijn:** 3206 ms · **wat verandert:** Sjabloon of checklist, Oordeel, Volume → Sjabloon of checklist, Uitzonderingen → Sjabloon of checklist, Sjabloon of checklist → Oordeel, Mens vóór de stap → Oordeel

**Uitleg**

Checklist: voor weinig volume of veel variatie, een kwartier werk en geen onderhoud. Sjabloon: als de tijd vooral in schrijven zit. Afspraak: als informatie op de verkeerde plek binnenkomt. Deelautomatisering: alleen de overdrachten, de beslissingen en het verzenden bij een mens.
Later: schrijf op waarom het nu niet kan en wanneer je opnieuw kijkt. Over een half jaar is het antwoord soms anders.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `alternatief` | 560 | van below |
| 90 | enter | `oordeel` | 560 | van below |
| 0 | focus | `camera` | 900 | op proces, volume, variatie, foutkosten, mens, alternatief, oordeel |
| 398 | draw | `volume>alternatief` | 600 |  |
| 1118 | draw | `variatie>alternatief` | 600 |  |
| 1838 | draw | `alternatief>oordeel` | 600 |  |
| 2558 | draw | `mens>oordeel` | 528 |  |
| 3206 | state | `alternatief` | 0 | ok |
| 3206 | state | `oordeel` | 0 | ok |

**Tekstalternatief:** Een nee is een ja tegen iets anders. Verschijnt: Sjabloon of checklist, Oordeel. Volume leidt naar Sjabloon of checklist. Uitzonderingen leidt naar Sjabloon of checklist. Sjabloon of checklist leidt naar Oordeel. Mens vóór de stap leidt naar Oordeel. Sjabloon of checklist wordt gelukt. Oordeel wordt gelukt.

### 6. Studio Noord: drie signalen tegelijk

**Soort:** Voorbeeld · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

Sam wilde het opstellen van offertes automatiseren. Studio Noord maakt twee tot drie offertes per maand, elke offerte is anders opgebouwd en een fout in een prijs ligt direct bij de klant. Drie signalen tegelijk.
Het antwoord werd een offertesjabloon met vaste blokken en een AI-assistent die uit de intakenotities een conceptopsomming van ruimtes en wensen maakt. Sam zet die zelf in het sjabloon en prijst zelf. Geen workflow, geen risico.

> **Het patroon.** De tijd zat niet in het proces, maar in één handeling erbinnen: notities omzetten in een gestructureerde lijst. Die handeling is wél geschikt voor een AI-stap. De rest niet.

**Meetwaarden:** Winst = dertig minuten korter per offerte

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op proces, volume, variatie, foutkosten, mens, alternatief, oordeel |
| 120 | highlight | `alternatief` | 260 | aan |
| 120 | state | `volume` | 0 | warn |
| 120 | state | `variatie` | 0 | warn |
| 120 | state | `foutkosten` | 0 | error |
| 120 | state | `alternatief` | 0 | ok |
| 120 | state | `mens` | 0 | ok |
| 1020 | highlight | `alternatief` | 260 | uit |

**Tekstalternatief:** Studio Noord: drie signalen tegelijk. Volume wordt een waarschuwing. Uitzonderingen wordt een waarschuwing. Foutkosten wordt een fout. Sjabloon of checklist wordt gelukt. Mens vóór de stap wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Een proces heeft hoog volume en weinig uitzonderingen, maar een fout bereikt direct de klant. Automatiseren?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op proces, volume, variatie, foutkosten, mens, alternatief, oordeel |

**Keuze:** Hoog volume, voorspelbaar, dure fout. Wat doe je?

- **Ja, als deelautomatisering: een mens vóór de stap die de klant raakt** ✓ — Hoge foutkosten betekenen zelden een volledig nee. De overdrachten automatisch, met een menselijke goedkeuring vóór de stap die de klant raakt. *(speelt 4 gebeurtenissen)*
- **Nee, helemaal niet automatiseren** ✗ — Volume en voorspelbaarheid zijn er. Hoge foutkosten zijn een nee tegen het volledig automatiseren, niet tegen de overdrachten. *(speelt 3 gebeurtenissen)*
- **Ja, volledig: het volume is hoog genoeg** ✗ — Als de klant de fout als eerste merkt, is de winst het risico niet waard zonder een mens vóór de onomkeerbare stap. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Proces, Volume, Uitzonderingen, Foutkosten, Mens vóór de stap, Sjabloon of checklist, Oordeel.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 900 ms · **wat verandert:** Volume · Proces, Uitzonderingen · Proces, Foutkosten · Proces, Foutkosten → Mens vóór de stap, Volume → Sjabloon of checklist, Uitzonderingen → Sjabloon of checklist, Sjabloon of checklist → Oordeel, Mens vóór de stap → Oordeel

**Uitleg**

Drie stopsignalen: te weinig volume, te veel uitzonderingen, te hoge foutkosten. Eén is genoeg om te stoppen of anders te kiezen. Hoge foutkosten betekenen een mens vóór de onomkeerbare stap. Een nee tegen automatiseren is een ja tegen een checklist, sjabloon, afspraak of deelautomatisering. Schrijf elk oordeel op met datum en reden.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op proces, volume, variatie, foutkosten, mens, alternatief, oordeel |
| 120 | state | `proces` | 0 | ok |
| 120 | state | `volume` | 0 | idle |
| 120 | state | `variatie` | 0 | idle |
| 120 | state | `foutkosten` | 0 | idle |
| 120 | state | `alternatief` | 0 | ok |
| 120 | state | `mens` | 0 | ok |
| 120 | state | `oordeel` | 0 | ok |

**Tekstalternatief:** Samengevat. Volume hoort bij Proces. Uitzonderingen hoort bij Proces. Foutkosten hoort bij Proces. Foutkosten leidt naar Mens vóór de stap. Volume leidt naar Sjabloon of checklist. Uitzonderingen leidt naar Sjabloon of checklist. Sjabloon of checklist leidt naar Oordeel. Mens vóór de stap leidt naar Oordeel. Proces wordt gelukt. Volume wordt rustig. Uitzonderingen wordt rustig. Foutkosten wordt rustig. Sjabloon of checklist wordt gelukt. Mens vóór de stap wordt gelukt. Oordeel wordt gelukt.
