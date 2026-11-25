# Storyboard — Eindproject: Mijn AI Opportunity Map

Scène `eindproject-mijn-ai-opportunity-map` · versie 1 · les: ai-voor-ondernemers/eindproject-mijn-ai-opportunity-map · AI voor ondernemers · module "Vind jouw eerste use cases"

Gegenereerd uit `src/content/scenes/eindproject-mijn-ai-opportunity-map.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Vier onderdelen op één plek: tien kansen in taakvorm, de matrix, twee quick wins met datum, één bewuste niet-doen met wat wél mag.
- Een quick win is pas een plan met materiaal, uitgeschreven instructie, controle en een uur in de agenda.
- Laat één persoon ernaar kijken en meet de eerste uitvoering tegen een nulmeting.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `kansen` | Documenten | Tien kansen | taakvorm en twee scores | (-6.3, 6.3) | — |
| `matrix` | Canvas | Matrix | plus één zin: wat valt op? | (-2.1, 2.1) | — |
| `quickwins` | Trigger | Twee quick wins | met instructie en datum | (2.1, -2.1) | — |
| `nietdoen` | Grens | Bewuste niet-doen | met reden en wat wél mag | (6.3, -6.3) | — |
| `meting` | Test | Nulmeting | tijd nu tegen gemeten tijd | (14.87, 3.95) | — |
| `map` | Rapport | Opportunity Map | één canvas, voor het team | (9.41, 9.41) | — |
| `collega` | Medewerker | Sparringpartner | welke kans mis ik? | (3.95, 14.87) | — |

## Verbindingen

`kansen` → `matrix` · `kansen` → `map` · `matrix` → `map` · `quickwins` → `map` · `nietdoen` → `map` · `map` → `collega` · `quickwins` → `meting` · `meting` → `map`

## Stappen

### 1. Vier onderdelen, één plek

**Soort:** Idee · **duur tijdlijn:** 920 ms · **wat verandert:** Tien kansen, Matrix, Twee quick wins, Bewuste niet-doen, Opportunity Map

**Uitleg**

Je hebt de onderdelen al: tien kansen, een matrix, twee quick wins en één bewuste niet-doen. In dit eindproject maak je ze af, leg je ze naast elkaar in één overzicht, laat je iemand anders ernaar kijken en voer je de eerste quick win uit. Een kansenkaart die niemand heeft gezien en waar niets van is gedaan, is een oefening gebleven.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `kansen` | 560 | van below |
| 90 | enter | `matrix` | 560 | van below |
| 180 | enter | `quickwins` | 560 | van below |
| 270 | enter | `nietdoen` | 560 | van below |
| 360 | enter | `map` | 560 | van below |
| 0 | focus | `camera` | 900 | op kansen, matrix, quickwins, nietdoen, map |

**Tekstalternatief:** Vier onderdelen, één plek. Verschijnt: Tien kansen, Matrix, Twee quick wins, Bewuste niet-doen, Opportunity Map.

### 2. Stap 1 en 2: kansen en matrix

**Soort:** Techniek · **duur tijdlijn:** 2232 ms · **wat verandert:** Tien kansen · Matrix, Tien kansen · Opportunity Map, Matrix · Opportunity Map

**Uitleg**

Schrijf elke kans op één regel: taak, tijd met AI, tijd nu, hoe vaak, materiaal, impact en inspanning. Lees de tien alsof je ze aan een nieuwe medewerker uitlegt, en herschrijf wat toelichting nodig heeft.
Plaats de tien op nummer in de matrix en kijk naar het patroon. Zitten de quick wins allemaal in dezelfde functie? Hangen de strategische kansen af van hetzelfde ontbrekende ding? Schrijf onder de matrix één zin: wat valt op?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op kansen, matrix, quickwins, nietdoen, map |
| 120 | draw | `kansen>matrix` | 552 |  |
| 792 | draw | `kansen>map` | 600 |  |
| 1512 | draw | `matrix>map` | 600 |  |
| 2232 | state | `kansen` | 0 | ok |
| 2232 | state | `matrix` | 0 | ok |

**Tekstalternatief:** Stap 1 en 2: kansen en matrix. Tien kansen hoort bij Matrix. Tien kansen hoort bij Opportunity Map. Matrix hoort bij Opportunity Map. Tien kansen wordt gelukt. Matrix wordt gelukt.

### 3. Stap 3: maak de quick wins uitvoerbaar

**Soort:** Techniek · **duur tijdlijn:** 900 ms · **wat verandert:** Twee quick wins · Opportunity Map

**Uitleg**

Per quick win vijf regels: de taak, het materiaal dat je meegeeft, de instructie die je uitschrijft (verzin niets, laat ontbrekende velden leeg, markeer wat je niet zeker weet), de controle in maximaal een minuut, en de eerste keer: de dag en het uur in je agenda. Noteer ook hoe lang de taak nu kost. Dat is je nulmeting.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op kansen, matrix, quickwins, nietdoen, map |
| 120 | draw | `quickwins>map` | 600 |  |
| 840 | state | `quickwins` | 0 | ok |

**Tekstalternatief:** Stap 3: maak de quick wins uitvoerbaar. Twee quick wins hoort bij Opportunity Map. Twee quick wins wordt gelukt.

### 4. Stap 4: de bewuste niet-doen

**Soort:** Techniek · **duur tijdlijn:** 900 ms · **wat verandert:** Bewuste niet-doen · Opportunity Map

**Uitleg**

Maak de zin af: 'Wij gebruiken geen AI voor deze taak, omdat ... Wat wél mag: ...' Het tweede deel is belangrijk. Zo wordt de niet-doen een afspraak waar je team mee kan werken, geen verbod dat omzeild wordt. Een sterke niet-doen gaat over iets dat wél kan. Zet de zin prominent op het canvas.

> **Een voorbeeld uit de les.** Geen AI bij klachten van klanten die al meerdere keren hebben gemaild; wel: de eerdere mails samenvatten voor degene die belt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op kansen, matrix, quickwins, nietdoen, map |
| 120 | draw | `nietdoen>map` | 600 |  |
| 840 | state | `nietdoen` | 0 | ok |

**Tekstalternatief:** Stap 4: de bewuste niet-doen. Bewuste niet-doen hoort bij Opportunity Map. Bewuste niet-doen wordt gelukt.

### 5. Stap 5: deel het met één persoon

**Soort:** Techniek · **duur tijdlijn:** 2280 ms · **wat verandert:** Sparringpartner, Opportunity Map → Sparringpartner

**Uitleg**

Laat het canvas zien aan één collega, compagnon of sparringpartner en stel drie vragen. Welke kans mis ik die jij elke week ziet? Welke inschatting klopt volgens jou niet? Zou jij de twee quick wins ook kiezen?
Luister vooral naar de tweede vraag. Pas het canvas aan waar je overtuigd bent en noteer de rest als verschil van inzicht.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `collega` | 560 | van below |
| 0 | focus | `camera` | 900 | op kansen, matrix, quickwins, nietdoen, map, collega |
| 308 | draw | `map>collega` | 592 |  |
| 900 | travel | `map>collega` | 1300 | 1× data |
| 2280 | state | `collega` | 0 | ok |
| 2280 | state | `map` | 0 | ok |

**Tekstalternatief:** Stap 5: deel het met één persoon. Verschijnt: Sparringpartner. Een pakketje data reist van Opportunity Map naar Sparringpartner. Sparringpartner wordt gelukt. Opportunity Map wordt gelukt.

### 6. Stap 6: voer de eerste quick win uit en meet

**Soort:** Techniek · **duur tijdlijn:** 4260 ms · **wat verandert:** Nulmeting, Twee quick wins → Nulmeting, Nulmeting → Opportunity Map

**Uitleg**

Op de dag in je agenda doe je de taak één keer met de assistent, precies zoals je het hebt opgeschreven. Meet de tijd van begin tot bruikbaar resultaat, inclusief je controle. Noteer op het canvas: de gemeten tijd, wat je moest aanpassen, en of je het resultaat zonder gêne zou gebruiken.

> **Waar het canvas komt te hangen.** Zet het waar je team het ziet: in de gedeelde map, op de muur, in het overleg. En zet een herbeoordeling in de agenda over zes maanden.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `meting` | 560 | van below |
| 0 | focus | `camera` | 900 | op kansen, matrix, quickwins, nietdoen, map, collega, meting |
| 308 | draw | `quickwins>meting` | 600 |  |
| 908 | travel | `quickwins>meting` | 1300 | 1× data |
| 2288 | draw | `meting>map` | 592 |  |
| 2880 | travel | `meting>map` | 1300 | 1× data |
| 4260 | state | `meting` | 0 | ok |

**Tekstalternatief:** Stap 6: voer de eerste quick win uit en meet. Verschijnt: Nulmeting. Een pakketje data reist van Twee quick wins naar Nulmeting. Een pakketje data reist van Nulmeting naar Opportunity Map. Nulmeting wordt gelukt.

### 7. Test op echte taken

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

De gemeten tijd van je eerste quick win ligt meer dan de helft hoger dan je schatting. Wat doe je?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op kansen, matrix, quickwins, nietdoen, map, collega, meting |

**Keuze:** De winst valt tegen. Wat nu?

- **Scores van vergelijkbare kansen aanpassen: controle of inrichting was te licht** ✓ — Dan heb je iets belangrijkers geleerd dan een quick win: je inschatting was te optimistisch, en je weet op welk van de vier delen. Pas de scores aan en kijk of de tweede quick win een betere start is. *(speelt 5 gebeurtenissen)*
- **De kaart weggooien: AI werkt niet in dit bedrijf** ✗ — De kaart is pas goed als hij klopt in de praktijk, en dat merk je in de eerste vier weken. Een tegenvallende meting zegt waar je inschatting fout zat. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Test op echte taken. In beeld: Tien kansen, Matrix, Twee quick wins, Bewuste niet-doen, Opportunity Map, Sparringpartner, Nulmeting.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 1940 ms · **wat verandert:** Tien kansen · Matrix, Tien kansen · Opportunity Map, Matrix · Opportunity Map, Twee quick wins · Opportunity Map, Bewuste niet-doen · Opportunity Map, Opportunity Map → Sparringpartner, Twee quick wins → Nulmeting, Nulmeting → Opportunity Map

**Uitleg**

Vier onderdelen op één plek: tien kansen in taakvorm, de matrix, twee quick wins met datum, één bewuste niet-doen met wat wél mag. Een quick win is pas een plan met materiaal, uitgeschreven instructie, controle en een uur in de agenda. Laat één persoon ernaar kijken, vooral naar je inschattingen van inspanning. Meet de eerste uitvoering tegen een nulmeting. Hang het canvas waar het team het ziet en herbeoordeel over zes maanden.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op kansen, matrix, quickwins, nietdoen, map, collega, meting |
| 120 | travel | `map>collega` | 1300 | 1× request |
| 380 | travel | `quickwins>meting` | 1300 | 1× request |
| 640 | travel | `meting>map` | 1300 | 1× request |
| 900 | state | `kansen` | 0 | ok |
| 900 | state | `matrix` | 0 | ok |
| 900 | state | `quickwins` | 0 | ok |
| 900 | state | `nietdoen` | 0 | ok |
| 900 | state | `meting` | 0 | ok |
| 900 | state | `map` | 0 | ok |
| 900 | state | `collega` | 0 | ok |

**Tekstalternatief:** Samengevat. Tien kansen hoort bij Matrix. Tien kansen hoort bij Opportunity Map. Matrix hoort bij Opportunity Map. Twee quick wins hoort bij Opportunity Map. Bewuste niet-doen hoort bij Opportunity Map. Een vraag reist van Opportunity Map naar Sparringpartner. Een vraag reist van Twee quick wins naar Nulmeting. Een vraag reist van Nulmeting naar Opportunity Map. Tien kansen wordt gelukt. Matrix wordt gelukt. Twee quick wins wordt gelukt. Bewuste niet-doen wordt gelukt. Nulmeting wordt gelukt. Opportunity Map wordt gelukt. Sparringpartner wordt gelukt.
