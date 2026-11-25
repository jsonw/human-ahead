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
| `systeem` | Taalmodel | Zoeksysteem | zoekt één afgebakend ding | (-8.16, 2.14) | — |
| `site` | Website | Website |  | (-4.72, -1.29) | — |
| `gbp` | CRM | Bedrijfsprofiel |  | (-1.29, -4.72) | — |
| `linkedin` | Artikel | LinkedIn |  | (2.14, -8.16) | — |
| `reviews` | Beoordeling | Reviews |  | (6.44, -0.42) | — |
| `gids` | Map | Branchegids |  | (3.01, 3.01) | — |
| `entiteit` | Organisatie | Jouw bedrijf | naam · zin · diensten · locaties · mensen | (-0.42, 6.44) | — |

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

**Soort:** Techniek · **duur tijdlijn:** 10496 ms · **wat verandert:** Website, Bedrijfsprofiel, LinkedIn, Reviews, Branchegids, Website → Zoeksysteem, Bedrijfsprofiel → Zoeksysteem, LinkedIn → Zoeksysteem, Reviews → Zoeksysteem, Branchegids → Zoeksysteem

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
| 668 | draw | `site>systeem` | 528 |  |
| 1196 | travel | `site>systeem` | 1300 | 1× data |
| 2576 | draw | `gbp>systeem` | 600 |  |
| 3176 | travel | `gbp>systeem` | 1300 | 1× data |
| 4556 | draw | `linkedin>systeem` | 600 |  |
| 5156 | travel | `linkedin>systeem` | 1300 | 1× data |
| 6536 | draw | `reviews>systeem` | 600 |  |
| 7136 | travel | `reviews>systeem` | 1300 | 1× data |
| 8516 | draw | `gids>systeem` | 600 |  |
| 9116 | travel | `gids>systeem` | 1300 | 1× data |
| 10496 | state | `entiteit` | 0 | ok |

**Tekstalternatief:** Vijf plekken, één vaste kern. Verschijnt: Website, Bedrijfsprofiel, LinkedIn, Reviews, Branchegids. Een pakketje data reist van Website naar Zoeksysteem. Een pakketje data reist van Bedrijfsprofiel naar Zoeksysteem. Een pakketje data reist van LinkedIn naar Zoeksysteem. Een pakketje data reist van Reviews naar Zoeksysteem. Een pakketje data reist van Branchegids naar Zoeksysteem. Jouw bedrijf wordt gelukt.

### 3. Eén afwijking maakt het beeld vaag

**Soort:** Probleem · **duur tijdlijn:** 1500 ms · **wat verandert:** LinkedIn → Zoeksysteem

**Uitleg**

Op LinkedIn heet je nog "Installatietechniek De Vries", op de site "De Vries Duurzaam". Voor het systeem zijn dat misschien twee bedrijven. Een vaag beeld wordt niet geciteerd.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op systeem, entiteit, site, gbp, linkedin, reviews, gids |
| 120 | travel | `linkedin>systeem` | 1300 | 1× error |
| 1500 | state | `linkedin` | 0 | error |
| 1500 | state | `entiteit` | 0 | warn |

**Tekstalternatief:** Eén afwijking maakt het beeld vaag. Een fout reist van LinkedIn naar Zoeksysteem. LinkedIn wordt een fout. Jouw bedrijf wordt een waarschuwing.

### 4. Antwoordbaarheid per pagina

**Soort:** Techniek · **duur tijdlijn:** 2028 ms · **wat verandert:** Zoeksysteem → Website

**Uitleg**

Elke belangrijke pagina beantwoordt één vraag, in de eerste twee zinnen. Test: lees alleen de eerste alinea. Weet je dan wat het antwoord is? Zo niet, dan weet het systeem het ook niet.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op systeem, entiteit, site, gbp, linkedin, reviews, gids |
| 120 | draw | `systeem>site` | 528 |  |
| 648 | travel | `systeem>site` | 1300 | 1× data |
| 2028 | state | `site` | 0 | ok |
| 2028 | state | `linkedin` | 0 | idle |
| 2028 | state | `entiteit` | 0 | ok |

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

**Soort:** Samenvatting · **duur tijdlijn:** 2720 ms · **wat verandert:** Website → Zoeksysteem, Bedrijfsprofiel → Zoeksysteem, LinkedIn → Zoeksysteem, Reviews → Zoeksysteem, Branchegids → Zoeksysteem, Zoeksysteem → Website

**Uitleg**

Eén entiteit: naam, één zin, diensten, locaties, mensen, letterlijk gelijk op vijf plekken. Elke belangrijke pagina beantwoordt één vraag in de eerste twee zinnen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op systeem, entiteit, site, gbp, linkedin, reviews, gids |
| 120 | travel | `site>systeem` | 1300 | 1× request |
| 380 | travel | `gbp>systeem` | 1300 | 1× request |
| 640 | travel | `linkedin>systeem` | 1300 | 1× request |
| 900 | travel | `reviews>systeem` | 1300 | 1× request |
| 1160 | travel | `gids>systeem` | 1300 | 1× request |
| 1420 | travel | `systeem>site` | 1300 | 1× request |
| 1680 | state | `entiteit` | 0 | ok |
| 1680 | state | `site` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Website naar Zoeksysteem. Een vraag reist van Bedrijfsprofiel naar Zoeksysteem. Een vraag reist van LinkedIn naar Zoeksysteem. Een vraag reist van Reviews naar Zoeksysteem. Een vraag reist van Branchegids naar Zoeksysteem. Een vraag reist van Zoeksysteem naar Website. Jouw bedrijf wordt gelukt. Website wordt gelukt.
