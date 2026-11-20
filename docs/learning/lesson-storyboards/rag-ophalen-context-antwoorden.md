# Storyboard — Ophalen, context geven, antwoorden

Scène `rag-ophalen-context-antwoorden` · versie 1 · gecontroleerd 2026-11-20 · les: ai-klantcontact/ophalen-context-geven-antwoorden · AI voor klantcontact & KCC · module "RAG, conceptueel"

Gegenereerd uit `src/content/scenes/rag-ophalen-context-antwoorden.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Hoe een assistent uit jouw kennisbank antwoordt, in drie stappen en zonder techniek.
- Waarom dit verzinsels vermindert maar niet wegneemt.
- De drie plekken waar het alsnog misgaat, en hoe je elk ervan opmerkt.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `klant` | Mens | Klant | subsidie in januari? | (-3, 3) | zichtbaar |
| `vraag` | E-mail | Klantvraag |  | (-1.5, 1.5) | zichtbaar |
| `zoeker` | Workflow | Ophalen | zoekt op betekenis | (0, 0) | — |
| `venster` | Geheugen | Context | instructie + regels + vraag | (1.5, -1.5) | — |
| `model` | AI-model | Taalmodel | formuleert | (3, -3) | — |
| `concept` | Document | Conceptantwoord | met bron | (5.25, -0.75) | — |
| `medewerker` | Goedkeuring | Medewerker | ziet antwoord én bron | (8, 2) | — |
| `antwoord` | Resultaat | Antwoord | naar de klant | (6.5, 3.5) | — |
| `kennis` | Kennisbank | Kennisbank | eigenaar en datum | (-0.75, 5.25) | — |
| `garantie` | Document | Garantie | regel 4 | (0.75, 3.75) | — |
| `levertijd` | Document | Levertijd | regel 9 | (2.25, 2.25) | — |
| `subsidie` | Document | Subsidie | regel 12 | (3.75, 0.75) | — |

## Verbindingen

`klant` → `vraag` · `vraag` → `model` (boog) · `vraag` → `zoeker` · `kennis` → `zoeker` (boog) · `zoeker` → `venster` · `garantie` → `venster` (boog) · `levertijd` → `venster` (boog) · `subsidie` → `venster` (boog) · `venster` → `model` · `model` → `concept` · `concept` → `medewerker` · `medewerker` → `antwoord` · `model` → `antwoord` (boog)

## Stappen

### 1. Een vraag die het model niet uit zijn hoofd mag beantwoorden

**Soort:** Probleem · **duur tijdlijn:** 4500 ms · **wat verandert:** Klant, vraag, model, Antwoord zonder bron

**Uitleg**

"Krijg ik nog subsidie als ik de warmtepomp pas in januari laat plaatsen?" Zonder kennisbank formuleert het model een aannemelijk antwoord uit algemene kennis. Het klinkt zeker. Het is niet te controleren.
In de vorige les zag je precies dit misgaan. Het mechanisme dat het moet voorkomen heet RAG, en vrijwel elke serieuze klantcontacttool gebruikt het.

**Meetwaarden:** Bron bij het antwoord = geen · Risico = verzinsel mogelijk

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `model` | 480 | van below |
| 0 | focus | `camera` | 700 | op klant, vraag, model, antwoord |
| 300 | draw | `klant-vraag` | 350 |  |
| 650 | travel | `klant-vraag` | 450 | 1× request |
| 1000 | draw | `vraag-model` | 450 |  |
| 1450 | travel | `vraag-model` | 800 | 1× request |
| 2250 | state | `model` | 0 | busy |
| 2500 | enter | `antwoord` | 450 | van below |
| 2500 | draw | `model-antwoord` | 400 |  |
| 2900 | travel | `model-antwoord` | 700 | 1× error |
| 2900 | state | `model` | 0 | idle |
| 3600 | state | `antwoord` | 0 | warn |
| 3600 | pulse | `antwoord` | 900 |  |

**Tekstalternatief:** Een klant stelt een vraag. De vraag reist via een boog rechtstreeks naar het taalmodel, dat een antwoord oplevert met een waarschuwing: er is geen bron.

### 2. Niet uit het hoofd, maar uit de map

**Soort:** Idee · **duur tijdlijn:** 1650 ms · **wat verandert:** Kennisbank met regels, Directe lijn naar het model vervaagt

**Uitleg**

Een nieuwe medewerker krijgt op zijn eerste dag niet de opdracht om alles uit zijn hoofd te beantwoorden. Je zegt: hier is de map met antwoorden, zoek het op, lees voor wat er staat, en als het er niet in staat kom je naar mij.
RAG is die instructie, maar dan voor een model. Letterlijk: ophalen, context geven, antwoorden.

> **Waar de metafoor stopt.** Een medewerker zegt uit zichzelf "dat weet ik niet". Een model doet dat niet vanzelf; dat moet in de instructie én in het ontwerp staan. Daarover gaat stap 8.

**Meetwaarden:** Risico = wordt controleerbaar

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | undraw | `vraag-model` | 300 |  |
| 0 | undraw | `model-antwoord` | 300 |  |
| 0 | state | `antwoord` | 0 | idle |
| 100 | exit | `antwoord` | 350 |  |
| 300 | enter | `kennis` | 480 | van below |
| 500 | enter | `garantie` | 420 | van below |
| 640 | enter | `levertijd` | 420 | van below |
| 780 | enter | `subsidie` | 420 | van below |
| 0 | focus | `camera` | 750 | op klant, vraag, kennis, garantie, levertijd, subsidie, model |
| 1300 | highlight | `kennis` | 350 | aan |

**Tekstalternatief:** De directe lijn van vraag naar model vervaagt. Onderaan verschijnt een kennisbank met drie regels: garantie, levertijd, subsidie.

### 3. Stap 1 · Ophalen: zoeken op betekenis

**Soort:** Techniek · **duur tijdlijn:** 2450 ms · **wat verandert:** Ophalen, Drie regels gevonden, één niet

**Uitleg**

De klantvraag komt binnen. Het systeem zoekt in je kennisbank naar de regels die er het meest op lijken, niet op trefwoord maar op betekenis. "Waar blijft mijn spul" en "is mijn bestelling al verstuurd" vinden allebei de regel over levertijd.
Meestal komen er drie tot vijf regels terug. Hier: subsidie, plandata en levertijd. De regel over garantie blijft liggen.

**Meetwaarden:** Bron bij het antwoord = 3 regels opgehaald

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `zoeker` | 480 | van below |
| 0 | focus | `camera` | 700 | op vraag, zoeker, kennis, garantie, levertijd, subsidie |
| 0 | highlight | `kennis` | 300 | uit |
| 400 | draw | `vraag-zoeker` | 380 |  |
| 800 | travel | `vraag-zoeker` | 550 | 1× request |
| 900 | draw | `kennis-zoeker` | 420 |  |
| 1350 | state | `zoeker` | 0 | busy |
| 1400 | travel | `kennis-zoeker` | 650 | 3× response |
| 1900 | highlight | `subsidie` | 350 | aan |
| 1900 | state | `subsidie` | 0 | ok |
| 2100 | highlight | `levertijd` | 350 | aan |
| 2100 | state | `levertijd` | 0 | ok |
| 2400 | state | `zoeker` | 0 | ok |

**Tekstalternatief:** Een ophaalblok verschijnt. De vraag reist ernaartoe, de kennisbank stuurt een pakketje; de regels subsidie en levertijd lichten op, de garantieregel blijft grijs.

### 4. Stap 2 · Context geven: één pakket voor het model

**Soort:** Techniek · **duur tijdlijn:** 2250 ms · **wat verandert:** Contextvenster gevuld

**Uitleg**

De gevonden regels gaan, samen met de klantvraag en jouw instructie, als één pakket naar het model. De instructie zegt in essentie: beantwoord deze vraag uitsluitend met wat hieronder staat, noem de regel die je gebruikt, en zeg het als het antwoord er niet in staat.
Het model ziet alleen dit pakket. Niet je hele kennisbank, niet het vorige gesprek.

**Meetwaarden:** Bron bij het antwoord = instructie + 3 regels + vraag

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `venster` | 480 | van below |
| 0 | focus | `camera` | 700 | op zoeker, venster, levertijd, subsidie, model |
| 400 | draw | `zoeker-venster` | 380 |  |
| 500 | draw | `subsidie-venster` | 380 |  |
| 600 | draw | `levertijd-venster` | 380 |  |
| 950 | travel | `zoeker-venster` | 550 | 1× request |
| 1100 | travel | `subsidie-venster` | 600 | 1× request |
| 1250 | travel | `levertijd-venster` | 600 | 1× request |
| 1900 | state | `venster` | 0 | ok |
| 1900 | highlight | `venster` | 350 | aan |
| 1900 | highlight | `subsidie` | 300 | uit |
| 1900 | highlight | `levertijd` | 300 | uit |

**Tekstalternatief:** Een geheugenblok verschijnt: het contextvenster. Vanuit het ophaalblok en de twee gevonden regels reizen pakketjes het venster in, dat groen wordt.

### 5. Stap 3 · Antwoorden, met bron

**Soort:** Techniek · **duur tijdlijn:** 4000 ms · **wat verandert:** Taalmodel formuleert, Conceptantwoord met bron, Medewerker

**Uitleg**

Het model leest het pakket en formuleert. Als alles goed gaat, is het antwoord jouw kennisbankregel, herschreven naar de vraag van de klant, in jouw toon, met het nummer van de regel eronder.
Dat conceptantwoord gaat naar de medewerker, die het antwoord én de bron ziet. Die bron is straks het belangrijkste controlemiddel.

**Meetwaarden:** Bron bij het antwoord = regel 12 · subsidie · Risico = controleerbaar

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `concept` | 450 | van below |
| 200 | enter | `medewerker` | 480 | van below |
| 0 | focus | `camera` | 750 | op venster, model, concept, medewerker |
| 400 | draw | `venster-model` | 380 |  |
| 800 | travel | `venster-model` | 550 | 1× request |
| 1350 | state | `model` | 0 | busy |
| 1350 | pulse | `model` | 800 |  |
| 1700 | draw | `model-concept` | 380 |  |
| 2100 | travel | `model-concept` | 550 | 1× response |
| 2100 | state | `model` | 0 | idle |
| 2650 | state | `concept` | 0 | ok |
| 2700 | draw | `concept-medewerker` | 380 |  |
| 3100 | travel | `concept-medewerker` | 550 | 1× response |
| 3650 | state | `medewerker` | 0 | ok |
| 3650 | highlight | `medewerker` | 350 | aan |

**Tekstalternatief:** Het pakket reist naar het model, dat een conceptantwoord oplevert. Het concept gaat naar de medewerker, die het groen markeert.

### 6. Waar het alsnog misgaat: drie plekken, drie symptomen

**Soort:** Voorbeeld · **duur tijdlijn:** 750 ms · **wat verandert:** Keuze: welke misser

**Uitleg**

Elke stap kan apart misgaan, en elk heeft een eigen symptoom. Kies een misser en kijk wat de medewerker ziet.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 750 | op zoeker, venster, garantie, levertijd, subsidie, model, concept, medewerker |
| 0 | state | `medewerker` | 0 | idle |
| 0 | state | `concept` | 0 | idle |

**Keuze:** Welke misser wil je zien?

- **Mis één: verkeerd opgehaald** — De zoekstap vindt de garantieregel in plaats van de retourregel; de twee lijken op elkaar. Symptoom: het antwoord klopt met de kennisbank, maar beantwoordt een andere vraag. Je ziet het alleen door de bron naast de klantvraag te leggen. *(speelt 9 gebeurtenissen)*
- **Mis twee: verkeerd gecombineerd** — De juiste regels zijn opgehaald, maar het model plakt ze onjuist aan elkaar: de dertig dagen uit de ene regel landen in het antwoord over de andere. Symptoom: elk los onderdeel staat in de kennisbank, het geheel klopt niet. Dit is de lastigste, want de bron lijkt te kloppen. *(speelt 11 gebeurtenissen)*
- **Mis drie: verouderde bron** — Ophalen en combineren gingen goed. Alleen is de subsidieregel elf maanden geleden voor het laatst gecontroleerd en sindsdien veranderd. Het model doet precies wat het moet doen, en het antwoord is fout. De medewerker ziet het aan de controledatum naast de bron. *(speelt 9 gebeurtenissen)*

**Tekstalternatief:** De hele keten staat in beeld. Per gekozen misser speelt de scène het symptoom: een verkeerde regel die oplicht, twee regels die onterecht samen in het antwoord komen, of een bron met een oude controledatum.

### 7. Met en zonder kennisbank

**Soort:** Voorbeeld · **duur tijdlijn:** 700 ms · **wat verandert:** Keuze: zonder of met kennisbank

**Uitleg**

Dezelfde vraag, twee keer. Het verschil is niet "klopt" tegenover "klopt niet". Het verschil is "controleerbaar" tegenover "niet controleerbaar".

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 700 | op vraag, zoeker, venster, model, concept, medewerker, antwoord |
| 0 | state | `garantie` | 0 | idle |
| 0 | state | `levertijd` | 0 | idle |
| 0 | state | `subsidie` | 0 | idle |
| 0 | state | `concept` | 0 | idle |
| 0 | state | `medewerker` | 0 | idle |
| 0 | state | `model` | 0 | idle |
| 0 | enter | `antwoord` | 400 | van below |

**Keuze:** Hoe beantwoordt de assistent de subsidievraag?

- **Zonder kennisbank: rechtstreeks uit algemene kennis** — Een vloeiend antwoord, in dezelfde zelfverzekerde toon als een goed antwoord. Niemand kan zien waar het vandaan komt. Of het klopt, weet je pas als de klant terugmailt. *(speelt 7 gebeurtenissen)*
- **Met kennisbank: ophalen, context, antwoord met bron** — Hetzelfde model, maar nu met regel 12 als bron eronder en de controledatum zichtbaar voor de medewerker. Niet per se goed, wel controleerbaar. Dat is de winst. *(speelt 14 gebeurtenissen)*

**Tekstalternatief:** Keuze tussen twee routes voor dezelfde vraag: rechtstreeks naar het model zonder bron, of via ophalen en context met een bron bij het antwoord.

### 8. "Geen passende regel" is een ontwerpkeuze, geen hoop

**Soort:** Techniek · **duur tijdlijn:** 1700 ms · **wat verandert:** Keuze: wat gebeurt er zonder passende regel

**Uitleg**

De instructie "antwoord alleen uit de context" is een instructie, geen slot. Een model volgt haar bijna altijd. Niet altijd. Bij een vraag die net buiten de context valt, vult het soms aan uit algemene kennis, in dezelfde zelfverzekerde toon.
Een klant vraagt iets waar geen regel over bestaat. Wat doet je ontwerp?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 700 | op vraag, zoeker, venster, model, concept, medewerker |
| 0 | state | `antwoord` | 0 | idle |
| 0 | state | `concept` | 0 | idle |
| 0 | state | `medewerker` | 0 | idle |
| 300 | travel | `vraag-zoeker` | 500 | 1× request |
| 800 | state | `zoeker` | 0 | warn |
| 800 | pulse | `zoeker` | 900 |  |

**Keuze:** Geen regel gevonden. Wat gebeurt er?

- **Hopen dat het model zelf zegt dat het het niet weet** ✗ — Soms doet het dat. Soms vult het aan uit algemene kennis, even stellig als anders. Dat is precies het geval waarin de assistent onzichtbaar fout gaat. *(speelt 6 gebeurtenissen)*
- **De uitzondering inbouwen: geen regel → geen antwoord, maar doorverwijzen** ✓ — Bij nul passende regels stuurt het ontwerp de vraag direct naar een medewerker, zonder dat het model iets formuleert. De klant krijgt "ik geef je vraag door" in plaats van een gok. *(speelt 11 gebeurtenissen)*

**Tekstalternatief:** Een vraag zonder passende regel. De keuze laat zien wat er gebeurt als je hoopt dat het model het zelf zegt, en wat er gebeurt met een ingebouwde uitzondering.

### 9. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 700 ms · **wat verandert:** Kennischeck

**Uitleg**

Een antwoord klopt met de kennisbank, maar gaat over een andere vraag dan de klant stelde. Welke misser is dit?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 700 | op zoeker, venster, model, concept, medewerker |
| 0 | state | `zoeker` | 0 | idle |
| 0 | state | `venster` | 0 | idle |
| 0 | state | `concept` | 0 | idle |
| 0 | state | `medewerker` | 0 | idle |

**Keuze:** Klopt met de kennisbank, maar andere vraag. Welke misser?

- **Mis één: verkeerd opgehaald** ✓ — De zoekstap vond de verkeerde regel. Je ziet het alleen door de bron naast de klantvraag te leggen. *(speelt 2 gebeurtenissen)*
- **Mis twee: verkeerd gecombineerd** ✗ — Dan staat elk onderdeel wel in de kennisbank, maar klopt het geheel niet. Hier klopt het antwoord juist wel met de kennisbank; het gaat alleen over iets anders. *(speelt 2 gebeurtenissen)*
- **Mis drie: verouderde bron** ✗ — Dan is de juiste regel opgehaald maar niet meer waar. Het symptoom daarvan is 'dat is toch veranderd?', niet 'dit gaat over iets anders'. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** De keten staat stil. De keuze toetst welke van de drie missers bij het symptoom hoort.

### 10. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 3350 ms · **wat verandert:** De hele keten in één beeld

**Uitleg**

RAG: ophalen, context geven, antwoorden. Het model leest je kennisbank in plaats van uit zijn hoofd te antwoorden. Drie missers, elk met een eigen symptoom. De bron naast het antwoord is je belangrijkste controlemiddel. En "alleen uit de context" is een instructie, geen garantie: ontwerp de uitzondering zelf.

**Meetwaarden:** Bron bij het antwoord = altijd zichtbaar voor de medewerker · Risico = controleerbaar

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 800 | op klant, vraag, zoeker, kennis, subsidie, venster, model, concept, medewerker, antwoord |
| 0 | state | `zoeker` | 0 | idle |
| 0 | state | `model` | 0 | idle |
| 0 | state | `venster` | 0 | ok |
| 500 | travel | `klant-vraag` | 400 | 1× request |
| 900 | travel | `vraag-zoeker` | 400 | 1× request |
| 1300 | travel | `subsidie-venster` | 400 | 1× request |
| 1300 | travel | `zoeker-venster` | 400 | 1× request |
| 1700 | travel | `venster-model` | 400 | 1× request |
| 2100 | travel | `model-concept` | 400 | 1× response |
| 2500 | travel | `concept-medewerker` | 400 | 1× response |
| 2900 | travel | `medewerker-antwoord` | 450 | 1× ok |
| 3350 | state | `antwoord` | 0 | ok |
| 3350 | state | `medewerker` | 0 | ok |

**Tekstalternatief:** Alles staat in beeld: klant, vraag, ophalen, kennisbank met regels, contextvenster, model, conceptantwoord, medewerker en antwoord. Eén pakketje loopt de hele route en het antwoord wordt groen.

## Bronnen

- [Lewis e.a., Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks (NeurIPS 2020)](https://arxiv.org/abs/2005.11401) — geraadpleegd 2026-11-19. definitie en doel van RAG
- [Anthropic, Context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows) — geraadpleegd 2026-11-20. het venster als werkgeheugen
- [OpenAI, Why language models hallucinate](https://openai.com/index/why-language-models-hallucinate/) — geraadpleegd 2026-11-19. waarom een model liever gokt dan 'weet ik niet' zegt
