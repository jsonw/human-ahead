# Storyboard — Zes vragen vóór elk stuk

Scène `zes-vragen-voor-generatie` · versie 1 · les: ai-content/doel-doelgroep-onderwerp-vorm-verspreiding-conversie · AI Content Engine · module "Strategie vóór generatie"

Gegenereerd uit `src/content/scenes/zes-vragen-voor-generatie.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- De zes vragen die elk contentstuk moet kunnen beantwoorden.
- Waarom meer content zonder deze zes vooral meer ruis is.
- Hoe de zes antwoorden tegelijk je briefing aan de assistent zijn.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `assistent` | AI-assistent | AI-assistent |  | (-9.32, 2.44) | — |
| `fabriek` | Waarschuwing | Contentfabriek | ruis op schaal | (-5.4, -1.48) | — |
| `vragen` | Document | Zes vragen | zes regels per stuk | (-1.48, -5.4) | — |
| `lezer` | Klant | Lezer | een persoon in een situatie | (2.44, -9.32) | — |
| `stuk` | Artikel | Contentstuk |  | (7.36, -0.48) | — |
| `kanaal` | E-mail | Verspreiding | LinkedIn, nieuwsbrief, zoekmachine | (3.44, 3.44) | — |
| `stap` | Goedkeuring | Volgende stap | pagina, gesprek, inschrijving | (-0.48, 7.36) | — |

## Verbindingen

`assistent` → `stuk` · `stuk` → `lezer` · `vragen` → `lezer` · `stuk` → `kanaal` · `kanaal` → `lezer` · `lezer` → `stap` · `vragen` → `assistent`

## Stappen

### 1. Meer content is precies het probleem

**Soort:** Probleem · **duur tijdlijn:** 4818 ms · **wat verandert:** Contentfabriek, AI-assistent, Contentstuk, Lezer, AI-assistent → Contentstuk, Contentstuk → Lezer

**Uitleg**

Met AI maak je in een middag een maand aan content. Tien posts per week zonder doel kosten je lezer aandacht en leveren niets op. Het model schrijft prima; wat ontbreekt is een reden om te bestaan.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `fabriek` | 560 | van below |
| 90 | enter | `assistent` | 560 | van below |
| 180 | enter | `stuk` | 560 | van below |
| 270 | enter | `lezer` | 560 | van below |
| 0 | focus | `camera` | 900 | op fabriek, assistent, stuk, lezer |
| 578 | draw | `assistent>stuk` | 600 |  |
| 1178 | travel | `assistent>stuk` | 1300 | 3× response |
| 2838 | draw | `stuk>lezer` | 600 |  |
| 3438 | travel | `stuk>lezer` | 1300 | 1× data |
| 4818 | state | `fabriek` | 0 | error |
| 4818 | state | `lezer` | 0 | warn |

**Tekstalternatief:** Meer content is precies het probleem. Verschijnt: Contentfabriek, AI-assistent, Contentstuk, Lezer. Een antwoord reist van AI-assistent naar Contentstuk. Een pakketje data reist van Contentstuk naar Lezer. Contentfabriek wordt een fout. Lezer wordt een waarschuwing.

### 2. Zes vragen, per stuk

**Soort:** Idee · **duur tijdlijn:** 1468 ms · **wat verandert:** Zes vragen

**Uitleg**

Doel, doelgroep, onderwerp, vorm, verspreiding, conversie. Zes regels, in twee minuten. Kun je er één niet beantwoorden, dan maak je het stuk niet.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `vragen` | 560 | van below |
| 0 | focus | `camera` | 900 | op fabriek, assistent, stuk, lezer, vragen |
| 308 | highlight | `vragen` | 260 | aan |
| 308 | state | `fabriek` | 0 | idle |
| 1208 | highlight | `vragen` | 260 | uit |

**Tekstalternatief:** Zes vragen, per stuk. Verschijnt: Zes vragen. Contentfabriek wordt rustig.

### 3. Doelgroep en onderwerp: de lezer

**Soort:** Techniek · **duur tijdlijn:** 900 ms · **wat verandert:** Zes vragen · Lezer

**Uitleg**

Niet "ondernemers" maar de eigenaar van een webshop die twijfelt of hij zijn klantenservice moet uitbesteden. En het onderwerp is de vraag die hij letterlijk zou stellen. Lukt vraag drie niet, dan is het onderwerp nog niet scherp.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op fabriek, assistent, stuk, lezer, vragen |
| 120 | draw | `vragen>lezer` | 528 |  |
| 768 | state | `lezer` | 0 | ok |

**Tekstalternatief:** Doelgroep en onderwerp: de lezer. Zes vragen hoort bij Lezer. Lezer wordt gelukt.

### 4. Verspreiding en conversie

**Soort:** Techniek · **duur tijdlijn:** 6266 ms · **wat verandert:** Verspreiding, Volgende stap, Contentstuk → Verspreiding, Verspreiding → Lezer, Lezer → Volgende stap

**Uitleg**

Hoe komt het stuk bij de lezer: zoekmachine, nieuwsbrief, LinkedIn, een link in een offerte? En wat is de volgende stap die je aanbiedt? Zonder volgende stap is het stuk een doodlopende straat. Lukt vraag zes niet, dan is er geen reden om het te maken.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `kanaal` | 560 | van below |
| 90 | enter | `stap` | 560 | van below |
| 0 | focus | `camera` | 900 | op fabriek, assistent, stuk, lezer, vragen, kanaal, stap |
| 398 | draw | `stuk>kanaal` | 528 |  |
| 926 | travel | `stuk>kanaal` | 1300 | 1× data |
| 2306 | draw | `kanaal>lezer` | 600 |  |
| 2906 | travel | `kanaal>lezer` | 1300 | 1× data |
| 4286 | draw | `lezer>stap` | 600 |  |
| 4886 | travel | `lezer>stap` | 1300 | 1× ok |
| 6266 | state | `stap` | 0 | ok |

**Tekstalternatief:** Verspreiding en conversie. Verschijnt: Verspreiding, Volgende stap. Een pakketje data reist van Contentstuk naar Verspreiding. Een pakketje data reist van Verspreiding naar Lezer. Een bevestiging reist van Lezer naar Volgende stap. Volgende stap wordt gelukt.

### 5. De zes regels zijn je briefing

**Soort:** Voorbeeld · **duur tijdlijn:** 3480 ms · **wat verandert:** Zes vragen → AI-assistent, AI-assistent → Contentstuk

**Uitleg**

Pas als alle zes staan, open je de assistent en geef je de zes regels mee. Het accountantskantoor met vijftien belastingposts en nul aanvragen schreef één post met zes antwoorden: drie aanvragen in een week. Niet omdat het model beter schreef, maar omdat er eindelijk iets te schrijven was.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op fabriek, assistent, stuk, lezer, vragen, kanaal, stap |
| 120 | draw | `vragen>assistent` | 600 |  |
| 720 | travel | `vragen>assistent` | 1300 | 1× data |
| 2100 | travel | `assistent>stuk` | 1300 | 1× response |
| 3480 | state | `stuk` | 0 | ok |
| 3480 | state | `assistent` | 0 | ok |

**Tekstalternatief:** De zes regels zijn je briefing. Een pakketje data reist van Zes vragen naar AI-assistent. Een antwoord reist van AI-assistent naar Contentstuk. Contentstuk wordt gelukt. AI-assistent wordt gelukt.

### 6. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Vijftien posts, veel likes van collega's, nul aanvragen. Welke twee vragen lieten zien dat deze stukken niet gemaakt hadden moeten worden?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op fabriek, assistent, stuk, lezer, vragen, kanaal, stap |

**Keuze:** Welke twee vragen?

- **Onderwerp en conversie: geen letterlijke klantvraag, geen volgende stap** ✓ — Die twee laten het vaakst zien dat een stuk niet gemaakt moet worden. Zonder vraag en zonder volgende stap is er geen reden. *(speelt 5 gebeurtenissen)*
- **Vorm en verspreiding: het hadden video's moeten zijn** ✗ — De vorm volgt uit waar de lezer leest. Het probleem zat eerder: er was geen vraag van een lezer en geen volgende stap. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Contentfabriek, AI-assistent, Contentstuk, Lezer, Zes vragen, Verspreiding, Volgende stap.

### 7. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2720 ms · **wat verandert:** AI-assistent → Contentstuk, Contentstuk → Lezer, Zes vragen · Lezer, Contentstuk → Verspreiding, Verspreiding → Lezer, Lezer → Volgende stap, Zes vragen → AI-assistent

**Uitleg**

Zes vragen per stuk: doel, doelgroep, onderwerp, vorm, verspreiding, conversie. Kun je er één niet beantwoorden, maak het stuk niet. De zes antwoorden zijn tegelijk je briefing aan de assistent.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op fabriek, assistent, stuk, lezer, vragen, kanaal, stap |
| 120 | travel | `assistent>stuk` | 1300 | 1× request |
| 380 | travel | `stuk>lezer` | 1300 | 1× request |
| 640 | travel | `stuk>kanaal` | 1300 | 1× request |
| 900 | travel | `kanaal>lezer` | 1300 | 1× request |
| 1160 | travel | `lezer>stap` | 1300 | 1× request |
| 1420 | travel | `vragen>assistent` | 1300 | 1× request |
| 1680 | state | `stuk` | 0 | ok |
| 1680 | state | `lezer` | 0 | ok |
| 1680 | state | `fabriek` | 0 | idle |

**Tekstalternatief:** Samengevat. Een vraag reist van AI-assistent naar Contentstuk. Een vraag reist van Contentstuk naar Lezer. Zes vragen hoort bij Lezer. Een vraag reist van Contentstuk naar Verspreiding. Een vraag reist van Verspreiding naar Lezer. Een vraag reist van Lezer naar Volgende stap. Een vraag reist van Zes vragen naar AI-assistent. Contentstuk wordt gelukt. Lezer wordt gelukt. Contentfabriek wordt rustig.
