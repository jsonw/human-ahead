# Storyboard — Van chat naar systeem: drie lagen

Scène `drie-lagen-assistent` · versie 1 · les: ai-assistenten/van-chat-naar-systeem · Werken met ChatGPT, Claude & AI-assistenten · module "Projecten en herbruikbare assistenten"

Gegenereerd uit `src/content/scenes/drie-lagen-assistent.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Wat projecten, custom GPT's, Claude Projects en Gems gemeen hebben.
- De drie lagen van een herbruikbare assistent en wat waar hoort.
- Eén assistent per soort werk; begin met één.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `instructie` | Prompt | Systeeminstructie | altijd, verandert zelden | (-6.44, 0.42) | — |
| `kennis` | Kennisbank | Kennis | raadplegen | (-3.01, -3.01) | — |
| `gesprek` | Chat | Gesprek | de taak van vandaag | (0.42, -6.44) | — |
| `assistent` | AI-assistent | Bedrijfsassistent |  | (4.72, 1.29) | — |
| `fout` | Waarschuwing | Terugkerende fout | wordt één regel | (1.29, 4.72) | — |

## Verbindingen

`gesprek` → `assistent` · `instructie` → `assistent` · `kennis` → `assistent` · `assistent` → `fout` · `fout` → `instructie`

## Stappen

### 1. Een losse chat heeft één laag

**Soort:** Probleem · **duur tijdlijn:** 5379 ms · **wat verandert:** Gesprek, Bedrijfsassistent, Gesprek → Bedrijfsassistent

**Uitleg**

Alles wat het model moet weten staat in het gesprek, en verdwijnt als het voorbij is. Morgen begin je opnieuw. Een herbruikbare assistent heeft drie lagen; de namen verschillen per tool, de indeling niet.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `gesprek` | 560 | van below |
| 90 | enter | `assistent` | 560 | van below |
| 0 | focus | `camera` | 900 | op gesprek, assistent |
| 398 | draw | `gesprek>assistent` | 685 |  |
| 1083 | travel | `gesprek>assistent` | 4296 | 1× request |

**Tekstalternatief:** Een losse chat heeft één laag. Verschijnt: Gesprek, Bedrijfsassistent. Een vraag reist van Gesprek naar Bedrijfsassistent.

### 2. Laag 1: de systeeminstructie

**Soort:** Techniek · **duur tijdlijn:** 5369 ms · **wat verandert:** Systeeminstructie, Systeeminstructie → Bedrijfsassistent

**Uitleg**

Tekst die bij elk gesprek onzichtbaar vooraan staat: wie het model is in deze rol, voor wie, hoe het klinkt, wat het nooit doet, waarop het zichzelf controleert. Vier delen: identiteit en werkwijze, bedrijfscontext, toonprofiel, kwaliteitslijst.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `instructie` | 560 | van below |
| 0 | focus | `camera` | 900 | op gesprek, assistent, instructie |
| 308 | draw | `instructie>assistent` | 685 |  |
| 993 | travel | `instructie>assistent` | 4296 | 1× data |
| 5369 | state | `instructie` | 0 | ok |

**Tekstalternatief:** Laag 1: de systeeminstructie. Verschijnt: Systeeminstructie. Een pakketje data reist van Systeeminstructie naar Bedrijfsassistent. Systeeminstructie wordt gelukt.

### 3. Laag 2: kennis

**Soort:** Techniek · **duur tijdlijn:** 5369 ms · **wat verandert:** Kennis, Kennis → Bedrijfsassistent

**Uitleg**

Bestanden die het model kan raadplegen: bedrijfscontext, toonvoorbeelden, sjablonen, prijsopbouw. Het zoekt erin wat relevant is; daarom werken korte, goed gestructureerde bestanden beter dan één groot archief.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `kennis` | 560 | van below |
| 0 | focus | `camera` | 900 | op gesprek, assistent, instructie, kennis |
| 308 | draw | `kennis>assistent` | 685 |  |
| 993 | travel | `kennis>assistent` | 4296 | 1× data |
| 5369 | state | `kennis` | 0 | ok |

**Tekstalternatief:** Laag 2: kennis. Verschijnt: Kennis. Een pakketje data reist van Kennis naar Bedrijfsassistent. Kennis wordt gelukt.

### 4. Elke terugkerende fout wordt één regel

**Soort:** Voorbeeld · **duur tijdlijn:** 8470 ms · **wat verandert:** Terugkerende fout, Bedrijfsassistent → Terugkerende fout, Terugkerende fout → Systeeminstructie

**Uitleg**

Het concept noemt weer een prijs die niet bestaat? Eén regel in de kwaliteitslijst: "Noem alleen prijzen uit het prijsblad; anders: op aanvraag." Zo wordt de assistent beter zonder dat jij elke keer corrigeert.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `fout` | 560 | van below |
| 0 | focus | `camera` | 900 | op gesprek, assistent, instructie, kennis, fout |
| 308 | draw | `assistent>fout` | 571 |  |
| 879 | travel | `assistent>fout` | 2450 | 1× error |
| 3409 | draw | `fout>instructie` | 685 |  |
| 4094 | travel | `fout>instructie` | 4296 | 1× data |
| 8470 | state | `fout` | 0 | warn |
| 8470 | state | `instructie` | 0 | ok |

**Tekstalternatief:** Elke terugkerende fout wordt één regel. Verschijnt: Terugkerende fout. Een fout reist van Bedrijfsassistent naar Terugkerende fout. Een pakketje data reist van Terugkerende fout naar Systeeminstructie. Terugkerende fout wordt een waarschuwing. Systeeminstructie wordt gelukt.

### 5. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Waar hoort de offerte van vandaag, die als voorbeeld voor dit ene antwoord dient?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op gesprek, assistent, instructie, kennis, fout |

**Keuze:** In welke laag?

- **Laag 3: het gesprek, als bijlage** ✓ — Materiaal van vandaag wisselt per keer en blijft niet hangen. *(speelt 3 gebeurtenissen)*
- **Laag 2: kennis** ✗ — Kennis is wat je bewust voor élk gesprek klaarzet. Eén offerte van vandaag hoort bij de taak. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Gesprek, Bedrijfsassistent, Systeeminstructie, Kennis, Terugkerende fout.

### 6. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 5456 ms · **wat verandert:** Gesprek → Bedrijfsassistent, Systeeminstructie → Bedrijfsassistent, Kennis → Bedrijfsassistent, Bedrijfsassistent → Terugkerende fout, Terugkerende fout → Systeeminstructie

**Uitleg**

Systeeminstructie (altijd), kennis (raadplegen), gesprek (per taak). Eén assistent per soort werk, en begin met één.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op gesprek, assistent, instructie, kennis, fout |
| 120 | travel | `gesprek>assistent` | 4296 | 1× request |
| 380 | travel | `instructie>assistent` | 4296 | 1× request |
| 640 | travel | `kennis>assistent` | 4296 | 1× request |
| 900 | travel | `assistent>fout` | 2450 | 1× request |
| 1160 | travel | `fout>instructie` | 4296 | 1× request |
| 1420 | state | `assistent` | 0 | ok |
| 1420 | state | `fout` | 0 | idle |

**Tekstalternatief:** Samengevat. Een vraag reist van Gesprek naar Bedrijfsassistent. Een vraag reist van Systeeminstructie naar Bedrijfsassistent. Een vraag reist van Kennis naar Bedrijfsassistent. Een vraag reist van Bedrijfsassistent naar Terugkerende fout. Een vraag reist van Terugkerende fout naar Systeeminstructie. Bedrijfsassistent wordt gelukt. Terugkerende fout wordt rustig.
