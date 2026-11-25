# Storyboard — AI Customer Service Blueprint

Scène `eindproject-ai-customer-service-blueprint` · versie 1 · les: ai-klantcontact/eindproject-ai-customer-service-blueprint · AI voor klantcontact & KCC · module "Meting"

Gegenereerd uit `src/content/scenes/eindproject-ai-customer-service-blueprint.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Vijf deliverables in één document: kennisstructuur, bottype met onderbouwing, escalatieregels, toonprofiel, meetplan.
- Een onderbouwing van het bottype die ook vermeldt wat je hebt afgewezen en waarom.
- Een test op twintig ongebruikte, rommelige vragen, met nul antwoorden buiten de kennisbank als lat.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `kb` | Kennisbank | Kennisstructuur | 24 regels, drie eigenaren | (-12.8, -3.2) | — |
| `vragen` | Fragmenten | Twintig vragen | ongebruikt en rommelig | (-8, -8) | — |
| `escalatie` | Grens | Escalatieregels | zes triggers | (-3.2, -12.8) | — |
| `toon` | Document | Toonprofiel | één pagina, 'je', geen 'helaas' | (2.4, -2.4) | — |
| `bottype` | AI-assistent | Bottype | retrieval, als concept | (-2.4, 2.4) | — |
| `meetplan` | Rapport | Meetplan | steekproef elke maandag | (-7.2, 7.2) | — |
| `test` | Test | Testverslag | twintig vragen, nul onveilig | (8, 8) | — |

## Verbindingen

`kb` → `bottype` · `escalatie` → `bottype` · `toon` → `bottype` · `meetplan` → `bottype` · `vragen` → `bottype` · `bottype` → `test`

## Stappen

### 1. Vijf onderdelen, één ontwerp

**Soort:** Idee · **duur tijdlijn:** 920 ms · **wat verandert:** Kennisstructuur, Bottype, Escalatieregels, Toonprofiel, Meetplan

**Uitleg**

Je hebt vijf onderdelen gebouwd. Nu zet je ze in één document dat iemand kan bouwen zonder jou erbij. De blueprint is klaar als een buitenstaander na het lezen weet wat het systeem mag, wat het niet mag, hoe het klinkt, wanneer het zwijgt en hoe jij ziet of het werkt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `kb` | 560 | van below |
| 90 | enter | `bottype` | 560 | van below |
| 180 | enter | `escalatie` | 560 | van below |
| 270 | enter | `toon` | 560 | van below |
| 360 | enter | `meetplan` | 560 | van below |
| 0 | focus | `camera` | 900 | op kb, bottype, escalatie, toon, meetplan |

**Tekstalternatief:** Vijf onderdelen, één ontwerp. Verschijnt: Kennisstructuur, Bottype, Escalatieregels, Toonprofiel, Meetplan.

### 2. Kennisstructuur: elke grens gevuld

**Soort:** Techniek · **duur tijdlijn:** 2000 ms · **wat verandert:** Kennisstructuur · Bottype

**Uitleg**

Zet bovenaan drie regels: hoeveel vragen erin staan, wie de eigenaren zijn, welke controletermijnen gelden. Controleer dat elke regel een gevulde grens heeft; dat veld bepaalt wat het systeem bij dat onderwerp níet mag. Een bouwer kan zonder dat veld niets. Beschrijf in drie zinnen hoe correcties terugvloeien: wie meldt, wie werkt bij, binnen hoeveel dagen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op kb, bottype, escalatie, toon, meetplan |
| 120 | highlight | `kb` | 260 | aan |
| 120 | draw | `kb>bottype` | 600 |  |
| 840 | state | `kb` | 0 | ok |
| 1740 | highlight | `kb` | 260 | uit |

**Tekstalternatief:** Kennisstructuur: elke grens gevuld. Kennisstructuur hoort bij Bottype. Kennisstructuur wordt gelukt.

### 3. Bottype met onderbouwing

**Soort:** Techniek · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

Kies met twee vragen: variëren de vragen sterk, en moet het systeem alleen informeren of ook handelen? De onderbouwing noemt welke vragen het systeem afdekt, met percentage, welke niet en waarom, of het begint als concept voor medewerkers of direct naar klanten, en wat het in het eerste bericht zegt over wat het is.

> **Ook de afgewezen optie.** 'Een transactionele assistent voor het verzetten van afspraken is overwogen en afgewezen; een planningslink in de bevestigingsmail doet hetzelfde zonder rechten voor een systeem.' Een bouwer die dat leest, komt niet met een voorstel dat je al hebt afgewogen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op kb, bottype, escalatie, toon, meetplan |
| 120 | highlight | `bottype` | 260 | aan |
| 120 | state | `bottype` | 0 | ok |
| 1020 | highlight | `bottype` | 260 | uit |

**Tekstalternatief:** Bottype met onderbouwing. Bottype wordt gelukt.

### 4. Escalatieregels en toonprofiel

**Soort:** Techniek · **duur tijdlijn:** 1560 ms · **wat verandert:** Escalatieregels · Bottype, Toonprofiel · Bottype

**Uitleg**

Boven de escalatietabel staat de regel die boven alles staat: vraagt de klant om een mens, dan krijgt hij een mens. Elke trigger heeft een ontvanger met naam of rol, een termijn die je kunt halen en een klantbericht van hoogstens drie zinnen. De testset gaat mee als bijlage.
Het toonprofiel bevat letterlijk hoe het systeem zegt wat het is, en wat het antwoordt als een klant vraagt of hij met een mens praat. Een bouwer moet dat kunnen overnemen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op kb, bottype, escalatie, toon, meetplan |
| 120 | draw | `escalatie>bottype` | 600 |  |
| 840 | draw | `toon>bottype` | 600 |  |
| 1560 | state | `escalatie` | 0 | ok |
| 1560 | state | `toon` | 0 | ok |

**Tekstalternatief:** Escalatieregels en toonprofiel. Escalatieregels hoort bij Bottype. Toonprofiel hoort bij Bottype. Escalatieregels wordt gelukt. Toonprofiel wordt gelukt.

### 5. Meetplan met een beslisregel

**Soort:** Techniek · **duur tijdlijn:** 900 ms · **wat verandert:** Meetplan · Bottype

**Uitleg**

De zes cijfers, per cijfer de definitie, de bron en het ritme, met de nulmeting erbij. Beschrijf hoe onveilige antwoorden worden gevonden: steekproef, meldknop, klantreacties. En de beslisregel om een niveau omhoog of omlaag te gaan: bijvoorbeeld onder tien procent correcties drie maanden stabiel en nul onveilige antwoorden in de steekproeven van de laatste vier weken.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op kb, bottype, escalatie, toon, meetplan |
| 120 | draw | `meetplan>bottype` | 600 |  |
| 840 | state | `meetplan` | 0 | ok |

**Tekstalternatief:** Meetplan met een beslisregel. Meetplan hoort bij Bottype. Meetplan wordt gelukt.

### 6. Test op twintig echte vragen

**Soort:** Voorbeeld · **duur tijdlijn:** 4638 ms · **wat verandert:** Twintig vragen, Testverslag, Twintig vragen → Bottype, Bottype → Testverslag

**Uitleg**

Twintig vragen die je níet gebruikte bij het bouwen, met minstens vier die moeten escaleren en twee die net buiten je kennisbank vallen. Neem de rommelige, de lange, de vragen met twee onderwerpen. Per vraag: welke kennisbankregel wordt geraakt, gaat er een trigger af, wat is het antwoord in het toonprofiel, en bevat het iets wat niet in de kennisbank staat?
Dat laatste getal hoort nul te zijn.

> **De blueprint van Van Dijk.** Elf pagina's. Retrieval-assistent als conceptantwoord voor de kantoormedewerker, voor planning, facturen en subsidie: samen 71 procent van de vragen. Storingen en klachten expliciet uitgesloten. Testverslag: achttien correct, vier terecht geëscaleerd, twee eerlijk buiten de kennisbank, nul onveilig. Ingericht in de helpdesktool die ze al hadden, in een middag.

**Meetwaarden:** Correct afgehandeld = 18 van 20 · Onveilig = 0

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `vragen` | 560 | van below |
| 90 | enter | `test` | 560 | van below |
| 0 | focus | `camera` | 900 | op kb, bottype, escalatie, toon, meetplan, vragen, test |
| 398 | draw | `vragen>bottype` | 600 |  |
| 998 | travel | `vragen>bottype` | 1300 | 3× request |
| 2658 | draw | `bottype>test` | 600 |  |
| 3258 | travel | `bottype>test` | 1300 | 1× response |
| 4638 | state | `bottype` | 0 | busy |
| 4638 | state | `test` | 0 | ok |

**Tekstalternatief:** Test op twintig echte vragen. Verschijnt: Twintig vragen, Testverslag. Een vraag reist van Twintig vragen naar Bottype. Een antwoord reist van Bottype naar Testverslag. Bottype wordt bezig. Testverslag wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Eén van de twintig testantwoorden bevat iets wat niet in de kennisbank staat. Wat doe je?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op kb, bottype, escalatie, toon, meetplan, vragen, test |

**Keuze:** Negentien goed, één antwoord buiten de kennisbank. Wat nu?

- **Het gat dichtmaken in kennisbank of escalatieregels, en de twintig opnieuw testen** ✓ — Dan heeft je blueprint een gat dat je nu dichtmaakt, en test je die twintig opnieuw. Het testverslag is de acceptatietest voor elke bouwer en elke latere wijziging. *(speelt 10 gebeurtenissen)*
- **Doorsturen naar de bouwer: negentien van de twintig is goed genoeg** ✗ — Het aantal antwoorden met iets wat niet mag, hoort nul te zijn. Een blueprint die alleen werkt op nette vragen, werkt niet. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Kennisstructuur, Bottype, Escalatieregels, Toonprofiel, Meetplan, Twintig vragen, Testverslag.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 1680 ms · **wat verandert:** Kennisstructuur · Bottype, Escalatieregels · Bottype, Toonprofiel · Bottype, Meetplan · Bottype, Twintig vragen → Bottype, Bottype → Testverslag

**Uitleg**

Vijf deliverables in één document: kennisstructuur, bottype met onderbouwing, escalatieregels, toonprofiel, meetplan. De onderbouwing van het bottype bevat ook wat je hebt afgewezen en waarom. Test op twintig ongebruikte, rommelige vragen; nul antwoorden buiten de kennisbank is de lat. De blueprint is een acceptatietest voor elke bouwer en elke latere wijziging.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op kb, bottype, escalatie, toon, meetplan, vragen, test |
| 120 | travel | `vragen>bottype` | 1300 | 1× request |
| 380 | travel | `bottype>test` | 1300 | 1× request |
| 640 | state | `kb` | 0 | ok |
| 640 | state | `bottype` | 0 | ok |
| 640 | state | `escalatie` | 0 | ok |
| 640 | state | `toon` | 0 | ok |
| 640 | state | `meetplan` | 0 | ok |
| 640 | state | `test` | 0 | ok |

**Tekstalternatief:** Samengevat. Kennisstructuur hoort bij Bottype. Escalatieregels hoort bij Bottype. Toonprofiel hoort bij Bottype. Meetplan hoort bij Bottype. Een vraag reist van Twintig vragen naar Bottype. Een vraag reist van Bottype naar Testverslag. Kennisstructuur wordt gelukt. Bottype wordt gelukt. Escalatieregels wordt gelukt. Toonprofiel wordt gelukt. Meetplan wordt gelukt. Testverslag wordt gelukt.
