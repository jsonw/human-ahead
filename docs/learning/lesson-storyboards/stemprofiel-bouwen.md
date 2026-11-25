# Storyboard — Een stemprofiel bouwen uit je eigen teksten

Scène `stemprofiel-bouwen` · versie 1 · les: ai-content/een-stemprofiel-bouwen-uit-je-eigen-teksten · AI Content Engine · module "Merkstemsysteem"

Gegenereerd uit `src/content/scenes/stemprofiel-bouwen.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Hoe je uit vijf eigen teksten een stemprofiel haalt dat een model kan volgen.
- Welke onderdelen erin moeten en welke je kunt weglaten.
- Waarom de voorbeeldteksten het meeste werk doen en de regels de rest.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `sam` | Ondernemer | Sam | Studio Noord | (-7.92, 7.92) | zichtbaar |
| `t1` | Document | Mail | na eerste gesprek | (-3.96, 14.52) | — |
| `t2` | Document | Offerte | inleiding | (-1.32, 11.88) | — |
| `t3` | Document | Post | LinkedIn | (1.32, 9.24) | — |
| `t4` | Document | Website | over ons | (3.96, 6.6) | — |
| `t5` | Document | Nieuwsbrief | intro | (6.6, 3.96) | — |
| `model` | Taalmodel | Model | benoemt patronen | (0, 0) | — |
| `analyse` | Document | Analyse | observaties + voorbeelden | (3.96, -3.96) | — |
| `correctie` | Document | Correctiedocument | uit module 2 | (-9.24, -1.32) | — |
| `profiel` | Document | Stemprofiel v1 | negen delen | (7.92, -7.92) | — |
| `project` | Geheugen | Project | vaste context | (13.2, -2.64) | — |
| `test` | Antwoord | Testpost | 120 woorden | (10.56, 2.64) | — |

## Verbindingen

`t1` → `model` · `t2` → `model` · `t3` → `model` · `t4` → `model` · `t5` → `model` · `model` → `analyse` · `sam` → `analyse` · `correctie` → `analyse` · `analyse` → `profiel` · `profiel` → `project` · `project` → `test`

## Stappen

### 1. Stap 1 · Vijf teksten kiezen

**Soort:** Techniek · **duur tijdlijn:** 1900 ms · **wat verandert:** Vijf teksten

**Uitleg**

Uit verschillende vormen: een mail aan een klant, de inleiding van een offerte, een LinkedIn-post, de over-ons-tekst, een nieuwsbriefintro. Het criterium is niet "beste tekst". Het is: bij welke tekst denkt Sam "zo klink ik". Vijf is genoeg; meer geeft ruis, minder dan vier is toeval.

**Meetwaarden:** Teksten = 5, uit vijf vormen

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `t1` | 420 | van below |
| 140 | enter | `t2` | 420 | van below |
| 280 | enter | `t3` | 420 | van below |
| 420 | enter | `t4` | 420 | van below |
| 560 | enter | `t5` | 420 | van below |
| 0 | focus | `camera` | 700 | op sam, t1, t2, t3, t4, t5 |
| 900 | highlight | `sam` | 300 | aan |
| 1600 | highlight | `sam` | 300 | uit |

**Tekstalternatief:** Sam staat links. Vijf documenten verschijnen na elkaar in een rij: mail, offerte, post, website, nieuwsbrief.

### 2. Stap 2 · De analyse laten maken

**Soort:** Techniek · **duur tijdlijn:** 3600 ms · **wat verandert:** Model, Analyse

**Uitleg**

De vijf teksten gaan in één gesprek, elk met een label. De opdracht: beschrijf aanspreekvorm, zinslengte, hoe teksten beginnen en eindigen, terugkerende woorden, structuurgewoontes, en wat er opvallend níet in staat. Alleen observaties met een letterlijk voorbeeld; geen typeringen als 'professioneel maar toegankelijk'.

**Meetwaarden:** Profiel = analyse, nog ongecontroleerd

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `model` | 480 | van below |
| 0 | focus | `camera` | 700 | op t1, t3, t5, model, analyse |
| 400 | draw | `t1-model` | 350 |  |
| 480 | draw | `t2-model` | 350 |  |
| 560 | draw | `t3-model` | 350 |  |
| 640 | draw | `t4-model` | 350 |  |
| 720 | draw | `t5-model` | 350 |  |
| 1000 | travel | `t1-model` | 600 | 1× request |
| 1120 | travel | `t2-model` | 600 | 1× request |
| 1240 | travel | `t3-model` | 600 | 1× request |
| 1360 | travel | `t4-model` | 600 | 1× request |
| 1480 | travel | `t5-model` | 600 | 1× request |
| 2100 | state | `model` | 0 | busy |
| 2100 | pulse | `model` | 900 |  |
| 2800 | enter | `analyse` | 450 | van below |
| 2800 | draw | `model-analyse` | 350 |  |
| 3150 | travel | `model-analyse` | 450 | 1× response |
| 3150 | state | `model` | 0 | idle |
| 3600 | state | `analyse` | 0 | waiting |

**Tekstalternatief:** Een model verschijnt boven de teksten. Vijf pakketjes reizen van de teksten naar het model, dat werkt en een analysedocument oplevert.

### 3. Stap 3 · De analyse controleren en aanscherpen

**Soort:** Voorbeeld · **duur tijdlijn:** 2050 ms · **wat verandert:** Sam controleert, Correctiedocument erbij

**Uitleg**

Goede observaties blijven: Sam schrijft "je", begint bijna elke tekst met een concrete ruimte of een concreet probleem, eindigt met een vraag of een voorstel. Alles wat ook over een willekeurig ander bedrijf gezegd kan worden, gaat weg. Het correctiedocument uit module 2 levert twee don'ts. Welke observatie bewaar je?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `correctie` | 480 | van below |
| 0 | focus | `camera` | 700 | op sam, correctie, model, analyse |
| 400 | draw | `sam-analyse` | 450 |  |
| 550 | draw | `correctie-analyse` | 400 |  |
| 900 | travel | `sam-analyse` | 700 | 1× request |
| 1100 | travel | `correctie-analyse` | 600 | 2× request |
| 1700 | highlight | `analyse` | 350 | aan |

**Keuze:** Welke observatie uit de analyse bewaar je?

- **"De toon is warm en professioneel."** ✗ — Weg. Dit kan over elk bedrijf gezegd worden en sluit niets uit. Een profielregel is pas bruikbaar als hij iets uitsluit. *(speelt 2 gebeurtenissen)*
- **"Begint bijna elke tekst met een concrete ruimte of een concreet probleem."** ✓ — Bewaren. Controleerbaar in de tekst, en het sluit de aanloopalinea uit die het model anders schrijft. Dit wordt een do. *(speelt 2 gebeurtenissen)*
- **"Gebruikt af en toe humor."** ✗ — Te vaag. Sam vroeg door: waar dan? Eén droge opmerking over een directiestoel. Dat wordt pas een regel als hij concreet is: hooguit één droge opmerking per tekst, nooit als opening. *(speelt 1 gebeurtenissen)*

**Tekstalternatief:** Sam en het correctiedocument sturen pakketjes naar de analyse. De keuze test welke observatie bruikbaar is.

### 4. Stap 4 en 5 · Do's en don'ts, en het profiel samenstellen

**Soort:** Techniek · **duur tijdlijn:** 2100 ms · **wat verandert:** Stemprofiel v1

**Uitleg**

Regels werken als ze concreet zijn en iets uitsluiten. Do: begin met een concrete ruimte of vraag van een klant. Don't: geen 'inspirerende werkplek', 'maatwerk', 'passie'; geen uitroeptekens; geen inleidende alinea. Het sjabloon heeft negen delen plus de vijf teksten als bijlage. Anderhalve pagina. Bovenaan: versie en datum.

**Meetwaarden:** Profiel = v1 · negen delen

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `profiel` | 480 | van below |
| 0 | focus | `camera` | 700 | op analyse, profiel, correctie |
| 0 | state | `analyse` | 0 | ok |
| 400 | draw | `analyse-profiel` | 400 |  |
| 850 | travel | `analyse-profiel` | 600 | 3× request |
| 1750 | state | `profiel` | 0 | ok |
| 1750 | highlight | `profiel` | 350 | aan |

**Tekstalternatief:** De gecontroleerde analyse stuurt een pakketje naar een nieuw document: het stemprofiel v1, dat groen wordt.

### 5. Stap 6 · Vastzetten en één keer testen

**Soort:** Voorbeeld · **duur tijdlijn:** 3250 ms · **wat verandert:** Project, Testpost met één zwakke regel

**Uitleg**

Het profiel gaat als instructie in een project of custom assistent: een vaste context die je niet steeds hoeft te plakken. Dan één test: een LinkedIn-post van 120 woorden over het project bij de accountant. De post begint met de lege vergaderzaal, bevat één getal, eindigt met een vraag. Twee bijvoeglijke naamwoorden in één zin: die regel moet dus duidelijker. Dat is de volgende les.

**Meetwaarden:** Profiel = v1 vast in project · één regel aanscherpen

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `project` | 480 | van below |
| 0 | focus | `camera` | 700 | op profiel, project, test |
| 400 | draw | `profiel-project` | 380 |  |
| 800 | travel | `profiel-project` | 550 | 1× request |
| 1350 | state | `project` | 0 | ok |
| 1500 | enter | `test` | 450 | van below |
| 1500 | draw | `project-test` | 350 |  |
| 1850 | travel | `project-test` | 500 | 1× response |
| 2350 | state | `test` | 0 | warn |
| 2350 | pulse | `test` | 900 |  |

**Tekstalternatief:** Het profiel reist naar een geheugenblok, het project. Vanuit het project komt een testpost die grotendeels klopt, met een waarschuwing voor één regel.

### 6. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2750 ms · **wat verandert:** De hele route in één beeld

**Uitleg**

Vijf teksten uit verschillende vormen, gekozen op "zo klink ik". Laat het model observeren met letterlijke voorbeelden; schrap alles wat ook over een ander bedrijf gezegd kan worden. Een regel is pas bruikbaar als hij iets uitsluit. Zet het profiel vast in een project, met versienummer. Het is nooit af.

**Meetwaarden:** Profiel = v1 · over een maand v3

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 800 | op sam, t1, t5, model, analyse, correctie, profiel, project, test |
| 0 | state | `test` | 0 | ok |
| 600 | travel | `t3-model` | 450 | 1× request |
| 1050 | travel | `model-analyse` | 400 | 1× response |
| 1450 | travel | `analyse-profiel` | 450 | 1× request |
| 1900 | travel | `profiel-project` | 450 | 1× request |
| 2350 | travel | `project-test` | 400 | 1× response |

**Tekstalternatief:** Alles staat in beeld: Sam, de vijf teksten, het model, de analyse, het correctiedocument, het profiel, het project en de testpost. Een pakketje loopt de route van teksten tot test.
