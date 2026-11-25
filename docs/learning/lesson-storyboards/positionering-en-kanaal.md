# Storyboard — Positionering en kanaal

Scène `positionering-en-kanaal` · versie 1 · les: ai-marketing/positionering-en-kanaal · AI Marketing · module "AI-marketingstrategie"

Gegenereerd uit `src/content/scenes/positionering-en-kanaal.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Wat positionering is: de ene reden waarom een klant jou kiest en niet de buurman.
- Waarom kanaalkeuze een gevolg is van je doelgroep, niet van wat je leuk vindt.
- Hoe AI je helpt kiezen zonder dat het voor je kiest.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `antwoorden` | Documenten | Vier antwoorden | markt, doelgroep, probleem, aanbod | (-11.2, 11.2) | — |
| `positionering` | Prompt | Positionering | vaste prijs, vaste einddatum | (-4.64, 4.64) | — |
| `concurrent` | Organisatie | Concurrenten | 'vakmanschap en betrouwbaarheid' | (-9.92, -8) | — |
| `klant` | Klant | Doelgroep | huiseigenaar, bang voor losse eindjes | (1.6, -1.6) | — |
| `kanaal` | Website | Hoofdkanaal | eigen website met de zoekvragen | (7.68, -7.68) | — |
| `ondernemer` | Ondernemer | Ondernemer | hakt de knoop door | (-16.32, -1.6) | — |
| `ai` | AI-assistent | AI | opties, concurrent en klant spelen | (-22.72, 4.8) | — |

## Verbindingen

`antwoorden` → `positionering` · `positionering` → `klant` · `concurrent` → `positionering` · `klant` → `kanaal` · `ondernemer` → `ai` · `ondernemer` → `positionering`

## Stappen

### 1. Van vier antwoorden naar twee keuzes

**Soort:** Idee · **duur tijdlijn:** 1088 ms · **wat verandert:** Vier antwoorden, Positionering, Hoofdkanaal, Vier antwoorden → Positionering

**Uitleg**

Markt, doelgroep, probleem en aanbod zeggen voor wie je werkt en wat je oplost. Ze zeggen nog niet waarom die klant jou moet kiezen uit de vijf bedrijven die hetzelfde zeggen. Dat is positionering. En niet waar die klant is op het moment dat het probleem speelt. Dat is kanaal.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `antwoorden` | 560 | van below |
| 90 | enter | `positionering` | 560 | van below |
| 180 | enter | `kanaal` | 560 | van below |
| 0 | focus | `camera` | 900 | op antwoorden, positionering, kanaal |
| 488 | draw | `antwoorden>positionering` | 600 |  |

**Tekstalternatief:** Van vier antwoorden naar twee keuzes. Verschijnt: Vier antwoorden, Positionering, Hoofdkanaal. Vier antwoorden leidt naar Positionering.

### 2. Positionering: een zin met drie delen

**Soort:** Techniek · **duur tijdlijn:** 2180 ms · **wat verandert:** Doelgroep, Positionering · Doelgroep

**Uitleg**

De plek die jij inneemt in het hoofd van je klant ten opzichte van de alternatieven. Geen slogan, maar een keuze: voor wie, wat je anders doet, en waarom dat voor hen beter is. Een goede positionering sluit ook klanten uit. Dat is goed.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `klant` | 560 | van below |
| 0 | focus | `camera` | 900 | op antwoorden, positionering, kanaal, klant |
| 308 | highlight | `positionering` | 260 | aan |
| 308 | draw | `positionering>klant` | 592 |  |
| 1020 | state | `positionering` | 0 | ok |
| 1920 | highlight | `positionering` | 260 | uit |

**Tekstalternatief:** Positionering: een zin met drie delen. Verschijnt: Doelgroep. Positionering hoort bij Doelgroep. Positionering wordt gelukt.

### 3. De concurrententest

**Soort:** Probleem · **duur tijdlijn:** 1028 ms · **wat verandert:** Concurrenten, Concurrenten · Positionering

**Uitleg**

Kan je concurrent dezelfde zin op zijn website zetten zonder te liegen? Dan is het geen positionering. 'Kwaliteit en persoonlijke aandacht' kan iedereen zeggen. 'Wij komen binnen 48 uur langs en sturen de offerte dezelfde dag' kan alleen wie het echt doet.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `concurrent` | 560 | van below |
| 0 | focus | `camera` | 900 | op antwoorden, positionering, kanaal, klant, concurrent |
| 308 | draw | `concurrent>positionering` | 600 |  |
| 1028 | state | `concurrent` | 0 | warn |
| 1028 | state | `positionering` | 0 | warn |

**Tekstalternatief:** De concurrententest. Verschijnt: Concurrenten. Concurrenten hoort bij Positionering. Concurrenten wordt een waarschuwing. Positionering wordt een waarschuwing.

### 4. Kanaal volgt uit de doelgroep

**Soort:** Techniek · **duur tijdlijn:** 900 ms · **wat verandert:** Doelgroep → Hoofdkanaal

**Uitleg**

De vraag is niet 'waar zijn mijn klanten', want die zijn overal. De vraag is: waar zijn ze op het moment dat het probleem opspeelt, en in welke staat? Wie 's avonds op Google zoekt, zoekt een antwoord. Wie een post op LinkedIn ziet, scrolt.
Voor de meeste MKB-bedrijven geldt: één hoofdkanaal waar je echt goed in wordt, één ondersteunend kanaal, en de rest laat je liggen.

> **Het kanaal dat je al hebt.** Tel je bestaande klanten. Hoe zijn die bij je gekomen? Bij de meeste kleine bedrijven is het antwoord 'via via' of 'ze zochten op Google'. Dat is je hoofdkanaal.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op antwoorden, positionering, kanaal, klant, concurrent |
| 120 | draw | `klant>kanaal` | 587 |  |
| 827 | state | `kanaal` | 0 | ok |
| 827 | state | `concurrent` | 0 | idle |
| 827 | state | `positionering` | 0 | ok |
| 827 | state | `concurrent` | 0 | waiting |

**Tekstalternatief:** Kanaal volgt uit de doelgroep. Doelgroep leidt naar Hoofdkanaal. Hoofdkanaal wordt gelukt. Concurrenten wordt rustig. Positionering wordt gelukt.

### 5. AI biedt opties, jij kiest

**Soort:** Techniek · **duur tijdlijn:** 5514 ms · **wat verandert:** Ondernemer, AI, Ondernemer → AI, Ondernemer → Positionering

**Uitleg**

AI kan alternatieven opsommen, de concurrent spelen, de klant spelen en kanalen koppelen aan situaties. Wat AI niet doet: de knoop doorhakken. Vraag je 'wat is de beste positionering voor mij', dan krijg je een antwoord dat voor duizend bedrijven zou kunnen gelden.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `ondernemer` | 560 | van below |
| 90 | enter | `ai` | 560 | van below |
| 0 | focus | `camera` | 900 | op antwoorden, positionering, kanaal, klant, concurrent, ondernemer, ai |
| 398 | highlight | `ondernemer` | 260 | aan |
| 398 | draw | `ondernemer>ai` | 596 |  |
| 994 | travel | `ondernemer>ai` | 1300 | 1× request |
| 2374 | draw | `ondernemer>positionering` | 600 |  |
| 2974 | travel | `ondernemer>positionering` | 1300 | 1× request |
| 4354 | state | `ai` | 0 | ok |
| 4354 | state | `ondernemer` | 0 | ok |
| 5254 | highlight | `ondernemer` | 260 | uit |

**Tekstalternatief:** AI biedt opties, jij kiest. Verschijnt: Ondernemer, AI. Een vraag reist van Ondernemer naar AI. Een vraag reist van Ondernemer naar Positionering. AI wordt gelukt. Ondernemer wordt gelukt.

### 6. Van Dijk: een vaste prijs en een vaste einddatum

**Soort:** Voorbeeld · **duur tijdlijn:** 900 ms · **wat verandert:** Positionering · Doelgroep, Doelgroep → Hoofdkanaal

**Uitleg**

Van Dijk Installatie zei jarenlang 'vakmanschap en betrouwbaarheid', net als de drie concurrenten in Amersfoort. In mails en reviews kwam steeds terug: 'ik wist eindelijk wat ik ging betalen en wanneer het klaar was'. Dat werd de positionering. Hoofdkanaal: de eigen website met pagina's die de zoekvragen beantwoorden. Ondersteunend: een referentiekaart van de monteurs. Geen Instagram.

> **Van Dijk Installatie.** Voor huiseigenaren die een warmtepomp overwegen maar bang zijn voor een losse-eindjes-project, zijn wij het bedrijf met een vaste prijs en een vaste einddatum op papier.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op antwoorden, positionering, kanaal, klant, concurrent, ondernemer, ai |
| 360 | state | `positionering` | 0 | ok |
| 360 | state | `kanaal` | 0 | ok |
| 360 | state | `klant` | 0 | ok |
| 360 | state | `concurrent` | 0 | waiting |

**Tekstalternatief:** Van Dijk: een vaste prijs en een vaste einddatum. Positionering hoort bij Doelgroep. Doelgroep leidt naar Hoofdkanaal. Positionering wordt gelukt. Hoofdkanaal wordt gelukt. Doelgroep wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Een bedrijf zet op zijn website: 'Kwaliteit en persoonlijke aandacht'. Is dat een positionering?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op antwoorden, positionering, kanaal, klant, concurrent, ondernemer, ai |

**Keuze:** Positionering of slogan?

- **Een slogan: elke concurrent kan het zeggen zonder te liegen** ✓ — De test is of een concurrent de zin kan overnemen zonder te liegen. Kan dat, dan is het geen positionering. Wat overblijft na die test, is je echte positionering. *(speelt 3 gebeurtenissen)*
- **Een positionering: het is waar en klanten willen het** ✗ — Waar zijn is niet genoeg. Positionering is een keuze die klanten uitsluit: voor wie, wat je anders doet, waarom dat beter is. Deze zin sluit niemand uit. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Vier antwoorden, Positionering, Hoofdkanaal, Doelgroep, Concurrenten, Ondernemer, AI.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 1680 ms · **wat verandert:** Vier antwoorden → Positionering, Positionering · Doelgroep, Concurrenten · Positionering, Doelgroep → Hoofdkanaal, Ondernemer → AI, Ondernemer → Positionering

**Uitleg**

Positionering is een keuze die klanten uitsluit: voor wie, wat je anders doet, waarom dat beter is. Als een concurrent het ook kan zeggen, is het geen positionering. Kanaal volgt uit de doelgroep: waar is de klant als het probleem speelt? Eén hoofdkanaal, één ondersteunend. AI biedt opties en speelt tegenspeler; jij hakt de knoop door.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op antwoorden, positionering, kanaal, klant, concurrent, ondernemer, ai |
| 120 | travel | `ondernemer>ai` | 1300 | 1× request |
| 380 | travel | `ondernemer>positionering` | 1300 | 1× request |
| 640 | state | `positionering` | 0 | ok |
| 640 | state | `kanaal` | 0 | ok |
| 640 | state | `ondernemer` | 0 | idle |
| 640 | state | `ai` | 0 | idle |
| 640 | state | `klant` | 0 | idle |
| 640 | state | `concurrent` | 0 | idle |

**Tekstalternatief:** Samengevat. Vier antwoorden leidt naar Positionering. Positionering hoort bij Doelgroep. Concurrenten hoort bij Positionering. Doelgroep leidt naar Hoofdkanaal. Een vraag reist van Ondernemer naar AI. Een vraag reist van Ondernemer naar Positionering. Positionering wordt gelukt. Hoofdkanaal wordt gelukt. Ondernemer wordt rustig. AI wordt rustig. Doelgroep wordt rustig. Concurrenten wordt rustig.
