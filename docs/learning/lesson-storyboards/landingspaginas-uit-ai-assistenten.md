# Storyboard — De landingspagina als signaal

Scène `landingspaginas-uit-ai-assistenten` · versie 1 · les: seo-geo-ai-search/landingspaginas-uit-ai-assistenten · SEO + GEO: gevonden worden in Google én AI · module "AI-verkeer meten"

Gegenereerd uit `src/content/scenes/landingspaginas-uit-ai-assistenten.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Welk soort pagina's AI-verkeer trekt, en waarom dat zelden je homepage is.
- Wat de lijst met landingspagina's zegt over wat systemen bij jou als bron gebruiken.
- Hoe je uit tien regels in een rapport je volgende contentkeuze haalt.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `klant` | Klantvraag | Klant | wat kost interieuradvies? | (-4.2, 4.2) | — |
| `assistent` | AI-assistent | AI-assistent | kiest de bronpagina | (-6.8, -6.8) | — |
| `kosten` | Artikel | Kostenpagina | drie prijsbandbreedtes | (4.2, -4.2) | — |
| `homepage` | Website | Homepage | plek zeven | (1.6, -15.2) | — |
| `overons` | Document | Over ons | kwam niet voor | (8.4, -8.4) | — |
| `rapport` | Rapport | Landingsrapport | AI-segment, 90 dagen | (11, 2.6) | — |
| `sam` | Ondernemer | Sam | leest de lijst terug | (6.8, 6.8) | — |

## Verbindingen

`klant` → `assistent` · `kosten` → `assistent` · `assistent` → `klant` · `klant` → `kosten` · `kosten` → `rapport` · `rapport` → `sam`

## Stappen

### 1. Feedback van de systemen zelf

**Soort:** Idee · **duur tijdlijn:** 920 ms · **wat verandert:** Kostenpagina, Homepage, Over ons, Landingsrapport, Sam

**Uitleg**

Het landingspagina-rapport is meer dan een lijst. Het is feedback van de systemen zelf: dit zijn de pagina's die wij bruikbaar vonden om een antwoord op te bouwen. Bij Google-verkeer landen de meeste bezoekers op je homepage of op je merknaam. Bij AI-verkeer landen ze op een specifieke pagina, omdat de assistent precies die pagina als bron noemde.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `kosten` | 560 | van below |
| 90 | enter | `homepage` | 560 | van below |
| 180 | enter | `overons` | 560 | van below |
| 270 | enter | `rapport` | 560 | van below |
| 360 | enter | `sam` | 560 | van below |
| 0 | focus | `camera` | 900 | op kosten, homepage, overons, rapport, sam |

**Tekstalternatief:** Feedback van de systemen zelf. Verschijnt: Kostenpagina, Homepage, Over ons, Landingsrapport, Sam.

### 2. De assistent linkt naar de zin die hij gebruikte

**Soort:** Techniek · **duur tijdlijn:** 6338 ms · **wat verandert:** Klant, AI-assistent, Klant → AI-assistent, Kostenpagina → AI-assistent, AI-assistent → Klant

**Uitleg**

Een assistent linkt naar de pagina waar de zin stond die hij gebruikte. Niet naar je site in het algemeen, maar naar het adres waar het antwoord vandaan kwam. Daarom landt AI-verkeer diep, en daarom zegt de landingspagina iets over je content dat Google-verkeer niet zegt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `klant` | 560 | van below |
| 90 | enter | `assistent` | 560 | van below |
| 0 | focus | `camera` | 900 | op klant, assistent, kosten |
| 398 | draw | `klant>assistent` | 600 |  |
| 998 | travel | `klant>assistent` | 1300 | 1× request |
| 2378 | draw | `kosten>assistent` | 600 |  |
| 2978 | travel | `kosten>assistent` | 1300 | 1× data |
| 4358 | draw | `assistent>klant` | 600 |  |
| 4958 | travel | `assistent>klant` | 1300 | 1× response |
| 6338 | state | `assistent` | 0 | ok |
| 6338 | state | `kosten` | 0 | ok |

**Tekstalternatief:** De assistent linkt naar de zin die hij gebruikte. Verschijnt: Klant, AI-assistent. Een vraag reist van Klant naar AI-assistent. Een pakketje data reist van Kostenpagina naar AI-assistent. Een antwoord reist van AI-assistent naar Klant. AI-assistent wordt gelukt. Kostenpagina wordt gelukt.

### 3. De klik landt diep, jij leest terug

**Soort:** Techniek · **duur tijdlijn:** 6060 ms · **wat verandert:** Klant → Kostenpagina, Kostenpagina → Landingsrapport, Landingsrapport → Sam

**Uitleg**

De klant klikt op de link en landt op die specifieke pagina, niet op de homepage. In je rapport met het segment AI-verwijzingen zie je dat terug als landingspagina. Wie die lijst leest, weet wat hij moet beschermen en wat hij mist.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op kosten, homepage, overons, rapport, sam, klant, assistent |
| 120 | draw | `klant>kosten` | 600 |  |
| 720 | travel | `klant>kosten` | 1300 | 1× request |
| 2100 | draw | `kosten>rapport` | 600 |  |
| 2700 | travel | `kosten>rapport` | 1300 | 1× event |
| 4080 | draw | `rapport>sam` | 600 |  |
| 4680 | travel | `rapport>sam` | 1300 | 1× data |
| 6060 | state | `rapport` | 0 | ok |
| 6060 | state | `sam` | 0 | busy |
| 6060 | state | `homepage` | 0 | waiting |
| 6060 | state | `overons` | 0 | waiting |

**Tekstalternatief:** De klik landt diep, jij leest terug. Een vraag reist van Klant naar Kostenpagina. Een gebeurtenis reist van Kostenpagina naar Landingsrapport. Een pakketje data reist van Landingsrapport naar Sam. Landingsrapport wordt gelukt. Sam wordt bezig.

### 4. Vijf soorten pagina's winnen

**Soort:** Techniek · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

Pagina's die één vraag beantwoorden. Vergelijkingen. Pagina's met eigen cijfers of tabellen. Kosten- en prijspagina's: "Wat kost…" is een van de meest gestelde vragen aan assistenten, en de meeste bedrijven beantwoorden hem niet. Lokale pagina's: dienst plus plaats, met werkgebied en voorbeelden uit de buurt.
Wat zelden bovenaan staat: de homepage, de pagina 'Over ons', en de algemene dienstenpagina die alles een beetje noemt. Die pagina's beschrijven je bedrijf; ze beantwoorden geen vraag.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op kosten, homepage, overons, rapport, sam, klant, assistent |
| 120 | highlight | `kosten` | 260 | aan |
| 120 | state | `kosten` | 0 | ok |
| 120 | state | `homepage` | 0 | warn |
| 120 | state | `overons` | 0 | warn |
| 120 | state | `sam` | 0 | idle |
| 1020 | highlight | `kosten` | 260 | uit |

**Tekstalternatief:** Vijf soorten pagina's winnen. Kostenpagina wordt gelukt. Homepage wordt een waarschuwing. Over ons wordt een waarschuwing. Sam wordt rustig.

### 5. Drie dingen die je uit de lijst leest

**Soort:** Techniek · **duur tijdlijn:** 2660 ms · **wat verandert:** Landingsrapport → Sam

**Uitleg**

Wat er staat: je bronpagina's. Onderhoud ze, houd de cijfers actueel, breek ze niet bij een redesign. Wat er niet staat: je belangrijkste commerciële pagina die ontbreekt, is je grootste kans. Hoe mensen zich gedragen: AI-bezoekers komen met een vraag die al half beantwoord is.
Een bezoeker uit een AI-antwoord heeft al drie namen gehoord en komt kijken of jij klopt. Hij leest de pagina als een controle: staat hier wat de assistent zei, en wie zegt het? Daarna wil hij bellen, een offerte aanvragen of weg.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op rapport, sam, kosten |
| 120 | highlight | `sam` | 260 | aan |
| 120 | travel | `rapport>sam` | 1300 | 1× data |
| 1500 | state | `sam` | 0 | ok |
| 2400 | highlight | `sam` | 260 | uit |

**Tekstalternatief:** Drie dingen die je uit de lijst leest. Een pakketje data reist van Landingsrapport naar Sam. Sam wordt gelukt.

### 6. Studio Noord: de kostenpagina bovenaan

**Soort:** Voorbeeld · **duur tijdlijn:** 2880 ms · **wat verandert:** Kostenpagina → Landingsrapport, Landingsrapport → Sam

**Uitleg**

In het AI-rapport van Studio Noord stond bovenaan de pagina 'Wat kost interieuradvies voor een klein kantoor?', met een tabel met drie prijsbandbreedtes. Op twee: een artikel over het hergebruiken van bestaand kantoormeubilair, met foto's uit drie eigen projecten. De homepage stond op zeven. 'Over ons' kwam niet voor. Sam wilde al een jaar 'Over ons' herschrijven; na dit rapport verschoof die taak naar beneden en kwam er een tweede kostenpagina, voor winkels, bovenaan.

**Meetwaarden:** Plek 1 = kostenpagina klein kantoor · Homepage = plek 7

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op kosten, homepage, overons, rapport, sam, klant, assistent |
| 120 | travel | `kosten>rapport` | 1300 | 1× event |
| 1500 | travel | `rapport>sam` | 1300 | 1× data |
| 2880 | state | `kosten` | 0 | ok |
| 2880 | state | `homepage` | 0 | warn |
| 2880 | state | `overons` | 0 | error |
| 2880 | state | `sam` | 0 | ok |

**Tekstalternatief:** Studio Noord: de kostenpagina bovenaan. Een gebeurtenis reist van Kostenpagina naar Landingsrapport. Een pakketje data reist van Landingsrapport naar Sam. Kostenpagina wordt gelukt. Homepage wordt een waarschuwing. Over ons wordt een fout. Sam wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je belangrijkste dienstenpagina staat niet in de AI-landingslijst. Wat is de meest waarschijnlijke oorzaak?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op kosten, homepage, overons, rapport, sam, klant, assistent |

**Keuze:** Waarom ontbreekt hij?

- **Hij beantwoordt geen herkenbare vraag en beschrijft het bedrijf** ✓ — De pagina bevat weinig dat citeerbaar is. De afwezige commerciële pagina is je eerste herschrijftaak. *(speelt 5 gebeurtenissen)*
- **Assistenten linken alleen naar de homepage** ✗ — Juist niet: een assistent linkt naar de pagina waar de gebruikte zin stond. Daarom landt AI-verkeer diep. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Kostenpagina, Homepage, Over ons, Landingsrapport, Sam, Klant, AI-assistent.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2720 ms · **wat verandert:** Klant → AI-assistent, Kostenpagina → AI-assistent, AI-assistent → Klant, Klant → Kostenpagina, Kostenpagina → Landingsrapport, Landingsrapport → Sam

**Uitleg**

AI-verkeer landt diep, op de pagina die als bron is gebruikt. Dat maakt de landingslijst tot feedback over je content. Vijf soorten pagina's winnen: één vraag, vergelijking, eigen cijfers, kosten, lokaal. Lees drie dingen: wat er staat (beschermen), wat ontbreekt (kans), hoe bezoekers zich gedragen (conversie). De afwezige commerciële pagina is je eerste herschrijftaak.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op kosten, homepage, overons, rapport, sam, klant, assistent |
| 120 | travel | `klant>assistent` | 1300 | 1× request |
| 380 | travel | `kosten>assistent` | 1300 | 1× request |
| 640 | travel | `assistent>klant` | 1300 | 1× request |
| 900 | travel | `klant>kosten` | 1300 | 1× request |
| 1160 | travel | `kosten>rapport` | 1300 | 1× request |
| 1420 | travel | `rapport>sam` | 1300 | 1× request |
| 1680 | state | `klant` | 0 | ok |
| 1680 | state | `assistent` | 0 | ok |
| 1680 | state | `kosten` | 0 | ok |
| 1680 | state | `rapport` | 0 | ok |
| 1680 | state | `sam` | 0 | ok |
| 1680 | state | `homepage` | 0 | waiting |
| 1680 | state | `overons` | 0 | waiting |

**Tekstalternatief:** Samengevat. Een vraag reist van Klant naar AI-assistent. Een vraag reist van Kostenpagina naar AI-assistent. Een vraag reist van AI-assistent naar Klant. Een vraag reist van Klant naar Kostenpagina. Een vraag reist van Kostenpagina naar Landingsrapport. Een vraag reist van Landingsrapport naar Sam. Klant wordt gelukt. AI-assistent wordt gelukt. Kostenpagina wordt gelukt. Landingsrapport wordt gelukt. Sam wordt gelukt.
