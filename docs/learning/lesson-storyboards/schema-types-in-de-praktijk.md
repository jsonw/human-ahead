# Storyboard — Vier schema-types, één entiteit

Scène `schema-types-in-de-praktijk` · versie 2 · les: seo-geo-ai-search/organization-article-course-en-breadcrumb · SEO + GEO: gevonden worden in Google én AI · module "Gestructureerde data"

Gegenereerd uit `src/content/scenes/schema-types-in-de-praktijk.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- De vier schema-types die bijna elk bedrijf nodig heeft, en op welke pagina's ze horen.
- Per type: de velden die ertoe doen, en de velden die je weglaat als je ze niet zeker weet.
- Hoe de vier samenhangen, zodat ze samen één entiteit beschrijven in plaats van vier losse blokjes.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `org` | Organisatie | Organization | Van Dijk Installatie, vast @id | (-13.98, 3.66) | — |
| `article` | Artikel | Article | headline, datum, author, publisher | (-8.1, -2.22) | — |
| `course` | Document | Course | name, description, provider | (-2.22, -8.1) | — |
| `pad` | Workflow | BreadcrumbList | Home, Warmtepompen, Oudere woningen | (3.66, -13.98) | — |
| `auteur` | Medewerker | Auteur | de monteur, met eigen pagina | (11.04, -0.72) | — |
| `pagina` | Website | Pagina | wat de bezoeker ziet | (5.16, 5.16) | — |
| `crawler` | Ophalen | Crawler | leest de machinelaag | (-0.72, 11.04) | — |

## Verbindingen

`org` → `pagina` · `auteur` → `article` · `article` → `org` · `article` → `pagina` · `course` → `org` · `pad` → `pagina` · `crawler` → `pagina` · `pagina` → `crawler` · `crawler` → `org`

## Stappen

### 1. Vier types, vier vragen

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Organization, Article, Course, BreadcrumbList

**Uitleg**

Organization: wie is dit? Article: wat is dit stuk, wie schreef het, wanneer? Course: wat is dit leeraanbod, van wie? BreadcrumbList: waar staat deze pagina in de site? Organization is de basis waar de andere drie naar verwijzen. Een principe dat voor alle vier geldt: verwijs naar elkaar met één identiteit.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `org` | 560 | van below |
| 90 | enter | `article` | 560 | van below |
| 180 | enter | `course` | 560 | van below |
| 270 | enter | `pad` | 560 | van below |
| 0 | focus | `camera` | 900 | op org, article, course, pad |

**Tekstalternatief:** Vier types, vier vragen. Verschijnt: Organization, Article, Course, BreadcrumbList.

### 2. Organization: op elke pagina, één @id

**Soort:** Techniek · **duur tijdlijn:** 2188 ms · **wat verandert:** Pagina, Organization · Pagina

**Uitleg**

Hoort op elke pagina, meestal in de template zodat hij overal gelijk is. Dit is de machineversie van je entiteitskaart. Geef je organisatie een vast @id (een URL op je eigen domein, bijvoorbeeld je homepage met #organization erachter) en gebruik dat @id overal waar de organisatie als uitgever of aanbieder voorkomt. Zo worden vier blokken één samenhangende beschrijving.

> **Wat je weglaat.** aggregateRating met je eigen reviews (Google ziet zelfbeoordelingen van een organisatie als zelfpromotie), foundingDate als je het niet zeker weet, en elke eigenschap die niet zichtbaar op de pagina staat.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `pagina` | 560 | van below |
| 0 | focus | `camera` | 900 | op org, article, course, pad, pagina |
| 308 | highlight | `org` | 260 | aan |
| 308 | draw | `org>pagina` | 600 |  |
| 1028 | state | `org` | 0 | ok |
| 1928 | highlight | `org` | 260 | uit |

**Tekstalternatief:** Organization: op elke pagina, één @id. Verschijnt: Pagina. Organization hoort bij Pagina. Organization wordt gelukt.

### 3. Article: een echte auteur, publisher via het @id

**Soort:** Techniek · **duur tijdlijn:** 2396 ms · **wat verandert:** Auteur, Auteur · Article, Article → Organization, Article · Pagina

**Uitleg**

Hoort op elke pagina die een artikel, blogpost of kennisstuk is. Niet op dienstenpagina's: die zijn geen artikelen, en ze als zodanig markeren is onjuist. Velden die ertoe doen: headline, datePublished en dateModified, author (een Person met naam, en liefst een URL naar een auteurspagina), publisher (verwijzing naar je Organization via het @id), en image.
De auteur is de belangrijkste regel voor deze cursus. Een artikel met een herkenbare, echte auteur die ook zichtbaar op de pagina staat, koppelt het bewijs (wie schrijft dit en waarom weet die het) aan de machinelaag. 'Redactie' als auteur zegt niets.

> **Over de datum.** dateModified is de datum waarop de inhoud echt is gewijzigd. Een CMS dat deze datum bij elke opslag vernieuwt, maakt het veld waardeloos. Als het niet te sturen is, is een correcte datePublished zonder dateModified eerlijker dan een dateModified die niets betekent.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `auteur` | 560 | van below |
| 0 | focus | `camera` | 900 | op org, article, course, pad, pagina, auteur |
| 308 | draw | `auteur>article` | 600 |  |
| 1028 | draw | `article>org` | 528 |  |
| 1676 | draw | `article>pagina` | 600 |  |
| 2396 | state | `article` | 0 | ok |
| 2396 | state | `auteur` | 0 | ok |

**Tekstalternatief:** Article: een echte auteur, publisher via het @id. Verschijnt: Auteur. Auteur hoort bij Article. Article leidt naar Organization. Article hoort bij Pagina. Article wordt gelukt. Auteur wordt gelukt.

### 4. Course en BreadcrumbList: alleen wat er echt is

**Soort:** Techniek · **duur tijdlijn:** 1560 ms · **wat verandert:** Course → Organization, BreadcrumbList · Pagina

**Uitleg**

Course: alleen als je echt een cursus, training of opleiding aanbiedt, met een eigen pagina per cursus. Een workshop van een middag telt; een adviesgesprek niet. Velden die ertoe doen: name, description, en provider (je Organization via het @id).
BreadcrumbList hoort op elke pagina die een pad heeft in je site: Home, Diensten, Warmtepompen, Oudere woningen. Het beschrijft het pad dat de bezoeker ook zichtbaar ziet in de broodkruimels op de pagina. Het laatste item is de huidige pagina en heeft geen item-URL nodig. De namen zijn de zichtbare namen uit je navigatie, niet verzonnen zoekwoorden.

> **Mira Coaching.** Mira biedt naast individuele coaching één groepstraject aan met een eigen pagina, vaste duur en vaste prijs. Dat is een Course. Haar losse coachingsgesprekken zijn dat niet; die blijven zonder Course-markup. Eén juist gemarkeerde cursus is meer waard dan vijf twijfelgevallen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op org, article, course, pad, pagina, auteur |
| 120 | draw | `course>org` | 600 |  |
| 840 | draw | `pad>pagina` | 600 |  |
| 1560 | state | `course` | 0 | ok |
| 1560 | state | `pad` | 0 | ok |
| 1560 | state | `pagina` | 0 | ok |

**Tekstalternatief:** Course en BreadcrumbList: alleen wat er echt is. Course leidt naar Organization. BreadcrumbList hoort bij Pagina. Course wordt gelukt. BreadcrumbList wordt gelukt. Pagina wordt gelukt.

### 5. Zo leest een crawler het

**Soort:** Techniek · **duur tijdlijn:** 6004 ms · **wat verandert:** Crawler, Crawler → Pagina, Pagina → Crawler, Crawler → Organization

**Uitleg**

Samen vertellen ze een systeem wat het anders moet raden. De crawler leest de blokken op de pagina en volgt het @id: zo weet een systeem dat het artikel, de cursus en het pad bij hetzelfde bedrijf horen, in plaats van vier losse beschrijvingen die net van elkaar verschillen. Google toont dit pad vaak in de zoekresultaten in plaats van de URL, en het bevestigt de hiërarchie voor elk systeem dat je site in kaart brengt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `crawler` | 560 | van below |
| 0 | focus | `camera` | 900 | op org, article, course, pad, pagina, auteur, crawler |
| 308 | highlight | `org` | 260 | aan |
| 308 | draw | `crawler>pagina` | 528 |  |
| 836 | travel | `crawler>pagina` | 1300 | 1× request |
| 2216 | draw | `pagina>crawler` | 528 |  |
| 2744 | travel | `pagina>crawler` | 1300 | 1× data |
| 4124 | draw | `crawler>org` | 600 |  |
| 4844 | state | `crawler` | 0 | ok |
| 4844 | state | `org` | 0 | ok |
| 5744 | highlight | `org` | 260 | uit |

**Tekstalternatief:** Zo leest een crawler het. Verschijnt: Crawler. Een vraag reist van Crawler naar Pagina. Een pakketje data reist van Pagina naar Crawler. Crawler leidt naar Organization. Crawler wordt gelukt. Organization wordt gelukt.

### 6. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Van Dijk wil de dienstenpagina over warmtepompen als Article markeren, omdat er veel tekst op staat en het misschien een rijke weergave oplevert. Mag dat?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op org, article, course, pad, pagina, auteur, crawler |

**Keuze:** Een dienstenpagina als Article?

- **Nee: een dienstenpagina is geen artikel** ✓ — Markup moet beschrijven wat iets werkelijk is. Alles wat in het schema staat, staat ook zichtbaar op de pagina en is waar. Organization hoort er wel op; Article niet. *(speelt 4 gebeurtenissen)*
- **Ja: meer markup is meer kans op een rijke weergave** ✗ — Het resultaat zou een machinelaag zijn die iets anders zegt dan het aanbod. Eén juist gemarkeerd type is meer waard dan vijf twijfelgevallen. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Organization, Article, Course, BreadcrumbList, Pagina, Auteur, Crawler.

### 7. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 1680 ms · **wat verandert:** Organization · Pagina, Auteur · Article, Article → Organization, Article · Pagina, Course → Organization, BreadcrumbList · Pagina, Crawler → Pagina, Pagina → Crawler, Crawler → Organization

**Uitleg**

Vier types voor bijna elk bedrijf: Organization op elke pagina, Article op artikelen, Course alleen bij echt leeraanbod, BreadcrumbList op alles met een pad. Eén vast @id voor de organisatie, waar publisher en provider naar verwijzen. De auteur is echt, zichtbaar en gekoppeld aan een auteurspagina. Alles wat in het schema staat, staat ook zichtbaar op de pagina en is waar.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op org, article, course, pad, pagina, auteur, crawler |
| 120 | travel | `crawler>pagina` | 1300 | 1× request |
| 380 | travel | `pagina>crawler` | 1300 | 1× request |
| 640 | state | `org` | 0 | ok |
| 640 | state | `article` | 0 | ok |
| 640 | state | `course` | 0 | ok |
| 640 | state | `pad` | 0 | ok |
| 640 | state | `pagina` | 0 | ok |
| 640 | state | `crawler` | 0 | ok |

**Tekstalternatief:** Samengevat. Organization hoort bij Pagina. Auteur hoort bij Article. Article leidt naar Organization. Article hoort bij Pagina. Course leidt naar Organization. BreadcrumbList hoort bij Pagina. Een vraag reist van Crawler naar Pagina. Een vraag reist van Pagina naar Crawler. Crawler leidt naar Organization. Organization wordt gelukt. Article wordt gelukt. Course wordt gelukt. BreadcrumbList wordt gelukt. Pagina wordt gelukt. Crawler wordt gelukt.
