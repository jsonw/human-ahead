# Storyboard — Je stem vastleggen

Scène `je-stem-vastleggen` · versie 1 · les: ai-marketing/je-stem-vastleggen · AI Marketing · module "Positionering en boodschap"

Gegenereerd uit `src/content/scenes/je-stem-vastleggen.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Een stemprofiel: vijf eigen teksten plus controleerbare regels over woorden, ritme, aanspreekvorm, begin en einde.
- De voorbeeldteksten doen het meeste werk; de don'ts doen de rest.
- Test met een echte tekst en vertaal elke correctie naar een regel.
- Verbeter het profiel, niet de tekst.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `ondernemer` | Ondernemer | Ondernemer | Van Dijk: 'wij zijn monteurs' | (-7, -3) | — |
| `teksten` | Documenten | Vijf teksten | vijf mails van de eigenaar | (-4, 4) | — |
| `analyse` | AI-assistent | Stemanalyse | beschrijft, schrijft niet | (0, 0) | — |
| `donts` | Grens | Don'ts | minstens tien, controleerbaar | (7, 3) | — |
| `profiel` | Document | Stemprofiel | één pagina, datum en versie | (3, 7) | — |
| `test` | Antwoord | Testtekst | 'uw comfort staat voorop' | (4, -4) | — |

## Verbindingen

`ondernemer` → `teksten` · `teksten` → `analyse` · `analyse` → `ondernemer` · `ondernemer` → `donts` · `teksten` → `profiel` · `donts` → `profiel` · `profiel` → `analyse` · `analyse` → `test` · `test` → `donts`

## Stappen

### 1. Inhoud heb je; nu hoe het klinkt

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Ondernemer, Stemprofiel

**Uitleg**

Alles wat je tot nu toe bouwde, is inhoud. Zonder stem schrijft een model je boodschap in de stem van het gemiddelde, en herkent niemand je. Een uur werk, daarna gebruik je het profiel in elke prompt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `ondernemer` | 560 | van below |
| 90 | enter | `profiel` | 560 | van below |
| 0 | focus | `camera` | 900 | op ondernemer, profiel |

**Tekstalternatief:** Inhoud heb je; nu hoe het klinkt. Verschijnt: Ondernemer, Stemprofiel.

### 2. Stap 1: vijf teksten waarvan je denkt: zo klink ik

**Soort:** Techniek · **duur tijdlijn:** 2288 ms · **wat verandert:** Vijf teksten, Ondernemer → Vijf teksten

**Uitleg**

Mails aan klanten, een offertebegeleiding, een nieuwsbrief, een post. Criterium is niet welke het beste scoorden, maar welke jij herleest en denkt 'ja, dat ben ik'. Hoe diverser de vorm, hoe beter. Niets dat zo klinkt? Schrijf nu één mail van tien zinnen, zonder hulp.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `teksten` | 560 | van below |
| 0 | focus | `camera` | 900 | op ondernemer, profiel, teksten |
| 308 | draw | `ondernemer>teksten` | 600 |  |
| 908 | travel | `ondernemer>teksten` | 1300 | 1× request |
| 2288 | state | `teksten` | 0 | ok |

**Tekstalternatief:** Stap 1: vijf teksten waarvan je denkt: zo klink ik. Verschijnt: Vijf teksten. Een vraag reist van Ondernemer naar Vijf teksten. Vijf teksten wordt gelukt.

### 3. Stap 2: laat een model het patroon beschrijven

**Soort:** Techniek · **duur tijdlijn:** 4264 ms · **wat verandert:** Stemanalyse, Vijf teksten → Stemanalyse, Stemanalyse → Ondernemer

**Uitleg**

Zinslengte, aanspreekvorm, typische woorden, hoe je begint en eindigt, wat je nooit doet. Lees het kritisch: het model beschrijft wat het ziet, en soms zat iets toevallig in deze vijf. Streep weg wat niet klopt, vul aan wat ontbreekt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `analyse` | 560 | van below |
| 0 | focus | `camera` | 900 | op ondernemer, profiel, teksten, analyse |
| 308 | draw | `teksten>analyse` | 596 |  |
| 904 | travel | `teksten>analyse` | 1300 | 1× data |
| 2284 | draw | `analyse>ondernemer` | 600 |  |
| 2884 | travel | `analyse>ondernemer` | 1300 | 1× response |
| 4264 | state | `analyse` | 0 | busy |
| 4264 | state | `ondernemer` | 0 | busy |

**Tekstalternatief:** Stap 2: laat een model het patroon beschrijven. Verschijnt: Stemanalyse. Een pakketje data reist van Vijf teksten naar Stemanalyse. Een antwoord reist van Stemanalyse naar Ondernemer. Stemanalyse wordt bezig. Ondernemer wordt bezig.

### 4. Stap 3: schrijf de don'ts

**Soort:** Techniek · **duur tijdlijn:** 2288 ms · **wat verandert:** Don'ts, Ondernemer → Don'ts

**Uitleg**

Dit deel kan het model niet voor je doen. Begin met bekende AI-patronen: aanloopzinnen, drieslagen overal, woorden als naadloos en cruciaal, uitroeptekens. Voeg je eigen allergieën toe: alles wat je twee keer uit een AI-tekst hebt weggehaald, wordt een don't.

> **Een do moet je kunnen controleren.** 'Professioneel maar toegankelijk' is geen do. 'Begin met de conclusie, niet met een aanloop' wel. Als je niet kunt aanwijzen of een zin de regel volgt, is het geen regel.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `donts` | 560 | van below |
| 0 | focus | `camera` | 900 | op ondernemer, profiel, teksten, analyse, donts |
| 308 | draw | `ondernemer>donts` | 600 |  |
| 908 | travel | `ondernemer>donts` | 1300 | 1× request |
| 2288 | state | `analyse` | 0 | idle |
| 2288 | state | `ondernemer` | 0 | idle |
| 2288 | state | `donts` | 0 | ok |

**Tekstalternatief:** Stap 3: schrijf de don'ts. Verschijnt: Don'ts. Een vraag reist van Ondernemer naar Don'ts. Stemanalyse wordt rustig. Ondernemer wordt rustig. Don'ts wordt gelukt.

### 5. Stap 4: zet het profiel in elkaar

**Soort:** Techniek · **duur tijdlijn:** 2716 ms · **wat verandert:** Vijf teksten · Stemprofiel, Don'ts · Stemprofiel

**Uitleg**

Eén pagina, in deze volgorde: wie spreekt en voor wie; aanspreekvorm; ritme; woorden die van jou zijn; woorden die je nooit gebruikt; hoe je begint; hoe je eindigt; structuurregels. Daaronder als bijlage de vijf teksten. Bovenaan een datum en een versienummer.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op ondernemer, profiel, teksten, analyse, donts |
| 120 | highlight | `profiel` | 260 | aan |
| 120 | draw | `teksten>profiel` | 600 |  |
| 840 | draw | `donts>profiel` | 596 |  |
| 1556 | state | `profiel` | 0 | ok |
| 2456 | highlight | `profiel` | 260 | uit |

**Tekstalternatief:** Stap 4: zet het profiel in elkaar. Vijf teksten hoort bij Stemprofiel. Don'ts hoort bij Stemprofiel. Stemprofiel wordt gelukt.

### 6. Stap 5: test het

**Soort:** Voorbeeld · **duur tijdlijn:** 4984 ms · **wat verandert:** Testtekst, Stemprofiel → Stemanalyse, Stemanalyse → Testtekst, Testtekst → Don'ts

**Uitleg**

Plak het profiel en je boodschaphiërarchie in een nieuw gesprek en vraag om een korte tekst. Lees als redacteur en markeer elke zin die niet van jou is. Vraag je af welke regel ontbrak, voeg die toe, en draai de test opnieuw. Twee of drie rondes zijn normaal.

> **Van Dijk.** 'Korte zinnen. Zeg wat iets kost en wat het oplevert. Geen duurzame toekomst, wel lagere energierekening.' De eerste test leverde 'uw comfort staat bij ons voorop' op. Weggehaald, en er kwam een regel bij: geen zinnen over wat bij ons vooropstaat; zeg wat we doen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `test` | 560 | van below |
| 0 | focus | `camera` | 900 | op ondernemer, profiel, teksten, analyse, donts, test |
| 308 | draw | `profiel>analyse` | 600 |  |
| 908 | travel | `profiel>analyse` | 1300 | 1× data |
| 2288 | draw | `analyse>test` | 596 |  |
| 2884 | travel | `analyse>test` | 1300 | 1× response |
| 4264 | draw | `test>donts` | 600 |  |
| 4984 | state | `test` | 0 | warn |
| 4984 | state | `donts` | 0 | ok |

**Tekstalternatief:** Stap 5: test het. Verschijnt: Testtekst. Een pakketje data reist van Stemprofiel naar Stemanalyse. Een antwoord reist van Stemanalyse naar Testtekst. Testtekst leidt naar Don'ts. Testtekst wordt een waarschuwing. Don'ts wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

De testtekst opent met 'uw comfort staat bij ons voorop'. Dat ben jij niet. Wat doe je?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op ondernemer, profiel, teksten, analyse, donts, test |

**Keuze:** Een zin die niet van jou is

- **Een regel aan het profiel toevoegen en de test opnieuw draaien** ✓ — Elke markering is informatie over een regel die ontbrak. Verbeter het profiel, niet de losse tekst; na een maand corrigeer je bijna niets meer. *(speelt 3 gebeurtenissen)*
- **De zin zelf herschrijven en doorgaan** ✗ — Dan maakt het model dezelfde fout in de volgende tekst. Als je voor de derde keer dezelfde correctie maakt, hoort die correctie in het profiel. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Ondernemer, Stemprofiel, Vijf teksten, Stemanalyse, Don'ts, Testtekst.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2720 ms · **wat verandert:** Ondernemer → Vijf teksten, Vijf teksten → Stemanalyse, Stemanalyse → Ondernemer, Ondernemer → Don'ts, Vijf teksten · Stemprofiel, Don'ts · Stemprofiel, Stemprofiel → Stemanalyse, Stemanalyse → Testtekst, Testtekst → Don'ts

**Uitleg**

Een stemprofiel is een document: vijf eigen teksten plus controleerbare regels over woorden, ritme, aanspreekvorm, begin en einde. De voorbeeldteksten doen het meeste werk; de don'ts doen de rest. Test met een echte tekst en vertaal elke correctie naar een regel. Verbeter het profiel, niet de tekst.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op ondernemer, profiel, teksten, analyse, donts, test |
| 120 | travel | `ondernemer>teksten` | 1300 | 1× request |
| 380 | travel | `teksten>analyse` | 1300 | 1× request |
| 640 | travel | `analyse>ondernemer` | 1300 | 1× request |
| 900 | travel | `ondernemer>donts` | 1300 | 1× request |
| 1160 | travel | `profiel>analyse` | 1300 | 1× request |
| 1420 | travel | `analyse>test` | 1300 | 1× request |
| 1680 | state | `teksten` | 0 | ok |
| 1680 | state | `donts` | 0 | ok |
| 1680 | state | `profiel` | 0 | ok |
| 1680 | state | `test` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Ondernemer naar Vijf teksten. Een vraag reist van Vijf teksten naar Stemanalyse. Een vraag reist van Stemanalyse naar Ondernemer. Een vraag reist van Ondernemer naar Don'ts. Vijf teksten hoort bij Stemprofiel. Don'ts hoort bij Stemprofiel. Een vraag reist van Stemprofiel naar Stemanalyse. Een vraag reist van Stemanalyse naar Testtekst. Testtekst leidt naar Don'ts. Vijf teksten wordt gelukt. Don'ts wordt gelukt. Stemprofiel wordt gelukt. Testtekst wordt gelukt.
