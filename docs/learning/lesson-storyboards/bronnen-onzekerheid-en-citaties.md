# Storyboard — Bronnen, onzekerheid en citaties

Scène `bronnen-onzekerheid-en-citaties` · versie 1 · les: ai-assistenten/bronnen-onzekerheid-en-citaties · Werken met ChatGPT, Claude & AI-assistenten · module "Betrouwbaarheid"

Gegenereerd uit `src/content/scenes/bronnen-onzekerheid-en-citaties.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Hoe je een assistent dwingt om onderscheid te maken tussen wat hij weet, wat hij vermoedt en wat hij gokt.
- Hoe je bronnen afdwingt en wat je ermee doet als ze er zijn.
- Waarom een citaat zonder vindbare bron niet bestaat.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `materiaal` | Document | Productblad | bijlage: hier komt 'zeker' vandaan | (-13.98, 3.66) | — |
| `assistent` | AI-assistent | Assistent | klinkt overal even stellig | (-8.1, -2.22) | — |
| `regel` | Grens | Markeerregel | (onzeker) in de zin zelf | (-2.22, -8.1) | — |
| `concept` | Antwoord | Concept | pagina over subsidie op warmtepompen | (3.66, -13.98) | — |
| `onzeker` | Waarschuwing | Onzeker | het subsidiebedrag | (11.04, -0.72) | — |
| `eigenaar` | Ondernemer | Eigenaar | Van Dijk, kijkt waar het gemarkeerd is | (5.16, 5.16) | — |
| `bron` | Website | Externe bron | de actuele regeling, zelf geopend | (-0.72, 11.04) | — |

## Verbindingen

`materiaal` → `assistent` · `assistent` → `concept` · `concept` → `onzeker` · `eigenaar` → `bron` · `bron` → `eigenaar` · `regel` → `assistent` · `concept` → `eigenaar`

## Stappen

### 1. Overal dezelfde stelligheid

**Soort:** Probleem · **duur tijdlijn:** 4376 ms · **wat verandert:** Productblad, Assistent, Concept, Productblad → Assistent, Assistent → Concept

**Uitleg**

Een model klinkt even stellig als het iets uit je bijlage herhaalt als wanneer het een jaartal gokt. Die gelijkmatige stelligheid is het probleem. Deze les gaat over voorkomen: je opdrachten en je assistent zo inrichten dat het model zelf aangeeft waar het onzeker is, zodat jij weet waar je moet kijken in plaats van alles te controleren.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `materiaal` | 560 | van below |
| 90 | enter | `assistent` | 560 | van below |
| 180 | enter | `concept` | 560 | van below |
| 0 | focus | `camera` | 900 | op materiaal, assistent, concept |
| 488 | draw | `materiaal>assistent` | 528 |  |
| 1016 | travel | `materiaal>assistent` | 1300 | 1× data |
| 2396 | draw | `assistent>concept` | 600 |  |
| 2996 | travel | `assistent>concept` | 1300 | 1× response |
| 4376 | state | `concept` | 0 | warn |

**Tekstalternatief:** Overal dezelfde stelligheid. Verschijnt: Productblad, Assistent, Concept. Een pakketje data reist van Productblad naar Assistent. Een antwoord reist van Assistent naar Concept. Concept wordt een waarschuwing.

### 2. Zeker, waarschijnlijk, onzeker

**Soort:** Idee · **duur tijdlijn:** 1028 ms · **wat verandert:** Onzeker, Concept · Onzeker

**Uitleg**

Zeker is alles wat het model rechtstreeks uit jouw bijlagen of de opdracht haalt. Waarschijnlijk is algemene kennis zonder specifieke bron: meestal juist, soms verouderd, en nooit precies genoeg voor een getal of een artikelnummer. Onzeker is alles wat het model heeft afgeleid, geschat of ingevuld omdat jij het niet hebt gegeven. Hier zitten de verzonnen bronnen, de te precieze percentages en de citaten die nooit zijn uitgesproken.
Alleen de eerste categorie mag zonder eigen check naar buiten. De derde is waar je altijd kijkt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `onzeker` | 560 | van below |
| 0 | focus | `camera` | 900 | op materiaal, assistent, concept, onzeker |
| 308 | draw | `concept>onzeker` | 600 |  |
| 1028 | state | `materiaal` | 0 | ok |
| 1028 | state | `onzeker` | 0 | error |

**Tekstalternatief:** Zeker, waarschijnlijk, onzeker. Verschijnt: Onzeker. Concept hoort bij Onzeker. Productblad wordt gelukt. Onzeker wordt een fout.

### 3. Bronnen afdwingen

**Soort:** Techniek · **duur tijdlijn:** 5374 ms · **wat verandert:** Eigenaar, Externe bron, Eigenaar → Externe bron, Externe bron → Eigenaar

**Uitleg**

Vraag bij elk feitelijk antwoord om de bron per bewering. Een bron in jouw materiaal ('pagina 4 van de offerte') kun je direct controleren. Een externe bron moet je zelf openen. Een link die niet werkt of niet zegt wat het model beweert, telt als geen bron. Een model zonder zoekfunctie dat een bron noemt met titel, auteur en jaar, heeft die bron niet geraadpleegd. Het heeft een bron geproduceerd die eruitziet als een bron.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `eigenaar` | 560 | van below |
| 90 | enter | `bron` | 560 | van below |
| 0 | focus | `camera` | 900 | op materiaal, assistent, concept, onzeker, eigenaar, bron |
| 398 | highlight | `eigenaar` | 260 | aan |
| 398 | draw | `eigenaar>bron` | 528 |  |
| 926 | travel | `eigenaar>bron` | 1300 | 1× request |
| 2306 | draw | `bron>eigenaar` | 528 |  |
| 2834 | travel | `bron>eigenaar` | 1300 | 1× data |
| 4214 | state | `bron` | 0 | ok |
| 5114 | highlight | `eigenaar` | 260 | uit |

**Tekstalternatief:** Bronnen afdwingen. Verschijnt: Eigenaar, Externe bron. Een vraag reist van Eigenaar naar Externe bron. Een pakketje data reist van Externe bron naar Eigenaar. Externe bron wordt gelukt.

### 4. Onzekerheid laten benoemen

**Soort:** Techniek · **duur tijdlijn:** 5476 ms · **wat verandert:** Markeerregel, Markeerregel · Assistent, Assistent → Concept, Concept → Eigenaar

**Uitleg**

De krachtigste regel die je in een systeeminstructie kunt zetten, is dat het model elke bewering uit de derde categorie moet markeren. Niet met een disclaimer onderaan, maar in de zin zelf: '(onzeker: niet in het materiaal)'. Dan zie jij in één oogopslag waar je moet kijken. Het model kan dit onderscheid maken, maar alleen als je het vraagt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `regel` | 560 | van below |
| 0 | focus | `camera` | 900 | op materiaal, assistent, concept, onzeker, eigenaar, bron, regel |
| 308 | highlight | `onzeker` | 260 | aan |
| 308 | draw | `regel>assistent` | 528 |  |
| 956 | travel | `assistent>concept` | 1300 | 1× response |
| 2336 | draw | `concept>eigenaar` | 600 |  |
| 2936 | travel | `concept>eigenaar` | 1300 | 1× response |
| 4316 | state | `regel` | 0 | ok |
| 4316 | state | `onzeker` | 0 | warn |
| 4316 | state | `concept` | 0 | ok |
| 5216 | highlight | `onzeker` | 260 | uit |

**Tekstalternatief:** Onzekerheid laten benoemen. Verschijnt: Markeerregel. Markeerregel hoort bij Assistent. Een antwoord reist van Assistent naar Concept. Een antwoord reist van Concept naar Eigenaar. Markeerregel wordt gelukt. Onzeker wordt een waarschuwing. Concept wordt gelukt.

### 5. Citaten: niet gevonden is niet gebruiken

**Soort:** Probleem · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

Een citaat is de gevaarlijkste vorm van de derde categorie. De toon past bij de persoon, de boodschap past bij je verhaal, en het is nooit gezegd. Een citaat gebruik je alleen als je zelf de oorspronkelijke bron hebt gevonden. 'Weet je het zeker?' is geen controle; het model zegt ja.

> **Een goed passend citaat is een waarschuwing.** Als het model een citaat levert dat precies zegt wat jij nodig had, is dat eerder een reden tot argwaan dan tot opluchting. Echte citaten passen zelden zo goed.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op materiaal, assistent, concept, onzeker, eigenaar, bron, regel |
| 120 | highlight | `onzeker` | 260 | aan |
| 120 | state | `onzeker` | 0 | error |
| 1020 | highlight | `onzeker` | 260 | uit |

**Tekstalternatief:** Citaten: niet gevonden is niet gebruiken. Onzeker wordt een fout.

### 6. Van Dijk: de subsidiepagina

**Soort:** Voorbeeld · **duur tijdlijn:** 8180 ms · **wat verandert:** Productblad → Assistent, Assistent → Concept, Concept → Eigenaar, Eigenaar → Externe bron, Externe bron → Eigenaar

**Uitleg**

De eigenaar laat een pagina schrijven over subsidie op warmtepompen. Met de markeerregel staat het bedrag gemarkeerd als 'onzeker: regeling wijzigt, controleer de actuele voorwaarden'. Het percentage is 'waarschijnlijk, geen specifieke bron'. Alleen de werking van de warmtepomp is 'zeker', omdat die uit het productblad komt.
De pagina gaat online zonder bedrag en zonder percentage, met een verwijzing naar de actuele regeling. Minder stellig, wel verdedigbaar als een klant er over een jaar op terugkomt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op materiaal, assistent, concept, onzeker, eigenaar, bron, regel |
| 120 | highlight | `eigenaar` | 260 | aan |
| 120 | travel | `materiaal>assistent` | 1300 | 1× data |
| 1500 | travel | `assistent>concept` | 1300 | 1× response |
| 2880 | travel | `concept>eigenaar` | 1300 | 1× response |
| 4260 | travel | `eigenaar>bron` | 1300 | 1× request |
| 5640 | travel | `bron>eigenaar` | 1300 | 1× data |
| 7020 | state | `materiaal` | 0 | ok |
| 7020 | state | `onzeker` | 0 | warn |
| 7020 | state | `eigenaar` | 0 | ok |
| 7020 | state | `bron` | 0 | ok |
| 7920 | highlight | `eigenaar` | 260 | uit |

**Tekstalternatief:** Van Dijk: de subsidiepagina. Een pakketje data reist van Productblad naar Assistent. Een antwoord reist van Assistent naar Concept. Een antwoord reist van Concept naar Eigenaar. Een vraag reist van Eigenaar naar Externe bron. Een pakketje data reist van Externe bron naar Eigenaar. Productblad wordt gelukt. Onzeker wordt een waarschuwing. Eigenaar wordt gelukt. Externe bron wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Een citaat past perfect bij je verhaal, maar je vindt de bron niet. Wat doe je?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op materiaal, assistent, concept, onzeker, eigenaar, bron, regel |

**Keuze:** Een perfect citaat zonder vindbare bron.

- **Niet gebruiken** ✓ — Een citaat zonder vindbare bron bestaat niet. Hoe beter het past, hoe groter de kans dat het is geproduceerd in plaats van gevonden. *(speelt 5 gebeurtenissen)*
- **Het model vragen of het zeker is, en dan gebruiken** ✗ — 'Weet je het zeker?' is geen controle; het model zegt ja. Dat levert geen bewijs op. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Productblad, Assistent, Concept, Onzeker, Eigenaar, Externe bron, Markeerregel.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2460 ms · **wat verandert:** Productblad → Assistent, Assistent → Concept, Concept · Onzeker, Eigenaar → Externe bron, Externe bron → Eigenaar, Markeerregel · Assistent, Concept → Eigenaar

**Uitleg**

Een model klinkt even stellig bij een feit uit je bijlage als bij een gok. Laat het zelf indelen: zeker, waarschijnlijk, onzeker. Vraag bronnen per bewering en open elke externe bron zelf. Niet werkend of niet kloppend is geen bron. Een markeerregel in je kwaliteitslijst laat het model aangeven waar jij moet kijken. Citaten alleen met een gevonden bron.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op materiaal, assistent, concept, onzeker, eigenaar, bron, regel |
| 120 | travel | `materiaal>assistent` | 1300 | 1× request |
| 380 | travel | `assistent>concept` | 1300 | 1× request |
| 640 | travel | `eigenaar>bron` | 1300 | 1× request |
| 900 | travel | `bron>eigenaar` | 1300 | 1× request |
| 1160 | travel | `concept>eigenaar` | 1300 | 1× request |
| 1420 | state | `materiaal` | 0 | ok |
| 1420 | state | `assistent` | 0 | idle |
| 1420 | state | `regel` | 0 | ok |
| 1420 | state | `concept` | 0 | ok |
| 1420 | state | `onzeker` | 0 | warn |
| 1420 | state | `eigenaar` | 0 | ok |
| 1420 | state | `bron` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Productblad naar Assistent. Een vraag reist van Assistent naar Concept. Concept hoort bij Onzeker. Een vraag reist van Eigenaar naar Externe bron. Een vraag reist van Externe bron naar Eigenaar. Markeerregel hoort bij Assistent. Een vraag reist van Concept naar Eigenaar. Productblad wordt gelukt. Assistent wordt rustig. Markeerregel wordt gelukt. Concept wordt gelukt. Onzeker wordt een waarschuwing. Eigenaar wordt gelukt. Externe bron wordt gelukt.
