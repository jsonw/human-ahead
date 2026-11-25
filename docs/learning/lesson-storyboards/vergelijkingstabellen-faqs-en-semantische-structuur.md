# Storyboard — Tabel, FAQ en koppen: structuur, geen opmaak

Scène `vergelijkingstabellen-faqs-en-semantische-structuur` · versie 1 · les: seo-geo-ai-search/vergelijkingstabellen-faqs-en-semantische-structuur · SEO + GEO: gevonden worden in Google én AI · module "Schrijven voor mensen, search en AI"

Gegenereerd uit `src/content/scenes/vergelijkingstabellen-faqs-en-semantische-structuur.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Wanneer een vergelijkingstabel een vraag beantwoordt die tekst niet goed kan beantwoorden.
- Het ene criterium dat bepaalt of een FAQ waarde toevoegt of je pagina verdunt.
- Hoe koppen en opsommingen een systeem vertellen hoe je pagina is opgebouwd, en wat het "semantisch" aan HTML is.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `inbox` | E-mail | Inbox | aanvraagmails | (-9.7, 2.9) | — |
| `faq` | Chat | FAQ | echt gestelde vragen | (-5.5, -1.3) | — |
| `pagina` | Website | Pagina | warmtepomppagina | (-1.3, -5.5) | — |
| `crawler` | Ophalen | Crawler | leest structuur | (2.9, -9.7) | — |
| `tabel` | Spreadsheet | Vergelijkingstabel | hybride of elektrisch | (7.6, -0.8) | — |
| `koppen` | Componenten | Koppen | h1, h2 als deelvragen | (3.4, 3.4) | — |
| `verzonnen` | Waarschuwing | Verzonnen vragen | voor zoekwoorden | (-0.8, 7.6) | — |

## Verbindingen

`pagina` → `crawler` · `koppen` → `pagina` · `tabel` → `pagina` · `inbox` → `faq` · `faq` → `pagina` · `verzonnen` → `faq`

## Stappen

### 1. Gereedschap dat veel misbruikt wordt

**Soort:** Probleem · **duur tijdlijn:** 2378 ms · **wat verandert:** Pagina, Crawler, Pagina → Crawler

**Uitleg**

Nadat het antwoord bovenaan staat, moet de rest van de pagina de onderbouwing leveren, en die zo ordenen dat een mens én een machine er doorheen kunnen navigeren. Tabellen, FAQ's en koppen zijn daar het gereedschap voor. Ze worden ook veel misbruikt: tabellen voor dingen die geen vergelijking zijn, FAQ's met twaalf vragen die niemand stelt, koppen die als opmaak worden gebruikt in plaats van als structuur.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `pagina` | 560 | van below |
| 90 | enter | `crawler` | 560 | van below |
| 0 | focus | `camera` | 900 | op pagina, crawler |
| 398 | draw | `pagina>crawler` | 600 |  |
| 998 | travel | `pagina>crawler` | 1300 | 1× data |
| 2378 | state | `crawler` | 0 | busy |

**Tekstalternatief:** Gereedschap dat veel misbruikt wordt. Verschijnt: Pagina, Crawler. Een pakketje data reist van Pagina naar Crawler. Crawler wordt bezig.

### 2. Structuur zegt wat iets is

**Soort:** Idee · **duur tijdlijn:** 2408 ms · **wat verandert:** Koppen, Koppen · Pagina, Pagina → Crawler

**Uitleg**

Opmaak zegt hoe iets eruitziet; structuur zegt wat iets is. Een kop is de aankondiging van een nieuw onderdeel. Een tabel is een stel dingen vergeleken op dezelfde kenmerken. Een FAQ is een reeks vragen die echt gesteld worden. Systemen lezen structuur, geen opmaak: een kop die technisch een h2 of h3 is, vertelt een crawler dat hier een nieuw onderdeel begint. Dikgedrukte grote tekst vertelt niets.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `koppen` | 560 | van below |
| 0 | focus | `camera` | 900 | op pagina, crawler, koppen |
| 308 | draw | `koppen>pagina` | 600 |  |
| 1028 | travel | `pagina>crawler` | 1300 | 1× data |
| 2408 | state | `koppen` | 0 | ok |
| 2408 | state | `crawler` | 0 | ok |

**Tekstalternatief:** Structuur zegt wat iets is. Verschijnt: Koppen. Koppen hoort bij Pagina. Een pakketje data reist van Pagina naar Crawler. Koppen wordt gelukt. Crawler wordt gelukt.

### 3. Een tabel vergelijkt opties op dezelfde kenmerken

**Soort:** Techniek · **duur tijdlijn:** 1028 ms · **wat verandert:** Vergelijkingstabel, Vergelijkingstabel · Pagina

**Uitleg**

Een tabel is op zijn plek als de lezer meerdere opties wil afzetten tegen dezelfde kenmerken: hybride versus volledig elektrisch op kosten, isolatie-eis, geluid en subsidie. Hij laat zich letterlijk overnemen door systemen die vergelijkingsvragen beantwoorden. Is er niets te vergelijken, dan is het een opsomming in een kader.
Drie regels: de eerste rij zijn de kenmerken, de eerste kolom de opties. Elke cel is kort en concreet. Onder de tabel staat het oordeel.

> **De oordeelzin onder de tabel.** "Voor een gemiddeld geïsoleerde woning van vóór 1990 is hybride in de meeste gevallen de realistische eerste stap."

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `tabel` | 560 | van below |
| 0 | focus | `camera` | 900 | op tabel, pagina, crawler |
| 308 | draw | `tabel>pagina` | 600 |  |
| 1028 | state | `tabel` | 0 | ok |

**Tekstalternatief:** Een tabel vergelijkt opties op dezelfde kenmerken. Verschijnt: Vergelijkingstabel. Vergelijkingstabel hoort bij Pagina. Vergelijkingstabel wordt gelukt.

### 4. FAQ: één criterium

**Soort:** Techniek · **duur tijdlijn:** 3908 ms · **wat verandert:** Inbox, FAQ, Verzonnen vragen, Inbox → FAQ, FAQ · Pagina, Verzonnen vragen → FAQ

**Uitleg**

Een FAQ voegt waarde toe als de vragen echt gesteld worden. Dat is het hele criterium. Kun je de vraag letterlijk uit je inbox, je telefoongesprekken of je offertetrajecten halen, dan hoort hij erin. Verzonnen om een zoekwoord te dekken: niet.
Twaalf verzonnen vragen maken de pagina langer zonder beter, verdunnen wat de pagina echt beantwoordt, en leren systemen dat deze site over alles een beetje schrijft. Drie tot zes vragen, elk met een antwoord van twee tot vier zinnen dat op zichzelf staat.

> **Over FAQ-markup en rijke resultaten.** In 2023 beperkte Google de uitklapbare FAQ-weergave tot een kleine groep sites. Sinds mei 2026 toont Google deze weergave helemaal niet meer. Een FAQ zetten omdat klanten die vragen stellen, is nog steeds goed.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `inbox` | 560 | van below |
| 90 | enter | `faq` | 560 | van below |
| 180 | enter | `verzonnen` | 560 | van below |
| 0 | focus | `camera` | 900 | op pagina, crawler, koppen, tabel, inbox, faq, verzonnen |
| 488 | draw | `inbox>faq` | 600 |  |
| 1088 | travel | `inbox>faq` | 1300 | 1× request |
| 2468 | draw | `faq>pagina` | 600 |  |
| 3188 | draw | `verzonnen>faq` | 600 |  |
| 3908 | state | `faq` | 0 | ok |
| 3908 | state | `verzonnen` | 0 | error |

**Tekstalternatief:** FAQ: één criterium. Verschijnt: Inbox, FAQ, Verzonnen vragen. Een vraag reist van Inbox naar FAQ. FAQ hoort bij Pagina. Verzonnen vragen leidt naar FAQ. FAQ wordt gelukt. Verzonnen vragen wordt een fout.

### 5. Koppen en lijsten: vier regels

**Soort:** Techniek · **duur tijdlijn:** 2780 ms · **wat verandert:** Koppen · Pagina, Pagina → Crawler

**Uitleg**

Eén hoofdkop (h1) per pagina, met de vraag of het onderwerp, niet de bedrijfsnaam. Tussenkoppen (h2) volgen de deelvragen, in de volgorde waarin een lezer ze stelt. Geen niveaus overslaan: systemen leiden de hiërarchie af uit de niveaus. Opsommingen voor opsommingen, tekst voor redeneringen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op koppen, pagina, crawler |
| 120 | highlight | `koppen` | 260 | aan |
| 240 | travel | `pagina>crawler` | 1300 | 1× data |
| 1620 | state | `koppen` | 0 | ok |
| 1620 | state | `crawler` | 0 | ok |
| 1620 | state | `verzonnen` | 0 | waiting |
| 2520 | highlight | `koppen` | 260 | uit |

**Tekstalternatief:** Koppen en lijsten: vier regels. Koppen hoort bij Pagina. Een pakketje data reist van Pagina naar Crawler. Koppen wordt gelukt. Crawler wordt gelukt.

### 6. Van Dijk: korter, en meer antwoorden

**Soort:** Voorbeeld · **duur tijdlijn:** 3000 ms · **wat verandert:** Inbox → FAQ, Vergelijkingstabel · Pagina, Pagina → Crawler

**Uitleg**

Onder het antwoordblok van de warmtepomppagina stond één lange tekst met vetgedrukte regels als "koppen". De monteur zette ze om in echte tussenkoppen, geformuleerd als de vragen die ze beantwoordden. De vergelijking hybride-elektrisch stond in drie alinea's; die werd een tabel met de oordeelzin eronder.
De FAQ kreeg vier vragen, letterlijk uit de aanvraagmails van de laatste maanden. Elf vragen die een bureau eerder had toegevoegd om zoekwoorden te dekken, gingen eruit. De pagina werd korter en beantwoordde meer.

**Meetwaarden:** FAQ-vragen uit de inbox = 4 · Zoekwoordvragen eruit = 11

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op pagina, crawler, koppen, tabel, inbox, faq, verzonnen |
| 120 | travel | `inbox>faq` | 1300 | 1× request |
| 1620 | travel | `pagina>crawler` | 1300 | 1× data |
| 3000 | state | `inbox` | 0 | ok |
| 3000 | state | `faq` | 0 | ok |
| 3000 | state | `tabel` | 0 | ok |
| 3000 | state | `koppen` | 0 | ok |
| 3000 | state | `pagina` | 0 | ok |
| 3000 | state | `verzonnen` | 0 | waiting |

**Tekstalternatief:** Van Dijk: korter, en meer antwoorden. Een vraag reist van Inbox naar FAQ. Vergelijkingstabel hoort bij Pagina. Een pakketje data reist van Pagina naar Crawler. Inbox wordt gelukt. FAQ wordt gelukt. Vergelijkingstabel wordt gelukt. Koppen wordt gelukt. Pagina wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Wat is het ene criterium voor een vraag in een FAQ?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op pagina, crawler, koppen, tabel, inbox, faq, verzonnen |

**Keuze:** Wanneer hoort een vraag in de FAQ?

- **Als klanten hem echt stellen** ✓ — Dat is het hele criterium. Haal de vragen uit je inbox, telefoon en offertetrajecten; varianten van dezelfde vraag zijn één vraag. *(speelt 5 gebeurtenissen)*
- **Als hij een zoekwoord dekt dat je wilt scoren** ✗ — Verzonnen vragen verdunnen de pagina en leren systemen dat je over alles een beetje schrijft. *(speelt 3 gebeurtenissen)*
- **Als hij een uitklapbaar rijk resultaat in Google oplevert** ✗ — Sinds mei 2026 toont Google deze weergave helemaal niet meer. Een FAQ om die reden is achterhaald. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Pagina, Crawler, Koppen, Vergelijkingstabel, Inbox, FAQ, Verzonnen vragen.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 1680 ms · **wat verandert:** Pagina → Crawler, Koppen · Pagina, Vergelijkingstabel · Pagina, Inbox → FAQ, FAQ · Pagina

**Uitleg**

Structuur zegt wat iets is; opmaak zegt hoe het eruitziet. Systemen lezen alleen het eerste. Een tabel vergelijkt opties op dezelfde kenmerken, met een oordeelzin eronder. Een FAQ bevat alleen vragen die echt gesteld worden: drie tot zes, elk zelfstandig beantwoord. Eén h1 met de vraag, h2's die de deelvragen volgen, geen niveaus overslaan, lijsten alleen voor opsommingen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op pagina, crawler, koppen, tabel, inbox, faq, verzonnen |
| 120 | travel | `pagina>crawler` | 1300 | 1× request |
| 380 | travel | `inbox>faq` | 1300 | 1× request |
| 640 | state | `inbox` | 0 | ok |
| 640 | state | `faq` | 0 | ok |
| 640 | state | `pagina` | 0 | ok |
| 640 | state | `crawler` | 0 | ok |
| 640 | state | `tabel` | 0 | ok |
| 640 | state | `koppen` | 0 | ok |
| 640 | state | `verzonnen` | 0 | waiting |

**Tekstalternatief:** Samengevat. Een vraag reist van Pagina naar Crawler. Koppen hoort bij Pagina. Vergelijkingstabel hoort bij Pagina. Een vraag reist van Inbox naar FAQ. FAQ hoort bij Pagina. Inbox wordt gelukt. FAQ wordt gelukt. Pagina wordt gelukt. Crawler wordt gelukt. Vergelijkingstabel wordt gelukt. Koppen wordt gelukt.
