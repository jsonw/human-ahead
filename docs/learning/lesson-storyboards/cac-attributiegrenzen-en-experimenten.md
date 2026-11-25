# Storyboard — CAC, attributie en experimenten

Scène `cac-attributiegrenzen-en-experimenten` · versie 1 · les: ai-marketing/cac-attributiegrenzen-en-experimenten · AI Marketing · module "Meting"

Gegenereerd uit `src/content/scenes/cac-attributiegrenzen-en-experimenten.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Wat een klant je kost (CAC), hoe je het grof maar eerlijk berekent, en waarom het getal er alleen toe doet naast wat een klant opbrengt.
- Waarom je nooit precies weet welk kanaal een aanvraag opleverde, en wat je in plaats daarvan kunt weten.
- Hoe je per campagne één experiment opzet dat je echt iets leert.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `kosten` | Spreadsheet | Kosten | advertenties, tools, eigen uren | (-11.5, 0) | — |
| `klant` | Klant | Nieuwe klant | advertentie, zoeken, buurman, mail | (-2.5, 2.5) | — |
| `cac` | Rapport | CAC | naast wat een klant opbrengt | (-5.75, -5.75) | — |
| `dashboard` | Dashboard | Dashboard | rekenregel: laatste klik | (0.25, -11.75) | — |
| `bronvraag` | Chat | Bronvraag | 'hoe ben je bij ons gekomen?' | (5.75, 5.75) | — |
| `experiment` | Test | Experiment | één verschil, vooraf vastgelegd | (11.25, 0.25) | — |

## Verbindingen

`kosten` → `cac` · `klant` → `cac` · `klant` → `dashboard` · `klant` → `bronvraag` · `klant` → `experiment` · `bronvraag` → `experiment`

## Stappen

### 1. Wat je wel en niet mag concluderen

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Kosten, Nieuwe klant, Dashboard

**Uitleg**

Dit is het deel van marketing waar het eerlijkst over gelogen wordt, ook door tools die precies lijken te weten welke advertentie welke klant opleverde. Ze weten dat niet. Wie dat accepteert, kan toch leren; wie het niet accepteert, optimaliseert op ruis.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `kosten` | 560 | van below |
| 90 | enter | `klant` | 560 | van below |
| 180 | enter | `dashboard` | 560 | van below |
| 0 | focus | `camera` | 900 | op kosten, klant, dashboard |

**Tekstalternatief:** Wat je wel en niet mag concluderen. Verschijnt: Kosten, Nieuwe klant, Dashboard.

### 2. CAC: grof en eerlijk

**Soort:** Techniek · **duur tijdlijn:** 4268 ms · **wat verandert:** CAC, Kosten → CAC, Nieuwe klant → CAC

**Uitleg**

Alle marketing- en verkoopkosten in een periode, inclusief je eigen uren en tools, gedeeld door het aantal nieuwe klanten in die periode.
Het getal betekent pas iets naast wat een klant opbrengt over de hele relatie. Een CAC van 400 euro is te hoog voor een eenmalige bestelling van 150 euro en spotgoedkoop voor een warmtepomp met tien jaar onderhoud.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `cac` | 560 | van below |
| 0 | focus | `camera` | 900 | op kosten, klant, dashboard, cac |
| 308 | draw | `kosten>cac` | 600 |  |
| 908 | travel | `kosten>cac` | 1300 | 1× data |
| 2288 | draw | `klant>cac` | 600 |  |
| 2888 | travel | `klant>cac` | 1300 | 1× data |
| 4268 | state | `cac` | 0 | ok |

**Tekstalternatief:** CAC: grof en eerlijk. Verschijnt: CAC. Een pakketje data reist van Kosten naar CAC. Een pakketje data reist van Nieuwe klant naar CAC. CAC wordt gelukt.

### 3. Attributie: welk kanaal krijgt de aanvraag?

**Soort:** Probleem · **duur tijdlijn:** 2100 ms · **wat verandert:** Nieuwe klant → Dashboard

**Uitleg**

Een klant ziet je advertentie, zoekt een week later je naam, leest de landingspagina, praat met zijn buurman en vult het formulier in via een link in de mail. Je analytics zegt: de mail. De waarheid: alle vijf, in een verhouding die niemand kent. Elke tool kiest een rekenregel en presenteert die als feit.

> **Wat je wel en niet kunt weten.** Totaal, aanvragen vóór en na: betrouwbaar. Per bron, grof: indicatie. Per uiting: gok. Exacte bijdrage van elk kanaal aan elke klant: onkenbaar.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op kosten, klant, dashboard, cac |
| 120 | draw | `klant>dashboard` | 600 |  |
| 720 | travel | `klant>dashboard` | 1300 | 1× event |
| 2100 | state | `dashboard` | 0 | warn |

**Tekstalternatief:** Attributie: welk kanaal krijgt de aanvraag?. Een gebeurtenis reist van Nieuwe klant naar Dashboard. Dashboard wordt een waarschuwing.

### 4. Vraag het gewoon

**Soort:** Techniek · **duur tijdlijn:** 3448 ms · **wat verandert:** Bronvraag, Nieuwe klant → Bronvraag

**Uitleg**

De eenvoudigste attributie: één vraag op je formulier of in je eerste gesprek. 'Hoe ben je bij ons terechtgekomen?' Het antwoord is onvolledig en subjectief, en vaak eerlijker dan je dashboard, omdat klanten noemen wat hén overtuigde. Noteer het bij elke aanvraag.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `bronvraag` | 560 | van below |
| 0 | focus | `camera` | 900 | op kosten, klant, dashboard, cac, bronvraag |
| 308 | highlight | `bronvraag` | 260 | aan |
| 308 | draw | `klant>bronvraag` | 600 |  |
| 908 | travel | `klant>bronvraag` | 1300 | 1× request |
| 2288 | state | `bronvraag` | 0 | ok |
| 3188 | highlight | `bronvraag` | 260 | uit |

**Tekstalternatief:** Vraag het gewoon. Verschijnt: Bronvraag. Een vraag reist van Nieuwe klant naar Bronvraag. Bronvraag wordt gelukt.

### 5. Experiment: drie regels

**Soort:** Techniek · **duur tijdlijn:** 2288 ms · **wat verandert:** Experiment, Nieuwe klant → Experiment

**Uitleg**

Als je niet precies kunt toewijzen, kun je wel vergelijken. Eén verschil: winnaar tegen nummer twee, verder identiek. Vooraf vastleggen wat 'beter' is. Genoeg volume, anders geen conclusie: test op de plek met het meeste verkeer. Eén experiment per campagne; twee tegelijk vervuilen elkaar.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `experiment` | 560 | van below |
| 0 | focus | `camera` | 900 | op kosten, klant, dashboard, cac, bronvraag, experiment |
| 308 | draw | `klant>experiment` | 600 |  |
| 908 | travel | `klant>experiment` | 1300 | 1× data |
| 2288 | state | `experiment` | 0 | ok |
| 2288 | state | `dashboard` | 0 | idle |

**Tekstalternatief:** Experiment: drie regels. Verschijnt: Experiment. Een pakketje data reist van Nieuwe klant naar Experiment. Experiment wordt gelukt. Dashboard wordt rustig.

### 6. Mira: de doorslag kwam van een oud-cliënt

**Soort:** Voorbeeld · **duur tijdlijn:** 2220 ms · **wat verandert:** Nieuwe klant → Bronvraag, Bronvraag → Experiment

**Uitleg**

Mira's CAC was ongeveer 180 euro per nieuwe cliënt, vooral eigen uren. Haar formulier had geen bronvraag, dus ze dacht dat alles via LinkedIn kwam. Na dertig dagen met de vraag zei de helft: 'iemand uit mijn team heeft je genoemd.' Haar volgende experiment: wel of niet een mail aan oud-cliënten, gemeten tegen de nulmeting.

**Meetwaarden:** CAC = ongeveer 180 euro · Via iemand uit het team = de helft

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op kosten, klant, dashboard, cac, bronvraag, experiment |
| 120 | travel | `klant>bronvraag` | 1300 | 1× request |
| 1500 | draw | `bronvraag>experiment` | 600 |  |
| 2220 | state | `bronvraag` | 0 | ok |
| 2220 | state | `experiment` | 0 | ok |
| 2220 | state | `dashboard` | 0 | warn |

**Tekstalternatief:** Mira: de doorslag kwam van een oud-cliënt. Een vraag reist van Nieuwe klant naar Bronvraag. Bronvraag leidt naar Experiment. Bronvraag wordt gelukt. Experiment wordt gelukt. Dashboard wordt een waarschuwing.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je verandert vijf dingen tegelijk omdat AI het zo snel kan. Na een maand zijn er meer aanvragen. Wat kun je concluderen?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op kosten, klant, dashboard, cac, bronvraag, experiment |

**Keuze:** Vijf veranderingen, meer aanvragen

- **Niet wat het deed: één verschil per experiment, vooraf vastgelegd, genoeg volume** ✓ — Snelheid is voor het maken. Voor het leren is geduld de methode. 'Geen verschil te zien' is ook een geldig antwoord. *(speelt 5 gebeurtenissen)*
- **De nieuwe aanpak werkt** ✗ — Met vijf verschillen tegelijk weet je niet welk verschil iets deed, en of het niet iets anders was. Zo optimaliseer je op ruis. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Kosten, Nieuwe klant, Dashboard, CAC, Bronvraag, Experiment.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2460 ms · **wat verandert:** Kosten → CAC, Nieuwe klant → CAC, Nieuwe klant → Dashboard, Nieuwe klant → Bronvraag, Nieuwe klant → Experiment, Bronvraag → Experiment

**Uitleg**

CAC is grof en nuttig: alle kosten inclusief eigen uren, gedeeld door nieuwe klanten, naast wat een klant opbrengt. Exacte attributie bestaat niet. Totalen zijn betrouwbaar, bronnen een indicatie, per uiting een gok. Vraag klanten gewoon hoe ze bij je kwamen. Eén experiment per campagne: één verschil, vooraf gedefinieerd, genoeg volume.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op kosten, klant, dashboard, cac, bronvraag, experiment |
| 120 | travel | `kosten>cac` | 1300 | 1× request |
| 380 | travel | `klant>cac` | 1300 | 1× request |
| 640 | travel | `klant>dashboard` | 1300 | 1× request |
| 900 | travel | `klant>bronvraag` | 1300 | 1× request |
| 1160 | travel | `klant>experiment` | 1300 | 1× request |
| 1420 | state | `cac` | 0 | ok |
| 1420 | state | `bronvraag` | 0 | ok |
| 1420 | state | `experiment` | 0 | ok |
| 1420 | state | `dashboard` | 0 | idle |

**Tekstalternatief:** Samengevat. Een vraag reist van Kosten naar CAC. Een vraag reist van Nieuwe klant naar CAC. Een vraag reist van Nieuwe klant naar Dashboard. Een vraag reist van Nieuwe klant naar Bronvraag. Een vraag reist van Nieuwe klant naar Experiment. Bronvraag leidt naar Experiment. CAC wordt gelukt. Bronvraag wordt gelukt. Experiment wordt gelukt. Dashboard wordt rustig.
