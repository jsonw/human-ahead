# Storyboard — Markt, doelgroep, probleem, aanbod

Scène `markt-doelgroep-probleem-aanbod` · versie 1 · les: ai-marketing/markt-doelgroep-probleem-aanbod · AI Marketing · module "AI-marketingstrategie"

Gegenereerd uit `src/content/scenes/markt-doelgroep-probleem-aanbod.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- De vier vragen die vóór elke campagne beantwoord moeten zijn, in vaste volgorde.
- Hoe AI je helpt ze scherper te krijgen: als sparringpartner, niet als auteur.
- Waarom een campagne zonder deze vier klinkt als iedereen.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `markt` | Organisatie | Markt | kleine aannemers in de Randstad | (-6.44, 0.42) | — |
| `doelgroep` | Klant | Doelgroep | de eigenaar die zelf offertes schrijft | (-3.01, -3.01) | — |
| `probleem` | Klantvraag | Probleem | "ik typ elke avond offertes" | (0.42, -6.44) | — |
| `aanbod` | Antwoord | Aanbod | offertes in 20 minuten | (6.44, -0.42) | — |
| `ai` | AI-assistent | AI | vragen, varianten, rollenspel | (3.01, 3.01) | — |
| `campagne` | Canvas | Campagne |  | (-0.42, 6.44) | — |

## Verbindingen

`markt` → `doelgroep` · `doelgroep` → `probleem` · `probleem` → `aanbod` · `doelgroep` → `ai` · `ai` → `doelgroep` · `aanbod` → `campagne`

## Stappen

### 1. Vier vragen, in deze volgorde

**Soort:** Idee · **duur tijdlijn:** 11765 ms · **wat verandert:** Markt, Doelgroep, Probleem, Aanbod, Markt → Doelgroep, Doelgroep → Probleem, Probleem → Aanbod

**Uitleg**

Markt, doelgroep, probleem, aanbod. Elk antwoord bepaalt het volgende. Niet "de bouw" maar "kleine aannemers in de Randstad die moeite hebben personeel te vinden".

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `markt` | 560 | van below |
| 90 | enter | `doelgroep` | 560 | van below |
| 180 | enter | `probleem` | 560 | van below |
| 270 | enter | `aanbod` | 560 | van below |
| 0 | focus | `camera` | 900 | op markt, doelgroep, probleem, aanbod |
| 578 | draw | `markt>doelgroep` | 571 |  |
| 1149 | travel | `markt>doelgroep` | 2450 | 1× data |
| 3679 | draw | `doelgroep>probleem` | 571 |  |
| 4250 | travel | `doelgroep>probleem` | 2450 | 1× data |
| 6780 | draw | `probleem>aanbod` | 685 |  |
| 7465 | travel | `probleem>aanbod` | 4300 | 1× data |

**Tekstalternatief:** Vier vragen, in deze volgorde. Verschijnt: Markt, Doelgroep, Probleem, Aanbod. Een pakketje data reist van Markt naar Doelgroep. Een pakketje data reist van Doelgroep naar Probleem. Een pakketje data reist van Probleem naar Aanbod.

### 2. Het probleem in de woorden van de klant

**Soort:** Techniek · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

Niet jouw oplossing, hun pijn: "ik ben elke avond offertes aan het typen en verlies klussen omdat ik te laat ben." Gebruik de letterlijke woorden van klanten.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op markt, doelgroep, probleem, aanbod |
| 120 | highlight | `probleem` | 260 | aan |
| 120 | state | `probleem` | 0 | ok |
| 1020 | highlight | `probleem` | 260 | uit |

**Tekstalternatief:** Het probleem in de woorden van de klant. Probleem wordt gelukt.

### 3. AI als sparringpartner, niet als auteur

**Soort:** Techniek · **duur tijdlijn:** 10438 ms · **wat verandert:** AI, Doelgroep → AI, AI → Doelgroep

**Uitleg**

Laat AI doorvragen op elke vaag antwoord, tien varianten maken van de doelgroepomschrijving, de klant spelen in een rollenspel. De antwoorden blijven van jou.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `ai` | 560 | van below |
| 0 | focus | `camera` | 900 | op markt, doelgroep, probleem, aanbod, ai |
| 308 | draw | `doelgroep>ai` | 685 |  |
| 993 | travel | `doelgroep>ai` | 4300 | 1× data |
| 5373 | draw | `ai>doelgroep` | 685 |  |
| 6058 | travel | `ai>doelgroep` | 4300 | 1× response |
| 10438 | state | `ai` | 0 | ok |

**Tekstalternatief:** AI als sparringpartner, niet als auteur. Verschijnt: AI. Een pakketje data reist van Doelgroep naar AI. Een antwoord reist van AI naar Doelgroep. AI wordt gelukt.

### 4. Vaag in, vaag uit

**Soort:** Probleem · **duur tijdlijn:** 6010 ms · **wat verandert:** Campagne, Aanbod → Campagne

**Uitleg**

Een campagne zonder scherpe vier klinkt als iedereen. Dat ligt niet aan het model, maar aan de vragen die niet beantwoord waren.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `campagne` | 560 | van below |
| 0 | focus | `camera` | 900 | op markt, doelgroep, probleem, aanbod, ai, campagne |
| 308 | draw | `aanbod>campagne` | 722 |  |
| 1030 | travel | `aanbod>campagne` | 4900 | 1× response |
| 6010 | state | `campagne` | 0 | warn |

**Tekstalternatief:** Vaag in, vaag uit. Verschijnt: Campagne. Een antwoord reist van Aanbod naar Campagne. Campagne wordt een waarschuwing.

### 5. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

"Wij helpen ondernemers met AI." Welke vraag is hier niet beantwoord?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op markt, doelgroep, probleem, aanbod, ai, campagne |

**Keuze:** Wat ontbreekt?

- **Doelgroep, probleem én aanbod zijn vaag** ✓ — "Ondernemers" is geen doelgroep, "helpen" is geen probleem, "met AI" is geen aanbod. *(speelt 2 gebeurtenissen)*
- **Alleen de markt** ✗ — De markt is ook vaag, maar de zin faalt op drie van de vier vragen tegelijk. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Markt, Doelgroep, Probleem, Aanbod, AI, Campagne.

### 6. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 6320 ms · **wat verandert:** Markt → Doelgroep, Doelgroep → Probleem, Probleem → Aanbod, Doelgroep → AI, AI → Doelgroep, Aanbod → Campagne

**Uitleg**

Markt, doelgroep, probleem, aanbod, in die volgorde en in klanttaal. AI stelt vragen en maakt varianten; de antwoorden zijn van jou.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op markt, doelgroep, probleem, aanbod, ai, campagne |
| 120 | travel | `markt>doelgroep` | 2450 | 1× request |
| 380 | travel | `doelgroep>probleem` | 2450 | 1× request |
| 640 | travel | `probleem>aanbod` | 4300 | 1× request |
| 900 | travel | `doelgroep>ai` | 4300 | 1× request |
| 1160 | travel | `ai>doelgroep` | 4300 | 1× request |
| 1420 | travel | `aanbod>campagne` | 4900 | 1× request |
| 1680 | state | `campagne` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Markt naar Doelgroep. Een vraag reist van Doelgroep naar Probleem. Een vraag reist van Probleem naar Aanbod. Een vraag reist van Doelgroep naar AI. Een vraag reist van AI naar Doelgroep. Een vraag reist van Aanbod naar Campagne. Campagne wordt gelukt.
