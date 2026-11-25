# Storyboard — Een segment voor AI-verwijzingen

Scène `ai-verkeer-herkennen-in-analytics` · versie 1 · les: seo-geo-ai-search/ai-verkeer-herkennen-in-analytics · SEO + GEO: gevonden worden in Google én AI · module "AI-verkeer meten"

Gegenereerd uit `src/content/scenes/ai-verkeer-herkennen-in-analytics.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Hoe je in een analytics-omgeving een segment bouwt dat alleen AI-verwijzingen bevat.
- Hoe je daar een rapport van maakt met bronnen, landingspagina's en conversies.
- Waar je de meting vastlegt zodat je er volgende maand mee kunt vergelijken.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `definitie` | Document | Definitie | AI-domeinen, één patroon | (-11, -2.6) | — |
| `sessies` | Database | Alle sessies | volledige bronnenlijst | (-8.4, 8.4) | — |
| `segment` | Grens | Segment | AI-verwijzingen | (-4.2, 4.2) | — |
| `bronnen` | Rapport | Bronnen | per assistent | (-6.8, -6.8) | — |
| `landing` | Website | Landingspagina's | bronpagina's | (0, 0) | — |
| `trend` | Dashboard | Trend | per week, naast organisch | (9.32, 4.28) | — |
| `logboek` | Spreadsheet | Logboek | drie getallen met datum | (4.2, -4.2) | — |

## Verbindingen

`definitie` → `segment` · `sessies` → `segment` · `segment` → `bronnen` · `segment` → `landing` · `segment` → `trend` · `landing` → `logboek` · `trend` → `logboek`

## Stappen

### 1. Wat je bouwt

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Definitie, Alle sessies, Segment

**Uitleg**

We werken in Google Analytics 4, omdat de meeste MKB-sites daarop draaien. De stappen zijn in elke serieuze analytics-tool hetzelfde: filter op verwijzende bron, bewaar het filter, zet er landingspagina en conversies naast. Alleen de menu's heten anders. Je hebt nodig: toegang tot de analytics van je site en je definitie van AI-verkeer uit de vorige les.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `definitie` | 560 | van below |
| 90 | enter | `sessies` | 560 | van below |
| 180 | enter | `segment` | 560 | van below |
| 0 | focus | `camera` | 900 | op definitie, sessies, segment |

**Tekstalternatief:** Wat je bouwt. Verschijnt: Definitie, Alle sessies, Segment.

### 2. Stap 1: je definitie als één patroon

**Soort:** Techniek · **duur tijdlijn:** 900 ms · **wat verandert:** Definitie · Segment

**Uitleg**

In je definitie staan minimaal deze domeinen: chatgpt.com, chat.openai.com, perplexity.ai, copilot.microsoft.com, gemini.google.com, claude.ai. Vul aan met wat je in je eigen bronnenlijst hebt gevonden, en vertaal de lijst naar één patroon. De .* aan beide kanten zorgt dat ook subdomeinen en varianten meetellen.

> **Het patroon.** .*(chatgpt.com|chat.openai.com|perplexity.ai|copilot.microsoft.com|gemini.google.com|claude.ai).*

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op definitie, sessies, segment |
| 120 | draw | `definitie>segment` | 600 |  |
| 840 | state | `definitie` | 0 | ok |

**Tekstalternatief:** Stap 1: je definitie als één patroon. Definitie hoort bij Segment. Definitie wordt gelukt.

### 3. Stap 2 tot 4: verkenning, filter, segment

**Soort:** Techniek · **duur tijdlijn:** 3260 ms · **wat verandert:** Alle sessies → Segment

**Uitleg**

Maak een nieuwe verkenning in vrije vorm met als dimensies Sessiebron, Sessiebron/medium en Landingspagina, en als statistieken Sessies, Betrokken sessies en je conversies (in GA4 nu "belangrijke gebeurtenissen"). Filter op Sessiebron met het patroon. De tabel krimpt tot alleen AI-bronnen. Bij jou kan het nul zijn. Dat is ook een meting.
Een filter geldt voor één tabblad; een segment kun je in elk rapport hergebruiken. Bewaar dezelfde voorwaarde als segment op sessieniveau, noem het AI-verwijzingen, en haal het losse filter weg.

> **Let op het datumbereik.** Standaard staat dat op 28 dagen. Zet het op de laatste 90 dagen vóór je conclusies trekt: AI-verkeer is bij de meeste MKB-sites nog klein en een maand is te kort om iets te zien.

**Meetwaarden:** AI-bronregels bij Van Dijk = 4

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op definitie, sessies, segment |
| 120 | highlight | `segment` | 260 | aan |
| 120 | draw | `sessies>segment` | 600 |  |
| 720 | travel | `sessies>segment` | 1300 | 1× data |
| 2100 | state | `segment` | 0 | ok |
| 3000 | highlight | `segment` | 260 | uit |

**Tekstalternatief:** Stap 2 tot 4: verkenning, filter, segment. Een pakketje data reist van Alle sessies naar Segment. Segment wordt gelukt.

### 4. Stap 5: drie tabbladen

**Soort:** Techniek · **duur tijdlijn:** 6428 ms · **wat verandert:** Bronnen, Landingspagina's, Trend, Segment → Bronnen, Segment → Landingspagina's, Segment → Trend

**Uitleg**

Binnen dezelfde verkenning drie tabbladen, allemaal met het segment AI-verwijzingen actief. Bronnen: Sessiebron/medium met Sessies en Betrokken sessies, je verdeling over assistenten. Landingspagina's: met Sessies en conversies, welke pagina's als bron worden gebruikt. Trend: Sessies per week over 90 dagen, met Organisch zoeken als tweede segment ernaast. Geef de verkenning een naam met een datum erin.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `bronnen` | 560 | van below |
| 90 | enter | `landing` | 560 | van below |
| 180 | enter | `trend` | 560 | van below |
| 0 | focus | `camera` | 900 | op segment, bronnen, landing, trend |
| 488 | draw | `segment>bronnen` | 600 |  |
| 1088 | travel | `segment>bronnen` | 1300 | 1× data |
| 2468 | draw | `segment>landing` | 600 |  |
| 3068 | travel | `segment>landing` | 1300 | 1× data |
| 4448 | draw | `segment>trend` | 600 |  |
| 5048 | travel | `segment>trend` | 1300 | 1× data |
| 6428 | state | `bronnen` | 0 | ok |
| 6428 | state | `landing` | 0 | ok |
| 6428 | state | `trend` | 0 | ok |

**Tekstalternatief:** Stap 5: drie tabbladen. Verschijnt: Bronnen, Landingspagina's, Trend. Een pakketje data reist van Segment naar Bronnen. Een pakketje data reist van Segment naar Landingspagina's. Een pakketje data reist van Segment naar Trend. Bronnen wordt gelukt. Landingspagina's wordt gelukt. Trend wordt gelukt.

### 5. Van Dijk: de warmtepomppagina bovenaan

**Soort:** Voorbeeld · **duur tijdlijn:** 2660 ms · **wat verandert:** Segment → Landingspagina's

**Uitleg**

Na het filter blijven er bij Van Dijk vier regels over: chatgpt.com twee keer, perplexity.ai en copilot.microsoft.com. In het tabblad Landingspagina's staat de warmtepomppagina bovenaan, met twee derde van alle AI-sessies. De homepage staat op plek vier. Bij Google-verkeer is dat omgekeerd. Dit verschil is het eerste echte inzicht uit het rapport.

> **Twee keer chatgpt.com.** Eén keer onder medium referral en één keer onder een ander medium, door een parameter die de assistent aan de link toevoegt. Het patroon pakt beide, omdat je op bron filtert en niet op medium.

**Meetwaarden:** Warmtepomppagina = twee derde van de AI-sessies

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op definitie, sessies, segment, bronnen, landing, trend |
| 120 | highlight | `landing` | 260 | aan |
| 120 | travel | `segment>landing` | 1300 | 1× data |
| 2400 | highlight | `landing` | 260 | uit |

**Tekstalternatief:** Van Dijk: de warmtepomppagina bovenaan. Een pakketje data reist van Segment naar Landingspagina's.

### 6. Stap 6: controleer en leg vast

**Soort:** Techniek · **duur tijdlijn:** 4268 ms · **wat verandert:** Logboek, Landingspagina's → Logboek, Trend → Logboek

**Uitleg**

Open twee of drie losse sessies uit het segment en kijk of de bron klopt. Een patroon dat te breed is, zie je zo. Noteer dan drie getallen met datum: totaal AI-sessies laatste 90 dagen, aandeel van alle sessies, en de top drie landingspagina's. Zet ze in je definitie-document. In AI Visibility verschijnt het blok Traffic zodra je analytics gekoppeld is; tot die tijd is dit je handmatige logboek.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `logboek` | 560 | van below |
| 0 | focus | `camera` | 900 | op landing, trend, logboek |
| 308 | draw | `landing>logboek` | 600 |  |
| 908 | travel | `landing>logboek` | 1300 | 1× data |
| 2288 | draw | `trend>logboek` | 600 |  |
| 2888 | travel | `trend>logboek` | 1300 | 1× data |
| 4268 | state | `logboek` | 0 | ok |

**Tekstalternatief:** Stap 6: controleer en leg vast. Verschijnt: Logboek. Een pakketje data reist van Landingspagina's naar Logboek. Een pakketje data reist van Trend naar Logboek. Logboek wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je verkenning toont over de laatste 28 dagen drie AI-sessies. Wat doe je?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op definitie, sessies, segment, bronnen, landing, trend, logboek |

**Keuze:** Drie sessies in 28 dagen. Conclusie?

- **Eerst het datumbereik op 90 dagen zetten, dan pas kijken** ✓ — AI-verkeer is bij de meeste MKB-sites nog klein en een maand is te kort om iets te zien. En ook nul is een meting. *(speelt 4 gebeurtenissen)*
- **AI levert niets op; het segment kan weg** ✗ — Een maand is te kort. Bovendien is dit verkeer een ondergrens: alles zonder klik en alles wat als direct bezoek binnenkomt, ontbreekt. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Definitie, Alle sessies, Segment, Bronnen, Landingspagina's, Trend, Logboek.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2720 ms · **wat verandert:** Definitie · Segment, Alle sessies → Segment, Segment → Bronnen, Segment → Landingspagina's, Segment → Trend, Landingspagina's → Logboek, Trend → Logboek

**Uitleg**

Een segment op Sessiebron met een patroon van AI-domeinen isoleert het herkenbare AI-verkeer. Drie tabbladen: bronnen, landingspagina's, trend naast organisch. Datumbereik 90 dagen; steekproefcontrole op losse sessies. Drie getallen met datum vastleggen. Dit is je AI-referral-baseline in wording.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op definitie, sessies, segment, bronnen, landing, trend, logboek |
| 120 | travel | `sessies>segment` | 1300 | 1× request |
| 380 | travel | `segment>bronnen` | 1300 | 1× request |
| 640 | travel | `segment>landing` | 1300 | 1× request |
| 900 | travel | `segment>trend` | 1300 | 1× request |
| 1160 | travel | `landing>logboek` | 1300 | 1× request |
| 1420 | travel | `trend>logboek` | 1300 | 1× request |
| 1680 | state | `definitie` | 0 | ok |
| 1680 | state | `sessies` | 0 | ok |
| 1680 | state | `segment` | 0 | ok |
| 1680 | state | `bronnen` | 0 | ok |
| 1680 | state | `landing` | 0 | ok |
| 1680 | state | `trend` | 0 | ok |
| 1680 | state | `logboek` | 0 | ok |

**Tekstalternatief:** Samengevat. Definitie hoort bij Segment. Een vraag reist van Alle sessies naar Segment. Een vraag reist van Segment naar Bronnen. Een vraag reist van Segment naar Landingspagina's. Een vraag reist van Segment naar Trend. Een vraag reist van Landingspagina's naar Logboek. Een vraag reist van Trend naar Logboek. Definitie wordt gelukt. Alle sessies wordt gelukt. Segment wordt gelukt. Bronnen wordt gelukt. Landingspagina's wordt gelukt. Trend wordt gelukt. Logboek wordt gelukt.
