# Storyboard — Een artikel in vijf rondes

Scène `schrijf-een-artikel-in-vijf-rondes` · versie 1 · les: ai-content/schrijf-een-artikel-in-vijf-rondes · AI Content Engine · module "Schrijven met AI"

Gegenereerd uit `src/content/scenes/schrijf-een-artikel-in-vijf-rondes.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- De vijf rondes: briefing, outline, concept, redactie en factcheck, publicatieklaar, elk met één controlevraag.
- Waarom je bij een concept dat de verkeerde kant op gaat teruggaat naar de outline, niet naar de tekst.
- Een correctiedocument dat de eerste input voor je stemprofiel wordt.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `briefing` | Prompt | Briefing | zes regels en een dictaat | (-9.32, 2.44) | — |
| `outline` | Fragmenten | Outline | elke kop met materiaal | (-5.4, -1.48) | — |
| `concept` | Antwoord | Concept | meldt wat ontbreekt | (-1.48, -5.4) | — |
| `redactie` | Test | Redactie | lezer, jij, controle | (2.44, -9.32) | — |
| `artikel` | Artikel | Artikel | kop, intro, volgende stap | (7.36, -0.48) | — |
| `verspreiding` | Agenda | Verspreiding | twee afgeleiden deze week | (3.44, 3.44) | — |
| `correcties` | Documenten | Correcties | elke aanpassing in één woord | (-0.48, 7.36) | — |

## Verbindingen

`briefing` → `outline` · `outline` → `concept` · `concept` → `redactie` · `redactie` → `correcties` · `redactie` → `artikel` · `artikel` → `verspreiding`

## Stappen

### 1. Vijf rondes, veertig minuten

**Soort:** Idee · **duur tijdlijn:** 920 ms · **wat verandert:** Briefing, Outline, Concept, Redactie, Artikel

**Uitleg**

Je doet het één keer helemaal, met de klok erbij. Veertig minuten, vijf rondes, aan het eind een artikel van 800 tot 1.200 woorden dat je kunt publiceren. Niet een oefenstuk: kies een onderwerp waar je deze maand echt iets over wilt plaatsen.
Elke ronde eindigt met één controlevraag. Pas als die met ja beantwoord is, ga je door.

**Meetwaarden:** Tijd = 40 minuten

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `briefing` | 560 | van below |
| 90 | enter | `outline` | 560 | van below |
| 180 | enter | `concept` | 560 | van below |
| 270 | enter | `redactie` | 560 | van below |
| 360 | enter | `artikel` | 560 | van below |
| 0 | focus | `camera` | 900 | op briefing, outline, concept, redactie, artikel |

**Tekstalternatief:** Vijf rondes, veertig minuten. Verschijnt: Briefing, Outline, Concept, Redactie, Artikel.

### 2. Ronde 1: briefing

**Soort:** Techniek · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

Kies een pijler en een van de drie klantvragen eronder. Beantwoord de zes vragen in zes regels. Dicteer daarna vijf minuten je materiaal: wat je weet, een situatie die je te binnen schiet, waar klanten zich in vergissen, wat je ervan vindt. Rommelig is goed.
Controle: staat er in je dictaat minstens één concrete situatie en één mening? Zo niet, praat nog twee minuten door.

**Meetwaarden:** Tijd = 7 minuten

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op briefing, outline, concept, redactie, artikel |
| 120 | highlight | `briefing` | 260 | aan |
| 120 | state | `briefing` | 0 | ok |
| 1020 | highlight | `briefing` | 260 | uit |

**Tekstalternatief:** Ronde 1: briefing. Briefing wordt gelukt.

### 3. Ronde 2: outline

**Soort:** Techniek · **duur tijdlijn:** 2028 ms · **wat verandert:** Briefing → Outline

**Uitleg**

Vijf tot zeven koppen, per kop één zin en een verwijzing naar het materiaal. Lees de outline als de lezer. Schrap elke kop met [GEEN MATERIAAL], of voeg in twee zinnen materiaal toe. Verander de volgorde als dat nodig is; dat kost hier tien seconden.
Controle: kun je bij elke kop zeggen welk stuk van je eigen materiaal erin komt? Pas dan akkoord.

**Meetwaarden:** Tijd = 6 minuten

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op briefing, outline, concept, redactie, artikel |
| 120 | draw | `briefing>outline` | 528 |  |
| 648 | travel | `briefing>outline` | 1300 | 1× data |
| 2028 | state | `outline` | 0 | ok |

**Tekstalternatief:** Ronde 2: outline. Een pakketje data reist van Briefing naar Outline. Outline wordt gelukt.

### 4. Ronde 3: concept

**Soort:** Techniek · **duur tijdlijn:** 2216 ms · **wat verandert:** Correcties, Outline → Concept

**Uitleg**

Vraag om het concept op basis van de goedgekeurde outline, met je stemprofiel of twee eigen teksten als voorbeeld van je toon. En de harde regel: alleen uit het meegegeven materiaal, en melden wat ontbreekt in plaats van invullen. Terwijl het model schrijft, open je een leeg document met de titel "Correcties".
Controle: heeft het model gemeld wat het miste? Zo niet, vraag er expliciet naar voordat je verder leest.

> **Lees eerst of het de vraag beantwoordt.** Als het antwoord nee is, ga je terug naar de outline, niet naar de tekst. Een concept repareren dat de verkeerde kant op gaat, kost meer dan het opnieuw laten schrijven vanuit een betere outline.

**Meetwaarden:** Tijd = 5 minuten

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `correcties` | 560 | van below |
| 0 | focus | `camera` | 900 | op briefing, outline, concept, redactie, artikel, correcties |
| 308 | draw | `outline>concept` | 528 |  |
| 836 | travel | `outline>concept` | 1300 | 1× response |
| 2216 | state | `concept` | 0 | ok |

**Tekstalternatief:** Ronde 3: concept. Verschijnt: Correcties. Een antwoord reist van Outline naar Concept. Concept wordt gelukt.

### 5. Ronde 4: redactie en factcheck

**Soort:** Techniek · **duur tijdlijn:** 4008 ms · **wat verandert:** Concept → Redactie, Redactie → Correcties

**Uitleg**

De drie rondes uit de vorige les, achter elkaar. De lezer: kern naar boven. Jij: vervang elk bedacht voorbeeld door een echt, voeg je oordeel toe, en schrijf elke aanpassing met één woord in je correctiedocument: "opening", "te lang", "bijvoeglijk". De controle: elk cijfer, elke bron, elke naam. Opzoeken of schrappen.
Controle: staat er minstens één ding in dat alleen jij had kunnen schrijven, en is alles wat je niet kon vinden eruit?

> **Veertig minuten is strak.** De eerste keer loop je waarschijnlijk uit, vooral in ronde 4. Dat is de ronde waar de tijd goed besteed is. Na drie artikelen zit je op schema, omdat je correctiedocument dan een stemprofiel is geworden.

**Meetwaarden:** Tijd = 15 minuten

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op briefing, outline, concept, redactie, artikel, correcties |
| 120 | draw | `concept>redactie` | 528 |  |
| 648 | travel | `concept>redactie` | 1300 | 1× response |
| 2028 | draw | `redactie>correcties` | 600 |  |
| 2628 | travel | `redactie>correcties` | 1300 | 1× data |
| 4008 | state | `redactie` | 0 | ok |
| 4008 | state | `correcties` | 0 | ok |

**Tekstalternatief:** Ronde 4: redactie en factcheck. Een antwoord reist van Concept naar Redactie. Een pakketje data reist van Redactie naar Correcties. Redactie wordt gelukt. Correcties wordt gelukt.

### 6. Ronde 5: publicatieklaar

**Soort:** Techniek · **duur tijdlijn:** 2936 ms · **wat verandert:** Verspreiding, Redactie → Artikel, Artikel · Verspreiding

**Uitleg**

Kop: de vraag van de lezer, of het antwoord erop. Intro: de eerste twee zinnen laten de lezer weten dat dit over zijn situatie gaat. Volgende stap: één stap, één link, als laatste alinea. Verspreiding: waar en wanneer, en welke twee afgeleiden je er deze week van maakt. Noteer het in je agenda.
Controle: zou jij, als lezer in de doelgroep, na de eerste twee zinnen doorlezen?

**Meetwaarden:** Tijd = 7 minuten

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `verspreiding` | 560 | van below |
| 0 | focus | `camera` | 900 | op briefing, outline, concept, redactie, artikel, correcties, verspreiding |
| 308 | draw | `redactie>artikel` | 600 |  |
| 908 | travel | `redactie>artikel` | 1300 | 1× request |
| 2288 | draw | `artikel>verspreiding` | 528 |  |
| 2936 | state | `artikel` | 0 | ok |
| 2936 | state | `verspreiding` | 0 | ok |

**Tekstalternatief:** Ronde 5: publicatieklaar. Verschijnt: Verspreiding. Een vraag reist van Redactie naar Artikel. Artikel hoort bij Verspreiding. Artikel wordt gelukt. Verspreiding wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je leest het concept voor het eerst en het beantwoordt de vraag van de lezer niet. Waar ga je naartoe?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op briefing, outline, concept, redactie, artikel, correcties, verspreiding |

**Keuze:** Het concept gaat de verkeerde kant op. Wat nu?

- **Terug naar de outline, en opnieuw laten schrijven** ✓ — Een concept repareren dat de verkeerde kant op gaat, kost meer dan het opnieuw laten schrijven vanuit een betere outline. In de outline kost een andere volgorde tien seconden. *(speelt 5 gebeurtenissen)*
- **Door naar ronde 4 en de tekst repareren** ✗ — Lees het concept de eerste keer niet om het te verbeteren, maar om te zien of het de vraag beantwoordt. Repareren in de tekst kost meer dan teruggaan. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Briefing, Outline, Concept, Redactie, Artikel, Correcties, Verspreiding.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2460 ms · **wat verandert:** Briefing → Outline, Outline → Concept, Concept → Redactie, Redactie → Correcties, Redactie → Artikel, Artikel · Verspreiding

**Uitleg**

Vijf rondes: briefing, outline, concept, redactie en factcheck, publicatieklaar. Elke ronde eindigt met één controlevraag. Gaat het concept de verkeerde kant op, dan ga je terug naar de outline, niet naar de tekst. Ronde 4 kost de meeste tijd en is de ronde waar het stuk van jou wordt. Noteer elke correctie met één woord. Dat document wordt je stemprofiel.

**Meetwaarden:** Tijd = 40 minuten

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op briefing, outline, concept, redactie, artikel, correcties, verspreiding |
| 120 | travel | `briefing>outline` | 1300 | 1× request |
| 380 | travel | `outline>concept` | 1300 | 1× request |
| 640 | travel | `concept>redactie` | 1300 | 1× request |
| 900 | travel | `redactie>correcties` | 1300 | 1× request |
| 1160 | travel | `redactie>artikel` | 1300 | 1× request |
| 1420 | state | `briefing` | 0 | ok |
| 1420 | state | `outline` | 0 | ok |
| 1420 | state | `concept` | 0 | ok |
| 1420 | state | `redactie` | 0 | ok |
| 1420 | state | `artikel` | 0 | ok |
| 1420 | state | `verspreiding` | 0 | ok |
| 1420 | state | `correcties` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Briefing naar Outline. Een vraag reist van Outline naar Concept. Een vraag reist van Concept naar Redactie. Een vraag reist van Redactie naar Correcties. Een vraag reist van Redactie naar Artikel. Artikel hoort bij Verspreiding. Briefing wordt gelukt. Outline wordt gelukt. Concept wordt gelukt. Redactie wordt gelukt. Artikel wordt gelukt. Verspreiding wordt gelukt. Correcties wordt gelukt.
