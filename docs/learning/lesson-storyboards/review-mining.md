# Storyboard — Review mining: classificeren, tellen, lezen

Scène `review-mining` · versie 1 · les: ai-marketing/review-mining-en-interviewsynthese · AI Marketing · module "Klantonderzoek"

Gegenereerd uit `src/content/scenes/review-mining.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Honderden reviews en een handvol interviews terugbrengen tot thema's, pijnpunten en letterlijke taal.
- Waarom "vat samen" de verkeerde eerste opdracht is en "classificeer" de juiste.
- De letterlijke klantzin is het product.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `reviews` | Documenten | Reviews | honderden, kort en eenzijdig | (-5.75, 0.38) | — |
| `interviews` | Transcript | Interviews | tien, lang en genuanceerd | (-2.69, -2.69) | — |
| `classificeer` | Triage | Classificeren | thema + lading per uiting | (0.38, -5.75) | — |
| `tellen` | Rapport | Tellen | welk thema hoe vaak | (5.75, -0.37) | — |
| `lezen` | Ondernemer | Lezen per thema | met de letterlijke zinnen | (2.69, 2.69) | — |
| `citaat` | Prompt | Klantzin | gecontroleerd tegen de bron | (-0.37, 5.75) | — |

## Verbindingen

`reviews` → `classificeer` · `interviews` → `classificeer` · `classificeer` → `tellen` · `tellen` → `lezen` · `lezen` → `citaat`

## Stappen

### 1. Samenvatten middelt uit

**Soort:** Probleem · **duur tijdlijn:** 900 ms · **wat verandert:** Reviews, Interviews

**Uitleg**

Marketing leeft van het specifieke: de ene klacht die twintig mensen in bijna dezelfde woorden noemen. "Vat samen" veegt dat glad. Daarom draai je de volgorde om.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `reviews` | 560 | van below |
| 90 | enter | `interviews` | 560 | van below |
| 0 | focus | `camera` | 900 | op reviews, interviews |

**Tekstalternatief:** Samenvatten middelt uit. Verschijnt: Reviews, Interviews.

### 2. Eerst classificeren

**Soort:** Techniek · **duur tijdlijn:** 8281 ms · **wat verandert:** Classificeren, Reviews → Classificeren, Interviews → Classificeren

**Uitleg**

Elke uiting krijgt een thema en een lading. Bij interviews eerst per gesprek de uitspraken eruit halen; een klant zegt in een half uur drie dingen die elkaar tegenspreken.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `classificeer` | 560 | van below |
| 0 | focus | `camera` | 900 | op reviews, interviews, classificeer |
| 308 | draw | `reviews>classificeer` | 690 |  |
| 998 | travel | `reviews>classificeer` | 4379 | 1× data |
| 5457 | draw | `interviews>classificeer` | 555 |  |
| 6012 | travel | `interviews>classificeer` | 2189 | 1× data |
| 8281 | state | `classificeer` | 0 | busy |

**Tekstalternatief:** Eerst classificeren. Verschijnt: Classificeren. Een pakketje data reist van Reviews naar Classificeren. Een pakketje data reist van Interviews naar Classificeren. Classificeren wordt bezig.

### 3. Dan tellen

**Soort:** Techniek · **duur tijdlijn:** 4884 ms · **wat verandert:** Tellen, Classificeren → Tellen

**Uitleg**

Welke thema's komen hoe vaak voor? Kleine, felle thema's zijn vaak de pijnpunten waar je campagne op rust.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `tellen` | 560 | van below |
| 0 | focus | `camera` | 900 | op reviews, interviews, classificeer, tellen |
| 308 | draw | `classificeer>tellen` | 657 |  |
| 965 | travel | `classificeer>tellen` | 3839 | 1× data |
| 4884 | state | `classificeer` | 0 | ok |
| 4884 | state | `tellen` | 0 | ok |

**Tekstalternatief:** Dan tellen. Verschijnt: Tellen. Een pakketje data reist van Classificeren naar Tellen. Classificeren wordt gelukt. Tellen wordt gelukt.

### 4. Dan pas lezen, per thema

**Soort:** Techniek · **duur tijdlijn:** 6040 ms · **wat verandert:** Lezen per thema, Klantzin, Tellen → Lezen per thema, Lezen per thema → Klantzin

**Uitleg**

Met de letterlijke zinnen erbij. De zin die een klant gebruikte waar jij nooit op zou komen, is het product. Controleer citaten tegen de bron.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `lezen` | 560 | van below |
| 90 | enter | `citaat` | 560 | van below |
| 0 | focus | `camera` | 900 | op reviews, interviews, classificeer, tellen, lezen, citaat |
| 398 | draw | `tellen>lezen` | 555 |  |
| 953 | travel | `tellen>lezen` | 2186 | 1× response |
| 3219 | draw | `lezen>citaat` | 555 |  |
| 3774 | travel | `lezen>citaat` | 2186 | 1× ok |
| 6040 | state | `citaat` | 0 | ok |

**Tekstalternatief:** Dan pas lezen, per thema. Verschijnt: Lezen per thema, Klantzin. Een antwoord reist van Tellen naar Lezen per thema. Een bevestiging reist van Lezen per thema naar Klantzin. Klantzin wordt gelukt.

### 5. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je plakt 300 reviews in de assistent. Wat is de eerste opdracht?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op reviews, interviews, classificeer, tellen, lezen, citaat |

**Keuze:** Wat vraag je eerst?

- **"Geef elke review een thema en een lading"** ✓ — Classificeren bewaart het specifieke; daarna kun je tellen en gericht lezen. *(speelt 3 gebeurtenissen)*
- **"Vat samen wat klanten vinden"** ✗ — Dat levert een gemiddelde op. Het gemiddelde is precies wat je concurrent ook heeft. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Reviews, Interviews, Classificeren, Tellen, Lezen per thema, Klantzin.

### 6. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 4499 ms · **wat verandert:** Reviews → Classificeren, Interviews → Classificeren, Classificeren → Tellen, Tellen → Lezen per thema, Lezen per thema → Klantzin

**Uitleg**

Classificeren, tellen, per thema lezen, dan pas samenvatten. Je beste marketingmateriaal is wat klanten al over je zeggen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op reviews, interviews, classificeer, tellen, lezen, citaat |
| 120 | travel | `reviews>classificeer` | 4379 | 1× request |
| 380 | travel | `interviews>classificeer` | 2189 | 1× request |
| 640 | travel | `classificeer>tellen` | 3839 | 1× request |
| 900 | travel | `tellen>lezen` | 2186 | 1× request |
| 1160 | travel | `lezen>citaat` | 2186 | 1× request |
| 1420 | state | `citaat` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Reviews naar Classificeren. Een vraag reist van Interviews naar Classificeren. Een vraag reist van Classificeren naar Tellen. Een vraag reist van Tellen naar Lezen per thema. Een vraag reist van Lezen per thema naar Klantzin. Klantzin wordt gelukt.
