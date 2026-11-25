# Storyboard — AI vóór en ná het klantmoment, een mens erin

Scène `drie-fasen-klantmoment` · versie 1 · les: ai-voor-ondernemers/marketing-sales-en-service · AI voor ondernemers · module "Waar AI waarde oplevert"

Gegenereerd uit `src/content/scenes/drie-fasen-klantmoment.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- De drie fasen van elk klantcontact: ervoor, het moment, erna.
- Waar AI tijd wint zonder dat de klant iets merkt dat hij niet wil merken.
- De regel voor marketing, sales en service in één zin.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `ai-voor` | AI-assistent | AI vooraf | onderzoek, concepten, varianten | (-4.9, 4.9) | — |
| `jij` | Ondernemer | Jij | leest en beslist | (-2.45, 2.45) | — |
| `klant` | Klant | Klant | het moment zelf | (0, 0) | — |
| `ai-na` | Samenvatting | AI achteraf | samenvatten, vastleggen | (2.45, -2.45) | — |
| `crm` | CRM | CRM | afspraken, status | (4.9, -4.9) | — |

## Verbindingen

`ai-voor` → `jij` · `jij` → `klant` · `klant` → `jij` · `jij` → `ai-na` · `ai-na` → `crm`

## Stappen

### 1. Elk klantcontact heeft drie fasen

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** AI vooraf, Jij, Klant, AI achteraf

**Uitleg**

Wat ervóór gebeurt, het moment zelf, en wat erna gebeurt. AI hoort in de eerste en de derde fase; in het midden zit een mens.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `ai-voor` | 560 | van below |
| 90 | enter | `jij` | 560 | van below |
| 180 | enter | `klant` | 560 | van below |
| 270 | enter | `ai-na` | 560 | van below |
| 0 | focus | `camera` | 900 | op ai-voor, jij, klant, ai-na |

**Tekstalternatief:** Elk klantcontact heeft drie fasen. Verschijnt: AI vooraf, Jij, Klant, AI achteraf.

### 2. Vóór: het meeste werk, het minste risico

**Soort:** Techniek · **duur tijdlijn:** 3188 ms · **wat verandert:** AI vooraf → Jij

**Uitleg**

Onderzoek naar een prospect, drie varianten van een onderwerpregel, een offerteconcept uit jouw sjabloon, een lijst waarschijnlijke bezwaren. Alles wat hier ontstaat, lees jij voordat iemand anders het ziet.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op ai-voor, jij, klant, ai-na |
| 120 | highlight | `jij` | 260 | aan |
| 120 | draw | `ai-voor>jij` | 528 |  |
| 648 | travel | `ai-voor>jij` | 1300 | 1× response |
| 2028 | state | `ai-voor` | 0 | ok |
| 2928 | highlight | `jij` | 260 | uit |

**Tekstalternatief:** Vóór: het meeste werk, het minste risico. Een antwoord reist van AI vooraf naar Jij. AI vooraf wordt gelukt.

### 3. Het klantmoment: de klant praat met jou

**Soort:** Voorbeeld · **duur tijdlijn:** 3936 ms · **wat verandert:** Jij → Klant, Klant → Jij

**Uitleg**

Het verkoopgesprek, het antwoord op een klacht, het bezoek. Hier ontstaat of verdwijnt vertrouwen. Je gebruikt AI om beter voorbereid binnen te komen, niet om jezelf te vervangen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op ai-voor, jij, klant, ai-na |
| 120 | draw | `jij>klant` | 528 |  |
| 648 | travel | `jij>klant` | 1300 | 1× request |
| 2028 | draw | `klant>jij` | 528 |  |
| 2556 | travel | `klant>jij` | 1300 | 1× request |
| 3936 | state | `klant` | 0 | ok |

**Tekstalternatief:** Het klantmoment: de klant praat met jou. Een vraag reist van Jij naar Klant. Een vraag reist van Klant naar Jij. Klant wordt gelukt.

### 4. Ná: de administratie die blijft liggen

**Soort:** Techniek · **duur tijdlijn:** 4196 ms · **wat verandert:** CRM, Jij → AI achteraf, AI achteraf → CRM

**Uitleg**

Het gesprek samenvatten, de afspraken vastleggen, het CRM bijwerken. Precies het werk dat niemand leuk vindt en daardoor blijft liggen. AI doet het concept; jij controleert.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `crm` | 560 | van below |
| 0 | focus | `camera` | 900 | op ai-voor, jij, klant, ai-na, crm |
| 308 | draw | `jij>ai-na` | 600 |  |
| 908 | travel | `jij>ai-na` | 1300 | 1× request |
| 2288 | draw | `ai-na>crm` | 528 |  |
| 2816 | travel | `ai-na>crm` | 1300 | 1× data |
| 4196 | state | `crm` | 0 | ok |

**Tekstalternatief:** Ná: de administratie die blijft liggen. Verschijnt: CRM. Een vraag reist van Jij naar AI achteraf. Een pakketje data reist van AI achteraf naar CRM. CRM wordt gelukt.

### 5. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Een boze klant mailt over een factuur. Wat doet AI hier?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op ai-voor, jij, klant, ai-na, crm |

**Keuze:** Wat is de juiste rol van AI?

- **Een conceptantwoord klaarzetten; een mens stuurt** ✓ — AI werkt vóór het moment (concept uit de kennisbank) en erna (samenvatting). De boze klant krijgt een mens. *(speelt 2 gebeurtenissen)*
- **Automatisch beantwoorden, want het is standaard** ✗ — Bij emotie of een klacht zit een mens in het klantmoment. Nooit automatisch versturen. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: AI vooraf, Jij, Klant, AI achteraf, CRM.

### 6. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2460 ms · **wat verandert:** AI vooraf → Jij, Jij → Klant, Klant → Jij, Jij → AI achteraf, AI achteraf → CRM

**Uitleg**

AI maakt de fase ervoor en erna korter en beter; in het klantmoment zit een mens. Marketing: concepten en varianten. Sales: onderzoek, voorbereiding, offerteconcept, samenvatting. Service: classificeren, conceptantwoorden, samenvatten; nooit automatisch versturen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op ai-voor, jij, klant, ai-na, crm |
| 120 | travel | `ai-voor>jij` | 1300 | 1× request |
| 380 | travel | `jij>klant` | 1300 | 1× request |
| 640 | travel | `klant>jij` | 1300 | 1× request |
| 900 | travel | `jij>ai-na` | 1300 | 1× request |
| 1160 | travel | `ai-na>crm` | 1300 | 1× request |
| 1420 | state | `crm` | 0 | ok |
| 1420 | state | `klant` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van AI vooraf naar Jij. Een vraag reist van Jij naar Klant. Een vraag reist van Klant naar Jij. Een vraag reist van Jij naar AI achteraf. Een vraag reist van AI achteraf naar CRM. CRM wordt gelukt. Klant wordt gelukt.
