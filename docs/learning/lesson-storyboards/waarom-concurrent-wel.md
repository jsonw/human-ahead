# Storyboard — Waarom verschijnt concurrent X wél?

Scène `waarom-concurrent-wel` · versie 1 · les: seo-geo-ai-search/waarom-verschijnt-concurrent-x-wel · SEO + GEO: gevonden worden in Google én AI · module "Concurrenten analyseren"

Gegenereerd uit `src/content/scenes/waarom-concurrent-wel.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- De zeven zichtbare factoren waarmee je verklaart waarom een concurrent wordt genoemd.
- Van een vermoeden ("ze zijn groter") naar een waarneming die je kunt nabouwen.
- Welke factor in welke les wordt gerepareerd.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `machine` | Taalmodel | Antwoordmachine | ziet drie plekken | (-5.15, 0.34) | — |
| `eigen` | Website | Eigen site | dekking · structuur · bewijs | (-2.41, -2.41) | — |
| `buiten` | Organisatie | Buiten de site | autoriteit · vermeldingen | (0.34, -5.15) | — |
| `antwoorden` | Antwoord | In de antwoorden | entiteit · citaties | (5.15, -0.34) | — |
| `jij` | Ondernemer | Jij | wordt niet genoemd | (2.41, 2.41) | — |
| `x` | Medewerker | Concurrent X | wordt wel genoemd | (-0.34, 5.15) | — |

## Verbindingen

`x` → `eigen` · `x` → `buiten` · `eigen` → `machine` · `buiten` → `machine` · `jij` → `eigen`

## Stappen

### 1. Drie plekken waar een machine je ziet

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Antwoordmachine, Eigen site, Buiten de site, In de antwoorden

**Uitleg**

Op de eigen site, buiten de eigen site, en in de antwoorden die het systeem al geeft. Het analyseraster volgt die drie plekken, met zeven factoren.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `machine` | 560 | van below |
| 90 | enter | `eigen` | 560 | van below |
| 180 | enter | `buiten` | 560 | van below |
| 270 | enter | `antwoorden` | 560 | van below |
| 0 | focus | `camera` | 900 | op machine, eigen, buiten, antwoorden |

**Tekstalternatief:** Drie plekken waar een machine je ziet. Verschijnt: Antwoordmachine, Eigen site, Buiten de site, In de antwoorden.

### 2. Wat X anders doet

**Soort:** Voorbeeld · **duur tijdlijn:** 16367 ms · **wat verandert:** Concurrent X, Concurrent X → Eigen site, Concurrent X → Buiten de site, Eigen site → Antwoordmachine, Buiten de site → Antwoordmachine

**Uitleg**

Meer pagina's over het onderwerp die samenhangen (dekking), branchemedia die naar ze linken (autoriteit), een actueel bedrijfsprofiel (vermeldingen), koppen als vragen en echte tabellen (structuur).

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `x` | 560 | van below |
| 0 | focus | `camera` | 900 | op machine, eigen, buiten, antwoorden, x |
| 308 | draw | `x>eigen` | 632 |  |
| 940 | travel | `x>eigen` | 3439 | 1× data |
| 4459 | draw | `x>buiten` | 662 |  |
| 5121 | travel | `x>buiten` | 3921 | 1× data |
| 9122 | draw | `eigen>machine` | 541 |  |
| 9663 | travel | `eigen>machine` | 1961 | 1× data |
| 11704 | draw | `buiten>machine` | 662 |  |
| 12366 | travel | `buiten>machine` | 3921 | 1× data |
| 16367 | state | `x` | 0 | ok |

**Tekstalternatief:** Wat X anders doet. Verschijnt: Concurrent X. Een pakketje data reist van Concurrent X naar Eigen site. Een pakketje data reist van Concurrent X naar Buiten de site. Een pakketje data reist van Eigen site naar Antwoordmachine. Een pakketje data reist van Buiten de site naar Antwoordmachine. Concurrent X wordt gelukt.

### 3. Waarneming in plaats van vermoeden

**Soort:** Techniek · **duur tijdlijn:** 6504 ms · **wat verandert:** Jij, Jij → Eigen site, Eigen site → Antwoordmachine

**Uitleg**

"Ze zijn groter" is geen factor. Per factor noteer je wat je waarneemt bij X en bij jezelf. Elke bevinding heeft een les in deze cursus waar hij wordt gerepareerd.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `jij` | 560 | van below |
| 0 | focus | `camera` | 900 | op machine, eigen, buiten, antwoorden, x, jij |
| 308 | draw | `jij>eigen` | 632 |  |
| 940 | travel | `jij>eigen` | 3443 | 1× data |
| 4463 | travel | `eigen>machine` | 1961 | 1× data |
| 6504 | state | `jij` | 0 | warn |

**Tekstalternatief:** Waarneming in plaats van vermoeden. Verschijnt: Jij. Een pakketje data reist van Jij naar Eigen site. Een pakketje data reist van Eigen site naar Antwoordmachine. Jij wordt een waarschuwing.

### 4. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

X heeft één naam op alle kanalen; jij hebt drie varianten. Welke factor is dit, en waar repareer je hem?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op machine, eigen, buiten, antwoorden, x, jij |

**Keuze:** Welke factor?

- **Entiteit → module 3, entiteitshelderheid** ✓ — Eén naam, één beschrijving, dezelfde diensten en plaatsen op elke plek. *(speelt 3 gebeurtenissen)*
- **Autoriteit → module 2** ✗ — Autoriteit gaat over wie naar je linkt en je noemt. Naamvarianten zijn een entiteitsprobleem. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Antwoordmachine, Eigen site, Buiten de site, In de antwoorden, Concurrent X, Jij.

### 5. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 4821 ms · **wat verandert:** Concurrent X → Eigen site, Concurrent X → Buiten de site, Eigen site → Antwoordmachine, Buiten de site → Antwoordmachine, Jij → Eigen site

**Uitleg**

Zeven factoren op drie plekken: dekking, autoriteit, vermeldingen elders, structuur, entiteit, bewijs, citaties. Waarnemen, niet vermoeden; en elke bevinding heeft een les.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op machine, eigen, buiten, antwoorden, x, jij |
| 120 | travel | `x>eigen` | 3439 | 1× request |
| 380 | travel | `x>buiten` | 3921 | 1× request |
| 640 | travel | `eigen>machine` | 1961 | 1× request |
| 900 | travel | `buiten>machine` | 3921 | 1× request |
| 1160 | travel | `jij>eigen` | 3443 | 1× request |
| 1420 | state | `jij` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Concurrent X naar Eigen site. Een vraag reist van Concurrent X naar Buiten de site. Een vraag reist van Eigen site naar Antwoordmachine. Een vraag reist van Buiten de site naar Antwoordmachine. Een vraag reist van Jij naar Eigen site. Jij wordt gelukt.
