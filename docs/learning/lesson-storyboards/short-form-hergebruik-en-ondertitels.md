# Storyboard — Van één opname naar tien clips

Scène `short-form-hergebruik-en-ondertitels` · versie 1 · les: ai-content/short-form-hergebruik-en-ondertitels · AI Content Engine · module "Video en audio"

Gegenereerd uit `src/content/scenes/short-form-hergebruik-en-ondertitels.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Waarom één lange opname de beste bron is voor tien korte video's.
- De zes stappen van opname naar geplaatste clip, en welke AI voor je doet.
- Waarom ondertitels standaard zijn en wat je er altijd zelf in controleert.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `opname` | Video | Lange opname | twintig minuten gesprek | (-6.52, 1.71) | — |
| `transcript` | Transcript | Transcript | met tijdstempels | (-3.78, -1.04) | — |
| `assistent` | AI-assistent | Assistent | vijftien kandidaten | (-1.04, -3.78) | — |
| `momenten` | Rangschikking | Momenten | jij kiest er tien | (1.71, -6.52) | — |
| `clip` | Video | Clip | begint midden in de kern | (5.15, -0.34) | — |
| `ondertitels` | Test | Ondertitels | namen, cijfers, vaktermen | (2.41, 2.41) | — |
| `reeks` | Agenda | Plaatsen | één per keer, als reeks | (-0.34, 5.15) | — |

## Verbindingen

`opname` → `transcript` · `transcript` → `assistent` · `assistent` → `momenten` · `momenten` → `clip` · `clip` → `ondertitels` · `ondertitels` → `reeks`

## Stappen

### 1. Eén opname, tien clips

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Lange opname, Clip

**Uitleg**

Tien korte video's opnemen kost tien keer voorbereiding, tien keer camera klaarzetten, tien keer "nog één take". Eén gesprek van twintig minuten opnemen kost één middag en levert, als je weet waar je moet knippen, diezelfde tien clips op. Met als bonus dat ze beter zijn.
De lange opname is het kernstuk; de clips zijn de afgeleiden.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `opname` | 560 | van below |
| 90 | enter | `clip` | 560 | van below |
| 0 | focus | `camera` | 900 | op opname, clip |

**Tekstalternatief:** Eén opname, tien clips. Verschijnt: Lange opname, Clip.

### 2. Een gesprek, geen monoloog

**Soort:** Techniek · **duur tijdlijn:** 2216 ms · **wat verandert:** Transcript, Lange opname → Transcript

**Uitleg**

Laat iemand je vragen stellen: een collega, een klant die het goedvindt, of desnoods je assistent die je een vragenlijst voorleest. Antwoorden op vragen zijn spontaner en korter dan uitleg die je zelf begint.
Het transcript maak je automatisch, met tijdstempels, zodat je straks op de seconde kunt knippen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `transcript` | 560 | van below |
| 0 | focus | `camera` | 900 | op opname, clip, transcript |
| 308 | draw | `opname>transcript` | 528 |  |
| 836 | travel | `opname>transcript` | 1300 | 1× data |
| 2216 | state | `opname` | 0 | ok |
| 2216 | state | `transcript` | 0 | ok |

**Tekstalternatief:** Een gesprek, geen monoloog. Verschijnt: Transcript. Een pakketje data reist van Lange opname naar Transcript. Lange opname wordt gelukt. Transcript wordt gelukt.

### 3. Momenten: het model vindt, jij kiest

**Soort:** Techniek · **duur tijdlijn:** 4494 ms · **wat verandert:** Assistent, Momenten, Transcript → Assistent, Assistent → Momenten

**Uitleg**

Een moment is een plek waar je in dertig tot negentig seconden één ding zegt dat op zichzelf staat. Vraag het model om vijftien kandidaten met tijdstempel, begin- en eindzin, en in één regel waarom dit moment werkt.
Jij kiest er tien. Het model is goed in het vinden van afgeronde stukjes; het weet niet welke stukjes voor jouw klanten belangrijk zijn.

> **Van Dijk: vijftien kandidaten, tien clips.** Vijf kandidaten gaan eruit: te lang, of te afhankelijk van wat ervoor werd gezegd. Eén die blijft: de eigenaar die uitlegt waarom hij een warmtepomp soms afraadt, 48 seconden. Dat is een clip die geen concurrent zou maken.

**Meetwaarden:** Momenten = 15 kandidaten, 10 gekozen

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `assistent` | 560 | van below |
| 90 | enter | `momenten` | 560 | van below |
| 0 | focus | `camera` | 900 | op opname, clip, transcript, assistent, momenten |
| 398 | draw | `transcript>assistent` | 528 |  |
| 926 | travel | `transcript>assistent` | 1300 | 1× data |
| 2306 | draw | `assistent>momenten` | 528 |  |
| 2834 | travel | `assistent>momenten` | 1300 | 3× response |
| 4494 | state | `assistent` | 0 | ok |
| 4494 | state | `momenten` | 0 | busy |

**Tekstalternatief:** Momenten: het model vindt, jij kiest. Verschijnt: Assistent, Momenten. Een pakketje data reist van Transcript naar Assistent. Een antwoord reist van Assistent naar Momenten. Assistent wordt gelukt. Momenten wordt bezig.

### 4. Knippen: begin midden in de kern

**Soort:** Techniek · **duur tijdlijn:** 3260 ms · **wat verandert:** Momenten → Clip

**Uitleg**

Knip zo dat de clip begint midden in de kern. Niet bij de vraag, niet bij "nou, dat is een goede vraag", maar bij de zin die het antwoord is. De eerste twee seconden bepalen of iemand blijft.
Elke clip moet op zichzelf staan: wie hem ziet, heeft de rest van de opname niet gezien en gaat hem ook niet zoeken.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op opname, clip, transcript, assistent, momenten |
| 120 | highlight | `clip` | 260 | aan |
| 120 | draw | `momenten>clip` | 600 |  |
| 720 | travel | `momenten>clip` | 1300 | 1× request |
| 2100 | state | `momenten` | 0 | ok |
| 2100 | state | `clip` | 0 | ok |
| 3000 | highlight | `clip` | 260 | uit |

**Tekstalternatief:** Knippen: begin midden in de kern. Een vraag reist van Momenten naar Clip. Momenten wordt gelukt. Clip wordt gelukt.

### 5. Ondertitels: standaard, en altijd gecontroleerd

**Soort:** Probleem · **duur tijdlijn:** 2216 ms · **wat verandert:** Ondertitels, Clip → Ondertitels

**Uitleg**

Ondertitels staan op elke clip. Veel mensen kijken zonder geluid, en voor wie slecht hoort zijn ze de enige toegang. Automatische ondertiteling is goed genoeg als basis en nooit goed genoeg zonder controle.
Ze gaan voorspelbaar mis op dezelfde plekken: namen, cijfers en bedragen, vaktermen en merknamen, en alles wat je half uitspreekt. Een verkeerd bedrag in een ondertitel staat er in jouw naam.

> **Van Dijk: twee fouten in één clip.** De automatische ondertitels hadden "COP-waarde" veranderd in "kopwaarde" en een bedrag van 1.800 euro in 1.300. Twee minuten controle per clip; beide gevonden.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `ondertitels` | 560 | van below |
| 0 | focus | `camera` | 900 | op opname, clip, transcript, assistent, momenten, ondertitels |
| 308 | draw | `clip>ondertitels` | 528 |  |
| 836 | travel | `clip>ondertitels` | 1300 | 1× data |
| 2216 | state | `ondertitels` | 0 | warn |

**Tekstalternatief:** Ondertitels: standaard, en altijd gecontroleerd. Verschijnt: Ondertitels. Een pakketje data reist van Clip naar Ondertitels. Ondertitels wordt een waarschuwing.

### 6. Plaatsen: een reeks, geen stortvloed

**Soort:** Techniek · **duur tijdlijn:** 2216 ms · **wat verandert:** Plaatsen, Ondertitels → Plaatsen

**Uitleg**

Plaatsen doe je één clip per keer, met per clip de zes vragen uit module 1: doel, doelgroep, vraag, vorm, verspreiding, volgende stap. Tien clips in één week plaatsen is ruis; tien clips over vijf weken is een reeks.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `reeks` | 560 | van below |
| 0 | focus | `camera` | 900 | op opname, clip, transcript, assistent, momenten, ondertitels, reeks |
| 308 | draw | `ondertitels>reeks` | 528 |  |
| 836 | travel | `ondertitels>reeks` | 1300 | 1× ok |
| 2216 | state | `ondertitels` | 0 | ok |
| 2216 | state | `reeks` | 0 | ok |

**Tekstalternatief:** Plaatsen: een reeks, geen stortvloed. Verschijnt: Plaatsen. Een bevestiging reist van Ondertitels naar Plaatsen. Ondertitels wordt gelukt. Plaatsen wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Het model heeft vijftien momenten uit het transcript gehaald. Wie doet wat bij het kiezen?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op opname, clip, transcript, assistent, momenten, ondertitels, reeks |

**Keuze:** Wat doet het model, en wat doe jij?

- **Het model vindt afgeronde stukjes van de juiste lengte; jij kiest welke voor je klanten tellen** ✓ — Het model is goed in het vinden van afgeronde stukjes. Het weet niet welke stukjes voor jouw klanten belangrijk zijn. Dat verschil tussen de vijftien en de tien is wat jij toevoegt. *(speelt 5 gebeurtenissen)*
- **Het model kiest de tien beste; jij knipt alleen** ✗ — Dan publiceer je wat het model afgerond vindt, niet wat jouw klanten belangrijk vinden. Stap 3 is waar de kwaliteit zit, en die stap is van jou. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Lange opname, Clip, Transcript, Assistent, Momenten, Ondertitels, Plaatsen.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2720 ms · **wat verandert:** Lange opname → Transcript, Transcript → Assistent, Assistent → Momenten, Momenten → Clip, Clip → Ondertitels, Ondertitels → Plaatsen

**Uitleg**

Eén lange opname (een gesprek) is het kernstuk; tien clips zijn de afgeleiden. Transcript met tijdstempels, vijftien kandidaten van het model, tien keuzes van jou. Begin elke clip midden in de kern en laat hem op zichzelf staan. Ondertitels op elke clip, automatisch gemaakt en altijd gecontroleerd op namen, cijfers en vaktermen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op opname, clip, transcript, assistent, momenten, ondertitels, reeks |
| 120 | travel | `opname>transcript` | 1300 | 1× request |
| 380 | travel | `transcript>assistent` | 1300 | 1× request |
| 640 | travel | `assistent>momenten` | 1300 | 1× request |
| 900 | travel | `momenten>clip` | 1300 | 1× request |
| 1160 | travel | `clip>ondertitels` | 1300 | 1× request |
| 1420 | travel | `ondertitels>reeks` | 1300 | 1× request |
| 1680 | state | `opname` | 0 | ok |
| 1680 | state | `transcript` | 0 | ok |
| 1680 | state | `assistent` | 0 | idle |
| 1680 | state | `momenten` | 0 | ok |
| 1680 | state | `clip` | 0 | ok |
| 1680 | state | `ondertitels` | 0 | ok |
| 1680 | state | `reeks` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Lange opname naar Transcript. Een vraag reist van Transcript naar Assistent. Een vraag reist van Assistent naar Momenten. Een vraag reist van Momenten naar Clip. Een vraag reist van Clip naar Ondertitels. Een vraag reist van Ondertitels naar Plaatsen. Lange opname wordt gelukt. Transcript wordt gelukt. Assistent wordt rustig. Momenten wordt gelukt. Clip wordt gelukt. Ondertitels wordt gelukt. Plaatsen wordt gelukt.
