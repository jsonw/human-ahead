# Storyboard — Van prompt naar app

Scène `prompt-naar-app` · versie 1 · les: bouwen-met-ai/van-prompt-naar-app · Bouwen met AI: Lovable, API's, MCP & moderne apps · module "AI verandert hoe software wordt gemaakt"

Gegenereerd uit `src/content/scenes/prompt-naar-app.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Wat prompt-to-app-tools en AI-codeerassistenten doen, in gewone taal.
- Wat er realistisch mee te bouwen is voor een klein bedrijf, en wat niet.
- De drie vragen die je stelt vóór je iets met echte gegevens gebruikt.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `jij` | Mens | Jij | beschrijft in gewone taal | (-3.6, 1) | zichtbaar |
| `tool` | Applicatie | Prompt-to-app-tool | genereert schermen, database, login | (-1.6, 0.2) | — |
| `app` | Website | Urenregistratie-app | werkt in een middag | (0.6, -0.6) | — |
| `data` | Database | Echte gegevens | uren, klanten, tarieven | (2.4, -1.6) | — |
| `tarieven` | Spreadsheet | Klanttarieven |  | (3.4, 0) | — |
| `collega` | Mens | Medewerker | logt in | (1.4, 2.2) | — |
| `regels` | Beveiliging | Toegangsregels | wie ziet wat | (2.8, 1.6) | — |
| `dev` | Mens | Developer | twee uur | (5.8, 2.8) | — |

## Verbindingen

`jij` → `tool` · `tool` → `app` · `app` → `data` · `data` → `tarieven` · `collega` → `app` · `app` → `tarieven` (boog) · `regels` → `data` · `dev` → `regels`

## Stappen

### 1. Een werkende app beschrijven in gewone taal, en hem binnen een uur zien draaien

**Soort:** Probleem · **duur tijdlijn:** 2500 ms · **wat verandert:** Jij, de tool, de gegenereerde app

**Uitleg**

Tot kort geleden was software laten maken een project: offerte, developer, maanden. Nu beschrijf je een intern dashboard en de tool genereert een complete webapp: schermen, database, inlogsysteem. Dat opent deuren, en een valkuil die veel ondernemers pas zien als het te laat is.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `tool` | 480 | van below |
| 0 | focus | `camera` | 650 | op jij, tool, app |
| 400 | draw | `jij-tool` | 380 |  |
| 800 | travel | `jij-tool` | 550 | 1× request |
| 1350 | state | `tool` | 0 | busy |
| 1350 | pulse | `tool` | 800 |  |
| 2000 | enter | `app` | 480 | van scale |
| 2000 | draw | `tool-app` | 350 |  |
| 2100 | state | `tool` | 0 | ok |
| 2500 | state | `app` | 0 | ok |

**Tekstalternatief:** Jij staat links. Een pakketje met je beschrijving gaat naar de prompt-to-app-tool; rechts ervan verschijnt een werkende app.

### 2. Twee soorten tools, twee verschillende dingen

**Soort:** Idee · **duur tijdlijn:** 1700 ms · **wat verandert:** Nadruk op de tool

**Uitleg**

Prompt-to-app-tools nemen een beschrijving en genereren een complete app; je zegt wat anders moet en de tool past het aan. AI-codeerassistenten werken in bestaande code: je moet code durven zien, niet zelf kunnen schrijven. Voor een ondernemer zonder technische achtergrond is de eerste soort de ingang.

> **Wat realistisch is.** Een prototype in een middag. Een interne tool in een paar dagen, met controle. Een klantportaal is mogelijk, maar daar begint het risico: nu zijn er gegevens van anderen in het spel.

**Meetwaarden:** Risico = laag zolang het een prototype is

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 650 | op tool, app |
| 300 | highlight | `tool` | 350 | aan |
| 1400 | highlight | `tool` | 300 | uit |

**Tekstalternatief:** De tool licht op; de app staat ernaast. De camera kadert beide.

### 3. Het schoonmaakbedrijf: iedereen ziet alles

**Soort:** Voorbeeld · **duur tijdlijn:** 3450 ms · **wat verandert:** Echte gegevens, Een medewerker die te veel ziet

**Uitleg**

Twaalf medewerkers voeren per klant hun uren in; de eigenaar ziet een weekoverzicht. Het werkt in een middag. Twee weken later meldt een medewerker dat ze óók de uren van collega's kan zien, en de klanttarieven. De app had geen toegangsregels: elke ingelogde gebruiker zag alles.

**Meetwaarden:** Risico = hoog: gegevens van anderen zichtbaar

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `data` | 480 | van below |
| 150 | enter | `tarieven` | 480 | van below |
| 300 | enter | `collega` | 480 | van below |
| 0 | focus | `camera` | 750 | op app, data, tarieven, collega |
| 500 | draw | `app-data` | 380 |  |
| 650 | draw | `data-tarieven` | 350 |  |
| 800 | draw | `collega-app` | 380 |  |
| 1200 | travel | `collega-app` | 500 | 1× request |
| 1700 | travel | `app-data` | 450 | 1× request |
| 2150 | travel | `data-tarieven` | 400 | 1× error |
| 2550 | state | `tarieven` | 0 | error |
| 2550 | pulse | `tarieven` | 900 |  |
| 2550 | state | `app` | 0 | warn |

**Tekstalternatief:** Een database met echte gegevens en een spreadsheet met klanttarieven verschijnen. Een medewerker logt in en een rood pakketje komt bij de tarieven uit: die had ze niet mogen zien.

### 4. Twee uur developer: toegangsregels op de database

**Soort:** Techniek · **duur tijdlijn:** 3700 ms · **wat verandert:** Developer, Toegangsregels op de database

**Uitleg**

De app was niet slecht. De vraag "wie kan wat zien" was niet gesteld vóór er echte gegevens in gingen. De oplossing: regels op de database die afdwingen dat iemand alleen zijn eigen rijen ziet. In moderne databases heet dat Row Level Security.

**Meetwaarden:** Risico = beheerst: regels op de database

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `dev` | 480 | van below |
| 300 | enter | `regels` | 480 | van below |
| 0 | focus | `camera` | 750 | op app, data, tarieven, collega, regels, dev |
| 500 | draw | `dev-regels` | 350 |  |
| 850 | travel | `dev-regels` | 450 | 1× ok |
| 1300 | draw | `regels-data` | 350 |  |
| 1650 | travel | `regels-data` | 450 | 1× ok |
| 2100 | state | `regels` | 0 | ok |
| 2100 | state | `tarieven` | 0 | idle |
| 2100 | state | `app` | 0 | ok |
| 2300 | travel | `collega-app` | 500 | 1× request |
| 2800 | travel | `app-data` | 450 | 1× request |
| 3250 | travel | `app-data` | 450 | 1× response, terug |
| 3700 | state | `collega` | 0 | ok |

**Tekstalternatief:** Een developer verschijnt en plaatst een beveiligingsblok bij de database. Daarna krijgt de medewerker alleen haar eigen gegevens terug; de tarieven blijven buiten bereik.

### 5. Welke app bouw je zelf?

**Soort:** Voorbeeld · **duur tijdlijn:** 700 ms · **wat verandert:** De beslismatrix als keuze

**Uitleg**

Twee vragen bepalen het: hoeveel gebruikers en hoe gevoelig de data. Kies een app en zie waar hij valt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 700 | op tool, app, data, regels |

**Keuze:** Wat wil je bouwen?

- **Een prototype of checklist-app, intern, weinig gevoelige data** — Zelf bouwen. Weinig gebruikers, niets gevoeligs: hier leer je de tool kennen zonder risico. *(speelt 3 gebeurtenissen)*
- **Een afsprakenpagina of statusportaal voor klanten, weinig gevoelige data** — Bouwen, met zorg. Veel gebruikers, maar niets dat pijn doet als het uitlekt. Wel: wie ziet wat, vóór je live gaat. *(speelt 4 gebeurtenissen)*
- **Urenregistratie met tarieven, of een CRM met klantdossiers** — Alleen met review. Intern, maar gevoelig: precies het geval van het schoonmaakbedrijf. Toegangsregels zijn verplicht en iemand moet ze controleren. *(speelt 5 gebeurtenissen)*
- **Betalingen, of medische of financiële data van klanten** — Niet zelf. Veel gebruikers én gevoelig of geld: dit is werk voor een developer met een opdrachtgever die de drie vragen kan stellen. *(speelt 4 gebeurtenissen)*

**Tekstalternatief:** De keuze laat per soort app zien welk risico erbij hoort en of je hem zelf bouwt, met zorg, alleen met review, of niet.

### 6. Drie vragen vóór er echte gegevens in gaan

**Soort:** Check · **duur tijdlijn:** 700 ms · **wat verandert:** De drie vragen

**Uitleg**

Wie kan welke gegevens zien, en dwingt de app dat af? Waar staan de sleutels? Wie begrijpt dit over drie maanden? Je hoeft de antwoorden niet zelf te kunnen controleren; je moet de vragen kunnen stellen. Welke vraag had het probleem van het schoonmaakbedrijf voorkomen?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 700 | op app, data, collega, regels |

**Keuze:** Welke vraag had het voorkomen?

- **Welke tool is het beste?** ✗ — De tool was niet het probleem. Elke tool genereert een app zonder regels als je er niet om vraagt. *(speelt 2 gebeurtenissen)*
- **Wie kan welke gegevens zien, en dwingt de app dat af?** ✓ — Als het antwoord vaag is, zet er geen echte gegevens in. Deze vraag stel je aan de tool, aan een developer, of in module 7. *(speelt 3 gebeurtenissen)*
- **Hoe snel kan het live?** ✗ — Snel gebouwd is niet goed gebouwd. Dat merk je niet in de demo; dat merk je als een klant andermans gegevens ziet. *(speelt 1 gebeurtenissen)*

**Tekstalternatief:** De keuze wijst de vraag aan die het probleem had voorkomen; de toegangsregels lichten op bij het juiste antwoord.

### 7. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 1950 ms · **wat verandert:** Alles in één beeld

**Uitleg**

Prompt-to-app-tools maken prototypes en interne tools bereikbaar zonder developer. Snel gebouwd is niet goed gebouwd: beveiliging, toegang en onderhoud zijn vaak niet doordacht. Drie vragen vóór echte gegevens: wie ziet wat, waar staan de sleutels, wie begrijpt dit later.

**Meetwaarden:** Vóór echte gegevens = drie vragen

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 800 | op jij, tool, app, data, tarieven, collega, regels, dev |
| 0 | state | `app` | 0 | ok |
| 0 | state | `data` | 0 | ok |
| 0 | state | `regels` | 0 | ok |
| 0 | state | `tool` | 0 | idle |
| 0 | state | `tarieven` | 0 | idle |
| 600 | travel | `collega-app` | 450 | 1× request |
| 1050 | travel | `app-data` | 450 | 1× request |
| 1500 | travel | `app-data` | 450 | 1× response, terug |

**Tekstalternatief:** Jij, de tool, de app, de database met toegangsregels, de medewerker en de developer staan allemaal in beeld.
