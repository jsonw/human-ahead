# Storyboard — De GEO-audit: zeven dimensies, één score

Scène `geo-audit-zeven-dimensies` · versie 1 · les: seo-geo-ai-search/de-complete-geo-audit · SEO + GEO: gevonden worden in Google én AI · module "GEO-audit en groeisysteem"

Gegenereerd uit `src/content/scenes/geo-audit-zeven-dimensies.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- De zeven dimensies en welke controles per dimensie waarneembaar zijn.
- Hoe de score tot stand komt, en wat 73 van 100 wel en niet betekent.
- Automatische controles plus eigen beoordeling, te beginnen met drie pagina's.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `url` | Website | Pagina | één URL | (-4.9, 4.9) | — |
| `auto` | Test | Automatische audit | wat een machine ziet | (-2.45, 2.45) | — |
| `zelf` | Ondernemer | Zelfbeoordeling | wat een machine niet ziet | (0, 0) | — |
| `score` | Rapport | Score 0–100 | interne meetlat | (2.45, -2.45) | — |
| `plan` | Workflow | Actieplan | per dimensie een les | (4.9, -4.9) | — |

## Verbindingen

`url` → `auto` · `auto` → `score` · `url` → `zelf` · `zelf` → `score` · `score` → `plan`

## Stappen

### 1. Zeven dimensies

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Pagina, Score 0–100

**Uitleg**

Vindbaarheid, entiteitshelderheid, antwoordbaarheid, bewijs, structuur, onderwerpdekking, conversie. Een transparante checklist, zodat twee beoordelaars tot ongeveer dezelfde score komen. Geen rankingfactor.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `url` | 560 | van below |
| 90 | enter | `score` | 560 | van below |
| 0 | focus | `camera` | 900 | op url, score |

**Tekstalternatief:** Zeven dimensies. Verschijnt: Pagina, Score 0–100.

### 2. Wat automatisch wordt gecontroleerd

**Soort:** Techniek · **duur tijdlijn:** 6882 ms · **wat verandert:** Automatische audit, Pagina → Automatische audit, Automatische audit → Score 0–100

**Uitleg**

HTTP-status, noindex, sitemap, canonical, tekst zonder JavaScript; schema en contactgegevens; precies één H1, kop als vraag, eerste alinea van 60 tot 400 tekens; auteur, datum, cijfers, externe bronnen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `auto` | 560 | van below |
| 0 | focus | `camera` | 900 | op url, score, auto |
| 308 | draw | `url>auto` | 528 |  |
| 836 | travel | `url>auto` | 1750 | 1× data |
| 2666 | draw | `auto>score` | 636 |  |
| 3302 | travel | `auto>score` | 3500 | 1× data |
| 6882 | state | `auto` | 0 | ok |

**Tekstalternatief:** Wat automatisch wordt gecontroleerd. Verschijnt: Automatische audit. Een pakketje data reist van Pagina naar Automatische audit. Een pakketje data reist van Automatische audit naar Score 0–100. Automatische audit wordt gelukt.

### 3. Wat jij beoordeelt

**Soort:** Techniek · **duur tijdlijn:** 6882 ms · **wat verandert:** Zelfbeoordeling, Pagina → Zelfbeoordeling, Zelfbeoordeling → Score 0–100

**Uitleg**

Beantwoordt die eerste alinea de vraag echt, of beschrijft hij jou? Zijn de cijfers van jou? Is de beschrijving identiek aan je andere kanalen? Bevindingen, één per regel.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `zelf` | 560 | van below |
| 0 | focus | `camera` | 900 | op url, score, auto, zelf |
| 308 | draw | `url>zelf` | 636 |  |
| 944 | travel | `url>zelf` | 3500 | 1× data |
| 4524 | draw | `zelf>score` | 528 |  |
| 5052 | travel | `zelf>score` | 1750 | 1× data |
| 6882 | state | `zelf` | 0 | ok |
| 6882 | state | `score` | 0 | ok |

**Tekstalternatief:** Wat jij beoordeelt. Verschijnt: Zelfbeoordeling. Een pakketje data reist van Pagina naar Zelfbeoordeling. Een pakketje data reist van Zelfbeoordeling naar Score 0–100. Zelfbeoordeling wordt gelukt. Score 0–100 wordt gelukt.

### 4. Van score naar actieplan

**Soort:** Voorbeeld · **duur tijdlijn:** 2666 ms · **wat verandert:** Actieplan, Score 0–100 → Actieplan

**Uitleg**

73 van 100 betekent niet "goed"; het zegt welke dimensie het laagst scoort. Die dimensie heeft een les in deze cursus. Begin met drie pagina's: de homepage, je belangrijkste dienst, je best gelezen artikel.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `plan` | 560 | van below |
| 0 | focus | `camera` | 900 | op url, score, auto, zelf, plan |
| 308 | draw | `score>plan` | 528 |  |
| 836 | travel | `score>plan` | 1750 | 1× response |
| 2666 | state | `plan` | 0 | ok |

**Tekstalternatief:** Van score naar actieplan. Verschijnt: Actieplan. Een antwoord reist van Score 0–100 naar Actieplan. Actieplan wordt gelukt.

### 5. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je scoort 92 op structuur en 40 op bewijs. Waar begin je?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op url, score, auto, zelf, plan |

**Keuze:** Wat doe je eerst?

- **Bewijs: eigen cijfers en projecten toevoegen** ✓ — De laagste dimensie is de grootste kans; structuur verder polijsten levert weinig op. *(speelt 3 gebeurtenissen)*
- **Structuur naar 100 brengen** ✗ — De audit is een meetlat om te prioriteren, geen wedstrijd per dimensie. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Pagina, Score 0–100, Automatische audit, Zelfbeoordeling, Actieplan.

### 6. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 4140 ms · **wat verandert:** Pagina → Automatische audit, Automatische audit → Score 0–100, Pagina → Zelfbeoordeling, Zelfbeoordeling → Score 0–100, Score 0–100 → Actieplan

**Uitleg**

Zeven dimensies, automatisch plus eigen beoordeling, één score als meetlat. De laagste dimensie bepaalt de volgende stap; begin met drie pagina's.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op url, score, auto, zelf, plan |
| 120 | travel | `url>auto` | 1750 | 1× request |
| 380 | travel | `auto>score` | 3500 | 1× request |
| 640 | travel | `url>zelf` | 3500 | 1× request |
| 900 | travel | `zelf>score` | 1750 | 1× request |
| 1160 | travel | `score>plan` | 1750 | 1× request |
| 1420 | state | `score` | 0 | ok |
| 1420 | state | `plan` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Pagina naar Automatische audit. Een vraag reist van Automatische audit naar Score 0–100. Een vraag reist van Pagina naar Zelfbeoordeling. Een vraag reist van Zelfbeoordeling naar Score 0–100. Een vraag reist van Score 0–100 naar Actieplan. Score 0–100 wordt gelukt. Actieplan wordt gelukt.
