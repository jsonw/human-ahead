# Storyboard — Van audit naar actieplan

Scène `van-audit-naar-actieplan` · versie 1 · les: seo-geo-ai-search/van-audit-naar-actieplan · SEO + GEO: gevonden worden in Google én AI · module "GEO-audit en groeisysteem"

Gegenereerd uit `src/content/scenes/van-audit-naar-actieplan.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Vier bronnen, één lijst. Bevindingen worden taken met een controleerbaar resultaat.
- Impact gaat vóór inspanning: entiteit en vindbaarheid eerst, ook als het meer werk is.
- Elke taak een les, een eigenaar en een datum of blok. Schrappen tot het past.
- Snel en klein in de gaten, niet bovenaan.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `bronnen` | Documenten | Vier bronnen | audit, benchmark, baselines | (-11.97, 1.47) | — |
| `lijst` | Fragmenten | Bevindingen | Studio Noord: 22 regels | (-7.49, -3.01) | — |
| `taken` | Ticket | Taken | controleerbaar resultaat | (-3.01, -7.49) | — |
| `lessen` | Kennisbank | Lessen | waar de uitleg staat | (1.47, -11.97) | — |
| `matrix` | Test | Impact en inspanning | impact eerst | (9.73, 0.77) | — |
| `plan` | Agenda | 90-dagenplan | top drie binnen twee weken | (5.25, 5.25) | — |
| `later` | Archiefdoos | Na dag 90 | zonder schuldgevoel | (0.77, 9.73) | — |

## Verbindingen

`bronnen` → `lijst` · `lijst` → `taken` · `taken` → `matrix` · `lessen` → `taken` · `matrix` → `plan` · `matrix` → `later`

## Stappen

### 1. Stap 1: alle bevindingen op één lijst

**Soort:** Probleem · **duur tijdlijn:** 2759 ms · **wat verandert:** Vier bronnen, Bevindingen, Vier bronnen → Bevindingen

**Uitleg**

Bevindingen uit vier bronnen: het Actieplan-blok van de GEO-audit, de factor waarop je in de benchmark verliest, de bevindingen uit je visibility baseline en de afwijkingen uit je AI Presence Audit. Samen al snel twintig of meer. Eén regel per bevinding, nog niets wegstrepen, het aantal bovenaan. Bevindingen zijn geen taken.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `bronnen` | 560 | van below |
| 90 | enter | `lijst` | 560 | van below |
| 0 | focus | `camera` | 900 | op bronnen, lijst |
| 398 | draw | `bronnen>lijst` | 561 |  |
| 959 | travel | `bronnen>lijst` | 1300 | 4× data |
| 2759 | state | `lijst` | 0 | warn |

**Tekstalternatief:** Stap 1: alle bevindingen op één lijst. Verschijnt: Vier bronnen, Bevindingen. Een pakketje data reist van Vier bronnen naar Bevindingen. Bevindingen wordt een waarschuwing.

### 2. Stap 2: herschrijf elke bevinding als taak

**Soort:** Techniek · **duur tijdlijn:** 2249 ms · **wat verandert:** Taken, Bevindingen → Taken

**Uitleg**

Een bevinding zegt wat er mis is; een taak zegt wat er straks staat en hoe je dat controleert. 'Organization-schema ontbreekt' wordt: Organization-schema op alle pagina's met naam, adres, telefoon en sameAs-links, gecontroleerd in een testtool voor gestructureerde data.
De regel: een taak is af als iemand anders kan controleren dat hij af is. Als je dat niet kunt opschrijven, is het nog een bevinding.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `taken` | 560 | van below |
| 0 | focus | `camera` | 900 | op bronnen, lijst, taken |
| 308 | draw | `lijst>taken` | 561 |  |
| 869 | travel | `lijst>taken` | 1300 | 1× data |
| 2249 | state | `lijst` | 0 | idle |
| 2249 | state | `taken` | 0 | ok |

**Tekstalternatief:** Stap 2: herschrijf elke bevinding als taak. Verschijnt: Taken. Een pakketje data reist van Bevindingen naar Taken. Bevindingen wordt rustig. Taken wordt gelukt.

### 3. Stap 3: impact en inspanning

**Soort:** Techniek · **duur tijdlijn:** 2288 ms · **wat verandert:** Impact en inspanning, Taken → Impact en inspanning

**Uitleg**

Hoog: raakt je entiteit of vindbaarheid, of de pagina voor de vraag die je het liefst wilt winnen. Medium: verbetert één dimensie op één belangrijke pagina. Laag: netjes, maar verandert niets aan wat een systeem over je begrijpt. Inspanning in drie stappen: een uur, een dag, een week of meer.

> **Snel en klein in de gaten.** 'Entiteit eenduidig maken' kost een dag en gaat vóór 'breadcrumbs toevoegen' dat een uur kost: het eerste bepaalt of een systeem je herkent, het tweede niet.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `matrix` | 560 | van below |
| 0 | focus | `camera` | 900 | op bronnen, lijst, taken, matrix |
| 308 | draw | `taken>matrix` | 600 |  |
| 908 | travel | `taken>matrix` | 1300 | 1× data |
| 2288 | state | `matrix` | 0 | busy |

**Tekstalternatief:** Stap 3: impact en inspanning. Verschijnt: Impact en inspanning. Een pakketje data reist van Taken naar Impact en inspanning. Impact en inspanning wordt bezig.

### 4. Stap 4: koppel elke taak aan een les

**Soort:** Techniek · **duur tijdlijn:** 989 ms · **wat verandert:** Lessen, Lessen · Taken

**Uitleg**

Entiteit en kanalen naar module 3 en 8, antwoordbaarheid naar module 4, bewijs naar module 3 en 9, schema naar module 5, clusters naar module 3, conversie naar module 6. Dit lijkt administratie. Het is wat het plan uitvoerbaar maakt voor iemand die de cursus niet heeft gevolgd, of voor jezelf over twee maanden.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `lessen` | 560 | van below |
| 0 | focus | `camera` | 900 | op bronnen, lijst, taken, matrix, lessen |
| 308 | draw | `lessen>taken` | 561 |  |
| 989 | state | `lessen` | 0 | ok |
| 989 | state | `matrix` | 0 | ok |

**Tekstalternatief:** Stap 4: koppel elke taak aan een les. Verschijnt: Lessen. Lessen hoort bij Taken. Lessen wordt gelukt. Impact en inspanning wordt gelukt.

### 5. Stap 5: rangschik, dateer, schrap

**Soort:** Techniek · **duur tijdlijn:** 4319 ms · **wat verandert:** 90-dagenplan, Na dag 90, Impact en inspanning → 90-dagenplan, Impact en inspanning → Na dag 90

**Uitleg**

Sorteer op impact, binnen impact op inspanning. Geef de bovenste drie een datum binnen twee weken en een eigenaar. Geef de rest een blok: dag 1 tot 30, 31 tot 60, 61 tot 90.
Dan schrappen. Wat niet past, gaat naar 'na dag 90'. Een plan met veertig taken is een lijst; een plan met tien gedateerde taken is een systeem.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `plan` | 560 | van below |
| 90 | enter | `later` | 560 | van below |
| 0 | focus | `camera` | 900 | op bronnen, lijst, taken, matrix, lessen, plan, later |
| 398 | draw | `matrix>plan` | 561 |  |
| 959 | travel | `matrix>plan` | 1300 | 1× data |
| 2339 | draw | `matrix>later` | 600 |  |
| 2939 | travel | `matrix>later` | 1300 | 1× data |
| 4319 | state | `plan` | 0 | ok |
| 4319 | state | `later` | 0 | waiting |

**Tekstalternatief:** Stap 5: rangschik, dateer, schrap. Verschijnt: 90-dagenplan, Na dag 90. Een pakketje data reist van Impact en inspanning naar 90-dagenplan. Een pakketje data reist van Impact en inspanning naar Na dag 90. 90-dagenplan wordt gelukt.

### 6. Studio Noord: van 22 naar 12

**Soort:** Voorbeeld · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

Studio Noord telde 22 bevindingen en maakte er 17 taken van. De top drie, allemaal hoog: de bedrijfsbeschrijving identiek op zes kanalen (een dag, module 8, Sam, dag 5); Organization-schema met sameAs (een uur, module 5, de webbouwer, dag 7); en het cluster hergebruik met de besparingscijfers uit veertig projecten (weken, module 3 en 9, blok 2).

> **Studio Noord.** Breadcrumbs: laag, een uur, blok 3, in een gat. Vijf taken gingen naar 'na dag 90', waaronder de Engelstalige versie. Twaalf taken, drie blokken, elke taak een les en een datum.

**Meetwaarden:** Bevindingen = 22 · Taken in het plan = 12 van 17

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op bronnen, lijst, taken, matrix, lessen, plan, later |
| 120 | highlight | `plan` | 260 | aan |
| 1020 | highlight | `plan` | 260 | uit |

**Tekstalternatief:** Studio Noord: van 22 naar 12. In beeld: Vier bronnen, Bevindingen, Taken, Impact en inspanning, Lessen, 90-dagenplan, Na dag 90.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Twee verbeteringen: 'organisatie-entiteit eenduidig maken' (een dag) en 'BreadcrumbList toevoegen' (een uur). Welke zet je bovenaan?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op bronnen, lijst, taken, matrix, lessen, plan, later |

**Keuze:** Welke taak eerst?

- **Entiteit: hoge impact gaat vóór lage impact, ook als het meer werk is** ✓ — Een actieplan rangschikt op impact. Entiteit bepaalt of een systeem je herkent; breadcrumbs niet. Snel-maar-klein hoort erbij, maar niet bovenaan. *(speelt 5 gebeurtenissen)*
- **Breadcrumbs: dat is sneller af** ✗ — De verleiding is om de snelle taken bovenaan te zetten, omdat ze zo lekker afgestreept worden. Snel en klein hoort in de gaten tussen de grote taken, niet erboven. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Vier bronnen, Bevindingen, Taken, Impact en inspanning, Lessen, 90-dagenplan, Na dag 90.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2460 ms · **wat verandert:** Vier bronnen → Bevindingen, Bevindingen → Taken, Taken → Impact en inspanning, Lessen · Taken, Impact en inspanning → 90-dagenplan, Impact en inspanning → Na dag 90

**Uitleg**

Vier bronnen, één lijst. Bevindingen worden taken met een controleerbaar resultaat. Impact gaat vóór inspanning: entiteit en vindbaarheid eerst, ook als het meer werk is. Elke taak een les, een eigenaar en een datum of blok. Schrappen tot het past. Snel en klein in de gaten, niet bovenaan.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op bronnen, lijst, taken, matrix, lessen, plan, later |
| 120 | travel | `bronnen>lijst` | 1300 | 1× request |
| 380 | travel | `lijst>taken` | 1300 | 1× request |
| 640 | travel | `taken>matrix` | 1300 | 1× request |
| 900 | travel | `matrix>plan` | 1300 | 1× request |
| 1160 | travel | `matrix>later` | 1300 | 1× request |
| 1420 | state | `bronnen` | 0 | ok |
| 1420 | state | `lijst` | 0 | ok |
| 1420 | state | `taken` | 0 | ok |
| 1420 | state | `lessen` | 0 | ok |
| 1420 | state | `matrix` | 0 | ok |
| 1420 | state | `plan` | 0 | ok |
| 1420 | state | `later` | 0 | idle |

**Tekstalternatief:** Samengevat. Een vraag reist van Vier bronnen naar Bevindingen. Een vraag reist van Bevindingen naar Taken. Een vraag reist van Taken naar Impact en inspanning. Lessen hoort bij Taken. Een vraag reist van Impact en inspanning naar 90-dagenplan. Een vraag reist van Impact en inspanning naar Na dag 90. Vier bronnen wordt gelukt. Bevindingen wordt gelukt. Taken wordt gelukt. Lessen wordt gelukt. Impact en inspanning wordt gelukt. 90-dagenplan wordt gelukt. Na dag 90 wordt rustig.
