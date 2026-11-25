# Storyboard — Een dashboard dat je volhoudt

Scène `maak-je-eigen-ai-traffic-dashboard` · versie 1 · les: seo-geo-ai-search/maak-je-eigen-ai-traffic-dashboard · SEO + GEO: gevonden worden in Google én AI · module "AI-verkeer meten"

Gegenereerd uit `src/content/scenes/maak-je-eigen-ai-traffic-dashboard.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Een AI Traffic Dashboard met vijf blokken: bezoeken, bronnen, landingspagina's, conversies en trend.
- Waarom een handmatige spreadsheet voor de meeste bedrijven beter werkt dan een gekoppelde tool.
- Een maandritme van een kwartier, met drie zinnen notitie, zodat je over een jaar nog weet waarom een lijn bewoog.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `verkenning` | Database | Verkenning | segment, vorige maand | (-10.04, 2.56) | — |
| `formulier` | Document | Formulier en turven | aparte bron | (-2.56, 10.04) | — |
| `dashboard` | Spreadsheet | Dashboard | vijf blokken | (-1.68, 1.68) | — |
| `agenda` | Agenda | Maandafspraak | vaste dag | (-9.16, -5.8) | — |
| `notitie` | Artikel | Drie zinnen | onder elke rij | (5.8, 9.16) | — |
| `trend` | Dashboard | Trend | lijnen, geen taart | (-0.38, -7.1) | — |
| `visibility` | App | AI Visibility | blok Traffic | (7.1, 0.38) | — |

## Verbindingen

`verkenning` → `dashboard` · `formulier` → `dashboard` · `dashboard` → `trend` · `agenda` → `dashboard` · `notitie` → `dashboard` · `visibility` → `dashboard`

## Stappen

### 1. De versie die je over zes maanden nog opent

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Verkenning, Dashboard

**Uitleg**

Je hebt een segment, een rapport met tabbladen en een conversiemeting gebouwd. Dat is genoeg om te kijken, maar niet om vol te houden. Een dashboard is de versie die je over zes maanden nog opent: vijf blokken, één pagina, een kwartier per maand. Dit dashboard is later de basis voor de AI-referral-baseline en het meetdashboard van het eindproject.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `verkenning` | 560 | van below |
| 90 | enter | `dashboard` | 560 | van below |
| 0 | focus | `camera` | 900 | op verkenning, dashboard |

**Tekstalternatief:** De versie die je over zes maanden nog opent. Verschijnt: Verkenning, Dashboard.

### 2. Stap 1: kies je vorm

**Soort:** Techniek · **duur tijdlijn:** 4268 ms · **wat verandert:** Formulier en turven, Verkenning → Dashboard, Formulier en turven → Dashboard

**Uitleg**

Gekoppeld: een rapportagetool die rechtstreeks uit je analytics leest. Altijd actueel, maar je formulierantwoorden en telefoonturven passen er niet in. Handmatig: een spreadsheet met één rij per maand, die je op een vaste dag vult. Een kwartier werk, alles op één plek. Kies handmatig, tenzij je al een rapportagetool gebruikt. Een dashboard dat je niet bijhoudt, is geen dashboard.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `formulier` | 560 | van below |
| 0 | focus | `camera` | 900 | op verkenning, dashboard, formulier |
| 308 | draw | `verkenning>dashboard` | 600 |  |
| 908 | travel | `verkenning>dashboard` | 1300 | 1× data |
| 2288 | draw | `formulier>dashboard` | 600 |  |
| 2888 | travel | `formulier>dashboard` | 1300 | 1× data |
| 4268 | state | `dashboard` | 0 | busy |

**Tekstalternatief:** Stap 1: kies je vorm. Verschijnt: Formulier en turven. Een pakketje data reist van Verkenning naar Dashboard. Een pakketje data reist van Formulier en turven naar Dashboard. Dashboard wordt bezig.

### 3. Stap 2: vijf blokken, definitie bovenaan

**Soort:** Techniek · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

Bezoeken: AI-sessies, totaal en aandeel, met de regel 'ondergrens'. Bronnen: sessies per assistent, met een kolom 'overig'. Landingspagina's: de top vijf met hun label. Conversies: per conversie uit het segment, en daarnaast (niet erbij) de formulierantwoorden en geturfde bellers. Trend: AI-sessies en organische sessies per maand.
Zet bovenaan je definitie van AI-verkeer en de datum ervan. Wie het dashboard opent, moet binnen tien seconden weten wat er geteld wordt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op verkenning, dashboard, formulier |
| 120 | highlight | `dashboard` | 260 | aan |
| 120 | state | `dashboard` | 0 | ok |
| 1020 | highlight | `dashboard` | 260 | uit |

**Tekstalternatief:** Stap 2: vijf blokken, definitie bovenaan. Dashboard wordt gelukt.

### 4. Lijnen over tijd, geen taart

**Soort:** Techniek · **duur tijdlijn:** 2288 ms · **wat verandert:** Trend, Dashboard → Trend

**Uitleg**

De trend is een grafiek van AI-sessies en organische sessies per maand, over minimaal twaalf maanden zodra je die hebt. Twee lijnen, twee assen als de schaal te veel verschilt.

> **Geen taartdiagram.** Bij 2% van het verkeer is een taart een onleesbare sliver, en hij suggereert dat AI klein is terwijl de vraag is of het groeit. Een lijn over tijd beantwoordt die vraag; een taart niet.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `trend` | 560 | van below |
| 0 | focus | `camera` | 900 | op dashboard, trend |
| 308 | draw | `dashboard>trend` | 600 |  |
| 908 | travel | `dashboard>trend` | 1300 | 1× data |
| 2288 | state | `trend` | 0 | ok |

**Tekstalternatief:** Lijnen over tijd, geen taart. Verschijnt: Trend. Een pakketje data reist van Dashboard naar Trend. Trend wordt gelukt.

### 5. Stap 3 tot 5: vullen, ritme, naast AI Visibility

**Soort:** Techniek · **duur tijdlijn:** 2648 ms · **wat verandert:** Maandafspraak, Drie zinnen, AI Visibility, Maandafspraak → Dashboard, Drie zinnen · Dashboard, AI Visibility · Dashboard

**Uitleg**

Vul de afgelopen volledige maand, en de twee maanden ervoor als je data hebt. Kies een vaste dag en zet een herhalende afspraak van dertig minuten in je agenda met de links erin. Schrijf elke maand drie zinnen onder de nieuwe rij: wat viel op, wat heb je veranderd op de site, wat verwacht je volgende maand.
In AI Visibility toont het blok Traffic je AI-referral-verkeer zodra je analytics gekoppeld is. Leg beide in je maandafspraak naast elkaar; afwijkingen zijn meestal definitieverschillen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `agenda` | 560 | van below |
| 90 | enter | `notitie` | 560 | van below |
| 180 | enter | `visibility` | 560 | van below |
| 0 | focus | `camera` | 900 | op verkenning, dashboard, formulier, trend, agenda, notitie, visibility |
| 488 | draw | `agenda>dashboard` | 600 |  |
| 1208 | draw | `notitie>dashboard` | 600 |  |
| 1928 | draw | `visibility>dashboard` | 600 |  |
| 2648 | state | `agenda` | 0 | ok |
| 2648 | state | `notitie` | 0 | ok |
| 2648 | state | `visibility` | 0 | ok |

**Tekstalternatief:** Stap 3 tot 5: vullen, ritme, naast AI Visibility. Verschijnt: Maandafspraak, Drie zinnen, AI Visibility. Maandafspraak leidt naar Dashboard. Drie zinnen hoort bij Dashboard. AI Visibility hoort bij Dashboard. Maandafspraak wordt gelukt. Drie zinnen wordt gelukt. AI Visibility wordt gelukt.

### 6. Studio Noord: drie rijen, drie zinnen

**Soort:** Voorbeeld · **duur tijdlijn:** 5420 ms · **wat verandert:** Verkenning → Dashboard, Formulier en turven → Dashboard, Dashboard → Trend

**Uitleg**

Studio Noord koos de spreadsheet. Blok 1 na drie maanden: 212, 248 en 312 AI-sessies, op ruim 1.500 organische per maand. Blok 4: van de 312 sessies vulden er 9 een offerteformulier in, en 11 aanvragers kruisten 'AI-assistent' aan. Precies genoeg om over een jaar nog te begrijpen.

> **De drie zinnen onder de laatste rij.** "Kostenpagina winkels live sinds de 14e; Perplexity voor het eerst groter dan Copilot; volgende maand verwachten we dat de winkelpagina in de top vijf komt."

**Meetwaarden:** AI-sessies = 212, 248, 312 · Offerteformulier uit het segment = 9 · Kruisten 'AI-assistent' aan = 11

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op verkenning, dashboard, formulier, trend, agenda, notitie, visibility |
| 120 | highlight | `notitie` | 260 | aan |
| 120 | travel | `verkenning>dashboard` | 1300 | 1× data |
| 1500 | travel | `formulier>dashboard` | 1300 | 1× data |
| 2880 | travel | `dashboard>trend` | 1300 | 1× data |
| 4260 | state | `dashboard` | 0 | ok |
| 4260 | state | `trend` | 0 | ok |
| 4260 | state | `notitie` | 0 | ok |
| 5160 | highlight | `notitie` | 260 | uit |

**Tekstalternatief:** Studio Noord: drie rijen, drie zinnen. Een pakketje data reist van Verkenning naar Dashboard. Een pakketje data reist van Formulier en turven naar Dashboard. Een pakketje data reist van Dashboard naar Trend. Dashboard wordt gelukt. Trend wordt gelukt. Drie zinnen wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

AI-verkeer is 2% van je totaal. Hoe laat je het zien in het dashboard?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op verkenning, dashboard, formulier, trend, agenda, notitie, visibility |

**Keuze:** Welke grafiek?

- **Een lijn over tijd, naast organisch** ✓ — De vraag is of het groeit. Een lijn over tijd beantwoordt die vraag. *(speelt 4 gebeurtenissen)*
- **Een taartdiagram van het totale verkeer** ✗ — Bij 2% is dat een onleesbare sliver, en het suggereert dat AI klein is terwijl de vraag is of het groeit. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Verkenning, Dashboard, Formulier en turven, Trend, Maandafspraak, Drie zinnen, AI Visibility.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 1940 ms · **wat verandert:** Verkenning → Dashboard, Formulier en turven → Dashboard, Dashboard → Trend, Maandafspraak → Dashboard, Drie zinnen · Dashboard, AI Visibility · Dashboard

**Uitleg**

Vijf blokken: bezoeken, bronnen, landingspagina's, conversies, trend. Definitie bovenaan. Handmatig in een spreadsheet is voor de meeste bedrijven beter dan gekoppeld, omdat alles op één plek past. Lijnen over tijd, geen taarten. Een vaste maandafspraak met drie zinnen notitie maakt van een rapport een systeem.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op verkenning, dashboard, formulier, trend, agenda, notitie, visibility |
| 120 | travel | `verkenning>dashboard` | 1300 | 1× request |
| 380 | travel | `formulier>dashboard` | 1300 | 1× request |
| 640 | travel | `dashboard>trend` | 1300 | 1× request |
| 900 | state | `verkenning` | 0 | ok |
| 900 | state | `formulier` | 0 | ok |
| 900 | state | `dashboard` | 0 | ok |
| 900 | state | `agenda` | 0 | ok |
| 900 | state | `notitie` | 0 | ok |
| 900 | state | `trend` | 0 | ok |
| 900 | state | `visibility` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Verkenning naar Dashboard. Een vraag reist van Formulier en turven naar Dashboard. Een vraag reist van Dashboard naar Trend. Maandafspraak leidt naar Dashboard. Drie zinnen hoort bij Dashboard. AI Visibility hoort bij Dashboard. Verkenning wordt gelukt. Formulier en turven wordt gelukt. Dashboard wordt gelukt. Maandafspraak wordt gelukt. Drie zinnen wordt gelukt. Trend wordt gelukt. AI Visibility wordt gelukt.
