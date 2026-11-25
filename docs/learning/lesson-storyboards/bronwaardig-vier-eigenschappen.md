# Storyboard — Directheid, bewijs, expertise, originele bijdrage

Scène `bronwaardig-vier-eigenschappen` · versie 1 · les: seo-geo-ai-search/directheid-bewijs-expertise-en-originele-bijdrage · SEO + GEO: gevonden worden in Google én AI · module "Content die wordt gebruikt als bron"

Gegenereerd uit `src/content/scenes/bronwaardig-vier-eigenschappen.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- De vier eigenschappen die content bronwaardig maken.
- Hoe je een bestaande pagina in vier vragen toetst.
- Waarom samenvatten wat anderen schreven nooit een reden tot citeren is.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `pagina` | Artikel | Jouw pagina |  | (-11.04, 0.72) | — |
| `direct` | Prompt | Directheid | antwoord in zin één en twee | (-5.16, -5.16) | — |
| `bewijs` | Rapport | Bewijs | eigen cijfer, project, bron | (0.72, -11.04) | — |
| `expert` | Expert | Expertise | wie zegt dit, en waarom | (11.04, -0.72) | — |
| `origineel` | Canvas | Originele bijdrage | de zin die alleen jij kon schrijven | (5.16, 5.16) | — |
| `ai` | Taalmodel | Antwoordmachine | kiest wat het kan overnemen | (-0.72, 11.04) | — |

## Verbindingen

`direct` → `pagina` · `bewijs` → `pagina` · `expert` → `pagina` · `origineel` → `pagina` · `ai` → `pagina` · `pagina` → `ai`

## Stappen

### 1. Vier eigenschappen

**Soort:** Idee · **duur tijdlijn:** 920 ms · **wat verandert:** Jouw pagina, Directheid, Bewijs, Expertise, Originele bijdrage

**Uitleg**

Een antwoordmachine zoekt de pagina die het makkelijkst te gebruiken is én iets toevoegt. Vier eigenschappen bepalen dat; de laatste weegt het zwaarst.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `pagina` | 560 | van below |
| 90 | enter | `direct` | 560 | van below |
| 180 | enter | `bewijs` | 560 | van below |
| 270 | enter | `expert` | 560 | van below |
| 360 | enter | `origineel` | 560 | van below |
| 0 | focus | `camera` | 900 | op pagina, direct, bewijs, expert, origineel |

**Tekstalternatief:** Vier eigenschappen. Verschijnt: Jouw pagina, Directheid, Bewijs, Expertise, Originele bijdrage.

### 2. Directheid en bewijs

**Soort:** Techniek · **duur tijdlijn:** 1488 ms · **wat verandert:** Directheid · Jouw pagina, Bewijs · Jouw pagina

**Uitleg**

Het antwoord staat in de eerste twee zinnen. En elke bewering hangt ergens aan: "in 31 van onze 40 projecten in woningen uit 1975–1990 lag het verbruik onder de berekening" is bewijs; "meestal rendabel" is een mening.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op pagina, direct, bewijs, expert, origineel |
| 120 | draw | `direct>pagina` | 528 |  |
| 768 | draw | `bewijs>pagina` | 600 |  |
| 1488 | state | `direct` | 0 | ok |
| 1488 | state | `bewijs` | 0 | ok |

**Tekstalternatief:** Directheid en bewijs. Directheid hoort bij Jouw pagina. Bewijs hoort bij Jouw pagina. Directheid wordt gelukt. Bewijs wordt gelukt.

### 3. Expertise en originele bijdrage

**Soort:** Techniek · **duur tijdlijn:** 1560 ms · **wat verandert:** Expertise · Jouw pagina, Originele bijdrage · Jouw pagina

**Uitleg**

Wie zegt dit, en waarom kan die het weten? En: de zin die alleen jij kon schrijven, uit je eigen praktijk. Samenvatten wat anderen al schreven is geen bijdrage.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op pagina, direct, bewijs, expert, origineel |
| 120 | draw | `expert>pagina` | 600 |  |
| 840 | draw | `origineel>pagina` | 600 |  |
| 1560 | state | `expert` | 0 | ok |
| 1560 | state | `origineel` | 0 | ok |

**Tekstalternatief:** Expertise en originele bijdrage. Expertise hoort bij Jouw pagina. Originele bijdrage hoort bij Jouw pagina. Expertise wordt gelukt. Originele bijdrage wordt gelukt.

### 4. Wat geciteerd wordt

**Soort:** Voorbeeld · **duur tijdlijn:** 4268 ms · **wat verandert:** Antwoordmachine, Antwoordmachine → Jouw pagina, Jouw pagina → Antwoordmachine

**Uitleg**

De machine haalt je pagina op en vindt bovenaan een overneembare zin met een cijfer uit jouw projecten en een naam erbij. Dat is wat het kiest.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `ai` | 560 | van below |
| 0 | focus | `camera` | 900 | op pagina, direct, bewijs, expert, origineel, ai |
| 308 | draw | `ai>pagina` | 600 |  |
| 908 | travel | `ai>pagina` | 1300 | 1× request |
| 2288 | draw | `pagina>ai` | 600 |  |
| 2888 | travel | `pagina>ai` | 1300 | 1× response |
| 4268 | state | `ai` | 0 | ok |
| 4268 | state | `pagina` | 0 | ok |

**Tekstalternatief:** Wat geciteerd wordt. Verschijnt: Antwoordmachine. Een vraag reist van Antwoordmachine naar Jouw pagina. Een antwoord reist van Jouw pagina naar Antwoordmachine. Antwoordmachine wordt gelukt. Jouw pagina wordt gelukt.

### 5. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

AI schrijft een keurige pagina over warmtepompen uit algemene kennis. Bronwaardig?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op pagina, direct, bewijs, expert, origineel, ai |

**Keuze:** Wat ontbreekt?

- **Bewijs en originele bijdrage: die komen uit jouw projecten** ✓ — AI mag beoordelen en structureren; bewijs komt uit jouw administratie, nooit uit een model. *(speelt 5 gebeurtenissen)*
- **Niets, het leest goed** ✗ — Leesbaar is niet bronwaardig. Zonder eigen cijfer en eigen praktijk is het een samenvatting van wat er al was. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Jouw pagina, Directheid, Bewijs, Expertise, Originele bijdrage, Antwoordmachine.

### 6. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 1680 ms · **wat verandert:** Directheid · Jouw pagina, Bewijs · Jouw pagina, Expertise · Jouw pagina, Originele bijdrage · Jouw pagina, Antwoordmachine → Jouw pagina, Jouw pagina → Antwoordmachine

**Uitleg**

Toets in vier vragen: eerste twee zinnen, onderstreepte beweringen, auteur, de zin die alleen jij kon schrijven. Je eigen praktijk staat bij de meeste bedrijven nog niet online.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op pagina, direct, bewijs, expert, origineel, ai |
| 120 | travel | `ai>pagina` | 1300 | 1× request |
| 380 | travel | `pagina>ai` | 1300 | 1× request |
| 640 | state | `pagina` | 0 | ok |
| 640 | state | `ai` | 0 | ok |

**Tekstalternatief:** Samengevat. Directheid hoort bij Jouw pagina. Bewijs hoort bij Jouw pagina. Expertise hoort bij Jouw pagina. Originele bijdrage hoort bij Jouw pagina. Een vraag reist van Antwoordmachine naar Jouw pagina. Een vraag reist van Jouw pagina naar Antwoordmachine. Jouw pagina wordt gelukt. Antwoordmachine wordt gelukt.
