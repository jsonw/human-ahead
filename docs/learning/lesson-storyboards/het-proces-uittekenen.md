# Storyboard — Het proces uittekenen

Scène `het-proces-uittekenen` · versie 1 · les: ai-automatiseren/het-proces-uittekenen · Automatiseren met AI, n8n & Make · module "Denk in workflows, niet in tools"

Gegenereerd uit `src/content/scenes/het-proces-uittekenen.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Een procestekening van één echt proces, tot op de klik, met per handeling wie, hoe lang, welk systeem en wat er misgaat.
- Drie soorten handelingen: overdracht (automatiseer), beslissing (regel of AI-stap met controle), mens-moment (laat staan).
- De drie overdrachten die de meeste tijd kosten, als kandidaat voor je eerste automatisering.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `uitvoerder` | Medewerker | Uitvoerder | kantoormedewerker Van Dijk | (-11.2, 11.2) | — |
| `handelingen` | Fragmenten | Handelingen | 23 regels, tot op de klik | (-4, 4) | — |
| `overdracht` | Datapakket | O: overdracht | 16 regels, ruim zes minuten | (-3.68, -10.08) | — |
| `blokken` | Workflow | Zes blokken | drie O-kandidaten | (7.68, -14.72) | — |
| `beslissing` | Beslissing | B: beslissing | welke monteur, hoe urgent | (3.2, -3.2) | — |
| `mensmoment` | Mens | M: mens-moment | klant bellen bij een lekkage | (10.08, 3.68) | — |
| `uitzondering` | Waarschuwing | Uitzonderingen | klant stuurt geen adres | (2.88, 10.88) | — |

## Verbindingen

`uitvoerder` → `handelingen` · `handelingen` → `overdracht` · `handelingen` → `beslissing` · `handelingen` → `mensmoment` · `uitzondering` → `handelingen` · `overdracht` → `blokken` · `beslissing` → `blokken`

## Stappen

### 1. Een laag dieper dan zes blokken

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Uitvoerder, Handelingen

**Uitleg**

De zes blokken uit de vorige les zijn de architectuur. Deze oefening gaat een laag dieper: naar de losse handelingen die een mens nu uitvoert. Pas op dat niveau zie je waar de tijd weglekt, welke stap eigenlijk een beslissing is, en of automatiseren überhaupt het antwoord is.
Kies een proces dat minstens wekelijks terugkomt, meer dan tien minuten handwerk per keer kost, en iemand die het nu doet. Is dat meer dan één persoon, kies er één.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `uitvoerder` | 560 | van below |
| 90 | enter | `handelingen` | 560 | van below |
| 0 | focus | `camera` | 900 | op uitvoerder, handelingen |

**Tekstalternatief:** Een laag dieper dan zes blokken. Verschijnt: Uitvoerder, Handelingen.

### 2. Doe het één keer en noteer elke handeling

**Soort:** Techniek · **duur tijdlijn:** 2100 ms · **wat verandert:** Uitvoerder → Handelingen

**Uitleg**

Een handeling is iets dat je in één systeem doet zonder te wisselen: 'open de mail', 'kopieer het e-mailadres', 'open het CRM'. 'Zet de lead in het CRM' is geen handeling; dat zijn er zes. Tel je de echte handelingen, dan zijn het er vaak twintig tot dertig.
Noteer per handeling drie dingen: het systeem (mail, CRM, spreadsheet, agenda, hoofd), de geschatte tijd in seconden, en of het een beslissing is of een overdracht.

> **Handelingen die in het hoofd gebeuren.** Regels waar het systeem 'hoofd' is, zijn je logica-blokken. Schrijf erbij op grond van welke informatie die beoordeling wordt gemaakt. Kan de uitvoerder het niet uitleggen, dan kun jij het niet automatiseren.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op uitvoerder, handelingen |
| 120 | draw | `uitvoerder>handelingen` | 600 |  |
| 720 | travel | `uitvoerder>handelingen` | 1300 | 1× data |
| 2100 | state | `handelingen` | 0 | ok |

**Tekstalternatief:** Doe het één keer en noteer elke handeling. Een pakketje data reist van Uitvoerder naar Handelingen. Handelingen wordt gelukt.

### 3. Markeer O, B en M

**Soort:** Techniek · **duur tijdlijn:** 6428 ms · **wat verandert:** O: overdracht, B: beslissing, M: mens-moment, Handelingen → O: overdracht, Handelingen → B: beslissing, Handelingen → M: mens-moment

**Uitleg**

O voor overdracht: kopiëren, plakken, overtypen, doorsturen. Hier levert automatisering het meest op, met het minste risico. B voor beslissing: beoordelen, kiezen, inschatten. Hier komt eventueel een AI-stap of een vaste regel, met de controle die erbij hoort. M voor mens-moment: iets wat je bewust bij een mens wilt houden.
Tel de seconden per letter op. In de meeste processen zit zestig tot tachtig procent van de tijd in de O-regels. Dat is je businesscase.

**Meetwaarden:** Tijd in O-regels = meestal 60 tot 80 procent

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `overdracht` | 560 | van below |
| 90 | enter | `beslissing` | 560 | van below |
| 180 | enter | `mensmoment` | 560 | van below |
| 0 | focus | `camera` | 900 | op uitvoerder, handelingen, overdracht, beslissing, mensmoment |
| 488 | draw | `handelingen>overdracht` | 600 |  |
| 1088 | travel | `handelingen>overdracht` | 1300 | 1× data |
| 2468 | draw | `handelingen>beslissing` | 600 |  |
| 3068 | travel | `handelingen>beslissing` | 1300 | 1× data |
| 4448 | draw | `handelingen>mensmoment` | 600 |  |
| 5048 | travel | `handelingen>mensmoment` | 1300 | 1× data |
| 6428 | state | `overdracht` | 0 | ok |
| 6428 | state | `beslissing` | 0 | ok |
| 6428 | state | `mensmoment` | 0 | ok |

**Tekstalternatief:** Markeer O, B en M. Verschijnt: O: overdracht, B: beslissing, M: mens-moment. Een pakketje data reist van Handelingen naar O: overdracht. Een pakketje data reist van Handelingen naar B: beslissing. Een pakketje data reist van Handelingen naar M: mens-moment. O: overdracht wordt gelukt. B: beslissing wordt gelukt. M: mens-moment wordt gelukt.

### 4. Teken de uitzonderingen erbij

**Soort:** Probleem · **duur tijdlijn:** 1028 ms · **wat verandert:** Uitzonderingen, Uitzonderingen · Handelingen

**Uitleg**

Vraag per handeling: wat gebeurt er als dit niet lukt of niet klopt? Het e-mailadres ontbreekt. De klant staat al in het CRM. De aanvraag is eigenlijk spam. Zet elke uitzondering als zijtak naast de handeling waar hij ontstaat.
Vaak is het antwoord 'dan laat ik het liggen tot morgen'. Dat zijn precies de plekken waar een automatisering stilletjes stukgaat. Minder dan vijf uitzonderingen? Dan heb je niet goed genoeg gekeken.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `uitzondering` | 560 | van below |
| 0 | focus | `camera` | 900 | op uitvoerder, handelingen, overdracht, beslissing, mensmoment, uitzondering |
| 308 | draw | `uitzondering>handelingen` | 600 |  |
| 1028 | state | `uitzondering` | 0 | warn |

**Tekstalternatief:** Teken de uitzonderingen erbij. Verschijnt: Uitzonderingen. Uitzonderingen hoort bij Handelingen. Uitzonderingen wordt een waarschuwing.

### 5. Zes blokken en drie kandidaten

**Soort:** Techniek · **duur tijdlijn:** 2908 ms · **wat verandert:** Zes blokken, O: overdracht · Zes blokken, B: beslissing · Zes blokken

**Uitleg**

Vul de zes blokken nu vanuit de losse handelingen. De trigger is de eerste regel. De logica zijn de B-regels. De acties zijn de O-regels, gebundeld per systeem. De uitzonderingen zijn je zijtakken.
Kies tot slot de drie handelingen met de letter O die samen de meeste seconden kosten. Niet het hele proces: deze drie.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `blokken` | 560 | van below |
| 0 | focus | `camera` | 900 | op uitvoerder, handelingen, overdracht, beslissing, mensmoment, uitzondering, blokken |
| 308 | highlight | `overdracht` | 260 | aan |
| 308 | draw | `overdracht>blokken` | 600 |  |
| 1028 | draw | `beslissing>blokken` | 600 |  |
| 1748 | state | `blokken` | 0 | ok |
| 1748 | state | `uitzondering` | 0 | ok |
| 2648 | highlight | `overdracht` | 260 | uit |

**Tekstalternatief:** Zes blokken en drie kandidaten. Verschijnt: Zes blokken. O: overdracht hoort bij Zes blokken. B: beslissing hoort bij Zes blokken. Zes blokken wordt gelukt. Uitzonderingen wordt gelukt.

### 6. Van Dijk: storingsmelding verwerken

**Soort:** Voorbeeld · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

Op het oog vier stappen. Op de klik: 23 handelingen, waarvan 16 overdrachten, 4 beslissingen en 3 mens-momenten. Zeven uitzonderingen, waarvan 'klant stuurt geen adres' en 'klant mailt twee keer' het vaakst.
De 16 overdrachten kostten samen ruim zes minuten per melding, bij vijftien meldingen per week. Dat werd de eerste automatisering. De beslissingen en de belmomenten bleven bij haar.

> **Wat je bewaart.** De tekening is je nulmeting: zoveel handelingen, zoveel seconden, zo vaak per week. Bewaar hem met de datum en de naam van de uitvoerder.

**Meetwaarden:** Handelingen = 23 (16 O, 4 B, 3 M) · Overdrachten = ruim 6 minuten per melding

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op uitvoerder, handelingen, overdracht, beslissing, mensmoment, uitzondering, blokken |
| 120 | highlight | `overdracht` | 260 | aan |
| 120 | state | `overdracht` | 0 | ok |
| 120 | state | `uitvoerder` | 0 | ok |
| 120 | state | `beslissing` | 0 | idle |
| 120 | state | `mensmoment` | 0 | idle |
| 1020 | highlight | `overdracht` | 260 | uit |

**Tekstalternatief:** Van Dijk: storingsmelding verwerken. O: overdracht wordt gelukt. Uitvoerder wordt gelukt. B: beslissing wordt rustig. M: mens-moment wordt rustig.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je tekening is af. Wat kies je als eerste automatisering?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op uitvoerder, handelingen, overdracht, beslissing, mensmoment, uitzondering, blokken |

**Keuze:** Waar begin je met automatiseren?

- **De drie O-handelingen die samen de meeste seconden kosten** ✓ — Overdrachten leveren het meest op met het minste risico. Begin met die drie, niet met het hele proces. *(speelt 4 gebeurtenissen)*
- **Het hele proces in één keer** ✗ — Begin met de drie overdrachten die de meeste tijd kosten, niet met het hele proces. Beslissingen en mens-momenten vragen een regel, een controle of een mens. *(speelt 2 gebeurtenissen)*
- **De B-regels, daar zit het denkwerk** ✗ — Bij een beslissing hoort een regel of een AI-stap met controle. De tijd en het laagste risico zitten in de overdrachten. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Uitvoerder, Handelingen, O: overdracht, B: beslissing, M: mens-moment, Uitzonderingen, Zes blokken.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2200 ms · **wat verandert:** Uitvoerder → Handelingen, Handelingen → O: overdracht, Handelingen → B: beslissing, Handelingen → M: mens-moment, Uitzonderingen · Handelingen, O: overdracht · Zes blokken, B: beslissing · Zes blokken

**Uitleg**

Een proces van 'vier stappen' bestaat op de klik uit twintig tot dertig handelingen. Drie soorten: overdracht (automatiseer), beslissing (regel of AI-stap met controle), mens-moment (laat staan). Uitzonderingen teken je erbij op de plek waar ze ontstaan. Begin met de drie overdrachten die de meeste tijd kosten.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op uitvoerder, handelingen, overdracht, beslissing, mensmoment, uitzondering, blokken |
| 120 | travel | `uitvoerder>handelingen` | 1300 | 1× request |
| 380 | travel | `handelingen>overdracht` | 1300 | 1× request |
| 640 | travel | `handelingen>beslissing` | 1300 | 1× request |
| 900 | travel | `handelingen>mensmoment` | 1300 | 1× request |
| 1160 | state | `uitvoerder` | 0 | ok |
| 1160 | state | `handelingen` | 0 | ok |
| 1160 | state | `overdracht` | 0 | ok |
| 1160 | state | `beslissing` | 0 | idle |
| 1160 | state | `mensmoment` | 0 | idle |
| 1160 | state | `uitzondering` | 0 | ok |
| 1160 | state | `blokken` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Uitvoerder naar Handelingen. Een vraag reist van Handelingen naar O: overdracht. Een vraag reist van Handelingen naar B: beslissing. Een vraag reist van Handelingen naar M: mens-moment. Uitzonderingen hoort bij Handelingen. O: overdracht hoort bij Zes blokken. B: beslissing hoort bij Zes blokken. Uitvoerder wordt gelukt. Handelingen wordt gelukt. O: overdracht wordt gelukt. B: beslissing wordt rustig. M: mens-moment wordt rustig. Uitzonderingen wordt gelukt. Zes blokken wordt gelukt.
