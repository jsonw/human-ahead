# Storyboard — De zes onderdelen van een briefing

Scène `de-zes-onderdelen-van-een-briefing` · versie 1 · les: ai-assistenten/de-zes-onderdelen-van-een-briefing · Werken met ChatGPT, Claude & AI-assistenten · module "Goede instructies geven"

Gegenereerd uit `src/content/scenes/de-zes-onderdelen-van-een-briefing.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Wat elk van de zes onderdelen van een briefing precies doet, en wat er misgaat als het ontbreekt.
- Welke onderdelen je kunt weglaten en welke nooit.
- Eén volledige briefing die je vandaag kunt kopiëren en aanpassen.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `doel` | Prompt | Doel | ondertekenen of bellen | (-13.98, 3.66) | — |
| `context` | Klant | Context | particulier, zorgen over geluid | (-8.1, -2.22) | — |
| `grenzen` | Grens | Grenzen | 120 woorden, geen korting | (-2.22, -8.1) | — |
| `materiaal` | Documenten | Materiaal | de offerte en twee eerdere mails | (3.66, -13.98) | — |
| `vorm` | E-mail | Vorm | e-mail, je-vorm | (11.04, -0.72) | — |
| `criteria` | Test | Criteria | klinkt als onze monteur | (5.16, 5.16) | — |
| `assistent` | AI-assistent | Assistent | vult elk gat met een gemiddelde | (-0.72, 11.04) | — |

## Verbindingen

`vorm` → `assistent` · `doel` → `assistent` · `context` → `assistent` · `grenzen` → `assistent` · `materiaal` → `assistent` · `criteria` → `assistent`

## Stappen

### 1. Elk gat wordt een gemiddelde

**Soort:** Probleem · **duur tijdlijn:** 2378 ms · **wat verandert:** Vorm, Assistent, Vorm → Assistent

**Uitleg**

Een briefing beantwoordt zes vragen die een goede collega ook zou stellen voordat hij aan het werk gaat. Niet omdat het model dom is, maar omdat het bij elke onbeantwoorde vraag zelf een gemiddeld antwoord invult. Een gemiddeld antwoord klinkt als iedereen.

> **Halve briefing bij Van Dijk.** 'Schrijf een vriendelijke mail bij deze offerte.' De kantoormedewerker herschreef het resultaat elke keer vrijwel helemaal: te lang, te glad, en de klant moest zelf uitzoeken wat de volgende stap was.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `vorm` | 560 | van below |
| 90 | enter | `assistent` | 560 | van below |
| 0 | focus | `camera` | 900 | op vorm, assistent |
| 398 | draw | `vorm>assistent` | 600 |  |
| 998 | travel | `vorm>assistent` | 1300 | 1× request |
| 2378 | state | `assistent` | 0 | warn |

**Tekstalternatief:** Elk gat wordt een gemiddelde. Verschijnt: Vorm, Assistent. Een vraag reist van Vorm naar Assistent. Assistent wordt een waarschuwing.

### 2. Doel stuurt, context vult in

**Soort:** Techniek · **duur tijdlijn:** 4358 ms · **wat verandert:** Doel, Context, Doel → Assistent, Context → Assistent

**Uitleg**

Niet 'schrijf een mail', maar 'schrijf een mail die deze klant laat instemmen met een verplaatsing van de afspraak zonder dat hij zich weggeschoven voelt'. Het doel bepaalt elke keuze die het model daarna maakt: toon, lengte, volgorde, wat voorop staat. Ontbreekt het doel, dan krijg je tekst die correct is en nergens heen gaat.
Context: voor wie is het, wat weet die persoon al, wat is er eerder gebeurd? Ontbreekt de context, dan gokt het model wie je klanten zijn. Het gokt meestal: middelgroot, Engelstalig, corporate.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `doel` | 560 | van below |
| 90 | enter | `context` | 560 | van below |
| 0 | focus | `camera` | 900 | op vorm, assistent, doel, context |
| 398 | draw | `doel>assistent` | 600 |  |
| 998 | travel | `doel>assistent` | 1300 | 1× request |
| 2378 | draw | `context>assistent` | 600 |  |
| 2978 | travel | `context>assistent` | 1300 | 1× request |
| 4358 | state | `doel` | 0 | ok |
| 4358 | state | `context` | 0 | ok |
| 4358 | state | `assistent` | 0 | busy |

**Tekstalternatief:** Doel stuurt, context vult in. Verschijnt: Doel, Context. Een vraag reist van Doel naar Assistent. Een vraag reist van Context naar Assistent. Doel wordt gelukt. Context wordt gelukt. Assistent wordt bezig.

### 3. Grenzen: het goedkoopste onderdeel

**Soort:** Techniek · **duur tijdlijn:** 2188 ms · **wat verandert:** Grenzen, Grenzen · Assistent

**Uitleg**

Maximaal 150 woorden. Geen uitroeptekens. Geen kortingen aanbieden. Geen juridische claims. Grenzen zijn het goedkoopste onderdeel: één regel voorkomt een hele redactieronde. Ontbreken ze, dan krijg je te lang, te enthousiast en te veel aannames.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `grenzen` | 560 | van below |
| 0 | focus | `camera` | 900 | op vorm, assistent, doel, context, grenzen |
| 308 | highlight | `grenzen` | 260 | aan |
| 308 | draw | `grenzen>assistent` | 600 |  |
| 1028 | state | `grenzen` | 0 | ok |
| 1928 | highlight | `grenzen` | 260 | uit |

**Tekstalternatief:** Grenzen: het goedkoopste onderdeel. Verschijnt: Grenzen. Grenzen hoort bij Assistent. Grenzen wordt gelukt.

### 4. Materiaal maakt het van jou

**Soort:** Techniek · **duur tijdlijn:** 3448 ms · **wat verandert:** Materiaal, Materiaal → Assistent

**Uitleg**

Je vorige nieuwsbrief. De offerte waar deze mail over gaat. Drie posts die goed werkten. Dit is het onderdeel dat het vaakst wordt vergeten en het grootste verschil maakt. Zonder materiaal schrijft het model uit zijn algemene geheugen. Met materiaal schrijft het uit jóuw werkelijkheid. Twee goede voorbeelden van hoe jij klinkt, doen meer dan tien regels uitleg over je toon.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `materiaal` | 560 | van below |
| 0 | focus | `camera` | 900 | op vorm, assistent, doel, context, grenzen, materiaal |
| 308 | highlight | `materiaal` | 260 | aan |
| 308 | draw | `materiaal>assistent` | 600 |  |
| 908 | travel | `materiaal>assistent` | 1300 | 1× data |
| 2288 | state | `materiaal` | 0 | ok |
| 3188 | highlight | `materiaal` | 260 | uit |

**Tekstalternatief:** Materiaal maakt het van jou. Verschijnt: Materiaal. Een pakketje data reist van Materiaal naar Assistent. Materiaal wordt gelukt.

### 5. Vorm en kwaliteitscriteria

**Soort:** Techniek · **duur tijdlijn:** 2336 ms · **wat verandert:** Criteria, Vorm → Assistent, Criteria · Assistent

**Uitleg**

Vorm ontbreekt zelden helemaal, maar is vaak te vaag. 'Een overzicht' kan alles zijn. 'Een tabel met per optie: kosten, doorlooptijd, risico' kan maar één ding zijn.
Kwaliteitscriteria zijn het onderdeel dat niemand opschrijft en iedereen wél in zijn hoofd heeft. Als je criteria benoemt, kan het model er zelf op controleren. Als je ze niet benoemt, controleer jij ze achteraf, elke keer opnieuw.

> **Stel eerst één vraag.** 'Stel eerst één vraag in plaats van het in te vullen' is de goedkoopste kwaliteitsmaatregel die er is. Een model dat mag gokken, gokt. Een model dat mag vragen, vraagt precies naar het onderdeel dat jij vergat.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `criteria` | 560 | van below |
| 0 | focus | `camera` | 900 | op vorm, assistent, doel, context, grenzen, materiaal, criteria |
| 308 | travel | `vorm>assistent` | 1300 | 1× request |
| 1688 | draw | `criteria>assistent` | 528 |  |
| 2336 | state | `vorm` | 0 | ok |
| 2336 | state | `criteria` | 0 | ok |
| 2336 | state | `assistent` | 0 | ok |

**Tekstalternatief:** Vorm en kwaliteitscriteria. Verschijnt: Criteria. Een vraag reist van Vorm naar Assistent. Criteria hoort bij Assistent. Vorm wordt gelukt. Criteria wordt gelukt. Assistent wordt gelukt.

### 6. Van Dijk: tien regels, twee minuten

**Soort:** Voorbeeld · **duur tijdlijn:** 4260 ms · **wat verandert:** Materiaal → Assistent, Doel → Assistent, Context → Assistent

**Uitleg**

Toen de kantoormedewerker van Van Dijk de twee mails erbij plakte die de eigenaar zelf ooit schreef en waar klanten positief op reageerden, veranderde de toon in één keer. Toen ze het doel toevoegde ('ondertekenen of bellen binnen een week') kreeg elke mail een duidelijk slot. De criteria ('klinkt als onze monteur') deden de rest.
Haar briefing is nu een vast blok van tien regels waarin ze per klant alleen de context verandert.

**Meetwaarden:** Offertemails per week = zo'n vijftien · Redigeren = twee minuten in plaats van tien

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op vorm, assistent, doel, context, grenzen, materiaal, criteria |
| 120 | travel | `materiaal>assistent` | 1300 | 1× data |
| 1500 | travel | `doel>assistent` | 1300 | 1× request |
| 2880 | travel | `context>assistent` | 1300 | 1× request |
| 4260 | state | `assistent` | 0 | ok |
| 4260 | state | `materiaal` | 0 | ok |
| 4260 | state | `doel` | 0 | ok |

**Tekstalternatief:** Van Dijk: tien regels, twee minuten. Een pakketje data reist van Materiaal naar Assistent. Een vraag reist van Doel naar Assistent. Een vraag reist van Context naar Assistent. Assistent wordt gelukt. Materiaal wordt gelukt. Doel wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

De weglaatregel: je mag een onderdeel weglaten als je zeker weet dat het model het goed zou invullen. Welke twee laat je nooit weg bij iets dat naar buiten gaat?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op vorm, assistent, doel, context, grenzen, materiaal, criteria |

**Keuze:** Een mail aan een klant. Wat laat je nooit weg?

- **Doel en materiaal** ✓ — Doel en materiaal mogen eigenlijk nooit weg bij iets dat naar buiten gaat. Vorm mag vaak weg bij een korte vraag, en context beschrijf je alleen voor wat het model niet uit het materiaal kan halen. *(speelt 6 gebeurtenissen)*
- **Vorm en context** ✗ — Vorm mag vaak weg bij een korte vraag. Zonder doel krijg je tekst die correct is en nergens heen gaat; zonder materiaal schrijft het model uit zijn algemene geheugen. *(speelt 4 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Vorm, Assistent, Doel, Context, Grenzen, Materiaal, Criteria.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2200 ms · **wat verandert:** Vorm → Assistent, Doel → Assistent, Context → Assistent, Grenzen · Assistent, Materiaal → Assistent, Criteria · Assistent

**Uitleg**

Zes onderdelen, zes functies: doel stuurt, context vult in, grenzen beperken, materiaal maakt het van jou, vorm bepaalt het uiterlijk, criteria maken zelfcontrole mogelijk. Doel en materiaal laat je nooit weg bij iets dat naar buiten gaat. Twee goede voorbeelden doen meer dan tien regels uitleg over je toon. Laat het model vragen stellen in plaats van gaten invullen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op vorm, assistent, doel, context, grenzen, materiaal, criteria |
| 120 | travel | `vorm>assistent` | 1300 | 1× request |
| 380 | travel | `doel>assistent` | 1300 | 1× request |
| 640 | travel | `context>assistent` | 1300 | 1× request |
| 900 | travel | `materiaal>assistent` | 1300 | 1× request |
| 1160 | state | `doel` | 0 | ok |
| 1160 | state | `context` | 0 | ok |
| 1160 | state | `grenzen` | 0 | ok |
| 1160 | state | `materiaal` | 0 | ok |
| 1160 | state | `vorm` | 0 | ok |
| 1160 | state | `criteria` | 0 | ok |
| 1160 | state | `assistent` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Vorm naar Assistent. Een vraag reist van Doel naar Assistent. Een vraag reist van Context naar Assistent. Grenzen hoort bij Assistent. Een vraag reist van Materiaal naar Assistent. Criteria hoort bij Assistent. Doel wordt gelukt. Context wordt gelukt. Grenzen wordt gelukt. Materiaal wordt gelukt. Vorm wordt gelukt. Criteria wordt gelukt. Assistent wordt gelukt.
