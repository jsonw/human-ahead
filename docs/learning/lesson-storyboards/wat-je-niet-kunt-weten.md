# Storyboard — Wat je niet kunt weten

Scène `wat-je-niet-kunt-weten` · versie 1 · les: seo-geo-ai-search/wat-je-niet-kunt-weten · SEO + GEO: gevonden worden in Google én AI · module "Concurrenten analyseren"

Gegenereerd uit `src/content/scenes/wat-je-niet-kunt-weten.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Welke vier dingen over antwoordmachines je van buiten niet kunt zien, en waarom dat geen reden is om te raden.
- Drie zekerheidsniveaus voor elke GEO-bewering: weten, aannemelijk, gissen.
- Hoe je een onverklaard verschil in je benchmark laat staan zonder het op te vullen met een verhaal.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `jij` | Ondernemer | Jij | Mira: 'onverklaard, oktober' | (-11.97, 1.47) | — |
| `assistent` | AI-assistent | Assistent | weging is niet openbaar | (-7.49, -3.01) | — |
| `weten` | Test | Weten | waarneembaar en controleerbaar | (-3.01, -7.49) | — |
| `aannemelijk` | Rapport | Aannemelijk | niet bevestigd | (1.47, -11.97) | — |
| `gissen` | Waarschuwing | Gissen | niet controleerbaar | (9.73, 0.77) | — |
| `plan` | Agenda | 90-dagenplan | alleen weten en aannemelijk | (5.25, 5.25) | — |
| `bureau` | Mens | Bureau | verklaring met garantie | (0.77, 9.73) | — |

## Verbindingen

`jij` → `assistent` · `weten` → `plan` · `aannemelijk` → `plan` · `bureau` → `jij` · `bureau` → `gissen` · `gissen` → `plan`

## Stappen

### 1. Een cel met 'onverklaard'

**Soort:** Probleem · **duur tijdlijn:** 2339 ms · **wat verandert:** Jij, Assistent, Jij → Assistent

**Uitleg**

Na de benchmark heb je misschien een concurrent die op alle zeven factoren gelijk of lager scoort en toch vaker als bron wordt gekozen. Dat voelt als een gat dat gevuld moet worden, en er is een hele markt die het graag voor je vult. Wie zegt het algoritme te kennen, raadt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `jij` | 560 | van below |
| 90 | enter | `assistent` | 560 | van below |
| 0 | focus | `camera` | 900 | op jij, assistent |
| 398 | draw | `jij>assistent` | 561 |  |
| 959 | travel | `jij>assistent` | 1300 | 1× request |
| 2339 | state | `assistent` | 0 | busy |

**Tekstalternatief:** Een cel met 'onverklaard'. Verschijnt: Jij, Assistent. Een vraag reist van Jij naar Assistent. Assistent wordt bezig.

### 2. Vier dingen buiten je zicht

**Soort:** Idee · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

De weging: welke factor hoeveel telt, per systeem en per type vraag. De trainingsdata: wat een model al over je branche wist voor het ging zoeken. De context van de vraagsteller: locatie, eerdere gesprekken, instellingen. De verandering: systemen passen hun bronkeuze aan zonder het te melden.
Dat is geen tekortkoming van jouw methode. Het is een eigenschap van het systeem waar je naar kijkt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op jij, assistent |
| 120 | highlight | `assistent` | 260 | aan |
| 120 | state | `assistent` | 0 | warn |
| 1020 | highlight | `assistent` | 260 | uit |

**Tekstalternatief:** Vier dingen buiten je zicht. Assistent wordt een waarschuwing.

### 3. Drie zekerheidsniveaus

**Soort:** Techniek · **duur tijdlijn:** 900 ms · **wat verandert:** Weten, Aannemelijk, Gissen

**Uitleg**

Weten: waarneembaar en controleerbaar, zoals of een pagina crawlbaar is, of je beschrijving overal gelijk is, welke pagina in jouw metingen is geciteerd. Aannemelijk: komt bij alle systemen terug, niet bevestigd, zoals gestructureerde data of eigen cijfers. Gissen: hoe een assistent vandaag bronnen weegt, lijstjes met 'de twaalf AI-rankingfactoren', elke garantie op vermelding.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `weten` | 560 | van below |
| 90 | enter | `aannemelijk` | 560 | van below |
| 180 | enter | `gissen` | 560 | van below |
| 0 | focus | `camera` | 900 | op jij, assistent, weten, aannemelijk, gissen |
| 488 | state | `weten` | 0 | ok |
| 488 | state | `gissen` | 0 | warn |
| 488 | state | `assistent` | 0 | idle |

**Tekstalternatief:** Drie zekerheidsniveaus. Verschijnt: Weten, Aannemelijk, Gissen. Weten wordt gelukt. Gissen wordt een waarschuwing. Assistent wordt rustig.

### 4. Wat in je plan hoort

**Soort:** Techniek · **duur tijdlijn:** 1748 ms · **wat verandert:** 90-dagenplan, Weten · 90-dagenplan, Aannemelijk · 90-dagenplan

**Uitleg**

Het raster en de audit zitten in de eerste kolom. Bijna alle adviezen in deze cursus zitten in de eerste twee. Aannemelijk doe je omdat het ook voor mensen en Google goed is, maar je verkoopt het niet als garantie. Wat in de derde kolom valt, hoort niet in je 90-dagenplan, hoe overtuigend het ook klinkt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `plan` | 560 | van below |
| 0 | focus | `camera` | 900 | op jij, assistent, weten, aannemelijk, gissen, plan |
| 308 | draw | `weten>plan` | 600 |  |
| 1028 | draw | `aannemelijk>plan` | 600 |  |
| 1748 | state | `plan` | 0 | ok |
| 1748 | state | `aannemelijk` | 0 | ok |
| 1748 | state | `gissen` | 0 | waiting |

**Tekstalternatief:** Wat in je plan hoort. Verschijnt: 90-dagenplan. Weten hoort bij 90-dagenplan. Aannemelijk hoort bij 90-dagenplan. 90-dagenplan wordt gelukt. Aannemelijk wordt gelukt.

### 5. Gissen, verkocht als weten

**Soort:** Probleem · **duur tijdlijn:** 3008 ms · **wat verandert:** Bureau, Bureau → Jij, Bureau · Gissen

**Uitleg**

Drie signalen. Een garantie op vermelding of positie: niemand kan die geven, omdat niemand de weging kent en antwoorden per keer variëren. Eén geheime factor die alles verklaart: zichtbaarheid komt uit zeven factoren tegelijk. En een methode zonder meetprotocol: wie je niet laat meten, wil niet dat je meet.

> **Wat Human Ahead belooft.** Nooit rankings of vermeldingen. Wel een meetlat en een plan.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `bureau` | 560 | van below |
| 0 | focus | `camera` | 900 | op jij, assistent, weten, aannemelijk, gissen, plan, bureau |
| 308 | draw | `bureau>jij` | 600 |  |
| 908 | travel | `bureau>jij` | 1300 | 1× request |
| 2288 | draw | `bureau>gissen` | 600 |  |
| 3008 | state | `bureau` | 0 | warn |
| 3008 | state | `gissen` | 0 | error |

**Tekstalternatief:** Gissen, verkocht als weten. Verschijnt: Bureau. Een vraag reist van Bureau naar Jij. Bureau hoort bij Gissen. Bureau wordt een waarschuwing. Gissen wordt een fout.

### 6. Mira laat de cel staan

**Soort:** Voorbeeld · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

In Mira's benchmark stond een coach die op zes van zeven factoren lager scoorde en toch in acht van de zestig antwoorden werd geciteerd, Mira in vijf. Een bureau bood een verklaring aan, met garantie. Mira schreef 'onverklaard, oktober' in de cel en veranderde niets aan haar plan. Twee rondes later stond de concurrent in twee van de zestig antwoorden; niets aan die pagina was veranderd.

> **Mira Coaching.** In dezelfde periode werd haar eigen artikel met de cijfers uit zestig trajecten voor het eerst geciteerd. Eén ronde is geen trend, en het werk in de eerste kolom wordt uiteindelijk zichtbaar.

**Meetwaarden:** Concurrent = 8 van 60, twee rondes later 2 · Mira = 5 van 60

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op jij, assistent, weten, aannemelijk, gissen, plan, bureau |
| 120 | highlight | `jij` | 260 | aan |
| 120 | state | `jij` | 0 | ok |
| 120 | state | `bureau` | 0 | idle |
| 120 | state | `plan` | 0 | ok |
| 1020 | highlight | `jij` | 260 | uit |

**Tekstalternatief:** Mira laat de cel staan. Jij wordt gelukt. Bureau wordt rustig. 90-dagenplan wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Een concurrent scoort lager op alle zeven factoren en wordt toch vaker geciteerd. Wat schrijf je op, en wat doe je?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op jij, assistent, weten, aannemelijk, gissen, plan, bureau |

**Keuze:** Een onverklaard verschil in je raster.

- **'Onverklaard' met datum, en volgende ronde opnieuw meten** ✓ — Vaak is het verschil over twee rondes verdwenen: een systeem dat anders koos. Blijft het, zoek dan naar waarneembare oorzaken buiten de pagina, zoals oudere beschrijvingen. *(speelt 5 gebeurtenissen)*
- **Een aannemelijke verklaring kiezen en je plan daarop aanpassen** ✗ — Dan bouw je op gissen. Wat je niet doet: een verhaal verzinnen en daarop bouwen. Gissen hoort niet in je plan. *(speelt 4 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Jij, Assistent, Weten, Aannemelijk, Gissen, 90-dagenplan, Bureau.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 1680 ms · **wat verandert:** Jij → Assistent, Weten · 90-dagenplan, Aannemelijk · 90-dagenplan, Bureau → Jij, Bureau · Gissen, Gissen · 90-dagenplan

**Uitleg**

De weging, de trainingsdata, de context van de vraagsteller en de veranderingen bij systemen blijven buiten zicht. Dat is een eigenschap van het systeem, geen fout in je methode. Elke GEO-bewering krijgt een niveau: weten, aannemelijk, gissen. De eerste twee gaan in je plan; de derde niet. Een onverklaard verschil laat je staan, met datum. Garanties op vermelding zijn gissen, verkocht als weten.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op jij, assistent, weten, aannemelijk, gissen, plan, bureau |
| 120 | travel | `jij>assistent` | 1300 | 1× request |
| 380 | travel | `bureau>jij` | 1300 | 1× request |
| 640 | draw | `gissen>plan` | 561 |  |
| 760 | state | `jij` | 0 | ok |
| 760 | state | `assistent` | 0 | idle |
| 760 | state | `weten` | 0 | ok |
| 760 | state | `aannemelijk` | 0 | ok |
| 760 | state | `gissen` | 0 | warn |
| 760 | state | `plan` | 0 | ok |
| 760 | state | `bureau` | 0 | idle |

**Tekstalternatief:** Samengevat. Een vraag reist van Jij naar Assistent. Weten hoort bij 90-dagenplan. Aannemelijk hoort bij 90-dagenplan. Een vraag reist van Bureau naar Jij. Bureau hoort bij Gissen. Gissen hoort bij 90-dagenplan. Jij wordt gelukt. Assistent wordt rustig. Weten wordt gelukt. Aannemelijk wordt gelukt. Gissen wordt een waarschuwing. 90-dagenplan wordt gelukt. Bureau wordt rustig.
