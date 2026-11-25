# Storyboard — Markeren of laten

Scène `person-product-en-wanneer-je-het-laat` · versie 1 · les: seo-geo-ai-search/person-product-en-wanneer-je-het-laat · SEO + GEO: gevonden worden in Google én AI · module "Gestructureerde data"

Gegenereerd uit `src/content/scenes/person-product-en-wanneer-je-het-laat.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Wanneer een Person-beschrijving zinvol is, en hoe die het bewijs van expertise ondersteunt.
- Waarom de meeste diensten geen Product zijn, en wat er gebeurt als je ze toch zo markeert.
- Drie situaties waarin niet markeren de juiste keuze is.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `voorstel` | Documenten | Voorstel | "het maximale eruit halen" | (-11.22, 3.06) | — |
| `vragen` | Beslissing | Drie vragen | zichtbaar, waar, type | (-2.1, 2.1) | — |
| `person` | Medewerker | Person | Sam, functie, LinkedIn | (-4.7, -8.9) | — |
| `org` | Organisatie | Organization | via het @id | (-0.5, -13.1) | — |
| `service` | Document | Service | dienst, zonder prijs | (2.1, -2.1) | — |
| `product` | Datapakket | Product | alleen bij vaste prijs | (8.9, 4.7) | — |
| `laten` | Grens | Laten | FAQ, eigen reviews, twijfel | (-0.6, 12.84) | — |

## Verbindingen

`voorstel` → `vragen` · `vragen` → `person` · `person` → `org` · `vragen` → `service` · `vragen` → `product` · `vragen` → `laten`

## Stappen

### 1. Er is zoveel meer te markeren

**Soort:** Probleem · **duur tijdlijn:** 2378 ms · **wat verandert:** Voorstel, Drie vragen, Voorstel → Drie vragen

**Uitleg**

Na de vier basistypes komt de verleiding: reviews, prijzen, veelgestelde vragen, instructies, evenementen, personen. Voor de meeste geldt dat ze óf niet van toepassing zijn op wat je doet, óf dat Google er geen rijke weergave meer voor toont, óf dat je ze alleen kunt invullen door iets te beweren dat niet zichtbaar op de pagina staat.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `voorstel` | 560 | van below |
| 90 | enter | `vragen` | 560 | van below |
| 0 | focus | `camera` | 900 | op voorstel, vragen |
| 398 | draw | `voorstel>vragen` | 600 |  |
| 998 | travel | `voorstel>vragen` | 1300 | 1× data |
| 2378 | state | `vragen` | 0 | busy |

**Tekstalternatief:** Er is zoveel meer te markeren. Verschijnt: Voorstel, Drie vragen. Een pakketje data reist van Voorstel naar Drie vragen. Drie vragen wordt bezig.

### 2. Drie vragen, in deze volgorde

**Soort:** Idee · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

Staat het zichtbaar op de pagina? Is het waar en controleerbaar? Is dit echt wat het type beschrijft? Als een van de drie nee is, laat je het. Dat is geen gemiste kans; het is de reden dat je overige markup geloofwaardig blijft. Wat overblijft, markeer je en controleer je met de validator.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op voorstel, vragen |
| 120 | highlight | `vragen` | 260 | aan |
| 120 | state | `vragen` | 0 | ok |
| 1020 | highlight | `vragen` | 260 | uit |

**Tekstalternatief:** Drie vragen, in deze volgorde. Drie vragen wordt gelukt.

### 3. Person: een echte, zichtbare auteur

**Soort:** Techniek · **duur tijdlijn:** 1838 ms · **wat verandert:** Person, Organization, Drie vragen → Person, Person → Organization

**Uitleg**

Een Person-beschrijving zegt wie iemand is: naam, functie, bij welke organisatie, en waar dezelfde persoon elders op het web te vinden is. Met jobTitle, worksFor (verwijzing naar je Organization via het @id) en sameAs naar een LinkedIn-profiel maakt hij de koppeling tussen tekst, schrijver en bedrijf expliciet voor machines.
Wanneer je het laat: als de persoon niet zichtbaar op de site staat, als iemand niet wil dat zijn naam gekoppeld wordt, of als "de auteur" in werkelijkheid een bureau of een model is.

> **Persoonsgegevens.** Bespreek het met de persoon zelf en zet er niets in wat niet ook zichtbaar op de pagina staat. Geen privé-e-mailadres, geen geboortedatum, geen woonadres.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `person` | 560 | van below |
| 90 | enter | `org` | 560 | van below |
| 0 | focus | `camera` | 900 | op vragen, person, org |
| 398 | draw | `vragen>person` | 600 |  |
| 1118 | draw | `person>org` | 600 |  |
| 1838 | state | `person` | 0 | ok |
| 1838 | state | `org` | 0 | ok |

**Tekstalternatief:** Person: een echte, zichtbare auteur. Verschijnt: Person, Organization. Drie vragen leidt naar Person. Person leidt naar Organization. Person wordt gelukt. Organization wordt gelukt.

### 4. De meeste diensten zijn geen Product

**Soort:** Techniek · **duur tijdlijn:** 1838 ms · **wat verandert:** Service, Product, Drie vragen → Service, Drie vragen → Product

**Uitleg**

Product beschrijft iets dat je verkoopt met een prijs, een beschikbaarheid en eventueel beoordelingen. Een warmtepompinstallatie op maat, een interieurontwerp, een coachingstraject hebben geen vaste prijs op de pagina en geen voorraad. Wie ze toch als Product markeert, moet velden invullen die niet kloppen. Dat is misleidende markup, met gevolgen tot een handmatige maatregel.
Product klopt bij een vaste, zichtbare prijs: een workshopkaart, een pakket, een fysiek product. Voor diensten zonder vaste prijs bestaat Service: wat je aanbiedt en voor wie, zonder prijs- of voorraadvelden.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `service` | 560 | van below |
| 90 | enter | `product` | 560 | van below |
| 0 | focus | `camera` | 900 | op vragen, service, product |
| 398 | draw | `vragen>service` | 600 |  |
| 1118 | draw | `vragen>product` | 600 |  |
| 1838 | state | `service` | 0 | ok |
| 1838 | state | `product` | 0 | warn |

**Tekstalternatief:** De meeste diensten zijn geen Product. Verschijnt: Service, Product. Drie vragen leidt naar Service. Drie vragen leidt naar Product. Service wordt gelukt. Product wordt een waarschuwing.

### 5. Drie keer laten

**Soort:** Techniek · **duur tijdlijn:** 1028 ms · **wat verandert:** Laten, Drie vragen → Laten

**Uitleg**

FAQ-markup voor een gewone bedrijfssite: Google beperkte de rijke FAQ-weergave in 2023 en toont hem sinds mei 2026 helemaal niet meer; hetzelfde geldt voor HowTo. Beoordelingen van jezelf: aggregateRating met je eigen reviews toont Google niet; link zichtbaar naar het platform waar ze zijn gegeven.
Alles waarvan je niet zeker weet of het waar is. Een onvolledig maar correct schema is beter dan een volledig schema met één fout, want die ene fout maakt de rest verdacht.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `laten` | 560 | van below |
| 0 | focus | `camera` | 900 | op vragen, laten, product |
| 308 | draw | `vragen>laten` | 600 |  |
| 1028 | state | `laten` | 0 | ok |

**Tekstalternatief:** Drie keer laten. Verschijnt: Laten. Drie vragen leidt naar Laten. Laten wordt gelukt.

### 6. Studio Noord: minder markup, alles klopt

**Soort:** Voorbeeld · **duur tijdlijn:** 1860 ms · **wat verandert:** Voorstel → Drie vragen, Drie vragen → Laten, Drie vragen → Person, Drie vragen → Service

**Uitleg**

Een bureau stelde Sam voor: Product op elke dienst met vanafprijzen, FAQPage op elke pagina, aggregateRating met de Google-reviews en HowTo op het stappenplan. Sam liep de drie vragen af. De vanafprijzen stonden niet op de pagina's: laten. FAQ en HowTo: laten, de FAQ zelf blijft zichtbaar staan. De bedrijfsreviews: laten, met een zichtbare link naar het Google-profiel.
Wat overbleef: een Person-blok voor hemzelf en zijn twee ontwerpers op hun teampagina, en Service-beschrijvingen zonder prijs voor de drie diensten.

**Meetwaarden:** Person-blokken = 3, op de teampagina · Service zonder prijs = 3 diensten

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op voorstel, vragen, person, org, service, product, laten |
| 120 | travel | `voorstel>vragen` | 1300 | 1× data |
| 1860 | state | `person` | 0 | ok |
| 1860 | state | `service` | 0 | ok |
| 1860 | state | `laten` | 0 | ok |
| 1860 | state | `product` | 0 | waiting |

**Tekstalternatief:** Studio Noord: minder markup, alles klopt. Een pakketje data reist van Voorstel naar Drie vragen. Drie vragen leidt naar Laten. Drie vragen leidt naar Person. Drie vragen leidt naar Service. Person wordt gelukt. Service wordt gelukt. Laten wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je coachingstraject kost "vanaf € 1.200" en dat staat niet op de pagina. Mag je het als Product met die prijs markeren?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op voorstel, vragen, person, org, service, product, laten |

**Keuze:** Product met een vanafprijs die niet zichtbaar is?

- **Nee: Service zonder prijs, of een vaste prijs zichtbaar neerzetten en die markeren** ✓ — De markup zou iets beweren dat de pagina niet laat zien. Wat je markeert, moet overeenkomen met de zichtbare inhoud. *(speelt 4 gebeurtenissen)*
- **Ja: dat levert sterren en een prijs op in Google** ✗ — Misleidende markup. De gevolgen lopen van het negeren van je markup tot een handmatige maatregel, en een machinelaag die iets anders zegt dan de pagina is een reden om je minder te vertrouwen. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Voorstel, Drie vragen, Person, Organization, Service, Product, Laten.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 1420 ms · **wat verandert:** Voorstel → Drie vragen, Drie vragen → Person, Person → Organization, Drie vragen → Service, Drie vragen → Product, Drie vragen → Laten

**Uitleg**

Person koppelt een echte, zichtbare auteur aan je organisatie en zijn profiel elders. Alleen met instemming, alleen wat zichtbaar is. De meeste diensten zijn Service, geen Product; Product alleen bij een vaste, zichtbare prijs. Drie keer laten: FAQ- en HowTo-markup voor gewone bedrijfssites, beoordelingen van jezelf, alles waarvan je niet zeker bent. Drie vragen vóór elk type: zichtbaar, waar, en is dit echt wat het type beschrijft?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op voorstel, vragen, person, org, service, product, laten |
| 120 | travel | `voorstel>vragen` | 1300 | 1× request |
| 380 | state | `vragen` | 0 | ok |
| 380 | state | `person` | 0 | ok |
| 380 | state | `org` | 0 | ok |
| 380 | state | `service` | 0 | ok |
| 380 | state | `laten` | 0 | ok |
| 380 | state | `product` | 0 | idle |

**Tekstalternatief:** Samengevat. Een vraag reist van Voorstel naar Drie vragen. Drie vragen leidt naar Person. Person leidt naar Organization. Drie vragen leidt naar Service. Drie vragen leidt naar Product. Drie vragen leidt naar Laten. Drie vragen wordt gelukt. Person wordt gelukt. Organization wordt gelukt. Service wordt gelukt. Laten wordt gelukt. Product wordt rustig.
