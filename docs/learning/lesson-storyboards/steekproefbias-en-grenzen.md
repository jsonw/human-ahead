# Storyboard — Steekproefbias en grenzen

Scène `steekproefbias-en-grenzen` · versie 1 · les: ai-marketing/steekproefbias-en-grenzen · AI Marketing · module "Klantonderzoek"

Gegenereerd uit `src/content/scenes/steekproefbias-en-grenzen.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Wie reviews schrijft en wie niet, en wat dat betekent voor wat je eruit kunt halen.
- Waarom AI-synthese een vertekende steekproef nog vertekender maakt.
- Drie correcties die je toepast voordat je op het onderzoek gaat bouwen.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `tevreden` | Klant | Zeer tevreden | schrijft reviews, zegt ja op interviews | (-13.87, 2.38) | — |
| `midden` | Klanten | Middengroep | prima, verder geen mening | (-3.87, -7.62) | — |
| `ontevreden` | Klant | Zeer ontevreden | schrijft reviews, fel | (-9.5, -2) | — |
| `afhakers` | Mens | Afhakers | in geen enkele bron | (2, -13.5) | — |
| `reviews` | Documenten | Reviews | de uitersten, in sterke woorden | (-2.62, 8.63) | — |
| `ai` | AI-assistent | AI-synthese | clustert, klinkt zeker | (2.38, 3.63) | — |
| `synthese` | Antwoord | Synthese | bron, aantal, periode, wie ontbreekt | (7.75, -1.75) | — |

## Verbindingen

`tevreden` → `reviews` · `ontevreden` → `reviews` · `reviews` → `ai` · `ai` → `synthese` · `midden` → `synthese` · `afhakers` → `synthese`

## Stappen

### 1. Wie reviews schrijft, en wie niet

**Soort:** Probleem · **duur tijdlijn:** 4448 ms · **wat verandert:** Zeer tevreden, Reviews, Zeer ontevreden, Zeer tevreden → Reviews, Zeer ontevreden → Reviews

**Uitleg**

Reviews schrijven de zeer tevreden en de zeer ontevreden. De klant die het prima vond, schrijft niets. Die middengroep is in de meeste bedrijven de grootste groep, en hij is onzichtbaar in je data.
Er zijn meer vertekeningen: wie je spreekt (fans en klagers), wat mensen typen, wat concurrenten schrijven, en wie afhaakt. De klant die een offerte kreeg en nooit meer reageerde, staat in geen enkele bron.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `tevreden` | 560 | van below |
| 90 | enter | `reviews` | 560 | van below |
| 180 | enter | `ontevreden` | 560 | van below |
| 0 | focus | `camera` | 900 | op tevreden, reviews, ontevreden |
| 488 | draw | `tevreden>reviews` | 600 |  |
| 1088 | travel | `tevreden>reviews` | 1300 | 1× request |
| 2468 | draw | `ontevreden>reviews` | 600 |  |
| 3068 | travel | `ontevreden>reviews` | 1300 | 1× request |
| 4448 | state | `reviews` | 0 | warn |
| 4448 | state | `midden` | 0 | waiting |
| 4448 | state | `afhakers` | 0 | waiting |

**Tekstalternatief:** Wie reviews schrijft, en wie niet. Verschijnt: Zeer tevreden, Reviews, Zeer ontevreden. Een vraag reist van Zeer tevreden naar Reviews. Een vraag reist van Zeer ontevreden naar Reviews. Reviews wordt een waarschuwing.

### 2. Waarom AI dit versterkt

**Soort:** Probleem · **duur tijdlijn:** 4354 ms · **wat verandert:** AI-synthese, Synthese, Reviews → AI-synthese, AI-synthese → Synthese

**Uitleg**

Een model dat clustert, zoekt patronen. Felle uitingen zijn duidelijke patronen. De genuanceerde review ('prima, een beetje duur, zou het weer doen') wordt bij 'gemengd' geveegd. De samenvatting beschrijft de uitersten, in zelfverzekerde taal, zonder te melden dat de steekproef scheef is.

> **Zelfverzekerd klinkt als representatief.** Een AI-synthese leest als een onderzoeksrapport. Dat is vorm, geen inhoud. Zet boven elke synthese met de hand wat de bron was, hoeveel uitingen, uit welke periode, en wie er ontbreekt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `ai` | 560 | van below |
| 90 | enter | `synthese` | 560 | van below |
| 0 | focus | `camera` | 900 | op tevreden, reviews, ontevreden, ai, synthese |
| 398 | draw | `reviews>ai` | 596 |  |
| 994 | travel | `reviews>ai` | 1300 | 1× data |
| 2374 | draw | `ai>synthese` | 600 |  |
| 2974 | travel | `ai>synthese` | 1300 | 1× response |
| 4354 | state | `ai` | 0 | busy |
| 4354 | state | `synthese` | 0 | warn |

**Tekstalternatief:** Waarom AI dit versterkt. Verschijnt: AI-synthese, Synthese. Een pakketje data reist van Reviews naar AI-synthese. Een antwoord reist van AI-synthese naar Synthese. AI-synthese wordt bezig. Synthese wordt een waarschuwing.

### 3. Correctie 1: taal en pijnpunten, geen cijfers

**Soort:** Techniek · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

'Klanten noemen onduidelijkheid over de prijs als pijnpunt' is een geldige conclusie. '80 procent van onze klanten is tevreden' is geen conclusie uit reviews; het is een conclusie uit de mensen die reviews schrijven. Wil je tevredenheid meten, stuur dan een korte vraag naar álle klanten van het afgelopen jaar.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op tevreden, reviews, ontevreden, ai, synthese |
| 120 | highlight | `reviews` | 260 | aan |
| 120 | state | `ai` | 0 | idle |
| 120 | state | `reviews` | 0 | ok |
| 1020 | highlight | `reviews` | 260 | uit |

**Tekstalternatief:** Correctie 1: taal en pijnpunten, geen cijfers. AI-synthese wordt rustig. Reviews wordt gelukt.

### 4. Correctie 2: zoek de stille groep en de afhakers op

**Soort:** Techniek · **duur tijdlijn:** 4358 ms · **wat verandert:** Middengroep, Afhakers, Middengroep → Synthese, Afhakers → Synthese

**Uitleg**

Bel drie klanten die nooit iets hebben geschreven en vraag wat ze zouden zeggen tegen een vriend die jou overweegt. Mail vijf mensen die een offerte kregen en niet reageerden: 'wat gaf de doorslag?' Je krijgt niet veel antwoorden; die je krijgt, zijn de waardevolste van je hele onderzoek.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `midden` | 560 | van below |
| 90 | enter | `afhakers` | 560 | van below |
| 0 | focus | `camera` | 900 | op tevreden, reviews, ontevreden, ai, synthese, midden, afhakers |
| 398 | draw | `midden>synthese` | 600 |  |
| 998 | travel | `midden>synthese` | 1300 | 1× request |
| 2378 | draw | `afhakers>synthese` | 600 |  |
| 2978 | travel | `afhakers>synthese` | 1300 | 1× request |
| 4358 | state | `midden` | 0 | ok |
| 4358 | state | `afhakers` | 0 | ok |

**Tekstalternatief:** Correctie 2: zoek de stille groep en de afhakers op. Verschijnt: Middengroep, Afhakers. Een vraag reist van Middengroep naar Synthese. Een vraag reist van Afhakers naar Synthese. Middengroep wordt gelukt. Afhakers wordt gelukt.

### 5. Correctie 3: laat het model de bias benoemen

**Soort:** Techniek · **duur tijdlijn:** 1500 ms · **wat verandert:** AI-synthese → Synthese

**Uitleg**

Voeg aan elke syntheseprompt toe: 'Benoem welke klantgroepen in deze data waarschijnlijk ondervertegenwoordigd zijn en welke conclusies daardoor niet getrokken kunnen worden.' Een model kan dat prima, als je het vraagt. Uit zichzelf doet het dat niet.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op tevreden, reviews, ontevreden, ai, synthese, midden, afhakers |
| 120 | travel | `ai>synthese` | 1300 | 1× response |
| 1500 | state | `ai` | 0 | ok |
| 1500 | state | `synthese` | 0 | ok |

**Tekstalternatief:** Correctie 3: laat het model de bias benoemen. Een antwoord reist van AI-synthese naar Synthese. AI-synthese wordt gelukt. Synthese wordt gelukt.

### 6. Mira: wat in geen enkele review stond

**Soort:** Voorbeeld · **duur tijdlijn:** 2660 ms · **wat verandert:** Afhakers → Synthese

**Uitleg**

Mira's reviews waren bijna allemaal lyrisch. Daar kun je geen campagne op bouwen. Ze mailde acht mensen die na een kennismakingsgesprek stil werden. Drie antwoordden, alle drie met een variant van: 'ik wist niet of mijn probleem groot genoeg was voor een coach.' Het werd het eerste bezwaar in haar boodschaphiërarchie.

**Meetwaarden:** Afhakers gemaild = 8 · Antwoordden = 3

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op tevreden, reviews, ontevreden, ai, synthese, midden, afhakers |
| 120 | highlight | `afhakers` | 260 | aan |
| 120 | travel | `afhakers>synthese` | 1300 | 1× request |
| 1500 | state | `afhakers` | 0 | ok |
| 1500 | state | `synthese` | 0 | ok |
| 2400 | highlight | `afhakers` | 260 | uit |

**Tekstalternatief:** Mira: wat in geen enkele review stond. Een vraag reist van Afhakers naar Synthese. Afhakers wordt gelukt. Synthese wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Uit 84 reviews komt: 'klanten vinden vooral prijs belangrijk'. Wat doe je voordat je de campagne op prijs bouwt?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op tevreden, reviews, ontevreden, ai, synthese, midden, afhakers |

**Keuze:** Prijs als hoofdthema?

- **Toetsen bij de stille groep: bel drie klanten die niets schreven** ✓ — Reviews geven je de taal en het pijnpunt van de uitersten. Blijft prijs overeind bij de stille groep, dan heb je bewijs. *(speelt 4 gebeurtenissen)*
- **Bouwen op prijs: het kwam het vaakst voor** ✗ — Het kwam het vaakst voor bij wie reviews schrijft. Zonder toets bij de stille groep had je een campagne voor je klagers gemaakt. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Zeer tevreden, Reviews, Zeer ontevreden, AI-synthese, Synthese, Middengroep, Afhakers.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2720 ms · **wat verandert:** Zeer tevreden → Reviews, Zeer ontevreden → Reviews, Reviews → AI-synthese, AI-synthese → Synthese, Middengroep → Synthese, Afhakers → Synthese

**Uitleg**

Reviews, interviews en zoekvragen komen van de uitersten; de stille middengroep en de afhakers ontbreken. AI-synthese versterkt dat: duidelijke clusters winnen, nuance verdwijnt, en het klinkt alsof het representatief is. Gebruik reviews voor taal en pijnpunten, nooit voor cijfers. Zoek de stille groep actief op en laat het model de bias benoemen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op tevreden, reviews, ontevreden, ai, synthese, midden, afhakers |
| 120 | travel | `tevreden>reviews` | 1300 | 1× request |
| 380 | travel | `ontevreden>reviews` | 1300 | 1× request |
| 640 | travel | `reviews>ai` | 1300 | 1× request |
| 900 | travel | `ai>synthese` | 1300 | 1× request |
| 1160 | travel | `midden>synthese` | 1300 | 1× request |
| 1420 | travel | `afhakers>synthese` | 1300 | 1× request |
| 1680 | state | `midden` | 0 | ok |
| 1680 | state | `afhakers` | 0 | ok |
| 1680 | state | `synthese` | 0 | ok |
| 1680 | state | `ai` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Zeer tevreden naar Reviews. Een vraag reist van Zeer ontevreden naar Reviews. Een vraag reist van Reviews naar AI-synthese. Een vraag reist van AI-synthese naar Synthese. Een vraag reist van Middengroep naar Synthese. Een vraag reist van Afhakers naar Synthese. Middengroep wordt gelukt. Afhakers wordt gelukt. Synthese wordt gelukt. AI-synthese wordt gelukt.
