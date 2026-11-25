# Storyboard — Van AI-bezoek naar conversie

Scène `van-ai-bezoek-naar-conversie` · versie 1 · les: seo-geo-ai-search/van-ai-bezoek-naar-conversie · SEO + GEO: gevonden worden in Google én AI · module "AI-verkeer meten"

Gegenereerd uit `src/content/scenes/van-ai-bezoek-naar-conversie.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Een conversiemeting voor AI-verkeer: de vier acties die het dichtst bij omzet liggen, gemeten als gebeurtenis.
- Conversies zichtbaar in je AI-verwijzingensegment, naast Organisch zoeken.
- De goedkoopste vorm van attributie: "Hoe heeft u ons gevonden?" op je formulier en aan de telefoon.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `bezoeker` | Klant | AI-bezoeker | komt controleren | (-6.3, 6.3) | — |
| `pagina` | Website | Landingspagina | bewijs, volgende stap | (-2.1, 2.1) | — |
| `conversies` | Trigger | Vier conversies | gebeurtenis, getest | (2.1, -2.1) | — |
| `analytics` | Dashboard | Tabblad Conversies | AI naast organisch | (6.3, -6.3) | — |
| `telefoon` | Telefoon | Telefoon | turven bij opnemen | (0.5, 13.1) | — |
| `formulier` | Document | Formuliervraag | hoe gevonden? | (4.7, 8.9) | — |
| `logboek` | Map | Definitie-document | conversies en datums | (11, 2.6) | — |

## Verbindingen

`bezoeker` → `pagina` · `pagina` → `conversies` · `conversies` → `analytics` · `bezoeker` → `formulier` · `bezoeker` → `telefoon` · `formulier` → `logboek` · `analytics` → `logboek`

## Stappen

### 1. Wat je maakt

**Soort:** Idee · **duur tijdlijn:** 2388 ms · **wat verandert:** AI-bezoeker, Landingspagina, Tabblad Conversies, AI-bezoeker → Landingspagina

**Uitleg**

Een bezoeker uit een AI-antwoord komt controleren of jij klopt, en wil dan iets doen. Als je niet meet wat hij doet, kun je over een half jaar wel zeggen dat AI je vindt, maar niet of dat iets oplevert. Deze oefening zet die meting op. Hij is bewust klein: vier conversies, één segment, één vraag op je formulier.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `bezoeker` | 560 | van below |
| 90 | enter | `pagina` | 560 | van below |
| 180 | enter | `analytics` | 560 | van below |
| 0 | focus | `camera` | 900 | op bezoeker, pagina, analytics |
| 488 | draw | `bezoeker>pagina` | 600 |  |
| 1088 | travel | `bezoeker>pagina` | 1300 | 1× request |

**Tekstalternatief:** Wat je maakt. Verschijnt: AI-bezoeker, Landingspagina, Tabblad Conversies. Een vraag reist van AI-bezoeker naar Landingspagina.

### 2. Stap 1: kies je conversies

**Soort:** Techniek · **duur tijdlijn:** 1468 ms · **wat verandert:** Vier conversies

**Uitleg**

Schrijf de acties op die direct met omzet te maken hebben. Voor de meeste MKB-bedrijven zijn dat er vier: bellen (klik op een telefoonnummer), offerte aanvragen (formulier verzonden), contact opnemen (contactformulier of e-maillink) en inschrijven. Rangschik ze op afstand tot omzet. 'Tijd op pagina' en 'scrolldiepte' staan niet op de lijst; dat is gedrag, geen conversie.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `conversies` | 560 | van below |
| 0 | focus | `camera` | 900 | op bezoeker, pagina, analytics, conversies |
| 308 | highlight | `conversies` | 260 | aan |
| 1208 | highlight | `conversies` | 260 | uit |

**Tekstalternatief:** Stap 1: kies je conversies. Verschijnt: Vier conversies.

### 3. Stap 2: controleer en test

**Soort:** Techniek · **duur tijdlijn:** 3480 ms · **wat verandert:** AI-bezoeker → Landingspagina, Landingspagina → Vier conversies

**Uitleg**

Zoek per conversie of er een gebeurtenis bestaat: een klik op een tel-link, een formulierverzending, een klik op een mailto-link. Ontbreekt er een, zet hem op of geef het als opdracht aan de websitebouwer. Markeer de vier daarna als conversie (in GA4 'belangrijke gebeurtenis'). Test elke gebeurtenis zelf. Een meting die je niet hebt getest, bestaat niet.

> **Pas bij een geslaagde verzending.** Veel formulieren sturen een gebeurtenis bij het klikken op 'verzenden', ook als het formulier daarna een foutmelding geeft. Laat de gebeurtenis pas vuren bij een geslaagde verzending, bijvoorbeeld op de bedankpagina. Anders tel je mislukte pogingen als klanten.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op bezoeker, pagina, analytics, conversies |
| 120 | travel | `bezoeker>pagina` | 1300 | 1× request |
| 1500 | draw | `pagina>conversies` | 600 |  |
| 2100 | travel | `pagina>conversies` | 1300 | 1× event |
| 3480 | state | `conversies` | 0 | ok |

**Tekstalternatief:** Stap 2: controleer en test. Een vraag reist van AI-bezoeker naar Landingspagina. Een gebeurtenis reist van Landingspagina naar Vier conversies. Vier conversies wordt gelukt.

### 4. Stap 3: koppel ze aan het AI-segment

**Soort:** Techniek · **duur tijdlijn:** 2100 ms · **wat verandert:** Vier conversies → Tabblad Conversies

**Uitleg**

Voeg in de verkenning uit de vorige les de vier conversies toe als statistiek bij Landingspagina's. Maak een vierde tabblad, Conversies, met Sessiebron/medium in de rijen en Sessies plus de vier conversies in de waarden. Zet 'Organisch zoeken' als tweede segment ernaast: je ziet per bron hoeveel bezoekers tot een actie kwamen.

> **Aantallen, geen percentages.** Negenentwintig AI-sessies en twee offerteaanvragen is geen conversiepercentage van 7%. Het zijn twee offerteaanvragen. Rapporteer absolute aantallen tot je ruim honderd sessies in het segment hebt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op pagina, conversies, analytics |
| 120 | draw | `conversies>analytics` | 600 |  |
| 720 | travel | `conversies>analytics` | 1300 | 1× event |
| 2100 | state | `analytics` | 0 | ok |

**Tekstalternatief:** Stap 3: koppel ze aan het AI-segment. Een gebeurtenis reist van Vier conversies naar Tabblad Conversies. Tabblad Conversies wordt gelukt.

### 5. Stap 4 en 5: de goedkoopste attributie, en vastleggen

**Soort:** Techniek · **duur tijdlijn:** 8408 ms · **wat verandert:** Formuliervraag, Telefoon, Definitie-document, AI-bezoeker → Formuliervraag, AI-bezoeker → Telefoon, Formuliervraag → Definitie-document, Tabblad Conversies → Definitie-document

**Uitleg**

Analytics ziet niet wie je naam in een antwoord hoorde en later belde. Mensen weten dat zelf wel. Voeg aan je offerte- en contactformulier één optionele vraag toe: "Hoe heeft u ons gevonden?", met minimaal Google, AI-assistent, aanbeveling, anders. Aan de telefoon: één regel op het notitieblok of in het CRM, en turven.
Noteer in je definitie-document de vier conversies, hoe ze gemeten worden, en de datums waarop de meting en de formuliervraag live gingen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `formulier` | 560 | van below |
| 90 | enter | `telefoon` | 560 | van below |
| 180 | enter | `logboek` | 560 | van below |
| 0 | focus | `camera` | 900 | op bezoeker, pagina, analytics, conversies, formulier, telefoon, logboek |
| 488 | draw | `bezoeker>formulier` | 600 |  |
| 1088 | travel | `bezoeker>formulier` | 1300 | 1× request |
| 2468 | draw | `bezoeker>telefoon` | 600 |  |
| 3068 | travel | `bezoeker>telefoon` | 1300 | 1× request |
| 4448 | draw | `formulier>logboek` | 600 |  |
| 5048 | travel | `formulier>logboek` | 1300 | 1× data |
| 6428 | draw | `analytics>logboek` | 600 |  |
| 7028 | travel | `analytics>logboek` | 1300 | 1× data |
| 8408 | state | `formulier` | 0 | ok |
| 8408 | state | `telefoon` | 0 | ok |
| 8408 | state | `logboek` | 0 | ok |

**Tekstalternatief:** Stap 4 en 5: de goedkoopste attributie, en vastleggen. Verschijnt: Formuliervraag, Telefoon, Definitie-document. Een vraag reist van AI-bezoeker naar Formuliervraag. Een vraag reist van AI-bezoeker naar Telefoon. Een pakketje data reist van Formuliervraag naar Definitie-document. Een pakketje data reist van Tabblad Conversies naar Definitie-document. Formuliervraag wordt gelukt. Telefoon wordt gelukt. Definitie-document wordt gelukt.

### 6. Van Dijk: drie bronnen, drie getallen

**Soort:** Voorbeeld · **duur tijdlijn:** 5640 ms · **wat verandert:** Landingspagina → Vier conversies, Vier conversies → Tabblad Conversies, AI-bezoeker → Formuliervraag, AI-bezoeker → Telefoon

**Uitleg**

Van Dijk koos drie conversies: klik op telefoonnummer, offerteformulier verzonden, en de knop 'plan een adviesgesprek'. Na een maand: 31 AI-sessies, 4 telefoonklikken, 1 offerteaanvraag. Op het formulier kozen 6 mensen 'AI-assistent', waarvan 3 niet in het AI-segment voorkwamen. De kantoormedewerker turfde 5 bellers die een AI-assistent noemden. Samen een eerlijk beeld: AI levert aanvragen op, en ruim de helft daarvan is in analytics onzichtbaar.

**Meetwaarden:** AI-sessies = 31, met 4 belkliks en 1 offerte · Formulier: AI-assistent = 6, waarvan 3 niet in het segment · Bellers die AI noemden = 5

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op bezoeker, pagina, analytics, conversies, formulier, telefoon, logboek |
| 120 | travel | `pagina>conversies` | 1300 | 1× event |
| 1500 | travel | `conversies>analytics` | 1300 | 1× event |
| 2880 | travel | `bezoeker>formulier` | 1300 | 1× request |
| 4260 | travel | `bezoeker>telefoon` | 1300 | 1× request |
| 5640 | state | `analytics` | 0 | warn |
| 5640 | state | `formulier` | 0 | ok |
| 5640 | state | `telefoon` | 0 | ok |

**Tekstalternatief:** Van Dijk: drie bronnen, drie getallen. Een gebeurtenis reist van Landingspagina naar Vier conversies. Een gebeurtenis reist van Vier conversies naar Tabblad Conversies. Een vraag reist van AI-bezoeker naar Formuliervraag. Een vraag reist van AI-bezoeker naar Telefoon. Tabblad Conversies wordt een waarschuwing. Formuliervraag wordt gelukt. Telefoon wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je segment toont 29 AI-sessies en twee offerteaanvragen. Hoe rapporteer je dat?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op bezoeker, pagina, analytics, conversies, formulier, telefoon, logboek |

**Keuze:** 29 sessies, 2 offertes. Wat zet je in het rapport?

- **Twee offerteaanvragen, als absoluut aantal** ✓ — Rapporteer absolute aantallen tot je ruim honderd sessies in het segment hebt; daaronder is elk percentage ruis. *(speelt 4 gebeurtenissen)*
- **Een conversiepercentage van 7%** ✗ — Bij 29 sessies is een percentage ruis die je als inzicht gaat behandelen. Het zijn twee offerteaanvragen. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: AI-bezoeker, Landingspagina, Tabblad Conversies, Vier conversies, Formuliervraag, Telefoon, Definitie-document.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2980 ms · **wat verandert:** AI-bezoeker → Landingspagina, Landingspagina → Vier conversies, Vier conversies → Tabblad Conversies, AI-bezoeker → Formuliervraag, AI-bezoeker → Telefoon, Formuliervraag → Definitie-document, Tabblad Conversies → Definitie-document

**Uitleg**

Meet de acties die het dichtst bij omzet liggen: bellen, offerte, contact, inschrijven. Test elke gebeurtenis zelf en laat hem pas vuren bij een geslaagde actie. Rapporteer absolute aantallen tot het segment groot genoeg is voor percentages. 'Hoe heeft u ons gevonden?' is de goedkoopste attributie die er is en de enige die de onzichtbare route meet.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op bezoeker, pagina, analytics, conversies, formulier, telefoon, logboek |
| 120 | travel | `bezoeker>pagina` | 1300 | 1× request |
| 380 | travel | `pagina>conversies` | 1300 | 1× request |
| 640 | travel | `conversies>analytics` | 1300 | 1× request |
| 900 | travel | `bezoeker>formulier` | 1300 | 1× request |
| 1160 | travel | `bezoeker>telefoon` | 1300 | 1× request |
| 1420 | travel | `formulier>logboek` | 1300 | 1× request |
| 1680 | travel | `analytics>logboek` | 1300 | 1× request |
| 1940 | state | `bezoeker` | 0 | ok |
| 1940 | state | `pagina` | 0 | ok |
| 1940 | state | `conversies` | 0 | ok |
| 1940 | state | `analytics` | 0 | ok |
| 1940 | state | `formulier` | 0 | ok |
| 1940 | state | `telefoon` | 0 | ok |
| 1940 | state | `logboek` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van AI-bezoeker naar Landingspagina. Een vraag reist van Landingspagina naar Vier conversies. Een vraag reist van Vier conversies naar Tabblad Conversies. Een vraag reist van AI-bezoeker naar Formuliervraag. Een vraag reist van AI-bezoeker naar Telefoon. Een vraag reist van Formuliervraag naar Definitie-document. Een vraag reist van Tabblad Conversies naar Definitie-document. AI-bezoeker wordt gelukt. Landingspagina wordt gelukt. Vier conversies wordt gelukt. Tabblad Conversies wordt gelukt. Formuliervraag wordt gelukt. Telefoon wordt gelukt. Definitie-document wordt gelukt.
