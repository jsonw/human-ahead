# Storyboard — Bouw je eerste briefing

Scène `bouw-je-eerste-briefing` · versie 1 · les: ai-assistenten/bouw-je-eerste-briefing · Werken met ChatGPT, Claude & AI-assistenten · module "Goede instructies geven"

Gegenereerd uit `src/content/scenes/bouw-je-eerste-briefing.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Een uitgeschreven briefing voor één echte taak van deze week.
- Je oude losse prompt als nulmeting, uitgevoerd in een apart gesprek.
- Een notitie over welk onderdeel het verschil maakte en welk onderdeel weg had gekund.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `taak` | Agenda | Taak van deze week | Mira: mail aan een twijfelende cliënt | (-9.32, 2.44) | — |
| `losse` | Prompt | Losse prompt | je nulmeting, bewaard | (-5.4, -1.48) | — |
| `materiaal` | Documenten | Materiaal | sessieaantekeningen en een eerdere mail | (-1.48, -5.4) | — |
| `briefing` | Prompt | Briefing | doel in één zin, drie criteria | (2.44, -9.32) | — |
| `gesprek1` | Chat | Gesprek 1 | met de losse prompt | (7.36, -0.48) | — |
| `gesprek2` | Chat | Gesprek 2 | met de briefing, apart | (3.44, 3.44) | — |
| `notitie` | Document | Notitie | wat maakte het verschil? | (-0.48, 7.36) | — |

## Verbindingen

`taak` → `losse` · `taak` → `briefing` · `materiaal` → `briefing` · `losse` → `gesprek1` · `briefing` → `gesprek2` · `gesprek1` → `notitie` · `gesprek2` → `notitie`

## Stappen

### 1. Kies een taak die echt af moet

**Soort:** Idee · **duur tijdlijn:** 1046 ms · **wat verandert:** Taak van deze week, Losse prompt, Taak van deze week → Losse prompt

**Uitleg**

Neem iets wat deze week af moet: een klantmail, een offertetoelichting, een LinkedIn-post, een samenvatting van een overleg. Twee eisen. Het moet tekst zijn die iemand anders gaat lezen, en je moet zelf kunnen beoordelen of het goed is.
Schrijf eerst op hoe je het zonder deze cursus zou vragen. Eén of twee zinnen, zoals je het echt zou typen. Dit is je nulmeting; bewaar hem.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `taak` | 560 | van below |
| 90 | enter | `losse` | 560 | van below |
| 0 | focus | `camera` | 900 | op taak, losse |
| 398 | draw | `taak>losse` | 528 |  |
| 1046 | state | `losse` | 0 | ok |

**Tekstalternatief:** Kies een taak die echt af moet. Verschijnt: Taak van deze week, Losse prompt. Taak van deze week leidt naar Losse prompt. Losse prompt wordt gelukt.

### 2. Schrijf het doel en zoek het materiaal

**Soort:** Techniek · **duur tijdlijn:** 4186 ms · **wat verandert:** Briefing, Materiaal, Taak van deze week → Briefing, Materiaal → Briefing

**Uitleg**

Doel in één zin: wat moet er gebeuren als de lezer klaar is met lezen? Niet 'informeren' maar 'akkoord geven', 'bellen', 'zich gehoord voelen en niet meer boos zijn'.
Zoek dan minimaal twee dingen: het brondocument waar de tekst over gaat en één voorbeeld van hoe jij klinkt als het goed gaat. Dit is de stap waar je de neiging krijgt om af te raffelen. Doe dat niet. Dit is het onderdeel dat het verschil maakt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `briefing` | 560 | van below |
| 90 | enter | `materiaal` | 560 | van below |
| 0 | focus | `camera` | 900 | op taak, losse, briefing, materiaal |
| 398 | highlight | `materiaal` | 260 | aan |
| 398 | draw | `taak>briefing` | 600 |  |
| 1118 | draw | `materiaal>briefing` | 528 |  |
| 1646 | travel | `materiaal>briefing` | 1300 | 1× data |
| 3026 | state | `materiaal` | 0 | ok |
| 3026 | state | `briefing` | 0 | busy |
| 3926 | highlight | `materiaal` | 260 | uit |

**Tekstalternatief:** Schrijf het doel en zoek het materiaal. Verschijnt: Briefing, Materiaal. Taak van deze week leidt naar Briefing. Een pakketje data reist van Materiaal naar Briefing. Materiaal wordt gelukt. Briefing wordt bezig.

### 3. Vul context, grenzen, vorm en criteria aan

**Soort:** Techniek · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

Context: alleen wat niet uit het materiaal blijkt. Grenzen: maximale lengte, wat er niet in mag. Vorm: mail, lijst, tabel; je of u; wat voorop staat. Criteria: drie dingen waarop jij zou afkeuren, als controleerbare eisen. 'Elke zin bevat informatie' is controleerbaar, 'pakkend' niet. Sluit af met: 'Als iets ontbreekt dat je nodig hebt, stel eerst één vraag.'

> **Als je criteria 'goed' of 'professioneel' zijn.** Stop en vraag je af wat je de laatste keer hebt veranderd aan een AI-tekst voordat je hem verstuurde. Te lang? Te glad? Verkeerde opening? Dat zijn je echte criteria.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op taak, losse, briefing, materiaal |
| 120 | highlight | `briefing` | 260 | aan |
| 120 | state | `briefing` | 0 | ok |
| 1020 | highlight | `briefing` | 260 | uit |

**Tekstalternatief:** Vul context, grenzen, vorm en criteria aan. Briefing wordt gelukt.

### 4. Voer beide versies uit, apart

**Soort:** Techniek · **duur tijdlijn:** 4358 ms · **wat verandert:** Gesprek 1, Gesprek 2, Losse prompt → Gesprek 1, Briefing → Gesprek 2

**Uitleg**

Open twee nieuwe gesprekken in dezelfde assistent. In het eerste plak je je losse prompt, in het tweede je volledige briefing. Twee aparte gesprekken, niet achter elkaar in hetzelfde gesprek. Anders profiteert de tweede versie van de context van de eerste en meet je niets.
Als het model in het tweede gesprek een vraag stelt in plaats van direct te schrijven: goed teken. Beantwoord de vraag en kijk wat er komt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `gesprek1` | 560 | van below |
| 90 | enter | `gesprek2` | 560 | van below |
| 0 | focus | `camera` | 900 | op taak, losse, briefing, materiaal, gesprek1, gesprek2 |
| 398 | draw | `losse>gesprek1` | 600 |  |
| 998 | travel | `losse>gesprek1` | 1300 | 1× request |
| 2378 | draw | `briefing>gesprek2` | 600 |  |
| 2978 | travel | `briefing>gesprek2` | 1300 | 1× request |
| 4358 | state | `gesprek1` | 0 | ok |
| 4358 | state | `gesprek2` | 0 | ok |

**Tekstalternatief:** Voer beide versies uit, apart. Verschijnt: Gesprek 1, Gesprek 2. Een vraag reist van Losse prompt naar Gesprek 1. Een vraag reist van Briefing naar Gesprek 2. Gesprek 1 wordt gelukt. Gesprek 2 wordt gelukt.

### 5. Vergelijk en noteer

**Soort:** Techniek · **duur tijdlijn:** 5356 ms · **wat verandert:** Notitie, Gesprek 1 → Notitie, Gesprek 2 → Notitie

**Uitleg**

Leg de twee resultaten naast elkaar. Hoeveel zou je aan elke versie moeten veranderen voordat je hem zou versturen? Welk onderdeel van de briefing zie je het duidelijkst terug in het verschil? Meestal het materiaal of het doel. En welk onderdeel had je kunnen weglaten zonder verlies? Niet elke taak heeft alle zes onderdelen nodig.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `notitie` | 560 | van below |
| 0 | focus | `camera` | 900 | op taak, losse, briefing, materiaal, gesprek1, gesprek2, notitie |
| 308 | highlight | `notitie` | 260 | aan |
| 308 | draw | `gesprek1>notitie` | 600 |  |
| 908 | travel | `gesprek1>notitie` | 1300 | 1× response |
| 2288 | draw | `gesprek2>notitie` | 528 |  |
| 2816 | travel | `gesprek2>notitie` | 1300 | 1× response |
| 4196 | state | `notitie` | 0 | ok |
| 5096 | highlight | `notitie` | 260 | uit |

**Tekstalternatief:** Vergelijk en noteer. Verschijnt: Notitie. Een antwoord reist van Gesprek 1 naar Notitie. Een antwoord reist van Gesprek 2 naar Notitie. Notitie wordt gelukt.

### 6. Mira: het verschil zat in haar aantekeningen

**Soort:** Voorbeeld · **duur tijdlijn:** 4260 ms · **wat verandert:** Materiaal → Briefing, Briefing → Gesprek 2, Gesprek 2 → Notitie

**Uitleg**

Mira kiest een mail aan een cliënt die na drie sessies twijfelt of ze doorgaat. Haar losse prompt levert een halve pagina met veel 'ik begrijp het volkomen'. Haar briefing heeft als doel: 'de cliënt voelt zich vrij om te stoppen én weet concreet wat de volgende drie sessies zouden opleveren'. Als materiaal plakt ze haar aantekeningen van sessie drie en een eerdere mail. Grens: maximaal 90 woorden, geen 'ik begrijp het'.
Haar notitie: 'Het verschil zat in mijn aantekeningen. Zonder die wist het model niet waar ze op vastliep, dus schreef het over twijfel in het algemeen.'

**Meetwaarden:** Aangepast vóór versturen = één woord

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op taak, losse, briefing, materiaal, gesprek1, gesprek2, notitie |
| 120 | travel | `materiaal>briefing` | 1300 | 1× data |
| 1500 | travel | `briefing>gesprek2` | 1300 | 1× request |
| 2880 | travel | `gesprek2>notitie` | 1300 | 1× response |
| 4260 | state | `gesprek1` | 0 | warn |
| 4260 | state | `gesprek2` | 0 | ok |
| 4260 | state | `notitie` | 0 | ok |

**Tekstalternatief:** Mira: het verschil zat in haar aantekeningen. Een pakketje data reist van Materiaal naar Briefing. Een vraag reist van Briefing naar Gesprek 2. Een antwoord reist van Gesprek 2 naar Notitie. Gesprek 1 wordt een waarschuwing. Gesprek 2 wordt gelukt. Notitie wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je plakt de briefing in hetzelfde gesprek, direct onder het antwoord op je losse prompt. Wat meet je dan?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op taak, losse, briefing, materiaal, gesprek1, gesprek2, notitie |

**Keuze:** Beide versies in één gesprek. Klopt de vergelijking?

- **Nee: de tweede versie profiteert van de context van de eerste** ✓ — Twee aparte gesprekken, niet achter elkaar in hetzelfde gesprek. Anders profiteert de tweede versie van de context van de eerste en meet je niets. *(speelt 7 gebeurtenissen)*
- **Ja: het is dezelfde assistent, dus het verschil is eerlijk** ✗ — Dezelfde assistent is goed, hetzelfde gesprek niet. De briefing leest dan alles mee wat er al stond, en je weet niet meer welk onderdeel het verschil maakte. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Taak van deze week, Losse prompt, Briefing, Materiaal, Gesprek 1, Gesprek 2, Notitie.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2460 ms · **wat verandert:** Taak van deze week → Losse prompt, Taak van deze week → Briefing, Materiaal → Briefing, Losse prompt → Gesprek 1, Briefing → Gesprek 2, Gesprek 1 → Notitie, Gesprek 2 → Notitie

**Uitleg**

Oefen op een echte taak; verzonnen voorbeelden leren je niets over je eigen gaten. Twee aparte gesprekken, anders meet je niets. Het verschil zit meestal in doel en materiaal. Noteer welk onderdeel het bij jou was. Bewaar de briefing en je toonvoorbeeld: je gaat ze hergebruiken.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op taak, losse, briefing, materiaal, gesprek1, gesprek2, notitie |
| 120 | travel | `materiaal>briefing` | 1300 | 1× request |
| 380 | travel | `losse>gesprek1` | 1300 | 1× request |
| 640 | travel | `briefing>gesprek2` | 1300 | 1× request |
| 900 | travel | `gesprek1>notitie` | 1300 | 1× request |
| 1160 | travel | `gesprek2>notitie` | 1300 | 1× request |
| 1420 | state | `losse` | 0 | ok |
| 1420 | state | `materiaal` | 0 | ok |
| 1420 | state | `briefing` | 0 | ok |
| 1420 | state | `gesprek1` | 0 | ok |
| 1420 | state | `gesprek2` | 0 | ok |
| 1420 | state | `notitie` | 0 | ok |

**Tekstalternatief:** Samengevat. Taak van deze week leidt naar Losse prompt. Taak van deze week leidt naar Briefing. Een vraag reist van Materiaal naar Briefing. Een vraag reist van Losse prompt naar Gesprek 1. Een vraag reist van Briefing naar Gesprek 2. Een vraag reist van Gesprek 1 naar Notitie. Een vraag reist van Gesprek 2 naar Notitie. Losse prompt wordt gelukt. Materiaal wordt gelukt. Briefing wordt gelukt. Gesprek 1 wordt gelukt. Gesprek 2 wordt gelukt. Notitie wordt gelukt.
