# Storyboard — Goedkeuring, fallback, kosten

Scène `menselijke-goedkeuring-fallback-en-kosten` · versie 1 · les: ai-automatiseren/menselijke-goedkeuring-fallback-en-kosten · Automatiseren met AI, n8n & Make · module "Betrouwbaarheid"

Gegenereerd uit `src/content/scenes/menselijke-goedkeuring-fallback-en-kosten.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Waar de menselijke goedkeuringsstap zit, en hoe je hem bouwt zodat hij niet vervelend wordt.
- Wat een fallback is en wat je workflow doet als een dienst langer uitvalt dan drie retries.
- Hoe je kosten per verwerking berekent en begrenst, vóór de factuur komt.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `lead` | Trigger | Lead binnen | aanmelding bij Mira | (-10.78, 2.82) | — |
| `ai` | Triage | Classificeer + concept | input afgeknipt op 3.000 tekens | (-6.24, -1.71) | — |
| `crm` | CRM | CRM | rij aanmaken: omkeerbaar | (-1.71, -6.24) | — |
| `goedkeuring` | Goedkeuring | Goedkeuring | Mira's concepten-map | (2.82, -10.78) | — |
| `verstuur` | E-mail | Verstuur | onomkeerbaar | (8.51, -0.56) | — |
| `wachtrij` | Wachtrij | Wachtrij | elk uur opnieuw geprobeerd | (3.98, 3.98) | — |
| `plafond` | Grens | Plafond | vijftig runs per dag | (-0.56, 8.51) | — |

## Verbindingen

`lead` → `ai` · `ai` → `crm` · `crm` → `goedkeuring` · `goedkeuring` → `verstuur` · `crm` → `wachtrij` · `plafond` → `ai` · `plafond` → `wachtrij`

## Stappen

### 1. Drie dingen die je ontwerpt

**Soort:** Idee · **duur tijdlijn:** 4484 ms · **wat verandert:** Goedkeuring, Verstuur, Lead binnen, Classificeer + concept, CRM, Lead binnen → Classificeer + concept, Classificeer + concept → CRM

**Uitleg**

Een actie die een klant raakt zonder dat iemand keek, een dienst die een dag uitvalt terwijl de workflow doordraait, en een AI-stap die bij een lange bijlage ineens tien keer zoveel kost. Alle drie zijn op papier te ontwerpen, en alle drie worden meestal pas ontworpen nadat het één keer misging.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `goedkeuring` | 560 | van below |
| 90 | enter | `verstuur` | 560 | van below |
| 180 | enter | `lead` | 560 | van below |
| 270 | enter | `ai` | 560 | van below |
| 360 | enter | `crm` | 560 | van below |
| 0 | focus | `camera` | 900 | op goedkeuring, verstuur, lead, ai, crm |
| 668 | draw | `lead>ai` | 528 |  |
| 1196 | travel | `lead>ai` | 1300 | 1× request |
| 2576 | draw | `ai>crm` | 528 |  |
| 3104 | travel | `ai>crm` | 1300 | 1× data |
| 4484 | state | `crm` | 0 | ok |

**Tekstalternatief:** Drie dingen die je ontwerpt. Verschijnt: Goedkeuring, Verstuur, Lead binnen, Classificeer + concept, CRM. Een vraag reist van Lead binnen naar Classificeer + concept. Een pakketje data reist van Classificeer + concept naar CRM. CRM wordt gelukt.

### 2. Goedkeuring: op precies één plek

**Soort:** Techniek · **duur tijdlijn:** 5168 ms · **wat verandert:** CRM → Goedkeuring, Goedkeuring → Verstuur

**Uitleg**

Een mens vóór elke onomkeerbare actie: verzenden, betalen, publiceren, verwijderen, en in de praktijk ook een afspraak met een klant. Vlak vóór die actie, niet eerder. De mens ziet het eindresultaat: klantnaam, concept, label en een link naar de bron. Twee knoppen, hooguit drie.
Hij verloopt: na een werkdag een herinnering, na twee dagen een uitzondering. Een goedkeuring die oneindig open blijft, is een inzending die kwijt is.

> **Wanneer de goedkeuring eraf mag.** Pas als je log weken laat zien dat een specifieke categorie altijd zonder aanpassing wordt goedgekeurd. Eén categorie tegelijk, met een steekproef die blijft. Nooit op gevoel.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op goedkeuring, verstuur, lead, ai, crm |
| 120 | highlight | `goedkeuring` | 260 | aan |
| 120 | draw | `crm>goedkeuring` | 528 |  |
| 648 | travel | `crm>goedkeuring` | 1300 | 1× data |
| 2028 | draw | `goedkeuring>verstuur` | 600 |  |
| 2628 | travel | `goedkeuring>verstuur` | 1300 | 1× request |
| 4008 | state | `goedkeuring` | 0 | ok |
| 4008 | state | `verstuur` | 0 | ok |
| 4908 | highlight | `goedkeuring` | 260 | uit |

**Tekstalternatief:** Goedkeuring: op precies één plek. Een pakketje data reist van CRM naar Goedkeuring. Een vraag reist van Goedkeuring naar Verstuur. Goedkeuring wordt gelukt. Verstuur wordt gelukt.

### 3. Fallback: als de dienst een dag weg is

**Soort:** Techniek · **duur tijdlijn:** 2288 ms · **wat verandert:** Wachtrij, CRM → Wachtrij

**Uitleg**

Retries vangen een storing van minuten op. Een fallback regelt wat er gebeurt als het langer duurt. Wachtrij: de inzending wordt bewaard en een aparte workflow probeert elk uur opnieuw. Naar een mens: als de klant niet kan wachten. Zonder de stap doorgaan: alleen als de stap echt optioneel is.
Wat nooit het antwoord is: stil doorgaan alsof de stap wel lukte.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `wachtrij` | 560 | van below |
| 0 | focus | `camera` | 900 | op goedkeuring, verstuur, lead, ai, crm, wachtrij |
| 308 | draw | `crm>wachtrij` | 600 |  |
| 908 | travel | `crm>wachtrij` | 1300 | 1× data |
| 2288 | state | `crm` | 0 | error |
| 2288 | state | `wachtrij` | 0 | ok |

**Tekstalternatief:** Fallback: als de dienst een dag weg is. Verschijnt: Wachtrij. Een pakketje data reist van CRM naar Wachtrij. CRM wordt een fout. Wachtrij wordt gelukt.

### 4. Kosten: reken per verwerking

**Soort:** Probleem · **duur tijdlijn:** 1500 ms · **wat verandert:** Lead binnen → Classificeer + concept

**Uitleg**

Wat varieert zijn de verwerkingen en de AI-stappen, die per hoeveelheid tekst worden afgerekend. Voor de leadflow komt dat bij kleine modellen per lead op een fractie van een cent tot een paar cent. Dat is het normale scenario.
Het dure scenario zit in lange input, herhaling (een retry die ook de AI-stap herhaalt, een agent in een lus) en volume. Elk daarvan kan de kosten met een factor tien of meer vergroten. Controleer de actuele tarieven; prijzen veranderen vaak.

**Meetwaarden:** Normaal scenario = per lead een fractie van een cent tot een paar cent

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op goedkeuring, verstuur, lead, ai, crm, wachtrij |
| 120 | travel | `lead>ai` | 1300 | 1× request |
| 1500 | state | `ai` | 0 | warn |
| 1500 | state | `crm` | 0 | idle |

**Tekstalternatief:** Kosten: reken per verwerking. Een vraag reist van Lead binnen naar Classificeer + concept. Classificeer + concept wordt een waarschuwing. CRM wordt rustig.

### 5. Begrens in de workflow

**Soort:** Techniek · **duur tijdlijn:** 1676 ms · **wat verandert:** Plafond, Plafond · Classificeer + concept, Plafond → Wachtrij

**Uitleg**

Knip de input af: de eerste 3.000 tekens zijn genoeg om te classificeren. Herhaal AI-stappen niet bij een retry, alleen de externe actie die faalde. Zet een plafond per run en per dag; daarboven gaat alles in de wachtrij. Zet een budgetmelding bij de AI-leverancier op het dubbele van je normale scenario.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `plafond` | 560 | van below |
| 0 | focus | `camera` | 900 | op goedkeuring, verstuur, lead, ai, crm, wachtrij, plafond |
| 308 | draw | `plafond>ai` | 600 |  |
| 1028 | draw | `plafond>wachtrij` | 528 |  |
| 1676 | state | `plafond` | 0 | ok |
| 1676 | state | `ai` | 0 | ok |
| 1676 | state | `wachtrij` | 0 | ok |

**Tekstalternatief:** Begrens in de workflow. Verschijnt: Plafond. Plafond hoort bij Classificeer + concept. Plafond leidt naar Wachtrij. Plafond wordt gelukt. Classificeer + concept wordt gelukt. Wachtrij wordt gelukt.

### 6. Mira: concepten-map, label, plafond

**Soort:** Voorbeeld · **duur tijdlijn:** 6800 ms · **wat verandert:** Lead binnen → Classificeer + concept, Classificeer + concept → CRM, CRM → Goedkeuring, Goedkeuring → Verstuur

**Uitleg**

Mira's goedkeuringsstap is haar eigen concepten-map: elk conceptantwoord staat daar klaar, zij leest en verstuurt. Fallback bij een storing van de AI-dienst: de aanmelding komt zonder concept in haar inbox met het label 'zelf schrijven'.
Ze rekende drie scenario's door en kwam op enkele euro's per maand. Toch zette ze een plafond van vijftig runs per dag; alles daarboven komt in de wachtrij. Het geld was het kleinste argument: ze kan simpelweg geen vijftig concepten op een dag lezen.

**Meetwaarden:** Kosten Mira = enkele euro's per maand · Plafond = vijftig runs per dag

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op goedkeuring, verstuur, lead, ai, crm, wachtrij, plafond |
| 120 | highlight | `goedkeuring` | 260 | aan |
| 120 | travel | `lead>ai` | 1300 | 1× request |
| 1500 | travel | `ai>crm` | 1300 | 1× data |
| 2880 | travel | `crm>goedkeuring` | 1300 | 1× data |
| 4260 | travel | `goedkeuring>verstuur` | 1300 | 1× request |
| 5640 | state | `goedkeuring` | 0 | ok |
| 5640 | state | `verstuur` | 0 | ok |
| 5640 | state | `plafond` | 0 | ok |
| 5640 | state | `crm` | 0 | ok |
| 6540 | highlight | `goedkeuring` | 260 | uit |

**Tekstalternatief:** Mira: concepten-map, label, plafond. Een vraag reist van Lead binnen naar Classificeer + concept. Een pakketje data reist van Classificeer + concept naar CRM. Een pakketje data reist van CRM naar Goedkeuring. Een vraag reist van Goedkeuring naar Verstuur. Goedkeuring wordt gelukt. Verstuur wordt gelukt. Plafond wordt gelukt. CRM wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

De AI-dienst heeft een storing van drie uur. Je workflow classificeert. Wat is de juiste fallback voor die classificatie?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op goedkeuring, verstuur, lead, ai, crm, wachtrij, plafond |

**Keuze:** Geen classificatie mogelijk. Wat doet de workflow?

- **Alles naar 'onzeker' en naar een mens** ✓ — Zonder label kan de workflow niet routeren, dus de classificatie is niet optioneel. Alles naar 'onzeker' en naar een mens. *(speelt 5 gebeurtenissen)*
- **Doorgaan zonder de stap, zoals bij een concept** ✗ — Zonder de stap doorgaan kan alleen als de stap echt optioneel is, zoals het concept. Classificeren is dat niet. *(speelt 3 gebeurtenissen)*
- **Doorgaan alsof de stap lukte** ✗ — Stil doorgaan alsof de stap wel lukte, is nooit het antwoord. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Goedkeuring, Verstuur, Lead binnen, Classificeer + concept, CRM, Wachtrij, Plafond.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2460 ms · **wat verandert:** Lead binnen → Classificeer + concept, Classificeer + concept → CRM, CRM → Goedkeuring, Goedkeuring → Verstuur, CRM → Wachtrij, Plafond · Classificeer + concept, Plafond → Wachtrij

**Uitleg**

Een mens vóór elke onomkeerbare actie, op één plek, met alleen wat nodig is om te beslissen, en met een verlooptijd. Fallback is wat er gebeurt na de retries: wachtrij, mens of optioneel. Nooit stil doorgaan. Reken kosten per verwerking in drie scenario's: normaal, lange input, piek. Begrens in de workflow met afknippen, geen dubbele AI-stappen en een plafond.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op goedkeuring, verstuur, lead, ai, crm, wachtrij, plafond |
| 120 | travel | `lead>ai` | 1300 | 1× request |
| 380 | travel | `ai>crm` | 1300 | 1× request |
| 640 | travel | `crm>goedkeuring` | 1300 | 1× request |
| 900 | travel | `goedkeuring>verstuur` | 1300 | 1× request |
| 1160 | travel | `crm>wachtrij` | 1300 | 1× request |
| 1420 | state | `lead` | 0 | ok |
| 1420 | state | `ai` | 0 | ok |
| 1420 | state | `crm` | 0 | ok |
| 1420 | state | `goedkeuring` | 0 | ok |
| 1420 | state | `verstuur` | 0 | ok |
| 1420 | state | `wachtrij` | 0 | ok |
| 1420 | state | `plafond` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Lead binnen naar Classificeer + concept. Een vraag reist van Classificeer + concept naar CRM. Een vraag reist van CRM naar Goedkeuring. Een vraag reist van Goedkeuring naar Verstuur. Een vraag reist van CRM naar Wachtrij. Plafond hoort bij Classificeer + concept. Plafond leidt naar Wachtrij. Lead binnen wordt gelukt. Classificeer + concept wordt gelukt. CRM wordt gelukt. Goedkeuring wordt gelukt. Verstuur wordt gelukt. Wachtrij wordt gelukt. Plafond wordt gelukt.
