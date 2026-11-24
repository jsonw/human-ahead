# Storyboard — De contentworkflow in zeven stappen

Scène `contentworkflow-zeven-stappen` · versie 1 · les: ai-content/idee-brief-concept-review-publiceren-hergebruiken-meten · AI Content Engine · module "Contentworkflow"

Gegenereerd uit `src/content/scenes/contentworkflow-zeven-stappen.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- De zeven stappen en wat er bij elke stap gecontroleerd wordt.
- Waarom review en meten de stappen zijn waardoor content beter wordt.
- Per stap wie, hoe lang en één controlevraag, ook als wie alleen jij bent.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `idee` | Trigger | 1. Idee | uit een pijler | (-8.16, 2.14) | — |
| `brief` | Prompt | 2. Brief | zes vragen + materiaal | (-4.72, -1.29) | — |
| `concept` | AI-assistent | 3. Concept | outline, dan tekst | (-1.29, -4.72) | — |
| `review` | Medewerker | 4. Review | iemand anders, of een dag later | (2.14, -8.16) | — |
| `publiceren` | Website | 5. Publiceren |  | (6.44, -0.42) | — |
| `hergebruiken` | Documenten | 6. Hergebruiken |  | (3.01, 3.01) | — |
| `meten` | Rapport | 7. Meten | drie signalen, geen bereik | (-0.42, 6.44) | — |

## Verbindingen

`idee` → `brief` · `brief` → `concept` · `concept` → `review` · `review` → `publiceren` · `publiceren` → `hergebruiken` · `publiceren` → `meten` · `meten` → `idee`

## Stappen

### 1. Zeven stappen, per stap wie, hoe lang, één controle

**Soort:** Idee · **duur tijdlijn:** 1100 ms · **wat verandert:** 1. Idee, 2. Brief, 3. Concept, 4. Review, 5. Publiceren, 6. Hergebruiken, 7. Meten

**Uitleg**

Alles uit de vorige modules werkt, één keer. Of het volgende maand ook gebeurt, hangt af van of de stappen vastliggen: per stap een eigenaar, een tijdplafond en één controlevraag die met ja beantwoord moet zijn. Een workflow draait ook als je er geen zin in hebt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `idee` | 560 | van below |
| 90 | enter | `brief` | 560 | van below |
| 180 | enter | `concept` | 560 | van below |
| 270 | enter | `review` | 560 | van below |
| 360 | enter | `publiceren` | 560 | van below |
| 450 | enter | `hergebruiken` | 560 | van below |
| 540 | enter | `meten` | 560 | van below |
| 0 | focus | `camera` | 900 | op idee, brief, concept, review, publiceren, hergebruiken, meten |

**Tekstalternatief:** Zeven stappen, per stap wie, hoe lang, één controle. Verschijnt: 1. Idee, 2. Brief, 3. Concept, 4. Review, 5. Publiceren, 6. Hergebruiken, 7. Meten.

### 2. Idee, brief, concept

**Soort:** Techniek · **duur tijdlijn:** 6326 ms · **wat verandert:** 1. Idee → 2. Brief, 2. Brief → 3. Concept

**Uitleg**

Idee: twintig minuten per maand, valt het onder een pijler en is het een letterlijke klantvraag? Brief: vijftien minuten per stuk, zes vragen beantwoord en materiaal gedicteerd. Concept: tien minuten, outline goedgekeurd vóór tekst, alleen uit het materiaal.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op idee, brief, concept, review, publiceren, hergebruiken, meten |
| 120 | draw | `idee>brief` | 571 |  |
| 691 | travel | `idee>brief` | 2454 | 1× event |
| 3225 | draw | `brief>concept` | 571 |  |
| 3796 | travel | `brief>concept` | 2450 | 1× data |
| 6326 | state | `idee` | 0 | ok |
| 6326 | state | `brief` | 0 | ok |

**Tekstalternatief:** Idee, brief, concept. Een gebeurtenis reist van 1. Idee naar 2. Brief. Een pakketje data reist van 2. Brief naar 3. Concept. 1. Idee wordt gelukt. 2. Brief wordt gelukt.

### 3. Review: waar het stuk van jou wordt

**Soort:** Techniek · **duur tijdlijn:** 3225 ms · **wat verandert:** 3. Concept → 4. Review

**Uitleg**

Iemand anders dan de briefschrijver, of jij een dag later. Je leest je eigen concept anders na een nacht slapen. Correcties gaan naar het logboek dat je stemprofiel voedt. Een review die structureel een uur kost, wijst op een brief die te dun was.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op idee, brief, concept, review, publiceren, hergebruiken, meten |
| 120 | draw | `concept>review` | 571 |  |
| 691 | travel | `concept>review` | 2454 | 1× response |
| 3225 | state | `review` | 0 | ok |

**Tekstalternatief:** Review: waar het stuk van jou wordt. Een antwoord reist van 3. Concept naar 4. Review. 4. Review wordt gelukt.

### 4. Publiceren en hergebruiken

**Soort:** Techniek · **duur tijdlijn:** 8286 ms · **wat verandert:** 4. Review → 5. Publiceren, 5. Publiceren → 6. Hergebruiken

**Uitleg**

Publiceren is logistiek: kop, intro, volgende stap, juiste datum uit de kalender. Hergebruiken is dertig minuten per kernstuk met de hergebruikmatrix: één invalshoek per afgeleide, eigen zes vragen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op idee, brief, concept, review, publiceren, hergebruiken, meten |
| 120 | draw | `review>publiceren` | 685 |  |
| 805 | travel | `review>publiceren` | 4300 | 1× ok |
| 5185 | draw | `publiceren>hergebruiken` | 571 |  |
| 5756 | travel | `publiceren>hergebruiken` | 2450 | 1× data |
| 8286 | state | `publiceren` | 0 | ok |
| 8286 | state | `hergebruiken` | 0 | ok |

**Tekstalternatief:** Publiceren en hergebruiken. Een bevestiging reist van 4. Review naar 5. Publiceren. Een pakketje data reist van 5. Publiceren naar 6. Hergebruiken. 5. Publiceren wordt gelukt. 6. Hergebruiken wordt gelukt.

### 5. De twee stappen die iedereen overslaat

**Soort:** Probleem · **duur tijdlijn:** 12047 ms · **wat verandert:** 5. Publiceren → 7. Meten, 7. Meten → 1. Idee

**Uitleg**

Vraag tien ondernemers en negen zeggen review of meten. Beide leveren niet direct iets op dat je kunt plaatsen, en beide zijn de reden dat content na een jaar nog even goed is als in maand één. Meten: één vast moment per maand, drie signalen (reacties met inhoud, klikken naar het kernstuk, gesprekken), geen bereik. De uitkomst is één zin die stap 1 van volgende maand bepaalt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op idee, brief, concept, review, publiceren, hergebruiken, meten |
| 120 | highlight | `review` | 260 | aan |
| 120 | highlight | `meten` | 260 | aan |
| 120 | draw | `publiceren>meten` | 722 |  |
| 842 | travel | `publiceren>meten` | 4900 | 1× data |
| 5822 | draw | `meten>idee` | 685 |  |
| 6507 | travel | `meten>idee` | 4300 | 1× event |
| 10887 | state | `meten` | 0 | ok |
| 11787 | highlight | `review` | 260 | uit |
| 11787 | highlight | `meten` | 260 | uit |

**Tekstalternatief:** De twee stappen die iedereen overslaat. Een pakketje data reist van 5. Publiceren naar 7. Meten. Een gebeurtenis reist van 7. Meten naar 1. Idee. 7. Meten wordt gelukt.

### 6. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je review kost elke keer een uur in plaats van een half uur. Wat zegt dat?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op idee, brief, concept, review, publiceren, hergebruiken, meten |

**Keuze:** Wat is het signaal?

- **Een eerdere stap is te dun: de brief of het stemprofiel** ✓ — Een tijdplafond dat structureel wordt overschreden, wijst stroomopwaarts. De workflow verbetert bij de stap ervoor. *(speelt 3 gebeurtenissen)*
- **Je moet meer tijd voor review inplannen** ✗ — Dan verplaats je het probleem. Een lange review is het gevolg van een dunne brief of een profiel met te weinig regels. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: 1. Idee, 2. Brief, 3. Concept, 4. Review, 5. Publiceren, 6. Hergebruiken, 7. Meten.

### 7. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 6320 ms · **wat verandert:** 1. Idee → 2. Brief, 2. Brief → 3. Concept, 3. Concept → 4. Review, 4. Review → 5. Publiceren, 5. Publiceren → 6. Hergebruiken, 5. Publiceren → 7. Meten, 7. Meten → 1. Idee

**Uitleg**

Idee, brief, concept, review, publiceren, hergebruiken, meten. Per stap wie, hoe lang en één controlevraag. Een overschreden plafond wijst op een eerdere stap. Review en meten worden het vaakst overgeslagen en maken content beter; de uitkomst van meten bepaalt het idee van volgende maand.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op idee, brief, concept, review, publiceren, hergebruiken, meten |
| 120 | travel | `idee>brief` | 2454 | 1× request |
| 380 | travel | `brief>concept` | 2450 | 1× request |
| 640 | travel | `concept>review` | 2454 | 1× request |
| 900 | travel | `review>publiceren` | 4300 | 1× request |
| 1160 | travel | `publiceren>hergebruiken` | 2450 | 1× request |
| 1420 | travel | `publiceren>meten` | 4900 | 1× request |
| 1680 | travel | `meten>idee` | 4300 | 1× request |
| 1940 | state | `meten` | 0 | ok |
| 1940 | state | `review` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van 1. Idee naar 2. Brief. Een vraag reist van 2. Brief naar 3. Concept. Een vraag reist van 3. Concept naar 4. Review. Een vraag reist van 4. Review naar 5. Publiceren. Een vraag reist van 5. Publiceren naar 6. Hergebruiken. Een vraag reist van 5. Publiceren naar 7. Meten. Een vraag reist van 7. Meten naar 1. Idee. 7. Meten wordt gelukt. 4. Review wordt gelukt.
