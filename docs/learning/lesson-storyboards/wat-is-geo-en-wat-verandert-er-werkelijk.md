# Storyboard — Van tien blauwe links naar één antwoord

Scène `wat-is-geo-en-wat-verandert-er-werkelijk` · versie 1 · les: seo-geo-ai-search/wat-is-geo-en-wat-verandert-er-werkelijk · SEO + GEO: gevonden worden in Google én AI · module "Search verandert"

Gegenereerd uit `src/content/scenes/wat-is-geo-en-wat-verandert-er-werkelijk.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Wat GEO is, in één zin die je aan een collega kunt uitleggen.
- Wat er écht verandert in hoe klanten je vinden, en wat verkoopverhaal is.
- Waarom vermeld worden soms meer waard is dan bezocht worden.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `klant` | Klantvraag | Klant | vraagt naar een warmtepomp | (-6.3, 6.3) | — |
| `assistent` | AI-assistent | AI-assistent | leest meerdere bronnen | (0, 0) | — |
| `bedrijf-b` | Artikel | Bedrijf B | antwoord eerst, eigen cijfers | (0.28, -9.8) | — |
| `bedrijf-a` | Website | Bedrijf A | beschrijft zichzelf | (9.8, -0.28) | — |
| `fundament` | Ophalen | SEO-fundament | crawlbaar, geïndexeerd | (10.08, -10.08) | — |
| `kanalen` | Documenten | Hele aanwezigheid | reviews, profiel, LinkedIn | (7.48, 7.48) | — |
| `antwoord` | Antwoord | Eén antwoord | met drie bedrijfsnamen | (2.44, 12.52) | — |

## Verbindingen

`klant` → `assistent` · `bedrijf-a` → `assistent` · `bedrijf-b` → `assistent` · `assistent` → `antwoord` · `antwoord` → `klant` · `kanalen` → `assistent` · `fundament` → `bedrijf-b` · `fundament` → `bedrijf-a`

## Stappen

### 1. Sta jij in het antwoord?

**Soort:** Probleem · **duur tijdlijn:** 2298 ms · **wat verandert:** Klant, AI-assistent, Klant → AI-assistent

**Uitleg**

Steeds meer mensen stellen een vraag aan een AI-assistent voordat ze ooit een website openen. "Hoe kies ik een warmtepomp-installateur?" Het antwoord noemt drie bedrijven. Sta jij daartussen? Als je dat niet weet, weet je ook niet of je bedrijf nog gevonden wordt op de plek waar het zoeken naartoe beweegt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `klant` | 560 | van below |
| 90 | enter | `assistent` | 560 | van below |
| 0 | focus | `camera` | 900 | op klant, assistent |
| 398 | draw | `klant>assistent` | 600 |  |
| 998 | travel | `klant>assistent` | 1300 | 1× request |

**Tekstalternatief:** Sta jij in het antwoord?. Verschijnt: Klant, AI-assistent. Een vraag reist van Klant naar AI-assistent.

### 2. GEO in één zin

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Bedrijf B, Bedrijf A, Eén antwoord

**Uitleg**

GEO, Generative Engine Optimization, is je content en je online aanwezigheid zo inrichten dat AI-systemen je bedrijf begrijpen, als betrouwbare bron kiezen en citeren wanneer mensen vragen stellen. Klassiek zoeken was: zoekterm, tien blauwe links, klikken. Vindbaarheid betekende in die tien staan. Dat heette SEO.

> **Wat niemand je kan verkopen.** Er bestaat geen officieel GEO-algoritme. Elk systeem kiest bronnen anders en de werking is grotendeels niet openbaar. Wat wél bestaat: principes die bij alle systemen terugkomen, en metingen die laten zien of ze bij jou werken.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `bedrijf-b` | 560 | van below |
| 90 | enter | `bedrijf-a` | 560 | van below |
| 180 | enter | `antwoord` | 560 | van below |
| 0 | focus | `camera` | 900 | op klant, assistent, bedrijf-b, bedrijf-a, antwoord |

**Tekstalternatief:** GEO in één zin. Verschijnt: Bedrijf B, Bedrijf A, Eén antwoord.

### 3. Vragen in plaats van termen, antwoorden in plaats van links

**Soort:** Techniek · **duur tijdlijn:** 7440 ms · **wat verandert:** Klant → AI-assistent, Bedrijf A → AI-assistent, Bedrijf B → AI-assistent, AI-assistent → Eén antwoord

**Uitleg**

Mensen stellen vragen in plaats van termen. Niet "boekhouder Utrecht zzp" maar "welke boekhouder in Utrecht is goed voor een zzp'er die net begint?"
Systemen geven antwoorden in plaats van links. Ze lezen meerdere bronnen, formuleren één antwoord en noemen, soms, waar het vandaan komt. Het doel is niet meer in de top tien staan, maar gebruikt worden als bron voor het antwoord.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op klant, assistent, bedrijf-b, bedrijf-a, antwoord |
| 120 | travel | `klant>assistent` | 1300 | 1× request |
| 1500 | draw | `bedrijf-a>assistent` | 600 |  |
| 2100 | travel | `bedrijf-a>assistent` | 1300 | 1× data |
| 3480 | draw | `bedrijf-b>assistent` | 600 |  |
| 4080 | travel | `bedrijf-b>assistent` | 1300 | 1× data |
| 5460 | draw | `assistent>antwoord` | 600 |  |
| 6060 | travel | `assistent>antwoord` | 1300 | 1× response |
| 7440 | state | `assistent` | 0 | busy |
| 7440 | state | `antwoord` | 0 | ok |

**Tekstalternatief:** Vragen in plaats van termen, antwoorden in plaats van links. Een vraag reist van Klant naar AI-assistent. Een pakketje data reist van Bedrijf A naar AI-assistent. Een pakketje data reist van Bedrijf B naar AI-assistent. Een antwoord reist van AI-assistent naar Eén antwoord. AI-assistent wordt bezig. Eén antwoord wordt gelukt.

### 4. Van ranking naar citatie, van klik naar vermelding

**Soort:** Techniek · **duur tijdlijn:** 3260 ms · **wat verandert:** Eén antwoord → Klant

**Uitleg**

Niet "sta ik bovenaan?" maar "word ik als bron gebruikt?" En steeds vaker komt er geen klik. De klant hoort je naam in een antwoord en onthoudt hem, of niet.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op klant, assistent, bedrijf-b, bedrijf-a, antwoord |
| 120 | highlight | `antwoord` | 260 | aan |
| 120 | draw | `antwoord>klant` | 600 |  |
| 720 | travel | `antwoord>klant` | 1300 | 1× response |
| 2100 | state | `assistent` | 0 | idle |
| 2100 | state | `antwoord` | 0 | ok |
| 2100 | state | `klant` | 0 | ok |
| 3000 | highlight | `antwoord` | 260 | uit |

**Tekstalternatief:** Van ranking naar citatie, van klik naar vermelding. Een antwoord reist van Eén antwoord naar Klant. AI-assistent wordt rustig. Eén antwoord wordt gelukt. Klant wordt gelukt.

### 5. Van één kanaal naar je hele aanwezigheid

**Soort:** Techniek · **duur tijdlijn:** 3818 ms · **wat verandert:** Hele aanwezigheid, SEO-fundament, Hele aanwezigheid → AI-assistent, SEO-fundament · Bedrijf B, SEO-fundament · Bedrijf A

**Uitleg**

Systemen leren niet alleen van je website, maar van reviews, je Google Business Profile, LinkedIn en bronnen van derden. Inconsistentie daartussen maakt je onduidelijk.
Wat niet verandert: de technische basis. Wat niet crawlbaar is, kan niet als bron gekozen worden. SEO blijft het fundament; GEO bouwt erop.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `kanalen` | 560 | van below |
| 90 | enter | `fundament` | 560 | van below |
| 0 | focus | `camera` | 900 | op assistent, kanalen, fundament, bedrijf-b |
| 398 | draw | `kanalen>assistent` | 600 |  |
| 998 | travel | `kanalen>assistent` | 1300 | 1× data |
| 2378 | draw | `fundament>bedrijf-b` | 600 |  |
| 3098 | draw | `fundament>bedrijf-a` | 600 |  |
| 3818 | state | `kanalen` | 0 | ok |
| 3818 | state | `fundament` | 0 | ok |

**Tekstalternatief:** Van één kanaal naar je hele aanwezigheid. Verschijnt: Hele aanwezigheid, SEO-fundament. Een pakketje data reist van Hele aanwezigheid naar AI-assistent. SEO-fundament hoort bij Bedrijf B. SEO-fundament hoort bij Bedrijf A. Hele aanwezigheid wordt gelukt. SEO-fundament wordt gelukt.

### 6. Twee installateurs, zelfde dienst, andere pagina

**Soort:** Voorbeeld · **duur tijdlijn:** 6800 ms · **wat verandert:** Klant → AI-assistent, Bedrijf B → AI-assistent, AI-assistent → Eén antwoord, Eén antwoord → Klant

**Uitleg**

Bedrijf A heeft een dienstenpagina die "Warmtepompen" heet, met een paragraaf over hun jarenlange ervaring en een contactformulier. Bedrijf B begint met het antwoord op de vraag van de klant, onderbouwt met cijfers uit 40 eigen projecten en noemt de monteur die het schreef.
Vraag aan een AI-assistent: "Is een warmtepomp zinvol voor mijn jaren-80-woning?" Bedrijf B beantwoordt de vraag, levert bewijs uit eigen praktijk en is duidelijk over wie het zegt. Bedrijf A beschrijft zichzelf. Bedrijf B wordt genoemd, ook bij mensen die nooit op de link klikken.

> **De eerste zin van bedrijf B.** "Een warmtepomp is in een goed geïsoleerde woning uit 1990 of later meestal rendabel; in een slecht geïsoleerde woning van vóór 1975 vaak niet zonder extra maatregelen."

**Meetwaarden:** Bewijs van bedrijf B = 40 eigen projecten

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op klant, assistent, bedrijf-b, antwoord |
| 120 | highlight | `bedrijf-b` | 260 | aan |
| 120 | travel | `klant>assistent` | 1300 | 1× request |
| 1500 | travel | `bedrijf-b>assistent` | 1300 | 1× data |
| 2880 | travel | `assistent>antwoord` | 1300 | 1× response |
| 4260 | travel | `antwoord>klant` | 1300 | 1× response |
| 5640 | state | `bedrijf-b` | 0 | ok |
| 5640 | state | `bedrijf-a` | 0 | warn |
| 5640 | state | `antwoord` | 0 | ok |
| 6540 | highlight | `bedrijf-b` | 260 | uit |

**Tekstalternatief:** Twee installateurs, zelfde dienst, andere pagina. Een vraag reist van Klant naar AI-assistent. Een pakketje data reist van Bedrijf B naar AI-assistent. Een antwoord reist van AI-assistent naar Eén antwoord. Een antwoord reist van Eén antwoord naar Klant. Bedrijf B wordt gelukt. Bedrijf A wordt een waarschuwing. Eén antwoord wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Wat is het verschil tussen het doel van SEO en het doel van GEO?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op klant, assistent, bedrijf-b, bedrijf-a, antwoord, kanalen, fundament |

**Keuze:** Wat is het doel van GEO?

- **Begrepen, gekozen en geciteerd worden als bron door AI-systemen** ✓ — SEO: gevonden en gerangschikt worden door zoekmachines. GEO: gebruikt worden als bron voor het antwoord. SEO blijft het fundament; GEO bouwt erop. *(speelt 7 gebeurtenissen)*
- **In de top tien van de zoekresultaten staan** ✗ — Dat was vindbaarheid bij klassiek zoeken. In de nieuwe situatie is in de top tien staan niet meer het doel; de klant leest één antwoord. *(speelt 2 gebeurtenissen)*
- **Een gegarandeerd recept volgen om in ChatGPT te komen** ✗ — Er is geen openbaar algoritme en elk systeem kiest anders. Wie je een gegarandeerd recept verkoopt, verkoopt je iets anders. Alleen principes en metingen zijn betrouwbaar. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Klant, AI-assistent, Bedrijf B, Bedrijf A, Eén antwoord, Hele aanwezigheid, SEO-fundament.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2720 ms · **wat verandert:** Klant → AI-assistent, Bedrijf A → AI-assistent, Bedrijf B → AI-assistent, AI-assistent → Eén antwoord, Eén antwoord → Klant, Hele aanwezigheid → AI-assistent, SEO-fundament · Bedrijf B, SEO-fundament · Bedrijf A

**Uitleg**

GEO: je content en aanwezigheid zo inrichten dat AI-systemen je begrijpen, als bron kiezen en citeren. Vier verschuivingen: van term naar vraag, van ranking naar citatie, van klik naar vermelding, van één kanaal naar je hele aanwezigheid. Er is geen officieel GEO-algoritme; er zijn principes en metingen. SEO blijft het fundament. GEO bouwt erop.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op klant, assistent, bedrijf-b, bedrijf-a, antwoord, kanalen, fundament |
| 120 | travel | `klant>assistent` | 1300 | 1× request |
| 380 | travel | `bedrijf-a>assistent` | 1300 | 1× request |
| 640 | travel | `bedrijf-b>assistent` | 1300 | 1× request |
| 900 | travel | `assistent>antwoord` | 1300 | 1× request |
| 1160 | travel | `antwoord>klant` | 1300 | 1× request |
| 1420 | travel | `kanalen>assistent` | 1300 | 1× request |
| 1680 | state | `klant` | 0 | ok |
| 1680 | state | `bedrijf-b` | 0 | ok |
| 1680 | state | `kanalen` | 0 | ok |
| 1680 | state | `fundament` | 0 | ok |
| 1680 | state | `antwoord` | 0 | ok |
| 1680 | state | `assistent` | 0 | idle |
| 1680 | state | `bedrijf-a` | 0 | idle |

**Tekstalternatief:** Samengevat. Een vraag reist van Klant naar AI-assistent. Een vraag reist van Bedrijf A naar AI-assistent. Een vraag reist van Bedrijf B naar AI-assistent. Een vraag reist van AI-assistent naar Eén antwoord. Een vraag reist van Eén antwoord naar Klant. Een vraag reist van Hele aanwezigheid naar AI-assistent. SEO-fundament hoort bij Bedrijf B. SEO-fundament hoort bij Bedrijf A. Klant wordt gelukt. Bedrijf B wordt gelukt. Hele aanwezigheid wordt gelukt. SEO-fundament wordt gelukt. Eén antwoord wordt gelukt. AI-assistent wordt rustig. Bedrijf A wordt rustig.
