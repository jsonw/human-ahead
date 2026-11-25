# Storyboard — Content, software en kenniswerk

Scène `content-software-en-kenniswerk` · versie 1 · les: ai-voor-ondernemers/content-software-en-kenniswerk · AI voor ondernemers · module "Waar AI waarde oplevert"

Gegenereerd uit `src/content/scenes/content-software-en-kenniswerk.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Hoe ver je als niet-technische ondernemer komt met AI in content, software en kenniswerk, en waar het ophoudt.
- De drie treden van 'concept' naar 'intern prototype' naar 'productie', en waarom de laatste trede anders is.
- Wat je zelf blijft doen, ook als AI het grootste deel van het werk doet.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `materiaal` | Documenten | Wat er al is | eerdere stukken, werkwijze | (-4.5, 4.5) | — |
| `assistent` | AI-assistent | Assistent | maakt trede één | (-1.5, 1.5) | — |
| `concept` | Wireframe | Concept | trede 1: eerste versie | (2.6, 8.6) | — |
| `jij` | Ondernemer | Ondernemer | Mira: standpunt, voorbeeld | (9.7, 12.7) | — |
| `prototype` | App | Intern prototype | trede 2: met testgegevens | (5.6, 5.6) | — |
| `beslissing` | Goedkeuring | Beslissing | wie is verantwoordelijk? | (8.6, 2.6) | — |
| `productie` | Plateau | Productie | trede 3: echte gegevens | (11.6, -0.4) | — |

## Verbindingen

`materiaal` → `assistent` · `assistent` → `concept` · `jij` → `concept` · `concept` → `prototype` · `prototype` → `beslissing` · `beslissing` → `productie`

## Stappen

### 1. Drie treden, voor content én software

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Concept, Intern prototype, Productie

**Uitleg**

Voor content, software en kenniswerk geldt dezelfde ladder met drie treden: concept, intern prototype, productie. Trede één en twee haal je zelf. Op trede drie verandert de vraag van 'kan het?' naar 'wie is er verantwoordelijk als het misgaat?'

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `concept` | 560 | van below |
| 90 | enter | `prototype` | 560 | van below |
| 180 | enter | `productie` | 560 | van below |
| 0 | focus | `camera` | 900 | op concept, prototype, productie |
| 488 | state | `productie` | 0 | waiting |

**Tekstalternatief:** Drie treden, voor content én software. Verschijnt: Concept, Intern prototype, Productie.

### 2. Begin met wat er al is

**Soort:** Techniek · **duur tijdlijn:** 4310 ms · **wat verandert:** Wat er al is, Assistent, Wat er al is → Assistent, Assistent → Concept

**Uitleg**

Je eerdere artikelen, je huidige werkwijze op papier, de spreadsheet die je nu gebruikt. Dat is het materiaal. Zonder materiaal krijg je het gemiddelde van het internet.
Vraag om trede één, niet om het eindproduct. 'Maak een opzet met drie mogelijke invalshoeken' levert meer op dan 'schrijf het artikel'.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `materiaal` | 560 | van below |
| 90 | enter | `assistent` | 560 | van below |
| 0 | focus | `camera` | 900 | op concept, prototype, productie, materiaal, assistent |
| 398 | draw | `materiaal>assistent` | 552 |  |
| 950 | travel | `materiaal>assistent` | 1300 | 1× data |
| 2330 | draw | `assistent>concept` | 600 |  |
| 2930 | travel | `assistent>concept` | 1300 | 1× response |
| 4310 | state | `concept` | 0 | ok |

**Tekstalternatief:** Begin met wat er al is. Verschijnt: Wat er al is, Assistent. Een pakketje data reist van Wat er al is naar Assistent. Een antwoord reist van Assistent naar Concept. Concept wordt gelukt.

### 3. Voeg toe wat alleen jij hebt

**Soort:** Techniek · **duur tijdlijn:** 3448 ms · **wat verandert:** Ondernemer, Ondernemer → Concept

**Uitleg**

Een artikel dat alleen correcte, algemene informatie bevat, bestaat al duizend keer. Wat een lezer bij jou komt halen, is wat jíj ervan vindt, wat jij hebt gezien bij klanten. AI schrijft de eerste versie; het standpunt en de voorbeelden uit je eigen praktijk zijn van jou. Zonder die twee is het stuk sneller gemaakt en nutteloos.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `jij` | 560 | van below |
| 0 | focus | `camera` | 900 | op concept, prototype, productie, materiaal, assistent, jij |
| 308 | highlight | `jij` | 260 | aan |
| 308 | draw | `jij>concept` | 600 |  |
| 908 | travel | `jij>concept` | 1300 | 1× request |
| 2288 | state | `jij` | 0 | ok |
| 3188 | highlight | `jij` | 260 | uit |

**Tekstalternatief:** Voeg toe wat alleen jij hebt. Verschijnt: Ondernemer. Een vraag reist van Ondernemer naar Concept. Ondernemer wordt gelukt.

### 4. Trede twee: intern testen

**Soort:** Techniek · **duur tijdlijn:** 900 ms · **wat verandert:** Concept → Intern prototype

**Uitleg**

Je kunt in gewone taal beschrijven wat je wilt en een werkende eerste versie krijgen, zonder te programmeren. Trede twee is iets dat jij en je team intern gebruiken, met testgegevens of met gegevens die geen schade kunnen aanrichten.
Test intern met echt werk, zonder echt risico. Lees het artikel voor aan een collega. Laat twee monteurs het formulier een week gebruiken met testklussen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op concept, prototype, productie, materiaal, assistent, jij |
| 120 | draw | `concept>prototype` | 552 |  |
| 792 | state | `prototype` | 0 | ok |

**Tekstalternatief:** Trede twee: intern testen. Concept leidt naar Intern prototype. Intern prototype wordt gelukt.

### 5. Trede drie is anders

**Soort:** Probleem · **duur tijdlijn:** 980 ms · **wat verandert:** Beslissing, Intern prototype → Beslissing

**Uitleg**

Zodra klanten het gebruiken, er echte klantgegevens in staan of je bedrijf erop leunt, komen er vragen die AI niet voor je beantwoordt: waar staan de gegevens, wie heeft toegang, wat gebeurt er bij een fout, wie onderhoudt het? Dat is het moment om iemand erbij te halen die dat vak verstaat.
Bij kenniswerk geldt hetzelfde: zodra een document regels bevat waar mensen zich aan moeten houden, controleer je elke regel zelf.

> **Het prototype dat per ongeluk productie werd.** Het vaakst voorkomende probleem is een geslaagd prototype dat zonder beslissing in gebruik blijft. Spreek vooraf af wat trede drie is voor dit project, en wie dan beslist.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `beslissing` | 560 | van below |
| 0 | focus | `camera` | 900 | op concept, prototype, productie, materiaal, assistent, jij, beslissing |
| 308 | draw | `prototype>beslissing` | 552 |  |
| 980 | state | `beslissing` | 0 | warn |

**Tekstalternatief:** Trede drie is anders. Verschijnt: Beslissing. Intern prototype leidt naar Beslissing. Beslissing wordt een waarschuwing.

### 6. Mira's intakeformulier

**Soort:** Voorbeeld · **duur tijdlijn:** 1952 ms · **wat verandert:** Beslissing → Productie

**Uitleg**

Trede één: Mira beschrijft aan haar assistent een intakeformulier met acht vragen en krijgt binnen een uur een werkende eerste versie. Trede twee: twee bestaande cliënten vullen het in als proef; ze past drie vragen aan die verkeerd werden begrepen.
Trede drie: nu komen er antwoorden van echte cliënten in. Mira laat het formulier draaien op een platform met een verwerkersovereenkomst waarvan ze de voorwaarden heeft gelezen, en laat een bekende met IT-ervaring een uur meekijken.

> **Haar nieuwsbrief.** AI maakt de opzet uit haar notities. Mira voegt het verhaal van een cliënt toe (geanonimiseerd, met toestemming) en haar eigen oordeel. Zonder die twee alinea's was het een nieuwsbrief van iedereen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op concept, prototype, productie, materiaal, assistent, jij, beslissing |
| 120 | highlight | `jij` | 260 | aan |
| 120 | draw | `beslissing>productie` | 552 |  |
| 792 | state | `beslissing` | 0 | ok |
| 792 | state | `productie` | 0 | ok |
| 1692 | highlight | `jij` | 260 | uit |

**Tekstalternatief:** Mira's intakeformulier. Beslissing leidt naar Productie. Beslissing wordt gelukt. Productie wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je hebt een werkend intern formulier gebouwd. Wat moet je beslissen voordat klanten het gebruiken?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op concept, prototype, productie, materiaal, assistent, jij, beslissing |

**Keuze:** Van trede twee naar trede drie. Wat eerst?

- **Waar de gegevens staan, wie toegang heeft, wat er bij een fout gebeurt en wie het onderhoudt** ✓ — Op trede drie verschuift de vraag van 'kan het?' naar verantwoordelijkheid. Kun je die vragen niet beantwoorden, dan blijft het op trede twee. *(speelt 4 gebeurtenissen)*
- **Niets: het werkt intern, dus het kan live** ✗ — Zo wordt een prototype per ongeluk productie. Het formulier dat 'even voor intern' was, krijgt klantgegevens zonder dat iemand besliste. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Concept, Intern prototype, Productie, Wat er al is, Assistent, Ondernemer, Beslissing.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 1940 ms · **wat verandert:** Wat er al is → Assistent, Assistent → Concept, Ondernemer → Concept, Concept → Intern prototype, Intern prototype → Beslissing, Beslissing → Productie

**Uitleg**

Drie treden: concept, intern prototype, productie. De eerste twee haal je zelf; op de derde verandert de vraag naar verantwoordelijkheid. Content: AI schrijft de eerste versie; standpunt en eigen voorbeelden maken het de moeite waard om te lezen. Software: je komt tot een werkend intern hulpmiddel; bij klantgegevens en klanten haal je iemand erbij. Kenniswerk: elke regel waar mensen zich aan moeten houden, controleer je zelf. Beslis vooraf wat trede drie is.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op concept, prototype, productie, materiaal, assistent, jij, beslissing |
| 120 | travel | `materiaal>assistent` | 1300 | 1× request |
| 380 | travel | `assistent>concept` | 1300 | 1× request |
| 640 | travel | `jij>concept` | 1300 | 1× request |
| 900 | state | `materiaal` | 0 | idle |
| 900 | state | `assistent` | 0 | idle |
| 900 | state | `concept` | 0 | ok |
| 900 | state | `jij` | 0 | ok |
| 900 | state | `prototype` | 0 | ok |
| 900 | state | `beslissing` | 0 | ok |
| 900 | state | `productie` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Wat er al is naar Assistent. Een vraag reist van Assistent naar Concept. Een vraag reist van Ondernemer naar Concept. Concept leidt naar Intern prototype. Intern prototype leidt naar Beslissing. Beslissing leidt naar Productie. Wat er al is wordt rustig. Assistent wordt rustig. Concept wordt gelukt. Ondernemer wordt gelukt. Intern prototype wordt gelukt. Beslissing wordt gelukt. Productie wordt gelukt.
