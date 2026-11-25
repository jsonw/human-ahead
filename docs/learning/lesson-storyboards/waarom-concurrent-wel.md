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
| `machine` | Taalmodel | Antwoordmachine | ziet drie plekken | (-6.44, 0.42) | — |
| `eigen` | Website | Eigen site | dekking · structuur · bewijs | (-3.01, -3.01) | — |
| `buiten` | Organisatie | Buiten de site | autoriteit · vermeldingen | (0.42, -6.44) | — |
| `antwoorden` | Antwoord | In de antwoorden | entiteit · citaties | (6.44, -0.42) | — |
| `jij` | Ondernemer | Jij | wordt niet genoemd | (3.01, 3.01) | — |
| `x` | Medewerker | Concurrent X | wordt wel genoemd | (-0.42, 6.44) | — |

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

**Soort:** Voorbeeld · **duur tijdlijn:** 8156 ms · **wat verandert:** Concurrent X, Concurrent X → Eigen site, Concurrent X → Buiten de site, Eigen site → Antwoordmachine, Buiten de site → Antwoordmachine

**Uitleg**

Meer pagina's over het onderwerp die samenhangen (dekking), branchemedia die naar ze linken (autoriteit), een actueel bedrijfsprofiel (vermeldingen), koppen als vragen en echte tabellen (structuur).

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `x` | 560 | van below |
| 0 | focus | `camera` | 900 | op machine, eigen, buiten, antwoorden, x |
| 308 | draw | `x>eigen` | 600 |  |
| 908 | travel | `x>eigen` | 1300 | 1× data |
| 2288 | draw | `x>buiten` | 600 |  |
| 2888 | travel | `x>buiten` | 1300 | 1× data |
| 4268 | draw | `eigen>machine` | 528 |  |
| 4796 | travel | `eigen>machine` | 1300 | 1× data |
| 6176 | draw | `buiten>machine` | 600 |  |
| 6776 | travel | `buiten>machine` | 1300 | 1× data |
| 8156 | state | `x` | 0 | ok |

**Tekstalternatief:** Wat X anders doet. Verschijnt: Concurrent X. Een pakketje data reist van Concurrent X naar Eigen site. Een pakketje data reist van Concurrent X naar Buiten de site. Een pakketje data reist van Eigen site naar Antwoordmachine. Een pakketje data reist van Buiten de site naar Antwoordmachine. Concurrent X wordt gelukt.

### 3. Waarneming in plaats van vermoeden

**Soort:** Techniek · **duur tijdlijn:** 3668 ms · **wat verandert:** Jij, Jij → Eigen site, Eigen site → Antwoordmachine

**Uitleg**

"Ze zijn groter" is geen factor. Per factor noteer je wat je waarneemt bij X en bij jezelf. Elke bevinding heeft een les in deze cursus waar hij wordt gerepareerd.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `jij` | 560 | van below |
| 0 | focus | `camera` | 900 | op machine, eigen, buiten, antwoorden, x, jij |
| 308 | draw | `jij>eigen` | 600 |  |
| 908 | travel | `jij>eigen` | 1300 | 1× data |
| 2288 | travel | `eigen>machine` | 1300 | 1× data |
| 3668 | state | `jij` | 0 | warn |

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

**Soort:** Samenvatting · **duur tijdlijn:** 2460 ms · **wat verandert:** Concurrent X → Eigen site, Concurrent X → Buiten de site, Eigen site → Antwoordmachine, Buiten de site → Antwoordmachine, Jij → Eigen site

**Uitleg**

Zeven factoren op drie plekken: dekking, autoriteit, vermeldingen elders, structuur, entiteit, bewijs, citaties. Waarnemen, niet vermoeden; en elke bevinding heeft een les.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op machine, eigen, buiten, antwoorden, x, jij |
| 120 | travel | `x>eigen` | 1300 | 1× request |
| 380 | travel | `x>buiten` | 1300 | 1× request |
| 640 | travel | `eigen>machine` | 1300 | 1× request |
| 900 | travel | `buiten>machine` | 1300 | 1× request |
| 1160 | travel | `jij>eigen` | 1300 | 1× request |
| 1420 | state | `jij` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Concurrent X naar Eigen site. Een vraag reist van Concurrent X naar Buiten de site. Een vraag reist van Eigen site naar Antwoordmachine. Een vraag reist van Buiten de site naar Antwoordmachine. Een vraag reist van Jij naar Eigen site. Jij wordt gelukt.
