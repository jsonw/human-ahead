# Storyboard — Je strategie op één pagina

Scène `je-strategie-op-een-pagina` · versie 1 · les: ai-marketing/je-strategie-op-een-pagina · AI Marketing · module "AI-marketingstrategie"

Gegenereerd uit `src/content/scenes/je-strategie-op-een-pagina.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Een ingevuld strategiecanvas: markt, doelgroep, probleem, aanbod, positionering, kanaal.
- Jij vult in; AI stelt vragen, bekritiseert en speelt de klant.
- 'Weet ik niet, uitzoeken' is een beter antwoord dan een verzonnen antwoord.
- De test is navertelbaarheid.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `ondernemer` | Ondernemer | Ondernemer | Mira, schrijft elk vak zelf | (-7.36, 0.48) | — |
| `canvas` | Canvas | Strategiecanvas | zes vakken, één pagina | (-3.44, -3.44) | — |
| `assistent` | AI-assistent | Assistent | vragensteller, criticus, klant | (0.48, -7.36) | — |
| `open` | Document | Open vragen | uitzoeken bij klanten | (5.4, 1.48) | — |
| `luisteraar` | Mens | Buitenstaander | kan het navertellen | (1.48, 5.4) | — |

## Verbindingen

`ondernemer` → `canvas` · `canvas` → `assistent` · `ondernemer` → `assistent` · `canvas` → `open` · `ondernemer` → `open` · `canvas` → `luisteraar`

## Stappen

### 1. Eén pagina, zes vakken

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Ondernemer, Strategiecanvas

**Uitleg**

Een strategie die niet op één pagina past, wordt niet gebruikt. Jij schrijft elk vak zelf, eerst. Daarna pas gaat de assistent erbij, en alleen in drie rollen: vragensteller, criticus, klant.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `ondernemer` | 560 | van below |
| 90 | enter | `canvas` | 560 | van below |
| 0 | focus | `camera` | 900 | op ondernemer, canvas |

**Tekstalternatief:** Eén pagina, zes vakken. Verschijnt: Ondernemer, Strategiecanvas.

### 2. Stap 1: vul het canvas zelf in

**Soort:** Techniek · **duur tijdlijn:** 2028 ms · **wat verandert:** Ondernemer → Strategiecanvas

**Uitleg**

Vul alle zes vakken in, in volgorde, maximaal drie zinnen per vak. Twijfel je over een vak, schrijf dan je beste gok op en zet er een vraagteken bij. Lege vakken kan het model niet aanvallen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op ondernemer, canvas |
| 120 | draw | `ondernemer>canvas` | 528 |  |
| 648 | travel | `ondernemer>canvas` | 1300 | 1× request |
| 2028 | state | `canvas` | 0 | busy |

**Tekstalternatief:** Stap 1: vul het canvas zelf in. Een vraag reist van Ondernemer naar Strategiecanvas. Strategiecanvas wordt bezig.

### 3. Stap 2: laat de assistent vragen stellen

**Soort:** Techniek · **duur tijdlijn:** 5006 ms · **wat verandert:** Assistent, Open vragen, Strategiecanvas → Assistent, Ondernemer → Assistent, Strategiecanvas · Open vragen

**Uitleg**

Plak het hele canvas in een nieuw gesprek. Herschrijf niets: per vak twee vragen die je nog niet hebt beantwoord en één aanwijzing waar het te algemeen is. Beantwoord ze in je eigen woorden. Weet je het niet, dan schrijf je 'weet ik niet, uitzoeken bij klanten'.

> **Mira.** Haar eerste doelgroep was 'dertigers die willen groeien'. De canvas-criticus vroeg: 'Groeien waarin, en wat gebeurt er als ze het niet doen?' Uit haar intakegesprekken: dertigers die net leidinggevende zijn geworden en merken dat wat ze goed maakte als specialist, hen nu in de weg zit.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `assistent` | 560 | van below |
| 90 | enter | `open` | 560 | van below |
| 0 | focus | `camera` | 900 | op ondernemer, canvas, assistent, open |
| 398 | draw | `canvas>assistent` | 528 |  |
| 926 | travel | `canvas>assistent` | 1300 | 1× data |
| 2306 | draw | `ondernemer>assistent` | 600 |  |
| 2906 | travel | `ondernemer>assistent` | 1300 | 1× request |
| 4286 | draw | `canvas>open` | 600 |  |
| 5006 | state | `canvas` | 0 | idle |
| 5006 | state | `assistent` | 0 | busy |
| 5006 | state | `open` | 0 | ok |

**Tekstalternatief:** Stap 2: laat de assistent vragen stellen. Verschijnt: Assistent, Open vragen. Een pakketje data reist van Strategiecanvas naar Assistent. Een vraag reist van Ondernemer naar Assistent. Strategiecanvas hoort bij Open vragen. Strategiecanvas wordt rustig. Assistent wordt bezig. Open vragen wordt gelukt.

### 4. Stap 3: laat de assistent je klant spelen

**Soort:** Techniek · **duur tijdlijn:** 3480 ms · **wat verandert:** Ondernemer → Assistent, Ondernemer → Open vragen

**Uitleg**

Geef het model alleen je doelgroepomschrijving en lees je positioneringszin voor: 'Wat betekent dit voor jou? Geloof je het?' Een model dat je klant speelt, speelt de gemiddelde klant uit zijn trainingsdata. Een goede test op begrijpelijkheid; geen klantonderzoek.

> **Let op bij het rollenspel.** Als het 'klantbezwaar' je verrast, noteer het als hypothese die je in module 2 toetst aan echte klanten.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op ondernemer, canvas, assistent, open |
| 120 | travel | `ondernemer>assistent` | 1300 | 1× request |
| 1500 | draw | `ondernemer>open` | 600 |  |
| 2100 | travel | `ondernemer>open` | 1300 | 1× request |
| 3480 | state | `assistent` | 0 | warn |
| 3480 | state | `open` | 0 | ok |

**Tekstalternatief:** Stap 3: laat de assistent je klant spelen. Een vraag reist van Ondernemer naar Assistent. Een vraag reist van Ondernemer naar Open vragen. Assistent wordt een waarschuwing. Open vragen wordt gelukt.

### 5. Stap 4: herschrijf, zelf

**Soort:** Techniek · **duur tijdlijn:** 1500 ms · **wat verandert:** Ondernemer → Strategiecanvas

**Uitleg**

Elke zin die je aanpast, schrijf je zelf. Twee tests per vak: zou een klant dit zo zeggen, of klinkt het als een brochure? Kan een concurrent dit ook beweren? Als het canvas naar twee pagina's groeit, heb je geen strategie maar een notitie.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op ondernemer, canvas, assistent, open |
| 120 | travel | `ondernemer>canvas` | 1300 | 1× request |
| 1500 | state | `canvas` | 0 | ok |
| 1500 | state | `assistent` | 0 | idle |
| 1500 | state | `assistent` | 0 | waiting |

**Tekstalternatief:** Stap 4: herschrijf, zelf. Een vraag reist van Ondernemer naar Strategiecanvas. Strategiecanvas wordt gelukt. Assistent wordt rustig.

### 6. Stap 5: lees het aan iemand voor

**Soort:** Techniek · **duur tijdlijn:** 3448 ms · **wat verandert:** Buitenstaander, Strategiecanvas → Buitenstaander

**Uitleg**

Lees het canvas hardop aan iemand die je bedrijf niet van binnen kent. Vraag: 'Wie is mijn klant en waarom koopt die bij mij?' Kan die persoon het navertellen, dan ben je klaar. Zo niet, dan weet je welk vak nog niet werkt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `luisteraar` | 560 | van below |
| 0 | focus | `camera` | 900 | op ondernemer, canvas, assistent, open, luisteraar |
| 308 | highlight | `luisteraar` | 260 | aan |
| 308 | draw | `canvas>luisteraar` | 600 |  |
| 908 | travel | `canvas>luisteraar` | 1300 | 1× request |
| 2288 | state | `luisteraar` | 0 | ok |
| 3188 | highlight | `luisteraar` | 260 | uit |

**Tekstalternatief:** Stap 5: lees het aan iemand voor. Verschijnt: Buitenstaander. Een vraag reist van Strategiecanvas naar Buitenstaander. Buitenstaander wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je weet niet wat je in het vak 'kanaal' moet zetten. Wat doe je?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op ondernemer, canvas, assistent, open, luisteraar |

**Keuze:** Een vak dat je niet weet

- **Beste gok met een vraagteken, of 'weet ik niet, uitzoeken bij klanten'** ✓ — Dat is een eerlijker canvas dan een vol canvas. Een gemarkeerde aanname toets je in module 2 aan echte klanten. *(speelt 5 gebeurtenissen)*
- **De assistent het vak laten invullen** ✗ — Als je een vak door het model laat invullen omdat je het zelf niet weet, is dat het signaal dat je informatie mist. Je verzint geen antwoord. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Ondernemer, Strategiecanvas, Assistent, Open vragen, Buitenstaander.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2460 ms · **wat verandert:** Ondernemer → Strategiecanvas, Strategiecanvas → Assistent, Ondernemer → Assistent, Strategiecanvas · Open vragen, Ondernemer → Open vragen, Strategiecanvas → Buitenstaander

**Uitleg**

Een strategie die niet op één pagina past, wordt niet gebruikt. Jij vult in; AI stelt vragen, bekritiseert en speelt de klant. Nooit andersom. 'Weet ik niet, uitzoeken' is een beter antwoord dan een verzonnen antwoord. De test is navertelbaarheid: kan iemand van buiten zeggen wie je klant is en waarom die bij jou koopt?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op ondernemer, canvas, assistent, open, luisteraar |
| 120 | travel | `ondernemer>canvas` | 1300 | 1× request |
| 380 | travel | `canvas>assistent` | 1300 | 1× request |
| 640 | travel | `ondernemer>assistent` | 1300 | 1× request |
| 900 | travel | `ondernemer>open` | 1300 | 1× request |
| 1160 | travel | `canvas>luisteraar` | 1300 | 1× request |
| 1420 | state | `canvas` | 0 | ok |
| 1420 | state | `luisteraar` | 0 | ok |
| 1420 | state | `assistent` | 0 | idle |

**Tekstalternatief:** Samengevat. Een vraag reist van Ondernemer naar Strategiecanvas. Een vraag reist van Strategiecanvas naar Assistent. Een vraag reist van Ondernemer naar Assistent. Strategiecanvas hoort bij Open vragen. Een vraag reist van Ondernemer naar Open vragen. Een vraag reist van Strategiecanvas naar Buitenstaander. Strategiecanvas wordt gelukt. Buitenstaander wordt gelukt. Assistent wordt rustig.
