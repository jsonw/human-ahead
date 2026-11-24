# Storyboard — Concept → kritiek → verbeteren → controleren

Scène `vier-rondes` · versie 1 · les: ai-assistenten/concept-kritiek-verbeteren-controleren · Werken met ChatGPT, Claude & AI-assistenten · module "AI als sparringpartner"

Gegenereerd uit `src/content/scenes/vier-rondes.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Waarom het eerste antwoord een concept is, ook bij een goede briefing.
- De vier rondes en wat elke ronde van jou vraagt.
- Wanneer je stopt, en wanneer je opnieuw begint.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `briefing` | Prompt | Briefing |  | (-6.44, 0.42) | — |
| `model` | Taalmodel | Model |  | (-3.01, -3.01) | — |
| `concept` | Antwoord | Concept | een zeven is de bedoeling | (0.42, -6.44) | — |
| `jij` | Ondernemer | Jij | lezer één | (6.44, -0.42) | — |
| `kritiek` | Triage | Kritiek | lezer twee: het model | (3.01, 3.01) | — |
| `eind` | Goedkeuring | Eindversie | gecontroleerd | (-0.42, 6.44) | — |

## Verbindingen

`briefing` → `model` · `model` → `concept` · `concept` → `jij` · `concept` → `kritiek` · `jij` → `model` · `kritiek` → `model` · `concept` → `eind`

## Stappen

### 1. Ronde 1: het concept

**Soort:** Idee · **duur tijdlijn:** 6690 ms · **wat verandert:** Briefing, Model, Concept, Briefing → Model, Model → Concept

**Uitleg**

Je briefing, uitgevoerd. Verwacht een zeven. Een zeven is goed: het is grondstof. Lees het één keer, zonder meteen te corrigeren.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `briefing` | 560 | van below |
| 90 | enter | `model` | 560 | van below |
| 180 | enter | `concept` | 560 | van below |
| 0 | focus | `camera` | 900 | op briefing, model, concept |
| 488 | draw | `briefing>model` | 571 |  |
| 1059 | travel | `briefing>model` | 2450 | 1× request |
| 3589 | draw | `model>concept` | 571 |  |
| 4160 | travel | `model>concept` | 2450 | 1× response |
| 6690 | state | `concept` | 0 | warn |

**Tekstalternatief:** Ronde 1: het concept. Verschijnt: Briefing, Model, Concept. Een vraag reist van Briefing naar Model. Een antwoord reist van Model naar Concept. Concept wordt een waarschuwing.

### 2. Ronde 2: kritiek, van twee lezers

**Soort:** Techniek · **duur tijdlijn:** 10528 ms · **wat verandert:** Jij, Kritiek, Concept → Jij, Concept → Kritiek

**Uitleg**

Eerst jij: wat zou je veranderen voordat je dit verstuurt? Twee of drie punten, met de zin waar het om gaat. Dan het model, met het kritiekpatroon: een perspectief, drie punten, geen complimenten, citaten. Dit is de ronde die het vaakst wordt overgeslagen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `jij` | 560 | van below |
| 90 | enter | `kritiek` | 560 | van below |
| 0 | focus | `camera` | 900 | op briefing, model, concept, jij, kritiek |
| 398 | draw | `concept>jij` | 685 |  |
| 1083 | travel | `concept>jij` | 4300 | 1× response |
| 5463 | draw | `concept>kritiek` | 685 |  |
| 6148 | travel | `concept>kritiek` | 4300 | 1× data |
| 10528 | state | `jij` | 0 | busy |
| 10528 | state | `kritiek` | 0 | busy |

**Tekstalternatief:** Ronde 2: kritiek, van twee lezers. Verschijnt: Jij, Kritiek. Een antwoord reist van Concept naar Jij. Een pakketje data reist van Concept naar Kritiek. Jij wordt bezig. Kritiek wordt bezig.

### 3. Ronde 3: gericht verbeteren

**Soort:** Techniek · **duur tijdlijn:** 12780 ms · **wat verandert:** Jij → Model, Kritiek → Model, Model → Concept

**Uitleg**

Leg beide lijsten naast elkaar. Wat jullie allebei zien, moet anders. Wat alleen het model ziet, beoordeel je. Doorvragen in hetzelfde gesprek; opnieuw beginnen alleen als het concept het verkeerde probleem oplost.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op briefing, model, concept, jij, kritiek |
| 120 | draw | `jij>model` | 685 |  |
| 805 | travel | `jij>model` | 4300 | 1× request |
| 5185 | draw | `kritiek>model` | 685 |  |
| 5870 | travel | `kritiek>model` | 4300 | 1× data |
| 10250 | travel | `model>concept` | 2450 | 1× response |
| 12780 | state | `concept` | 0 | ok |
| 12780 | state | `jij` | 0 | idle |
| 12780 | state | `kritiek` | 0 | idle |

**Tekstalternatief:** Ronde 3: gericht verbeteren. Een vraag reist van Jij naar Model. Een pakketje data reist van Kritiek naar Model. Een antwoord reist van Model naar Concept. Concept wordt gelukt. Jij wordt rustig. Kritiek wordt rustig.

### 4. Ronde 4: controleren

**Soort:** Techniek · **duur tijdlijn:** 6010 ms · **wat verandert:** Eindversie, Concept → Eindversie

**Uitleg**

De laatste blik op cijfers, namen, beloftes en de niet-lijst. Stopregel: na ronde vier, of eerder als de kritiek alleen nog over stijl gaat. Nooit meer dan twee lussen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `eind` | 560 | van below |
| 0 | focus | `camera` | 900 | op briefing, model, concept, jij, kritiek, eind |
| 308 | draw | `concept>eind` | 722 |  |
| 1030 | travel | `concept>eind` | 4900 | 1× ok |
| 6010 | state | `eind` | 0 | ok |

**Tekstalternatief:** Ronde 4: controleren. Verschijnt: Eindversie. Een bevestiging reist van Concept naar Eindversie. Eindversie wordt gelukt.

### 5. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Het concept is netjes, maar het beantwoordt een andere vraag dan de klant stelde. Wat doe je?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op briefing, model, concept, jij, kritiek, eind |

**Keuze:** Wat nu?

- **Opnieuw beginnen met een betere briefing** ✓ — Als het concept het verkeerde probleem oplost, helpt polijsten niet. Dat is de ene reden om opnieuw te beginnen. *(speelt 2 gebeurtenissen)*
- **Doorvragen tot het goed is** ✗ — Doorvragen werkt bij een goed concept met gebreken. Een verkeerd probleem los je niet op met rondes. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Briefing, Model, Concept, Jij, Kritiek, Eindversie.

### 6. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 6580 ms · **wat verandert:** Briefing → Model, Model → Concept, Concept → Jij, Concept → Kritiek, Jij → Model, Kritiek → Model, Concept → Eindversie

**Uitleg**

Concept, kritiek (jij én het model), gericht verbeteren, controleren. Een zeven is de bedoeling; ronde twee maakt het verschil.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op briefing, model, concept, jij, kritiek, eind |
| 120 | travel | `briefing>model` | 2450 | 1× request |
| 380 | travel | `model>concept` | 2450 | 1× request |
| 640 | travel | `concept>jij` | 4300 | 1× request |
| 900 | travel | `concept>kritiek` | 4300 | 1× request |
| 1160 | travel | `jij>model` | 4300 | 1× request |
| 1420 | travel | `kritiek>model` | 4300 | 1× request |
| 1680 | travel | `concept>eind` | 4900 | 1× request |
| 1940 | state | `eind` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Briefing naar Model. Een vraag reist van Model naar Concept. Een vraag reist van Concept naar Jij. Een vraag reist van Concept naar Kritiek. Een vraag reist van Jij naar Model. Een vraag reist van Kritiek naar Model. Een vraag reist van Concept naar Eindversie. Eindversie wordt gelukt.
