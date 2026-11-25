# Storyboard — Inventariseer wat er al gebruikt wordt

Scène `inventariseer-wat-er-al-gebruikt-wordt` · versie 1 · les: ai-operating-system/inventariseer-wat-er-al-gebruikt-wordt · AI Operating System voor je bedrijf · module "Stop met losse tools"

Gegenereerd uit `src/content/scenes/inventariseer-wat-er-al-gebruikt-wordt.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Waarom je zonder register geen beleid, privacy of ROI kunt regelen.
- Amnestie als voorwaarde voor een eerlijke lijst, niet als aardigheid.
- Eén regel per tool en taak, met accounttype en of er persoonsgegevens in gaan.
- Het maandbedrag optellen, uit de afschriften en niet geschat.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `eigenaar` | Ondernemer | Eigenaar | kondigt een amnestie aan | (-12, -4) | — |
| `team` | Team | Team | drie vragen per persoon | (-8, -8) | — |
| `tools` | Services | Tools in gebruik | ook gratis en privé | (-4, -12) | — |
| `markering` | Waarschuwing | Markering | klantnaam in gratis account | (6, -6) | — |
| `register` | Spreadsheet | Register | zeven regels, twee verwacht | (2, -2) | — |
| `kosten` | Rapport | Maandbedrag | uit de afschriften | (-2, 2) | — |
| `beleid` | Document | AI-beleid | gaat over de gemarkeerde regels | (8, 8) | — |

## Verbindingen

`tools` → `team` · `eigenaar` → `team` · `team` → `register` · `register` → `markering` · `register` → `kosten` · `register` → `beleid`

## Stappen

### 1. Alles begint bij een register

**Soort:** Idee · **duur tijdlijn:** 1084 ms · **wat verandert:** Tools in gebruik, Team, Register, Tools in gebruik · Team

**Uitleg**

Je kunt geen beleid schrijven voor tools die je niet kent, geen privacy regelen voor gegevens waarvan je niet weet waar ze staan, en geen ROI berekenen zonder te weten wat er nu al wordt betaald. Daarom begint alles bij een register. Niet een audit, geen controle: een eerlijke lijst van wat er in je bedrijf met AI gebeurt, inclusief de tools waar niemand toestemming voor heeft gevraagd.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `tools` | 560 | van below |
| 90 | enter | `team` | 560 | van below |
| 180 | enter | `register` | 560 | van below |
| 0 | focus | `camera` | 900 | op tools, team, register |
| 488 | draw | `tools>team` | 596 |  |

**Tekstalternatief:** Alles begint bij een register. Verschijnt: Tools in gebruik, Team, Register. Tools in gebruik hoort bij Team.

### 2. Stap 1: kondig een amnestie aan

**Soort:** Techniek · **duur tijdlijn:** 3444 ms · **wat verandert:** Eigenaar, Eigenaar → Team

**Uitleg**

Stuur het team een kort bericht, in je eigen woorden: je wilt weten welke AI-tools er worden gebruikt, ook privé-accounts en gratis versies voor werk. Niemand krijgt hier gedoe over; je hebt het nodig om goede afspraken te maken, niet om te controleren. Meen het. Een reprimande na deze oproep maakt dit de laatste eerlijke inventarisatie die je ooit doet.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `eigenaar` | 560 | van below |
| 0 | focus | `camera` | 900 | op tools, team, register, eigenaar |
| 308 | highlight | `eigenaar` | 260 | aan |
| 308 | draw | `eigenaar>team` | 596 |  |
| 904 | travel | `eigenaar>team` | 1300 | 1× request |
| 2284 | state | `eigenaar` | 0 | ok |
| 2284 | state | `team` | 0 | ok |
| 3184 | highlight | `eigenaar` | 260 | uit |

**Tekstalternatief:** Stap 1: kondig een amnestie aan. Verschijnt: Eigenaar. Een vraag reist van Eigenaar naar Team. Eigenaar wordt gelukt. Team wordt gelukt.

### 3. Stap 2 en 3: drie vragen, één regel per tool en taak

**Soort:** Techniek · **duur tijdlijn:** 2380 ms · **wat verandert:** Team → Register

**Uitleg**

Drie vragen per persoon: welke AI-tools gebruik je voor werk, ook AI-functies ín je mailprogramma, CRM of planningstool? Waarvoor precies: 'offertes herschrijven', niet 'schrijven'. Wat gaat erin: klantnamen, mails, cijfers, of alleen algemene vragen?
Eén regel per combinatie van tool en taak. Accounttype: privé/gratis, zakelijk zonder of zakelijk met verwerkersovereenkomst. Weet je het niet, schrijf 'onbekend'. Dat is ook informatie.

> **De vraag die mensen laat schrikken.** Vrijwel iedereen heeft wel eens een klantmail met naam in een gratis account geplakt. Reageer neutraal: noteren, niet oordelen. Je lost het later op door het goedgekeurde account de makkelijkste route te maken.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op tools, team, register, eigenaar |
| 120 | draw | `team>register` | 600 |  |
| 720 | travel | `team>register` | 1300 | 3× data |
| 2380 | state | `register` | 0 | busy |

**Tekstalternatief:** Stap 2 en 3: drie vragen, één regel per tool en taak. Een pakketje data reist van Team naar Register. Register wordt bezig.

### 4. Stap 4: markeer de regels die aandacht vragen

**Soort:** Techniek · **duur tijdlijn:** 3444 ms · **wat verandert:** Markering, Register → Markering

**Uitleg**

Markeer elke regel waar 'wel persoonsgegevens' samenvalt met 'privé/gratis' of 'onbekend'. Dit zijn geen schandalen; het zijn de regels die als eerste een goed alternatief nodig hebben. Markeer ook de regels met status 'beoordelen': vaak zit daar een echte behoefte achter.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `markering` | 560 | van below |
| 0 | focus | `camera` | 900 | op tools, team, register, eigenaar, markering |
| 308 | highlight | `markering` | 260 | aan |
| 308 | draw | `register>markering` | 596 |  |
| 904 | travel | `register>markering` | 1300 | 1× data |
| 2284 | state | `register` | 0 | ok |
| 2284 | state | `markering` | 0 | warn |
| 3184 | highlight | `markering` | 260 | uit |

**Tekstalternatief:** Stap 4: markeer de regels die aandacht vragen. Verschijnt: Markering. Een pakketje data reist van Register naar Markering. Register wordt gelukt. Markering wordt een waarschuwing.

### 5. Stap 5: tel wat het kost

**Soort:** Techniek · **duur tijdlijn:** 2284 ms · **wat verandert:** Maandbedrag, Register → Maandbedrag

**Uitleg**

Voeg een kolom toe met het maandbedrag per tool, uit de bankafschriften of de creditcardafrekening. Niet geschat. Tel op. Dit getal is de kostenkant van je ROI-case, en het is bijna altijd hoger dan je dacht.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `kosten` | 560 | van below |
| 0 | focus | `camera` | 900 | op tools, team, register, eigenaar, markering, kosten |
| 308 | draw | `register>kosten` | 596 |  |
| 904 | travel | `register>kosten` | 1300 | 1× data |
| 2284 | state | `kosten` | 0 | ok |

**Tekstalternatief:** Stap 5: tel wat het kost. Verschijnt: Maandbedrag. Een pakketje data reist van Register naar Maandbedrag. Maandbedrag wordt gelukt.

### 6. Van Dijk: twee verwacht, zeven geteld

**Soort:** Voorbeeld · **duur tijdlijn:** 5048 ms · **wat verandert:** AI-beleid, Team → Register, Register → Markering, Register → AI-beleid

**Uitleg**

Van Dijk Installatie verwachtte twee tools: de zakelijke assistent op kantoor en de AI-functies in de planningssoftware. Het register telde zeven regels. Niemand had iets verkeerd gedaan; niemand had ooit gevraagd wat er mocht.

> **De twee gemarkeerde regels.** Twee monteurs gebruikten een gratis assistent op hun telefoon om storingscodes op te zoeken en om berichten aan klanten te formuleren, met naam en adres erin. Die regels kregen de markering, en de eigenaar wist nu precies waar het beleid over moest gaan.

**Meetwaarden:** Verwacht = 2 tools · Geteld = 7 regels

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `beleid` | 560 | van below |
| 0 | focus | `camera` | 900 | op tools, team, register, eigenaar, markering, kosten, beleid |
| 308 | travel | `team>register` | 1300 | 1× data |
| 1688 | travel | `register>markering` | 1300 | 1× data |
| 3068 | draw | `register>beleid` | 600 |  |
| 3668 | travel | `register>beleid` | 1300 | 1× data |
| 5048 | state | `register` | 0 | ok |
| 5048 | state | `markering` | 0 | warn |
| 5048 | state | `beleid` | 0 | ok |

**Tekstalternatief:** Van Dijk: twee verwacht, zeven geteld. Verschijnt: AI-beleid. Een pakketje data reist van Team naar Register. Een pakketje data reist van Register naar Markering. Een pakketje data reist van Register naar AI-beleid. Register wordt gelukt. Markering wordt een waarschuwing. AI-beleid wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Een collega vertelt dat hij klantmails met naam in een gratis account plakt. Wat doe je op dat moment?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op tools, team, register, eigenaar, markering, kosten, beleid |

**Keuze:** Een eerlijk antwoord dat schrikt. Hoe reageer je?

- **Noteren en de regel markeren, zonder oordeel** ✓ — Noteren, niet oordelen. Het zijn de regels die als eerste een goed alternatief nodig hebben; dat regel je in het beleid, niet in dit gesprek. *(speelt 7 gebeurtenissen)*
- **Hem meteen aanspreken, zodat het stopt** ✗ — Als iemand na de amnestie alsnog een reprimande krijgt, is dit de laatste eerlijke inventarisatie die je ooit doet. De lijst klopt dan niet meer. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Tools in gebruik, Team, Register, Eigenaar, Markering, Maandbedrag, AI-beleid.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2460 ms · **wat verandert:** Tools in gebruik · Team, Eigenaar → Team, Team → Register, Register → Markering, Register → Maandbedrag, Register → AI-beleid

**Uitleg**

Zonder register kun je geen beleid, privacy of ROI regelen: je weet dan niet waarover. Amnestie is geen aardigheid maar een voorwaarde voor een eerlijke lijst. Eén regel per tool-en-taak, met accounttype en of er persoonsgegevens in gaan. Het maandbedrag optellen is vijf minuten werk en bijna altijd een verrassing.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op tools, team, register, eigenaar, markering, kosten, beleid |
| 120 | travel | `eigenaar>team` | 1300 | 1× request |
| 380 | travel | `team>register` | 1300 | 1× request |
| 640 | travel | `register>markering` | 1300 | 1× request |
| 900 | travel | `register>kosten` | 1300 | 1× request |
| 1160 | travel | `register>beleid` | 1300 | 1× request |
| 1420 | state | `eigenaar` | 0 | ok |
| 1420 | state | `team` | 0 | ok |
| 1420 | state | `register` | 0 | ok |
| 1420 | state | `markering` | 0 | warn |
| 1420 | state | `kosten` | 0 | ok |
| 1420 | state | `beleid` | 0 | ok |

**Tekstalternatief:** Samengevat. Tools in gebruik hoort bij Team. Een vraag reist van Eigenaar naar Team. Een vraag reist van Team naar Register. Een vraag reist van Register naar Markering. Een vraag reist van Register naar Maandbedrag. Een vraag reist van Register naar AI-beleid. Eigenaar wordt gelukt. Team wordt gelukt. Register wordt gelukt. Markering wordt een waarschuwing. Maandbedrag wordt gelukt. AI-beleid wordt gelukt.
