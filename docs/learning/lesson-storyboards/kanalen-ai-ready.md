# Storyboard — AI leert niet alleen van je website

Scène `kanalen-ai-ready` · versie 1 · les: seo-geo-ai-search/ai-leert-niet-alleen-van-je-website · SEO + GEO: gevonden worden in Google én AI · module "Je kanalen AI-ready maken"

Gegenereerd uit `src/content/scenes/kanalen-ai-ready.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Waar systemen over je bedrijf lezen behalve op je website.
- Het verschil tussen wat ooit geleerd is en wat live wordt opgezocht.
- Waarom een verouderd kanaal meer schade doet dan een kanaal dat je niet hebt.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `systeem` | Taalmodel | AI-systeem | zoekt één entiteit | (-5.82, 1.53) | — |
| `training` | Archief | Training | ooit geleerd, niet te wijzigen | (-3.37, -0.92) | — |
| `site` | Website | Website |  | (-0.92, -3.37) | — |
| `profiel` | CRM | Bedrijfsprofiel |  | (1.53, -5.82) | — |
| `linkedin` | Artikel | LinkedIn |  | (4.6, -0.3) | — |
| `reviews` | Beoordeling | Reviews |  | (2.15, 2.15) | — |
| `gids` | Map | Directory | verouderd adres | (-0.3, 4.6) | — |

## Verbindingen

`training` → `systeem` · `site` → `systeem` · `profiel` → `systeem` · `linkedin` → `systeem` · `reviews` → `systeem` · `gids` → `systeem`

## Stappen

### 1. Een beeld uit alles wat het kan lezen

**Soort:** Idee · **duur tijdlijn:** 1010 ms · **wat verandert:** AI-systeem, Website, Bedrijfsprofiel, LinkedIn, Reviews, Directory

**Uitleg**

Je website is één bron, vaak de grootste, zelden de enige. Hoe meer bronnen hetzelfde zeggen, hoe zekerder het systeem; hoe meer ze afwijken, hoe vager, en een vaag beeld wordt niet geciteerd.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `systeem` | 560 | van below |
| 90 | enter | `site` | 560 | van below |
| 180 | enter | `profiel` | 560 | van below |
| 270 | enter | `linkedin` | 560 | van below |
| 360 | enter | `reviews` | 560 | van below |
| 450 | enter | `gids` | 560 | van below |
| 0 | focus | `camera` | 900 | op systeem, site, profiel, linkedin, reviews, gids |

**Tekstalternatief:** Een beeld uit alles wat het kan lezen. Verschijnt: AI-systeem, Website, Bedrijfsprofiel, LinkedIn, Reviews, Directory.

### 2. Ooit geleerd versus live opgezocht

**Soort:** Techniek · **duur tijdlijn:** 10136 ms · **wat verandert:** Training, Training → AI-systeem, Website → AI-systeem, Bedrijfsprofiel → AI-systeem, LinkedIn → AI-systeem, Reviews → AI-systeem

**Uitleg**

Wat in de training zat, verandert niet door een aanpassing van vandaag; voor het MKB is dat weinig en vaak verouderd. Wat live wordt opgezocht, kun je wél aanpassen. Werk aan het tweede.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `training` | 560 | van below |
| 0 | focus | `camera` | 900 | op systeem, site, profiel, linkedin, reviews, gids, training |
| 308 | draw | `training>systeem` | 528 |  |
| 836 | travel | `training>systeem` | 1300 | 1× data |
| 2216 | draw | `site>systeem` | 600 |  |
| 2816 | travel | `site>systeem` | 1300 | 1× data |
| 4196 | draw | `profiel>systeem` | 600 |  |
| 4796 | travel | `profiel>systeem` | 1300 | 1× data |
| 6176 | draw | `linkedin>systeem` | 600 |  |
| 6776 | travel | `linkedin>systeem` | 1300 | 1× data |
| 8156 | draw | `reviews>systeem` | 600 |  |
| 8756 | travel | `reviews>systeem` | 1300 | 1× data |
| 10136 | state | `training` | 0 | waiting |

**Tekstalternatief:** Ooit geleerd versus live opgezocht. Verschijnt: Training. Een pakketje data reist van Training naar AI-systeem. Een pakketje data reist van Website naar AI-systeem. Een pakketje data reist van Bedrijfsprofiel naar AI-systeem. Een pakketje data reist van LinkedIn naar AI-systeem. Een pakketje data reist van Reviews naar AI-systeem. Training wordt gedimd.

### 3. Verouderd is erger dan ontbrekend

**Soort:** Probleem · **duur tijdlijn:** 2100 ms · **wat verandert:** Directory → AI-systeem

**Uitleg**

Een directory met je oude adres en een dienst die je niet meer doet, spreekt je website tegen. Het systeem weet niet wie gelijk heeft. Minder kanalen, allemaal consistent.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op systeem, site, profiel, linkedin, reviews, gids, training |
| 120 | draw | `gids>systeem` | 600 |  |
| 720 | travel | `gids>systeem` | 1300 | 1× error |
| 2100 | state | `gids` | 0 | error |
| 2100 | state | `systeem` | 0 | warn |

**Tekstalternatief:** Verouderd is erger dan ontbrekend. Een fout reist van Directory naar AI-systeem. Directory wordt een fout. AI-systeem wordt een waarschuwing.

### 4. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je hebt geen tijd voor alle kanalen. Wat doe je met de directory die je niet bijhoudt?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op systeem, site, profiel, linkedin, reviews, gids, training |

**Keuze:** Wat kies je?

- **Opschonen of verwijderen** ✓ — Een kanaal dat niet klopt, doet meer schade dan een kanaal dat er niet is. *(speelt 3 gebeurtenissen)*
- **Laten staan: elke vermelding helpt** ✗ — Een tegenstrijdige vermelding maakt je entiteit vager, niet sterker. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: AI-systeem, Website, Bedrijfsprofiel, LinkedIn, Reviews, Directory, Training.

### 5. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 5640 ms · **wat verandert:** Website → AI-systeem, Bedrijfsprofiel → AI-systeem, LinkedIn → AI-systeem, Reviews → AI-systeem

**Uitleg**

Vijf kanalen tellen voor het MKB: bedrijfsprofiel, LinkedIn, reviews, directories, bronnen van derden. Wat live wordt opgezocht kun je aanpassen. Verouderd is erger dan ontbrekend.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op systeem, site, profiel, linkedin, reviews, gids, training |
| 120 | travel | `site>systeem` | 1300 | 1× data |
| 1500 | travel | `profiel>systeem` | 1300 | 1× data |
| 2880 | travel | `linkedin>systeem` | 1300 | 1× data |
| 4260 | travel | `reviews>systeem` | 1300 | 1× data |
| 5640 | state | `systeem` | 0 | ok |
| 5640 | state | `gids` | 0 | idle |

**Tekstalternatief:** Samengevat. Een pakketje data reist van Website naar AI-systeem. Een pakketje data reist van Bedrijfsprofiel naar AI-systeem. Een pakketje data reist van LinkedIn naar AI-systeem. Een pakketje data reist van Reviews naar AI-systeem. AI-systeem wordt gelukt. Directory wordt rustig.
