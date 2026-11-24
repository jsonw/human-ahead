# Storyboard — Eén entiteit, vijf plekken, één vaste kern

Scène `entiteit-vijf-plekken` · versie 1 · les: seo-geo-ai-search/entiteitshelderheid-en-antwoordbaarheid · SEO + GEO: gevonden worden in Google én AI · module "GEO: Generative Engine Optimization"

Gegenereerd uit `src/content/scenes/entiteit-vijf-plekken.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Wat een entiteit is in de ogen van een zoeksysteem.
- De vijf plekken waar je bedrijfsbeschrijving hetzelfde moet zijn.
- Antwoordbaarheid: elke belangrijke pagina beantwoordt één vraag in de eerste twee zinnen.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `systeem` | Taalmodel | Zoeksysteem | zoekt één afgebakend ding | (-7.28, 1.91) | — |
| `site` | Website | Website |  | (-4.22, -1.16) | — |
| `gbp` | CRM | Bedrijfsprofiel |  | (-1.16, -4.22) | — |
| `linkedin` | Artikel | LinkedIn |  | (1.91, -7.28) | — |
| `reviews` | Beoordeling | Reviews |  | (5.75, -0.37) | — |
| `gids` | Map | Branchegids |  | (2.69, 2.69) | — |
| `entiteit` | Organisatie | Jouw bedrijf | naam · zin · diensten · locaties · mensen | (-0.37, 5.75) | — |

## Verbindingen

`site` → `systeem` · `gbp` → `systeem` · `linkedin` → `systeem` · `reviews` → `systeem` · `gids` → `systeem` · `systeem` → `site`

## Stappen

### 1. Een systeem zoekt een entiteit

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Zoeksysteem, Jouw bedrijf

**Uitleg**

Eén ding dat het als afgebakend herkent: een bedrijf met een naam, eigenschappen (wat, waar, voor wie) en relaties. Jouw bedrijf moet er één zijn, niet vier halve.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `systeem` | 560 | van below |
| 90 | enter | `entiteit` | 560 | van below |
| 0 | focus | `camera` | 900 | op systeem, entiteit |

**Tekstalternatief:** Een systeem zoekt een entiteit. Verschijnt: Zoeksysteem, Jouw bedrijf.

### 2. Vijf plekken, één vaste kern

**Soort:** Techniek · **duur tijdlijn:** 26986 ms · **wat verandert:** Website, Bedrijfsprofiel, LinkedIn, Reviews, Branchegids, Website → Zoeksysteem, Bedrijfsprofiel → Zoeksysteem, LinkedIn → Zoeksysteem, Reviews → Zoeksysteem, Branchegids → Zoeksysteem

**Uitleg**

Naam, één zin, diensten, locaties, mensen. Letterlijk gelijk op je website, bedrijfsprofiel, LinkedIn, reviewplatform en branchegids. Hoe meer bronnen hetzelfde zeggen, hoe zekerder het systeem.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `site` | 560 | van below |
| 90 | enter | `gbp` | 560 | van below |
| 180 | enter | `linkedin` | 560 | van below |
| 270 | enter | `reviews` | 560 | van below |
| 360 | enter | `gids` | 560 | van below |
| 0 | focus | `camera` | 900 | op systeem, entiteit, site, gbp, linkedin, reviews, gids |
| 668 | draw | `site>systeem` | 555 |  |
| 1223 | travel | `site>systeem` | 2189 | 1× data |
| 3492 | draw | `gbp>systeem` | 690 |  |
| 4182 | travel | `gbp>systeem` | 4375 | 1× data |
| 8637 | draw | `linkedin>systeem` | 824 |  |
| 9461 | travel | `linkedin>systeem` | 6564 | 1× data |
| 16105 | draw | `reviews>systeem` | 757 |  |
| 16862 | travel | `reviews>systeem` | 5468 | 1× data |
| 22410 | draw | `gids>systeem` | 657 |  |
| 23067 | travel | `gids>systeem` | 3839 | 1× data |
| 26986 | state | `entiteit` | 0 | ok |

**Tekstalternatief:** Vijf plekken, één vaste kern. Verschijnt: Website, Bedrijfsprofiel, LinkedIn, Reviews, Branchegids. Een pakketje data reist van Website naar Zoeksysteem. Een pakketje data reist van Bedrijfsprofiel naar Zoeksysteem. Een pakketje data reist van LinkedIn naar Zoeksysteem. Een pakketje data reist van Reviews naar Zoeksysteem. Een pakketje data reist van Branchegids naar Zoeksysteem. Jouw bedrijf wordt gelukt.

### 3. Eén afwijking maakt het beeld vaag

**Soort:** Probleem · **duur tijdlijn:** 6764 ms · **wat verandert:** LinkedIn → Zoeksysteem

**Uitleg**

Op LinkedIn heet je nog "Installatietechniek De Vries", op de site "De Vries Duurzaam". Voor het systeem zijn dat misschien twee bedrijven. Een vaag beeld wordt niet geciteerd.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op systeem, entiteit, site, gbp, linkedin, reviews, gids |
| 120 | travel | `linkedin>systeem` | 6564 | 1× error |
| 6764 | state | `linkedin` | 0 | error |
| 6764 | state | `entiteit` | 0 | warn |

**Tekstalternatief:** Eén afwijking maakt het beeld vaag. Een fout reist van LinkedIn naar Zoeksysteem. LinkedIn wordt een fout. Jouw bedrijf wordt een waarschuwing.

### 4. Antwoordbaarheid per pagina

**Soort:** Techniek · **duur tijdlijn:** 2944 ms · **wat verandert:** Zoeksysteem → Website

**Uitleg**

Elke belangrijke pagina beantwoordt één vraag, in de eerste twee zinnen. Test: lees alleen de eerste alinea. Weet je dan wat het antwoord is? Zo niet, dan weet het systeem het ook niet.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op systeem, entiteit, site, gbp, linkedin, reviews, gids |
| 120 | draw | `systeem>site` | 555 |  |
| 675 | travel | `systeem>site` | 2189 | 1× data |
| 2944 | state | `site` | 0 | ok |
| 2944 | state | `linkedin` | 0 | idle |
| 2944 | state | `entiteit` | 0 | ok |

**Tekstalternatief:** Antwoordbaarheid per pagina. Een pakketje data reist van Zoeksysteem naar Website. Website wordt gelukt. LinkedIn wordt rustig. Jouw bedrijf wordt gelukt.

### 5. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

AI mag je dienstenlijst ordenen en vergelijken. Wat mag AI níet bepalen?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op systeem, entiteit, site, gbp, linkedin, reviews, gids |

**Keuze:** Wat blijft van jou?

- **Wat je bedrijf is: naam, zin, diensten** ✓ — De vaste kern komt van jou. AI ordent; het verzint niet wat je bent. *(speelt 3 gebeurtenissen)*
- **Niets, AI mag alles herschrijven** ✗ — Een model dat je kern herschrijft, maakt per kanaal een variant. Dat is precies de afwijking die je wilt voorkomen. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Zoeksysteem, Jouw bedrijf, Website, Bedrijfsprofiel, LinkedIn, Reviews, Branchegids.

### 6. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 7204 ms · **wat verandert:** Website → Zoeksysteem, Bedrijfsprofiel → Zoeksysteem, LinkedIn → Zoeksysteem, Reviews → Zoeksysteem, Branchegids → Zoeksysteem, Zoeksysteem → Website

**Uitleg**

Eén entiteit: naam, één zin, diensten, locaties, mensen, letterlijk gelijk op vijf plekken. Elke belangrijke pagina beantwoordt één vraag in de eerste twee zinnen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op systeem, entiteit, site, gbp, linkedin, reviews, gids |
| 120 | travel | `site>systeem` | 2189 | 1× request |
| 380 | travel | `gbp>systeem` | 4375 | 1× request |
| 640 | travel | `linkedin>systeem` | 6564 | 1× request |
| 900 | travel | `reviews>systeem` | 5468 | 1× request |
| 1160 | travel | `gids>systeem` | 3839 | 1× request |
| 1420 | travel | `systeem>site` | 2189 | 1× request |
| 1680 | state | `entiteit` | 0 | ok |
| 1680 | state | `site` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Website naar Zoeksysteem. Een vraag reist van Bedrijfsprofiel naar Zoeksysteem. Een vraag reist van LinkedIn naar Zoeksysteem. Een vraag reist van Reviews naar Zoeksysteem. Een vraag reist van Branchegids naar Zoeksysteem. Een vraag reist van Zoeksysteem naar Website. Jouw bedrijf wordt gelukt. Website wordt gelukt.
