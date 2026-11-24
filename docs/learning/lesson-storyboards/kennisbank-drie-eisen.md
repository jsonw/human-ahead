# Storyboard — Kennisbank: kwaliteit, eigenaarschap, versheid

Scène `kennisbank-drie-eisen` · versie 1 · les: ai-klantcontact/kennisbank-kwaliteit-eigenaarschap-en-versheid · AI voor klantcontact & KCC · module "Kennis komt eerst"

Gegenereerd uit `src/content/scenes/kennisbank-drie-eisen.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Waarom een assistent nooit beter wordt dan de kennis waaruit hij antwoordt.
- De vijf velden die van een stapel documenten een kennisbank maken, plus de grens.
- Hoe eigenaarschap en versheid werken zonder dat het een baan wordt.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `map` | Documenten | Map met documenten | drie versies van hetzelfde | (-6.44, 0.42) | — |
| `bot` | AI-assistent | Assistent | zo goed als de kennis | (-3.01, -3.01) | — |
| `kb` | Kennisbank | Kennisbank | vraag, antwoord, eigenaar, datum, bron | (0.42, -6.44) | — |
| `eigenaar` | Medewerker | Eigenaar | een naam, geen afdeling | (6.44, -0.42) | — |
| `klant` | Klantvraag | Klantvraag |  | (3.01, 3.01) | — |
| `medewerker` | KCC-medewerker | Medewerker | past het concept aan | (-0.42, 6.44) | — |

## Verbindingen

`kb` → `bot` · `eigenaar` → `kb` · `klant` → `bot` · `bot` → `medewerker` · `medewerker` → `eigenaar`

## Stappen

### 1. Een bot is zo goed als de kennis erachter

**Soort:** Probleem · **duur tijdlijn:** 1558 ms · **wat verandert:** Map met documenten, Assistent

**Uitleg**

De meeste mislukte chatbots zijn geen technisch probleem. De bot werkte prima; hij antwoordde alleen uit een map met oude PDF's, drie versies van het retourbeleid en een handleiding uit 2021. Een model dat uit slechte bronnen antwoordt, geeft slechte antwoorden met volledig zelfvertrouwen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `map` | 560 | van below |
| 90 | enter | `bot` | 560 | van below |
| 0 | focus | `camera` | 900 | op map, bot |
| 398 | highlight | `map` | 260 | aan |
| 398 | state | `map` | 0 | warn |
| 398 | state | `bot` | 0 | warn |
| 1298 | highlight | `map` | 260 | uit |

**Tekstalternatief:** Een bot is zo goed als de kennis erachter. Verschijnt: Map met documenten, Assistent. Map met documenten wordt een waarschuwing. Assistent wordt een waarschuwing.

### 2. Kwaliteit: vijf velden per antwoord

**Soort:** Techniek · **duur tijdlijn:** 3409 ms · **wat verandert:** Kennisbank, Kennisbank → Assistent

**Uitleg**

De vraag zoals de klant hem stelt, één volledig antwoord met de voorwaarden erbij, een eigenaar, een controledatum, een bron. Plus de grens: wat het systeem bij dit onderwerp niet mag toezeggen. De documenten blijven bron; de kennisbank is wat je daaruit hebt besloten. Begin met twintig.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `kb` | 560 | van below |
| 0 | focus | `camera` | 900 | op map, bot, kb |
| 308 | draw | `kb>bot` | 571 |  |
| 879 | travel | `kb>bot` | 2450 | 1× data |
| 3409 | state | `kb` | 0 | ok |
| 3409 | state | `bot` | 0 | ok |
| 3409 | state | `map` | 0 | waiting |

**Tekstalternatief:** Kwaliteit: vijf velden per antwoord. Verschijnt: Kennisbank. Een pakketje data reist van Kennisbank naar Assistent. Kennisbank wordt gelukt. Assistent wordt gelukt.

### 3. Eigenaarschap volgt het werk

**Soort:** Techniek · **duur tijdlijn:** 5373 ms · **wat verandert:** Eigenaar, Eigenaar → Kennisbank

**Uitleg**

Een naam, geen afdeling. Wie de facturen maakt, is eigenaar van de factuurantwoorden. Wie de planning doet, van de planningsantwoorden. Eigenaarschap volgt kennis, niet hiërarchie. Per onderwerp een controletermijn: prijzen elke maand, retourbeleid elk kwartaal. Vijf minuten per antwoord.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `eigenaar` | 560 | van below |
| 0 | focus | `camera` | 900 | op map, bot, kb, eigenaar |
| 308 | draw | `eigenaar>kb` | 685 |  |
| 993 | travel | `eigenaar>kb` | 4300 | 1× data |
| 5373 | state | `eigenaar` | 0 | ok |

**Tekstalternatief:** Eigenaarschap volgt het werk. Verschijnt: Eigenaar. Een pakketje data reist van Eigenaar naar Kennisbank. Eigenaar wordt gelukt.

### 4. Versheid: de kringloop

**Soort:** Techniek · **duur tijdlijn:** 20610 ms · **wat verandert:** Klantvraag, Medewerker, Klantvraag → Assistent, Assistent → Medewerker, Medewerker → Eigenaar, Eigenaar → Kennisbank

**Uitleg**

Een vraag komt binnen, de assistent maakt een concept uit de kennisbank, de medewerker past het aan. Elke aanpassing die twee keer voorkomt, is een signaal dat het antwoord onvolledig is; de eigenaar werkt het bij en vernieuwt de controledatum. Dat is geen fout van de medewerker; dat is de kennisbank die groeit.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `klant` | 560 | van below |
| 90 | enter | `medewerker` | 560 | van below |
| 0 | focus | `camera` | 900 | op map, bot, kb, eigenaar, klant, medewerker |
| 398 | draw | `klant>bot` | 685 |  |
| 1083 | travel | `klant>bot` | 4300 | 1× request |
| 5463 | draw | `bot>medewerker` | 685 |  |
| 6148 | travel | `bot>medewerker` | 4300 | 1× response |
| 10528 | draw | `medewerker>eigenaar` | 722 |  |
| 11250 | travel | `medewerker>eigenaar` | 4900 | 1× event |
| 16230 | travel | `eigenaar>kb` | 4300 | 1× data |
| 20610 | state | `medewerker` | 0 | ok |
| 20610 | state | `kb` | 0 | ok |

**Tekstalternatief:** Versheid: de kringloop. Verschijnt: Klantvraag, Medewerker. Een vraag reist van Klantvraag naar Assistent. Een antwoord reist van Assistent naar Medewerker. Een gebeurtenis reist van Medewerker naar Eigenaar. Een pakketje data reist van Eigenaar naar Kennisbank. Medewerker wordt gelukt. Kennisbank wordt gelukt.

### 5. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Bij Studio Noord past de projectleider in de eerste maand zes van de twintig antwoorden aan. Wat betekent dat?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op map, bot, kb, eigenaar, klant, medewerker |

**Keuze:** Wat zegt dit?

- **De kennisbank was onvolledig en groeit nu** ✓ — De levertijd klopte, maar de uitzondering voor maatwerk stond er niet bij. Na drie maanden paste ze er nog één aan; toen was het tijd om over een assistent voor klanten na te denken. *(speelt 3 gebeurtenissen)*
- **De projectleider wijkt te veel af van het concept** ✗ — Een aanpassing is informatie over de kennisbank, niet over de medewerker. Wie medewerkers op dit cijfer afrekent, krijgt fouten die blijven staan. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Map met documenten, Assistent, Kennisbank, Eigenaar, Klantvraag, Medewerker.

### 6. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 6060 ms · **wat verandert:** Kennisbank → Assistent, Eigenaar → Kennisbank, Klantvraag → Assistent, Assistent → Medewerker, Medewerker → Eigenaar

**Uitleg**

Een assistent is zo goed als de kennis erachter; de kennisbank is de knop waarmee je kwaliteit bepaalt. Vijf velden per antwoord plus de grens. Begin met twintig; eigenaarschap volgt het werk, de controletermijn volgt hoe snel iets verandert. Elke aanpassing van een concept is informatie over de kennisbank.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op map, bot, kb, eigenaar, klant, medewerker |
| 120 | travel | `kb>bot` | 2450 | 1× request |
| 380 | travel | `eigenaar>kb` | 4300 | 1× request |
| 640 | travel | `klant>bot` | 4300 | 1× request |
| 900 | travel | `bot>medewerker` | 4300 | 1× request |
| 1160 | travel | `medewerker>eigenaar` | 4900 | 1× request |
| 1420 | state | `kb` | 0 | ok |
| 1420 | state | `bot` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Kennisbank naar Assistent. Een vraag reist van Eigenaar naar Kennisbank. Een vraag reist van Klantvraag naar Assistent. Een vraag reist van Assistent naar Medewerker. Een vraag reist van Medewerker naar Eigenaar. Kennisbank wordt gelukt. Assistent wordt gelukt.
