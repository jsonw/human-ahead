# Storyboard — Briefing, outline, concept

Scène `briefing-outline-concept` · versie 1 · les: ai-content/briefing-outline-concept · AI Content Engine · module "Schrijven met AI"

Gegenereerd uit `src/content/scenes/briefing-outline-concept.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Waarom "schrijf een artikel over X" de duurste opdracht is die je kunt geven.
- De drie stappen vóór er tekst is, met per stap één akkoordmoment.
- Hoe zes vragen, pijler en dictaat samen de briefing vormen.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `jij` | Ondernemer | Jij | akkoord per stap | (-12.23, 3.2) | — |
| `model` | Taalmodel | Model |  | (-7.09, -1.94) | — |
| `vragen` | Document | Zes vragen |  | (-1.94, -7.09) | — |
| `dictaat` | Transcript | Dictaat | jouw eigen materiaal | (3.2, -12.23) | — |
| `briefing` | Prompt | Briefing | vragen + pijler + materiaal | (9.66, -0.63) | — |
| `outline` | Fragmenten | Outline | koppen, één zin per kop | (4.51, 4.51) | — |
| `concept` | Antwoord | Concept | alleen uit het materiaal | (-0.63, 9.66) | — |

## Verbindingen

`jij` → `model` · `model` → `concept` · `vragen` → `briefing` · `dictaat` → `briefing` · `briefing` → `model` · `model` → `outline` · `outline` → `jij` · `model` → `jij`

## Stappen

### 1. "Schrijf een artikel over X"

**Soort:** Probleem · **duur tijdlijn:** 4376 ms · **wat verandert:** Jij, Model, Concept, Jij → Model, Model → Concept

**Uitleg**

Je krijgt een artikel. Nette opbouw, drie tussenkoppen, een afsluiting. Het leest soepel en het zegt niets: het model vulde de structuur met het gemiddelde van alles wat het over het onderwerp zag, omdat jij niets anders meegaf. Herschrijven kost twintig minuten en levert een matig stuk op.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `jij` | 560 | van below |
| 90 | enter | `model` | 560 | van below |
| 180 | enter | `concept` | 560 | van below |
| 0 | focus | `camera` | 900 | op jij, model, concept |
| 488 | draw | `jij>model` | 528 |  |
| 1016 | travel | `jij>model` | 1300 | 1× request |
| 2396 | draw | `model>concept` | 600 |  |
| 2996 | travel | `model>concept` | 1300 | 1× response |
| 4376 | state | `concept` | 0 | warn |

**Tekstalternatief:** "Schrijf een artikel over X". Verschijnt: Jij, Model, Concept. Een vraag reist van Jij naar Model. Een antwoord reist van Model naar Concept. Concept wordt een waarschuwing.

### 2. Stap 1: de briefing

**Soort:** Techniek · **duur tijdlijn:** 4448 ms · **wat verandert:** Zes vragen, Briefing, Dictaat, Zes vragen → Briefing, Dictaat → Briefing

**Uitleg**

Drie dingen die je al hebt: de zes vragen uit module 1, de pijler waar het stuk onder valt, en je materiaal. Dat laatste praat je in. Vijf minuten dicteren levert meer eigen materiaal op dan een uur typen. Rommelig mag.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `vragen` | 560 | van below |
| 90 | enter | `briefing` | 560 | van below |
| 180 | enter | `dictaat` | 560 | van below |
| 0 | focus | `camera` | 900 | op jij, model, concept, vragen, briefing, dictaat |
| 488 | draw | `vragen>briefing` | 600 |  |
| 1088 | travel | `vragen>briefing` | 1300 | 1× data |
| 2468 | draw | `dictaat>briefing` | 600 |  |
| 3068 | travel | `dictaat>briefing` | 1300 | 1× data |
| 4448 | state | `briefing` | 0 | ok |
| 4448 | state | `concept` | 0 | idle |

**Tekstalternatief:** Stap 1: de briefing. Verschijnt: Zes vragen, Briefing, Dictaat. Een pakketje data reist van Zes vragen naar Briefing. Een pakketje data reist van Dictaat naar Briefing. Briefing wordt gelukt. Concept wordt rustig.

### 3. Stap 2: de outline, geen tekst

**Soort:** Techniek · **duur tijdlijn:** 6248 ms · **wat verandert:** Outline, Briefing → Model, Model → Outline, Outline → Jij

**Uitleg**

Vijf tot zeven koppen, onder elke kop één zin en een verwijzing naar het materiaal. Hier controleer je in twee minuten of het stuk de vraag van de lezer beantwoordt. Een kop zonder eigen materiaal wordt gegarandeerd algemene tekst: schrap hem of zoek materiaal. Dit is het goedkoopste moment om in te grijpen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `outline` | 560 | van below |
| 0 | focus | `camera` | 900 | op jij, model, concept, vragen, briefing, dictaat, outline |
| 308 | draw | `briefing>model` | 600 |  |
| 908 | travel | `briefing>model` | 1300 | 1× data |
| 2288 | draw | `model>outline` | 600 |  |
| 2888 | travel | `model>outline` | 1300 | 1× response |
| 4268 | draw | `outline>jij` | 600 |  |
| 4868 | travel | `outline>jij` | 1300 | 1× response |
| 6248 | state | `outline` | 0 | ok |

**Tekstalternatief:** Stap 2: de outline, geen tekst. Verschijnt: Outline. Een pakketje data reist van Briefing naar Model. Een antwoord reist van Model naar Outline. Een antwoord reist van Outline naar Jij. Outline wordt gelukt.

### 4. Stap 3: pas nu het concept

**Soort:** Techniek · **duur tijdlijn:** 2880 ms · **wat verandert:** Jij → Model, Model → Concept

**Uitleg**

Met je stemprofiel, met de goedgekeurde outline, en met één harde regel: alleen uit het meegegeven materiaal. Geen aanvullingen uit algemene kennis. Als het model iets mist, moet het dat zeggen, niet invullen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op jij, model, concept, vragen, briefing, dictaat, outline |
| 120 | travel | `jij>model` | 1300 | 1× request |
| 1500 | travel | `model>concept` | 1300 | 1× response |
| 2880 | state | `concept` | 0 | ok |

**Tekstalternatief:** Stap 3: pas nu het concept. Een vraag reist van Jij naar Model. Een antwoord reist van Model naar Concept. Concept wordt gelukt.

### 5. Laat het model eerst vragen stellen

**Soort:** Voorbeeld · **duur tijdlijn:** 3188 ms · **wat verandert:** Model → Jij

**Uitleg**

Sluit je briefing af met: schrijf nog niets, stel eerst drie vragen over wat je mist. Een model dat vraagt, heeft minder ruimte om te verzinnen. Van Dijk schrapte zo de kop over de COP-waarde: geen eigen materiaal, en de lezer vroeg er niet om.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op jij, model, concept, vragen, briefing, dictaat, outline |
| 120 | highlight | `briefing` | 260 | aan |
| 120 | draw | `model>jij` | 528 |  |
| 648 | travel | `model>jij` | 1300 | 1× request |
| 2928 | highlight | `briefing` | 260 | uit |

**Tekstalternatief:** Laat het model eerst vragen stellen. Een vraag reist van Model naar Jij.

### 6. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

In de outline staat een kop waar je geen eigen materiaal onder hebt. Wat doe je?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op jij, model, concept, vragen, briefing, dictaat, outline |

**Keuze:** Wat doe je met die kop?

- **Schrappen of materiaal zoeken, nu, in de outline** ✓ — Laat je hem staan, dan wordt het gegarandeerd algemene tekst. In de outline kost ingrijpen één regel; in het concept zit de fout in elke alinea. *(speelt 3 gebeurtenissen)*
- **Laten staan, het model vult het wel in** ✗ — Dat invullen is precies het gemiddelde dat je wilde vermijden. Een kop zonder materiaal is een verzoek om algemene tekst. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Jij, Model, Concept, Zes vragen, Briefing, Dictaat, Outline.

### 7. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 3240 ms · **wat verandert:** Jij → Model, Model → Concept, Zes vragen → Briefing, Dictaat → Briefing, Briefing → Model, Model → Outline, Outline → Jij, Model → Jij

**Uitleg**

Nooit direct om tekst vragen. Eerst briefing (zes vragen, pijler, dictaat), dan outline, dan concept, met een akkoord tussen elke stap. Een kop zonder materiaal schrap je in de outline. Het concept put alleen uit het materiaal.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op jij, model, concept, vragen, briefing, dictaat, outline |
| 120 | travel | `jij>model` | 1300 | 1× request |
| 380 | travel | `model>concept` | 1300 | 1× request |
| 640 | travel | `vragen>briefing` | 1300 | 1× request |
| 900 | travel | `dictaat>briefing` | 1300 | 1× request |
| 1160 | travel | `briefing>model` | 1300 | 1× request |
| 1420 | travel | `model>outline` | 1300 | 1× request |
| 1680 | travel | `outline>jij` | 1300 | 1× request |
| 1940 | travel | `model>jij` | 1300 | 1× request |
| 2200 | state | `concept` | 0 | ok |
| 2200 | state | `outline` | 0 | ok |
| 2200 | state | `briefing` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Jij naar Model. Een vraag reist van Model naar Concept. Een vraag reist van Zes vragen naar Briefing. Een vraag reist van Dictaat naar Briefing. Een vraag reist van Briefing naar Model. Een vraag reist van Model naar Outline. Een vraag reist van Outline naar Jij. Een vraag reist van Model naar Jij. Concept wordt gelukt. Outline wordt gelukt. Briefing wordt gelukt.
