# Storyboard — Search-first AI-producten

Scène `search-first-ai-producten` · versie 1 · les: ai-voor-ondernemers/search-first-ai-producten · AI voor ondernemers · module "De belangrijkste modellen"

Gegenereerd uit `src/content/scenes/search-first-ai-producten.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Hoe een search-first product werkt: eerst zoeken, dan antwoorden, met bronnen.
- Wanneer je als gebruiker voor zo'n product kiest en wat je er altijd bij doet.
- Wat het voor je vindbaarheid betekent dat klanten een antwoord krijgen in plaats van tien links.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `ondernemer` | Ondernemer | Ondernemer | Van Dijk: subsidieregeling | (-5.62, 5.63) | — |
| `zoeken` | Ophalen | Zoeken | zoekopdrachten op het web | (-1.87, 1.88) | — |
| `bronnen` | Documenten | Gekozen bronnen | drie officieel, één oude blog | (1.88, -1.87) | — |
| `antwoord` | Samenvatting | Antwoord met citaties | dezelfde zelfverzekerde toon | (5.63, -5.62) | — |
| `officieel` | Document | Officiële bron | zelf geopend en gelezen | (5.13, 8.88) | — |
| `concurrent` | Website | Pagina concurrent | beantwoordt precies die vraag | (-5.12, -8.87) | — |
| `website` | Website | Jouw website | niet genoemd | (-8.87, -5.12) | — |

## Verbindingen

`ondernemer` → `zoeken` · `zoeken` → `bronnen` · `bronnen` → `antwoord` · `antwoord` → `officieel` · `officieel` → `ondernemer` · `concurrent` → `bronnen`

## Stappen

### 1. Eerst zoeken, dan antwoorden

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Ondernemer, Zoeken, Gekozen bronnen, Antwoord met citaties

**Uitleg**

Een taalmodel voorspelt en zoekt niet op. Search-first producten laten het model eerst zoeken en daarna antwoorden op basis van wat het vond. Perplexity, Google AI Overviews en ChatGPT Search werken zo; ook Gemini en Copilot kunnen zoeken. Het principe is overal hetzelfde.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `ondernemer` | 560 | van below |
| 90 | enter | `zoeken` | 560 | van below |
| 180 | enter | `bronnen` | 560 | van below |
| 270 | enter | `antwoord` | 560 | van below |
| 0 | focus | `camera` | 900 | op ondernemer, zoeken, bronnen, antwoord |

**Tekstalternatief:** Eerst zoeken, dan antwoorden. Verschijnt: Ondernemer, Zoeken, Gekozen bronnen, Antwoord met citaties.

### 2. De derde stap bepaalt alles

**Soort:** Techniek · **duur tijdlijn:** 7076 ms · **wat verandert:** Ondernemer → Zoeken, Zoeken → Gekozen bronnen, Gekozen bronnen → Antwoord met citaties

**Uitleg**

Jouw vraag in gewone taal wordt een reeks zoekopdrachten op het web. Het product leest een handvol pagina's en schrijft een samenvatting met verwijzingen. De derde stap bepaalt alles: welke pagina's het model te lezen krijgt, bepaalt wat het antwoordt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op ondernemer, zoeken, bronnen, antwoord |
| 120 | highlight | `bronnen` | 260 | aan |
| 120 | draw | `ondernemer>zoeken` | 552 |  |
| 672 | travel | `ondernemer>zoeken` | 1300 | 1× request |
| 2052 | draw | `zoeken>bronnen` | 552 |  |
| 2604 | travel | `zoeken>bronnen` | 1300 | 1× request |
| 3984 | draw | `bronnen>antwoord` | 552 |  |
| 4536 | travel | `bronnen>antwoord` | 1300 | 1× data |
| 5916 | state | `antwoord` | 0 | ok |
| 6816 | highlight | `bronnen` | 260 | uit |

**Tekstalternatief:** De derde stap bepaalt alles. Een vraag reist van Ondernemer naar Zoeken. Een vraag reist van Zoeken naar Gekozen bronnen. Een pakketje data reist van Gekozen bronnen naar Antwoord met citaties. Antwoord met citaties wordt gelukt.

### 3. Wat het wel en niet oplost

**Soort:** Probleem · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Wat dit wel oplost: het model hoeft geen telefoonnummer of regeling meer te verzinnen; het kan er een opzoeken. Wat dit niet oplost: het antwoord blijft een samenvatting.
Als de gekozen bronnen fout, verouderd of commercieel gekleurd zijn, is de samenvatting dat ook, in dezelfde zelfverzekerde toon. En samenvatten is zelf een stap waarin nuance verloren gaat.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op ondernemer, zoeken, bronnen, antwoord |
| 120 | state | `bronnen` | 0 | warn |
| 120 | state | `antwoord` | 0 | warn |

**Tekstalternatief:** Wat het wel en niet oplost. Gekozen bronnen wordt een waarschuwing. Antwoord met citaties wordt een waarschuwing.

### 4. Goed startpunt, slecht eindpunt

**Soort:** Techniek · **duur tijdlijn:** 3008 ms · **wat verandert:** Officiële bron, Antwoord met citaties → Officiële bron, Officiële bron → Ondernemer

**Uitleg**

Feitvraag met een antwoord dat ergens vastligt of actueel is? Search-first. Vormvraag, zoals herschrijven of structureren? Gewone assistent; zoeken voegt alleen ruis toe.
Altijd bij een search-first antwoord: bekijk wélke bronnen zijn gebruikt. Een overheidspagina, een vakblad en een leveranciersblog wegen niet hetzelfde. Open minstens de bron achter het onderdeel dat voor jou het meest telt.

> **De regel die blijft.** Een search-first antwoord is een goed startpunt voor een feitvraag en een slecht eindpunt. Bij alles wat ertoe doet (geld, recht, gezondheid, een klant) klik je door en lees je de bron zelf.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `officieel` | 560 | van below |
| 0 | focus | `camera` | 900 | op ondernemer, zoeken, bronnen, antwoord, officieel |
| 308 | draw | `antwoord>officieel` | 600 |  |
| 1028 | draw | `officieel>ondernemer` | 600 |  |
| 1628 | travel | `officieel>ondernemer` | 1300 | 1× data |
| 3008 | state | `officieel` | 0 | ok |

**Tekstalternatief:** Goed startpunt, slecht eindpunt. Verschijnt: Officiële bron. Antwoord met citaties leidt naar Officiële bron. Een pakketje data reist van Officiële bron naar Ondernemer. Officiële bron wordt gelukt.

### 5. Van Dijk zoekt een subsidieregeling

**Soort:** Voorbeeld · **duur tijdlijn:** 5760 ms · **wat verandert:** Ondernemer → Zoeken, Zoeken → Gekozen bronnen, Gekozen bronnen → Antwoord met citaties, Antwoord met citaties → Officiële bron, Officiële bron → Ondernemer

**Uitleg**

De eigenaar van Van Dijk Installatie vraagt naar de voorwaarden van een subsidieregeling op warmtepompen. Hij krijgt een helder overzicht met vier bronnen: drie pagina's van de uitvoerende instantie en één blog van een fabrikant van twee jaar oud. Het antwoord combineert ze zonder onderscheid.
Hij opent de officiële bron, controleert de twee bedragen en ontdekt dat één bedrag uit de oude blog kwam. Vijf minuten.

> **Met en zonder search-first.** Zonder search-first had hij de bron zelf moeten vinden; met search-first had hij hem bijna niet gelezen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op ondernemer, zoeken, bronnen, antwoord, officieel |
| 120 | travel | `ondernemer>zoeken` | 1300 | 1× request |
| 1500 | travel | `zoeken>bronnen` | 1300 | 1× request |
| 2880 | travel | `bronnen>antwoord` | 1300 | 1× data |
| 4380 | travel | `officieel>ondernemer` | 1300 | 1× data |
| 5760 | state | `antwoord` | 0 | warn |
| 5760 | state | `officieel` | 0 | ok |
| 5760 | state | `ondernemer` | 0 | ok |

**Tekstalternatief:** Van Dijk zoekt een subsidieregeling. Een vraag reist van Ondernemer naar Zoeken. Een vraag reist van Zoeken naar Gekozen bronnen. Een pakketje data reist van Gekozen bronnen naar Antwoord met citaties. Antwoord met citaties leidt naar Officiële bron. Een pakketje data reist van Officiële bron naar Ondernemer. Antwoord met citaties wordt een waarschuwing. Officiële bron wordt gelukt. Ondernemer wordt gelukt.

### 6. Genoemd worden, of niet bestaan

**Soort:** Probleem · **duur tijdlijn:** 2378 ms · **wat verandert:** Jouw website, Pagina concurrent, Pagina concurrent → Gekozen bronnen

**Uitleg**

Wie vroeger 'warmtepomp Amersfoort' zocht, kreeg tien links en koos. Wie nu dezelfde vraag aan een search-first product stelt, krijgt een antwoord met drie bronnen. Sta je daar niet tussen, dan besta je voor die klant op dat moment niet.
Van Dijk stelt de vraag die een klant zou stellen. Zijn bedrijf wordt niet genoemd. Twee concurrenten wel, beide met een pagina die precies die vraag beantwoordt.

> **Zeker, plausibel, hypothese.** Zeker: search-first producten baseren zich op bestaande webpagina's. Plausibel: gestructureerde, goed leesbare pagina's met echte antwoorden maken het makkelijker om geciteerd te worden. Hypothese: elke bewering van het type 'doe X en ChatGPT noemt je bedrijf'.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `website` | 560 | van below |
| 90 | enter | `concurrent` | 560 | van below |
| 0 | focus | `camera` | 900 | op ondernemer, zoeken, bronnen, antwoord, officieel, website, concurrent |
| 398 | draw | `concurrent>bronnen` | 600 |  |
| 998 | travel | `concurrent>bronnen` | 1300 | 1× data |
| 2378 | state | `concurrent` | 0 | ok |
| 2378 | state | `website` | 0 | warn |
| 2378 | state | `bronnen` | 0 | idle |
| 2378 | state | `antwoord` | 0 | idle |
| 2378 | state | `officieel` | 0 | waiting |

**Tekstalternatief:** Genoemd worden, of niet bestaan. Verschijnt: Jouw website, Pagina concurrent. Een pakketje data reist van Pagina concurrent naar Gekozen bronnen. Pagina concurrent wordt gelukt. Jouw website wordt een waarschuwing. Gekozen bronnen wordt rustig. Antwoord met citaties wordt rustig.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je wilt een klantmail herschrijven. Zet je de zoekfunctie aan?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op ondernemer, zoeken, bronnen, antwoord, officieel, website, concurrent |

**Keuze:** Een vormvraag. Zoeken of niet?

- **Nee: een vormvraag heeft geen bronnen nodig** ✓ — Herschrijven is een vormvraag. Daar kies je een gewone assistent; zoeken voegt alleen ruis toe. *(speelt 5 gebeurtenissen)*
- **Ja: met bronnen is elk antwoord beter** ✗ — Search-first helpt bij een feitvraag met een antwoord dat ergens vastligt of actueel is. Bij herschrijven voegt zoeken alleen ruis toe. *(speelt 5 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Ondernemer, Zoeken, Gekozen bronnen, Antwoord met citaties, Officiële bron, Jouw website, Pagina concurrent.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2460 ms · **wat verandert:** Ondernemer → Zoeken, Zoeken → Gekozen bronnen, Gekozen bronnen → Antwoord met citaties, Antwoord met citaties → Officiële bron, Officiële bron → Ondernemer, Pagina concurrent → Gekozen bronnen

**Uitleg**

Search-first producten zoeken eerst en antwoorden dan met bronverwijzingen: Perplexity, AI Overviews, ChatGPT Search, en de zoekfuncties in Gemini en Copilot. Goed startpunt voor feitvragen, slecht eindpunt: open de bron achter wat ertoe doet. Klanten krijgen steeds vaker een antwoord in plaats van tien links; sta je niet tussen de bronnen, dan besta je op dat moment niet. Wat zeker is: duidelijke, feitelijke, actuele pagina's kunnen worden opgepikt. Alles daarboven is plausibel of hypothese.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op ondernemer, zoeken, bronnen, antwoord, officieel, website, concurrent |
| 120 | travel | `ondernemer>zoeken` | 1300 | 1× request |
| 380 | travel | `zoeken>bronnen` | 1300 | 1× request |
| 640 | travel | `bronnen>antwoord` | 1300 | 1× request |
| 900 | travel | `officieel>ondernemer` | 1300 | 1× request |
| 1160 | travel | `concurrent>bronnen` | 1300 | 1× request |
| 1420 | state | `ondernemer` | 0 | ok |
| 1420 | state | `bronnen` | 0 | idle |
| 1420 | state | `antwoord` | 0 | idle |
| 1420 | state | `officieel` | 0 | ok |
| 1420 | state | `concurrent` | 0 | ok |
| 1420 | state | `website` | 0 | warn |

**Tekstalternatief:** Samengevat. Een vraag reist van Ondernemer naar Zoeken. Een vraag reist van Zoeken naar Gekozen bronnen. Een vraag reist van Gekozen bronnen naar Antwoord met citaties. Antwoord met citaties leidt naar Officiële bron. Een vraag reist van Officiële bron naar Ondernemer. Een vraag reist van Pagina concurrent naar Gekozen bronnen. Ondernemer wordt gelukt. Gekozen bronnen wordt rustig. Antwoord met citaties wordt rustig. Officiële bron wordt gelukt. Pagina concurrent wordt gelukt. Jouw website wordt een waarschuwing.
