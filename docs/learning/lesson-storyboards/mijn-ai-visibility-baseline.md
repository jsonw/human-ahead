# Storyboard — Mijn AI Visibility Baseline

Scène `mijn-ai-visibility-baseline` · versie 1 · les: seo-geo-ai-search/mijn-ai-visibility-baseline · SEO + GEO: gevonden worden in Google én AI · module "AI-zichtbaarheid meten"

Gegenereerd uit `src/content/scenes/mijn-ai-visibility-baseline.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Zes onderdelen: methode, set, aandelen, concurrenten, bevindingen, volgende datum.
- Elk percentage met steekproef. Geen oordeel bij een nulmeting.
- Bevindingen krijgen een module, zodat ze taken worden in plaats van zorgen.
- Eén ronde is geen trend. Het document is pas af als de volgende datum erin staat.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `metingen` | Spreadsheet | Zestig metingen | uit AI Visibility | (-11.97, 1.47) | — |
| `methode` | Document | Methode | herhaalbaar door een ander | (-7.49, -3.01) | — |
| `set` | Fragmenten | Monitorset | tien vragen, bevroren | (-3.01, -7.49) | — |
| `aandeel` | Rapport | Aandelen | Studio Noord: 12 van 60 (20%) | (1.47, -11.97) | — |
| `concurrenten` | Klanten | Concurrenten | top vijf, met hun vragen | (9.73, 0.77) | — |
| `bevindingen` | Waarschuwing | Bevindingen | hooguit vijf, met module | (5.25, 5.25) | — |
| `datum` | Agenda | Volgende meting | zelfde dag van de maand | (0.77, 9.73) | — |

## Verbindingen

`methode` → `aandeel` · `set` → `aandeel` · `metingen` → `aandeel` · `metingen` → `concurrenten` · `aandeel` → `bevindingen` · `datum` → `methode`

## Stappen

### 1. Van zestig metingen naar één document

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Zestig metingen, Methode, Monitorset, Aandelen

**Uitleg**

Je hebt zestig metingen. Dit project maakt er een baseline van: één document van ongeveer twee pagina's dat iemand anders kan lezen, herhalen en over een jaar naast de nieuwe cijfers kan leggen. AI Visibility houdt de cijfers bij; dit document is de uitleg eromheen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `metingen` | 560 | van below |
| 90 | enter | `methode` | 560 | van below |
| 180 | enter | `set` | 560 | van below |
| 270 | enter | `aandeel` | 560 | van below |
| 0 | focus | `camera` | 900 | op metingen, methode, set, aandeel |

**Tekstalternatief:** Van zestig metingen naar één document. Verschijnt: Zestig metingen, Methode, Monitorset, Aandelen.

### 2. Stap 1 en 2: methode en monitorset

**Soort:** Techniek · **duur tijdlijn:** 1521 ms · **wat verandert:** Methode · Aandelen, Monitorset · Aandelen

**Uitleg**

Schrijf bovenaan het meetprotocol, precies zoals je het hebt uitgevoerd: welke twee assistenten, niet ingelogd, nieuw gesprek per vraag, geen locatie, de week, en het aantal metingen. Plus één zin over wat je niet hebt gedaan: geen vragen met je eigen naam, geen geautomatiseerde bevraging.
Neem de tien vragen letterlijk over, met labels en de zin 'Deze set is bevroren tot [datum over een jaar]'. Daaronder een lege regel. Als die over een jaar nog leeg is, heb je het goed gedaan.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op metingen, methode, set, aandeel |
| 120 | draw | `methode>aandeel` | 600 |  |
| 840 | draw | `set>aandeel` | 561 |  |
| 1521 | state | `methode` | 0 | ok |
| 1521 | state | `set` | 0 | ok |

**Tekstalternatief:** Stap 1 en 2: methode en monitorset. Methode hoort bij Aandelen. Monitorset hoort bij Aandelen. Methode wordt gelukt. Monitorset wordt gelukt.

### 3. Stap 3: resultaten als aandeel

**Soort:** Techniek · **duur tijdlijn:** 3260 ms · **wat verandert:** Zestig metingen → Aandelen

**Uitleg**

Twee getallen voor de hele set: vermelding en citatie, elk als 'x van 60 (y%)'. Daarna een tabel per vraag. Geen kleuren, geen stoplichten, geen 'goed' of 'slecht'. Een nulmeting heeft geen oordeel; hij heeft een getal.
Schrijf nooit alleen '38%'. Schrijf '23 van 60 (38%)'. 38% over zestig metingen is een baseline; 38% over acht metingen is een anekdote.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op metingen, methode, set, aandeel |
| 120 | highlight | `aandeel` | 260 | aan |
| 120 | draw | `metingen>aandeel` | 600 |  |
| 720 | travel | `metingen>aandeel` | 1300 | 1× data |
| 2100 | state | `aandeel` | 0 | ok |
| 3000 | highlight | `aandeel` | 260 | uit |

**Tekstalternatief:** Stap 3: resultaten als aandeel. Een pakketje data reist van Zestig metingen naar Aandelen. Aandelen wordt gelukt.

### 4. Stap 4 en 5: concurrenten en bevindingen

**Soort:** Techniek · **duur tijdlijn:** 3098 ms · **wat verandert:** Concurrenten, Bevindingen, Zestig metingen → Concurrenten, Aandelen → Bevindingen

**Uitleg**

Tel per concurrent in hoeveel van de zestig metingen hij genoemd werd. Zet de top vijf in een lijst en vergelijk met je verwachtingslijst. Wie vaker genoemd wordt op vragen die jij wilt winnen, is een benchmarkkandidaat voor module 10.
Hooguit vijf bevindingen, elk met één woord erachter: naar welke module het hoort. Onjuiste bewering: module 8. Ontbrekende citatie op je belangrijkste pagina: module 9. Concurrent die overal wint: module 10.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `concurrenten` | 560 | van below |
| 90 | enter | `bevindingen` | 560 | van below |
| 0 | focus | `camera` | 900 | op metingen, methode, set, aandeel, concurrenten, bevindingen |
| 398 | draw | `metingen>concurrenten` | 600 |  |
| 998 | travel | `metingen>concurrenten` | 1300 | 1× data |
| 2378 | draw | `aandeel>bevindingen` | 600 |  |
| 3098 | state | `concurrenten` | 0 | ok |
| 3098 | state | `bevindingen` | 0 | warn |

**Tekstalternatief:** Stap 4 en 5: concurrenten en bevindingen. Verschijnt: Concurrenten, Bevindingen. Een pakketje data reist van Zestig metingen naar Concurrenten. Aandelen leidt naar Bevindingen. Concurrenten wordt gelukt. Bevindingen wordt een waarschuwing.

### 5. Stap 6: de volgende meetdatum

**Soort:** Techniek · **duur tijdlijn:** 1028 ms · **wat verandert:** Volgende meting, Volgende meting · Methode

**Uitleg**

Zet de datum van de volgende ronde erin, rond dezelfde dag van de maand, en zet erbij wat je tussen nu en dan aan je site en kanalen verandert. En schrijf de regel op die je over een maand gaat overtreden als je niet oppast: 'Eén ronde is geen trend. Conclusies pas na drie rondes.'

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `datum` | 560 | van below |
| 0 | focus | `camera` | 900 | op metingen, methode, set, aandeel, concurrenten, bevindingen, datum |
| 308 | draw | `datum>methode` | 600 |  |
| 1028 | state | `datum` | 0 | ok |

**Tekstalternatief:** Stap 6: de volgende meetdatum. Verschijnt: Volgende meting. Volgende meting hoort bij Methode. Volgende meting wordt gelukt.

### 6. De baseline van Studio Noord

**Soort:** Voorbeeld · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

Vermelding 12 van 60 (20%), citatie 5 van 60 (8%), alle vijf citaties naar de kostenpagina voor kleine kantoren. Twee grote landelijke inrichters in 41 van 60 antwoorden. Op de twee vragen over hergebruik van bestaand meubilair werd Studio Noord nergens genoemd, terwijl dat hun onderscheidende dienst is. Bevinding gelabeld 'module 9'.

> **Studio Noord, drie maanden later.** Met dezelfde set: 38% en 25%. Het eerste getal was alleen leesbaar omdat het tweede op dezelfde manier was gemeten.

**Meetwaarden:** Vermelding = 12 van 60 (20%) · Citatie = 5 van 60 (8%)

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op metingen, methode, set, aandeel, concurrenten, bevindingen, datum |
| 120 | highlight | `bevindingen` | 260 | aan |
| 120 | state | `bevindingen` | 0 | warn |
| 120 | state | `aandeel` | 0 | ok |
| 1020 | highlight | `bevindingen` | 260 | uit |

**Tekstalternatief:** De baseline van Studio Noord. Bevindingen wordt een waarschuwing. Aandelen wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Zo test je het: je geeft het document aan iemand die de cursus niet volgt. Hij moet in dertig seconden de twee kerngetallen kunnen aanwijzen, met steekproef, en zonder uitleg begrijpen waarom er geen 'goed' of 'slecht' bij staat. Welke regel slaagt?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op metingen, methode, set, aandeel, concurrenten, bevindingen, datum |

**Keuze:** Welke regel zet je bij de resultaten?

- **Vermelding: 23 van 60 (38%)** ✓ — De steekproef hoort bij het getal, en een nulmeting heeft geen oordeel. Zo ziet de lezer in één blik dat dit een baseline is en geen anekdote. *(speelt 4 gebeurtenissen)*
- **Vermelding: 38%, goed** ✗ — Zonder steekproef kan de lezer een baseline niet van een anekdote onderscheiden, en het oordeel hoort niet bij een nulmeting. Geen kleuren, geen stoplichten. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Zestig metingen, Methode, Monitorset, Aandelen, Concurrenten, Bevindingen, Volgende meting.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 1680 ms · **wat verandert:** Methode · Aandelen, Monitorset · Aandelen, Zestig metingen → Aandelen, Zestig metingen → Concurrenten, Aandelen → Bevindingen, Volgende meting · Methode

**Uitleg**

Zes onderdelen: methode, set, aandelen, concurrenten, bevindingen, volgende datum. Elk percentage met steekproef. Geen oordeel bij een nulmeting. Bevindingen krijgen een module, zodat ze taken worden in plaats van zorgen. Eén ronde is geen trend. Het document is pas af als de volgende datum erin staat.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op metingen, methode, set, aandeel, concurrenten, bevindingen, datum |
| 120 | travel | `metingen>aandeel` | 1300 | 1× request |
| 380 | travel | `metingen>concurrenten` | 1300 | 1× request |
| 640 | state | `metingen` | 0 | ok |
| 640 | state | `methode` | 0 | ok |
| 640 | state | `set` | 0 | ok |
| 640 | state | `aandeel` | 0 | ok |
| 640 | state | `concurrenten` | 0 | ok |
| 640 | state | `bevindingen` | 0 | ok |
| 640 | state | `datum` | 0 | ok |

**Tekstalternatief:** Samengevat. Methode hoort bij Aandelen. Monitorset hoort bij Aandelen. Een vraag reist van Zestig metingen naar Aandelen. Een vraag reist van Zestig metingen naar Concurrenten. Aandelen leidt naar Bevindingen. Volgende meting hoort bij Methode. Zestig metingen wordt gelukt. Methode wordt gelukt. Monitorset wordt gelukt. Aandelen wordt gelukt. Concurrenten wordt gelukt. Bevindingen wordt gelukt. Volgende meting wordt gelukt.
