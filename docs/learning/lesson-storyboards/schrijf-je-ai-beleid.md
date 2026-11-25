# Storyboard — Schrijf je AI-beleid

Scène `schrijf-je-ai-beleid` · versie 1 · les: ai-operating-system/schrijf-je-ai-beleid · AI Operating System voor je bedrijf · module "Governance"

Gegenereerd uit `src/content/scenes/schrijf-je-ai-beleid.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Het sjabloon invullen met het register ernaast; de voorbeelden komen uit wat er echt gebeurt.
- Risiconiveaus voor je top-vijf toepassingen, zodat het beleid bruikbaar is in het dagelijks werk.
- Testen op twee lezers met drie vragen; onduidelijkheid is een tekstprobleem.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `gegevens` | Kluis | Gegevens | groen, oranje, rood | (-12, -4) | — |
| `register` | Spreadsheet | Register | elke tool krijgt een status | (-8, -8) | — |
| `risico` | Beslissing | Risiconiveaus | offertes herschrijven: midden | (-4, -12) | — |
| `herziening` | Agenda | Herziening | twee data per jaar | (6, -6) | — |
| `beleid` | Document | A4-beleid | vijf onderdelen | (2, -2) | — |
| `lezers` | Team | Twee lezers | veel en weinig AI | (-2, 2) | — |
| `assistent` | AI-assistent | Assistent | leest als nieuwe collega | (8, 8) | — |

## Verbindingen

`register` → `beleid` · `register` → `gegevens` · `gegevens` → `beleid` · `register` → `risico` · `risico` → `beleid` · `beleid` → `lezers` · `beleid` → `assistent` · `herziening` → `beleid`

## Stappen

### 1. Op papier is stap één

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Register, A4-beleid, Twee lezers

**Uitleg**

Een beleid dat op papier staat is stap één. Dat collega's het begrijpen en ernaar handelen is stap twee, en die wordt het vaakst overgeslagen. Deze oefening doet beide: je vult het sjabloon in met je eigen register erbij, en je test het op twee lezers vóór je het deelt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `register` | 560 | van below |
| 90 | enter | `beleid` | 560 | van below |
| 180 | enter | `lezers` | 560 | van below |
| 0 | focus | `camera` | 900 | op register, beleid, lezers |

**Tekstalternatief:** Op papier is stap één. Verschijnt: Register, A4-beleid, Twee lezers.

### 2. Stap 1: vul het sjabloon in met het register ernaast

**Soort:** Techniek · **duur tijdlijn:** 2100 ms · **wat verandert:** Register → A4-beleid

**Uitleg**

Werk de vijf onderdelen af. Eigenaar en herzieningsdatum: één naam, twee data per jaar. Tools: elke tool uit het register krijgt een status, goedgekeurd, uitfaseren of beoordelen. Gegevens: groen, oranje, rood. Controle: de kernregel en de grens bij beslissingen over mensen. Risiconiveaus.
Schrijf zoals je praat. 'Alles wat naar een klant gaat, leest een mens' is beter dan 'Output bestemd voor externe communicatie wordt onderworpen aan menselijke verificatie'.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op register, beleid, lezers |
| 120 | draw | `register>beleid` | 600 |  |
| 720 | travel | `register>beleid` | 1300 | 1× data |
| 2100 | state | `beleid` | 0 | busy |

**Tekstalternatief:** Stap 1: vul het sjabloon in met het register ernaast. Een pakketje data reist van Register naar A4-beleid. A4-beleid wordt bezig.

### 3. Stap 2: voorbeelden uit je eigen bedrijf

**Soort:** Techniek · **duur tijdlijn:** 3004 ms · **wat verandert:** Gegevens, Register → Gegevens, Gegevens · A4-beleid

**Uitleg**

Per categorie twee voorbeelden die het team herkent. Wat gaat er nu feitelijk in de tools? Dat zijn je oranje voorbeelden. Wat zou er in kúnnen gaan en mag dat nooit? Dat zijn je rode. Groen is het makkelijkst en het minst belangrijk. Test: zou je nieuwste collega dit herkennen? Zo niet, concreter.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `gegevens` | 560 | van below |
| 0 | focus | `camera` | 900 | op register, beleid, lezers, gegevens |
| 308 | draw | `register>gegevens` | 596 |  |
| 904 | travel | `register>gegevens` | 1300 | 1× data |
| 2284 | draw | `gegevens>beleid` | 600 |  |
| 3004 | state | `gegevens` | 0 | ok |

**Tekstalternatief:** Stap 2: voorbeelden uit je eigen bedrijf. Verschijnt: Gegevens. Een pakketje data reist van Register naar Gegevens. Gegevens hoort bij A4-beleid. Gegevens wordt gelukt.

### 4. Stap 3: je top-vijf op risiconiveau

**Soort:** Voorbeeld · **duur tijdlijn:** 4164 ms · **wat verandert:** Risiconiveaus, Register → Risiconiveaus, Risiconiveaus · A4-beleid

**Uitleg**

Pak de vijf meest gebruikte regels uit het register en zet per regel laag, midden of hoog, met één woord waarom. Kom je een regel tegen die hoog scoort, dan heb je waarschijnlijk iets gevonden dat nu al gebeurt en niet zou moeten. Noteer het als eerste actie onder het beleid.

> **Drie regels, drie niveaus.** 'Offertes herschrijven: midden, gaat naar klant.' 'Storingscodes opzoeken: laag, intern, geen gegevens.' 'Klantbericht met adres opstellen: midden, oranje gegevens, alleen zakelijk account.'

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `risico` | 560 | van below |
| 0 | focus | `camera` | 900 | op register, beleid, lezers, gegevens, risico |
| 308 | highlight | `risico` | 260 | aan |
| 308 | draw | `register>risico` | 596 |  |
| 904 | travel | `register>risico` | 1300 | 1× data |
| 2284 | draw | `risico>beleid` | 600 |  |
| 3004 | state | `risico` | 0 | ok |
| 3004 | state | `beleid` | 0 | ok |
| 3904 | highlight | `risico` | 260 | uit |

**Tekstalternatief:** Stap 3: je top-vijf op risiconiveau. Verschijnt: Risiconiveaus. Een pakketje data reist van Register naar Risiconiveaus. Risiconiveaus hoort bij A4-beleid. Risiconiveaus wordt gelukt. A4-beleid wordt gelukt.

### 5. Stap 4: de leestest

**Soort:** Techniek · **duur tijdlijn:** 5424 ms · **wat verandert:** Assistent, A4-beleid → Twee lezers, A4-beleid → Assistent

**Uitleg**

Geef het A4 aan twee mensen, één die veel met AI werkt en één die er weinig mee doet. Geen toelichting vooraf. Drie vragen: mag je een klantmail met naam in deze tool plakken, en waarom? Je wilt morgen een nieuwe tool proberen: wat doe je? Welke toepassing van jou valt onder midden, en wat betekent dat?
Een assistent kan het concept ook lezen als iemand die vorige week is begonnen, en aanwijzen waar het onduidelijk, te streng of te vaag is.

> **Herschrijf de zin, niet de lezer.** Als een lezer een vraag niet kan beantwoorden, is dat een tekstprobleem, geen leesprobleem. Let op de collega die weinig met AI doet: diens vragen zijn de vragen die het hele team straks heeft.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `assistent` | 560 | van below |
| 0 | focus | `camera` | 900 | op register, beleid, lezers, gegevens, risico, assistent |
| 308 | highlight | `lezers` | 260 | aan |
| 308 | draw | `beleid>lezers` | 596 |  |
| 904 | travel | `beleid>lezers` | 1300 | 1× data |
| 2284 | draw | `beleid>assistent` | 600 |  |
| 2884 | travel | `beleid>assistent` | 1300 | 1× data |
| 4264 | state | `lezers` | 0 | busy |
| 4264 | state | `assistent` | 0 | ok |
| 5164 | highlight | `lezers` | 260 | uit |

**Tekstalternatief:** Stap 4: de leestest. Verschijnt: Assistent. Een pakketje data reist van A4-beleid naar Twee lezers. Een pakketje data reist van A4-beleid naar Assistent. Twee lezers wordt bezig. Assistent wordt gelukt.

### 6. Stap 5: pas aan en leg het op de goede plek

**Soort:** Techniek · **duur tijdlijn:** 1024 ms · **wat verandert:** Herziening, Herziening · A4-beleid

**Uitleg**

Verwerk wat je hoorde. Zet versie en datum erop. Deel het waar mensen het tegenkomen: het gedeelde kanaal, de onboarding van nieuwe collega's, en ja, de keuken. Zet de herzieningsdata in de agenda van de eigenaar.

> **Een interne afspraak, geen juridisch document.** Voor een klein bedrijf zonder hoog-risicotoepassingen is dit A4 een redelijke werkafspraak. Gebruik je AI bij werving, kredietbeoordeling of beslissingen over toegang tot diensten, dan geldt veel meer en is dit A4 niet genoeg. Win dan advies in.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `herziening` | 560 | van below |
| 0 | focus | `camera` | 900 | op register, beleid, lezers, gegevens, risico, assistent, herziening |
| 308 | draw | `herziening>beleid` | 596 |  |
| 1024 | state | `lezers` | 0 | ok |
| 1024 | state | `beleid` | 0 | ok |
| 1024 | state | `herziening` | 0 | ok |

**Tekstalternatief:** Stap 5: pas aan en leg het op de goede plek. Verschijnt: Herziening. Herziening hoort bij A4-beleid. Twee lezers wordt gelukt. A4-beleid wordt gelukt. Herziening wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Een lezer kan niet uit de tekst halen of hij een klantmail met naam in de goedgekeurde tool mag plakken. Wat doe je?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op register, beleid, lezers, gegevens, risico, assistent, herziening |

**Keuze:** De leestest faalt op vraag één. Wat nu?

- **De zin herschrijven en opnieuw laten lezen** ✓ — Als een lezer een vraag niet kan beantwoorden, is dat een tekstprobleem, geen leesprobleem. Herschrijf de zin, niet de lezer. *(speelt 6 gebeurtenissen)*
- **Het mondeling uitleggen; het beleid staat er toch** ✗ — Twee lezers moeten de drie vragen uit de tekst kunnen beantwoorden, zonder jouw uitleg. Het beleid werkt omdat mensen het kennen, niet omdat het bestaat. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Register, A4-beleid, Twee lezers, Gegevens, Risiconiveaus, Assistent, Herziening.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2460 ms · **wat verandert:** Register → A4-beleid, Register → Gegevens, Gegevens · A4-beleid, Register → Risiconiveaus, Risiconiveaus · A4-beleid, A4-beleid → Twee lezers, A4-beleid → Assistent, Herziening · A4-beleid

**Uitleg**

Vul het sjabloon in met het register ernaast; de voorbeelden komen uit wat er echt gebeurt. Risiconiveaus voor je top-vijf toepassingen maken het beleid bruikbaar in het dagelijks werk. Test op twee lezers met drie vragen; onduidelijkheid is een tekstprobleem. Het beleid werkt omdat mensen het kennen, niet omdat het bestaat.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op register, beleid, lezers, gegevens, risico, assistent, herziening |
| 120 | travel | `register>beleid` | 1300 | 1× request |
| 380 | travel | `register>gegevens` | 1300 | 1× request |
| 640 | travel | `register>risico` | 1300 | 1× request |
| 900 | travel | `beleid>lezers` | 1300 | 1× request |
| 1160 | travel | `beleid>assistent` | 1300 | 1× request |
| 1420 | state | `register` | 0 | ok |
| 1420 | state | `beleid` | 0 | ok |
| 1420 | state | `gegevens` | 0 | ok |
| 1420 | state | `risico` | 0 | ok |
| 1420 | state | `lezers` | 0 | ok |
| 1420 | state | `herziening` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Register naar A4-beleid. Een vraag reist van Register naar Gegevens. Gegevens hoort bij A4-beleid. Een vraag reist van Register naar Risiconiveaus. Risiconiveaus hoort bij A4-beleid. Een vraag reist van A4-beleid naar Twee lezers. Een vraag reist van A4-beleid naar Assistent. Herziening hoort bij A4-beleid. Register wordt gelukt. A4-beleid wordt gelukt. Gegevens wordt gelukt. Risiconiveaus wordt gelukt. Twee lezers wordt gelukt. Herziening wordt gelukt.
