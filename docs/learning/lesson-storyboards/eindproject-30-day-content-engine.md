# Storyboard — De 30-Day Content Engine

Scène `eindproject-30-day-content-engine` · versie 1 · les: ai-content/eindproject-30-day-content-engine · AI Content Engine · module "Contentworkflow"

Gegenereerd uit `src/content/scenes/eindproject-30-day-content-engine.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- De vijf onderdelen op één plek: pijlers, stemprofiel met stijlgids, kalender, workflow, sjablonen.
- Een kalender van twaalf tot vijftien rijen, met wat er gebeurt als een stap wordt overgeslagen.
- Het systeem testen door het te laten draaien, en per maand één stap aanpassen.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `pijlers` | Document | Pijlers | één kernidee per pijler | (-7.36, 0.48) | — |
| `kalender` | Agenda | Kalender |  | (-3.44, -3.44) | — |
| `stem` | Document | Stemprofiel en stijlgids | v2, vijf beeldregels | (0.48, -7.36) | — |
| `workflow` | Workflow | Workflow | wie, plafond, controle | (7.36, -0.48) | — |
| `testweek` | Test | Testweek | welke stap schuurt? | (3.44, 3.44) | — |
| `sjablonen` | Documenten | Sjablonen | vaste delen ingevuld | (-0.48, 7.36) | — |

## Verbindingen

`pijlers` → `kalender` · `stem` → `kalender` · `workflow` → `kalender` · `sjablonen` → `kalender` · `kalender` → `testweek`

## Stappen

### 1. Vijf onderdelen, één plek, start deze maand

**Soort:** Idee · **duur tijdlijn:** 920 ms · **wat verandert:** Pijlers, Kalender, Stemprofiel en stijlgids, Workflow, Sjablonen

**Uitleg**

Je hebt in deze cursus alle onderdelen één keer gemaakt. Het eindproject zet ze bij elkaar in één systeem, met één eis: het start deze maand. Een contentsysteem is nooit klaar en wordt pas beter als het draait.
Alles in één map of één project in je assistent, met een versienummer en een datum. Als iemand anders in je bedrijf er morgen mee moet kunnen werken, is dit de map die je hem geeft.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `pijlers` | 560 | van below |
| 90 | enter | `kalender` | 560 | van below |
| 180 | enter | `stem` | 560 | van below |
| 270 | enter | `workflow` | 560 | van below |
| 360 | enter | `sjablonen` | 560 | van below |
| 0 | focus | `camera` | 900 | op pijlers, kalender, stem, workflow, sjablonen |

**Tekstalternatief:** Vijf onderdelen, één plek, start deze maand. Verschijnt: Pijlers, Kalender, Stemprofiel en stijlgids, Workflow, Sjablonen.

### 2. Stap 1 en 2: pijlers en stem vastzetten

**Soort:** Techniek · **duur tijdlijn:** 1416 ms · **wat verandert:** Pijlers · Kalender, Stemprofiel en stijlgids · Kalender

**Uitleg**

Klopt de pijlerlijst nog? Haal een pijler weg waar je in zes weken geen eigen materiaal voor hebt gevonden. Zet bij elke pijler één kernidee voor deze maand: een letterlijke klantvraag. Drie pijlers met elk één kernidee is een volle maand.
Het stemprofiel staat op v2 of hoger; alles in het logboek dat twee keer voorkomt, wordt nu een regel. Zet de beeldstijlgids ernaast. Samen zijn ze het antwoord op "hoe klinken en hoe zien wij eruit".

**Meetwaarden:** Tijd = 13 minuten

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op pijlers, kalender, stem, workflow, sjablonen |
| 120 | draw | `pijlers>kalender` | 528 |  |
| 768 | draw | `stem>kalender` | 528 |  |
| 1416 | state | `pijlers` | 0 | ok |
| 1416 | state | `stem` | 0 | ok |

**Tekstalternatief:** Stap 1 en 2: pijlers en stem vastzetten. Pijlers hoort bij Kalender. Stemprofiel en stijlgids hoort bij Kalender. Pijlers wordt gelukt. Stemprofiel en stijlgids wordt gelukt.

### 3. Stap 3: de kalender is het middelpunt

**Soort:** Techniek · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

Per rij: datum, pijler, kernidee, vorm, kanaal, volgende stap, status. Vul hem volgens de piramide: per kernidee één kernstuk, drie tot vijf afgeleiden, een handvol fragmenten. Kernstukken in week één en twee; week vier lichter, daar zit het meetmoment.
Elke rij verwijst naar een pijler, gebruikt het stemprofiel, loopt door de workflow en wordt gemaakt met een sjabloon. Kun je een rij niet invullen, dan gaat hij eruit.

> **De verleiding van een volle kalender.** Dertig rijen voelt als een plan. Maar elke rij kost in de workflow minimaal een half uur van iemand, en een kalender die niet gehaald wordt, is in maand twee een kalender die niemand meer opent. Begin met twaalf tot vijftien rijen.

**Meetwaarden:** Tijd = 15 minuten

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op pijlers, kalender, stem, workflow, sjablonen |
| 120 | highlight | `kalender` | 260 | aan |
| 120 | state | `kalender` | 0 | ok |
| 1020 | highlight | `kalender` | 260 | uit |

**Tekstalternatief:** Stap 3: de kalender is het middelpunt. Kalender wordt gelukt.

### 4. Stap 4 en 5: workflow en sjablonen

**Soort:** Techniek · **duur tijdlijn:** 1560 ms · **wat verandert:** Workflow · Kalender, Sjablonen · Kalender

**Uitleg**

De zeven stappen op één pagina, met per stap naam of tijdslot, tijdplafond en controlevraag. Plus één regel: wat er gebeurt als een stap niet gehaald wordt. "Review niet gedaan: stuk wordt niet gepubliceerd, schuift een week." Dat voorkomt dat de controle vervalt zodra het druk wordt.
Zet de sjablonen als kopieerbare blokken bij elkaar: briefing, outline-prompt, redactiechecklist, beeldbriefing, videoscript en hergebruikmatrix. Vul de vaste delen in, zodat per stuk alleen het wisselende overblijft.

**Meetwaarden:** Tijd = 22 minuten

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op pijlers, kalender, stem, workflow, sjablonen |
| 120 | draw | `workflow>kalender` | 600 |  |
| 840 | draw | `sjablonen>kalender` | 600 |  |
| 1560 | state | `workflow` | 0 | ok |
| 1560 | state | `sjablonen` | 0 | ok |

**Tekstalternatief:** Stap 4 en 5: workflow en sjablonen. Workflow hoort bij Kalender. Sjablonen hoort bij Kalender. Workflow wordt gelukt. Sjablonen wordt gelukt.

### 5. Testen door het te laten draaien

**Soort:** Techniek · **duur tijdlijn:** 3448 ms · **wat verandert:** Testweek, Kalender → Testweek

**Uitleg**

Een systeem test je door het te laten draaien, niet door het na te lezen. Dag 1: brief en concept binnen het tijdplafond. Dag 3: de review, met de tijd erbij. Dag 4 of 5: publiceren volgens de kalender en de eerste twee afgeleiden.
Einde week 1: welke stap voelde als wrijving? Dat is wat je in de engine aanpast. Niet de hele engine, die ene stap.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `testweek` | 560 | van below |
| 0 | focus | `camera` | 900 | op pijlers, kalender, stem, workflow, sjablonen, testweek |
| 308 | highlight | `workflow` | 260 | aan |
| 308 | draw | `kalender>testweek` | 600 |  |
| 908 | travel | `kalender>testweek` | 1300 | 1× event |
| 2288 | state | `testweek` | 0 | ok |
| 2288 | state | `workflow` | 0 | warn |
| 3188 | highlight | `workflow` | 260 | uit |

**Tekstalternatief:** Testen door het te laten draaien. Verschijnt: Testweek. Een gebeurtenis reist van Kalender naar Testweek. Testweek wordt gelukt. Workflow wordt een waarschuwing.

### 6. Studio Noord: maand één

**Soort:** Voorbeeld · **duur tijdlijn:** 2660 ms · **wat verandert:** Kalender → Testweek

**Uitleg**

Vier pijlers, drie kernideeën, veertien rijen in de kalender. Sam schrijft de briefs en doet de review; een collega stuurt de concepten aan en publiceert, zodat de review nooit bij de briefschrijver ligt.
Eén kernstuk haalde zijn datum niet omdat het interview werd verzet; het schoof een week en de afgeleiden schoven mee. Dat was de regel voor overslaan in werking, en het systeem bleef overeind. Maand twee kreeg vijftien rijen.

**Meetwaarden:** Rijen = 14, dan 15 · Pijlers = 4

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op pijlers, kalender, stem, workflow, sjablonen, testweek |
| 120 | highlight | `workflow` | 260 | aan |
| 120 | travel | `kalender>testweek` | 1300 | 1× event |
| 1500 | state | `workflow` | 0 | ok |
| 1500 | state | `kalender` | 0 | ok |
| 2400 | highlight | `workflow` | 260 | uit |

**Tekstalternatief:** Studio Noord: maand één. Een gebeurtenis reist van Kalender naar Testweek. Workflow wordt gelukt. Kalender wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Na de testweek blijkt de review elke keer ruim over zijn tijdplafond te gaan. Wat pas je aan?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op pijlers, kalender, stem, workflow, sjablonen, testweek |

**Keuze:** Eén stap schuurt. Wat doe je?

- **Alleen die stap: kijk naar de brief en het profiel** ✓ — Meer dan het plafond? Kijk naar de brief en het profiel. Test het systeem door het te laten draaien en pas per maand één stap aan, niet het geheel. *(speelt 8 gebeurtenissen)*
- **De hele engine opnieuw opzetten voor maand twee** ✗ — Niet de hele engine, die ene stap. Na elke maand komt er één nieuwe versie, een paar regels rijker; na een half jaar zie je in het verschil wat je hebt geleerd. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Pijlers, Kalender, Stemprofiel en stijlgids, Workflow, Sjablonen, Testweek.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 1420 ms · **wat verandert:** Pijlers · Kalender, Stemprofiel en stijlgids · Kalender, Workflow · Kalender, Sjablonen · Kalender, Kalender → Testweek

**Uitleg**

De 30-Day Content Engine is vijf onderdelen op één plek: pijlers, stemprofiel met stijlgids, kalender, workflow, sjablonen. Begin met twaalf tot vijftien rijen in de kalender; een kalender die gehaald wordt, wordt in maand twee groter. Leg vast wat er gebeurt als een stap wordt overgeslagen, want druk wordt het. Test het systeem door het te laten draaien en pas per maand één stap aan, niet het geheel.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op pijlers, kalender, stem, workflow, sjablonen, testweek |
| 120 | travel | `kalender>testweek` | 1300 | 1× request |
| 380 | state | `pijlers` | 0 | ok |
| 380 | state | `kalender` | 0 | ok |
| 380 | state | `stem` | 0 | ok |
| 380 | state | `workflow` | 0 | ok |
| 380 | state | `sjablonen` | 0 | ok |
| 380 | state | `testweek` | 0 | ok |

**Tekstalternatief:** Samengevat. Pijlers hoort bij Kalender. Stemprofiel en stijlgids hoort bij Kalender. Workflow hoort bij Kalender. Sjablonen hoort bij Kalender. Een vraag reist van Kalender naar Testweek. Pijlers wordt gelukt. Kalender wordt gelukt. Stemprofiel en stijlgids wordt gelukt. Workflow wordt gelukt. Sjablonen wordt gelukt. Testweek wordt gelukt.
