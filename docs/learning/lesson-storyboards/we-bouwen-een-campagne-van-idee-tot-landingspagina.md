# Storyboard — Van idee tot landingspagina

Scène `we-bouwen-een-campagne-van-idee-tot-landingspagina` · versie 1 · les: ai-marketing/we-bouwen-een-campagne-van-idee-tot-landingspagina · AI Marketing · module "Campagneontwikkeling"

Gegenereerd uit `src/content/scenes/we-bouwen-een-campagne-van-idee-tot-landingspagina.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Hoe je uit één briefing een landingspagina-concept, een e-mailreeks van drie, socialposts en betaalde varianten laat maken.
- Waar een model afdrijft van de briefing, en hoe je dat ziet voordat het in alle kanalen zit.
- De volgorde die werkt: eerst de pagina waar alles naartoe leidt, dan de kanalen.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `briefing` | Map | Briefing | Studio Noord, zes documenten | (-5.4, 5.4) | — |
| `ai` | AI-assistent | Assistent | niet verzinnen, wel vragen | (-2.4, 2.4) | — |
| `mail` | E-mail | E-mailreeks | drie mails naar de pagina | (-4.6, -6.2) | — |
| `social` | Chat | Socialposts | één onderbouwing per post | (0.8, -0.8) | — |
| `ads` | Beeld | Advertenties | hoofdbelofte in tien woorden | (6.2, 4.6) | — |
| `pagina` | Website | Landingspagina | draagt de hele hiërarchie | (4, -4) | — |
| `actie` | Agenda | Inventarisatie | gratis, op locatie | (7, -7) | — |

## Verbindingen

`briefing` → `ai` · `ai` → `pagina` · `pagina` → `actie` · `ai` → `mail` · `mail` → `pagina` · `ai` → `social` · `ai` → `ads` · `social` → `pagina` · `ads` → `pagina`

## Stappen

### 1. Eén briefing, alle kanalen

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Briefing, Assistent

**Uitleg**

Eén assistent, één project waarin de briefing van Studio Noord staat. Daaruit komen een landingspagina, drie e-mails, vier socialposts en drie advertentievarianten. Per stuk vragen we alleen om de vorm. Het idee: 'Alles inclusief, ook de vloer.'

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `briefing` | 560 | van below |
| 90 | enter | `ai` | 560 | van below |
| 0 | focus | `camera` | 900 | op briefing, ai |

**Tekstalternatief:** Eén briefing, alle kanalen. Verschijnt: Briefing, Assistent.

### 2. De briefing in een project

**Soort:** Techniek · **duur tijdlijn:** 2052 ms · **wat verandert:** Briefing → Assistent

**Uitleg**

Zes documenten: strategiecanvas, vijf pijnpunten, boodschaphiërarchie met bezwarentabel, stemprofiel, kanaalplan, campagnebriefing. Als instructie: 'Verzin geen cijfers, cases of beloftes die er niet in staan. Volg het stemprofiel. Vraag als iets ontbreekt.' Een model dat niet mag verzinnen en wel mag vragen, vraagt.

> **De eerste vraag van het model.** Welke projecten mag het als voorbeeld noemen? Dat staat niet in de briefing. Er komt een document bij met twee projecten waarvoor Sam toestemming heeft, met offerteprijs en eindfactuur. Zonder dat document had het model er een verzonnen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op briefing, ai |
| 120 | draw | `briefing>ai` | 552 |  |
| 672 | travel | `briefing>ai` | 1300 | 1× data |
| 2052 | state | `ai` | 0 | ok |
| 2052 | state | `briefing` | 0 | ok |

**Tekstalternatief:** De briefing in een project. Een pakketje data reist van Briefing naar Assistent. Assistent wordt gelukt. Briefing wordt gelukt.

### 3. Eerst de landingspagina

**Soort:** Techniek · **duur tijdlijn:** 4210 ms · **wat verandert:** Landingspagina, Inventarisatie, Assistent → Landingspagina, Landingspagina → Inventarisatie

**Uitleg**

Het eindpunt eerst. Geen 'landingspagina', maar een structuur in blokken: per blok de functie, de kop, de tekst en welk deel van de hiërarchie of welk bezwaar het draagt. Eén duidelijke actie, twee keer op de pagina.

> **Profiel laten toepassen.** Het eerste concept opent met 'Ontdek hoe wij jouw kantoor transformeren'. Dat staat in het stemprofiel als don't. We herschrijven de zin niet; we vragen de hele pagina opnieuw te lezen op don'ts. Het model vindt er zelf nog drie.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `pagina` | 560 | van below |
| 90 | enter | `actie` | 560 | van below |
| 0 | focus | `camera` | 900 | op briefing, ai, pagina, actie |
| 398 | highlight | `pagina` | 260 | aan |
| 398 | draw | `ai>pagina` | 600 |  |
| 998 | travel | `ai>pagina` | 1300 | 1× response |
| 2378 | draw | `pagina>actie` | 552 |  |
| 3050 | state | `pagina` | 0 | ok |
| 3050 | state | `actie` | 0 | ok |
| 3950 | highlight | `pagina` | 260 | uit |

**Tekstalternatief:** Eerst de landingspagina. Verschijnt: Landingspagina, Inventarisatie. Een antwoord reist van Assistent naar Landingspagina. Landingspagina leidt naar Inventarisatie. Landingspagina wordt gelukt. Inventarisatie wordt gelukt.

### 4. E-mailreeks van drie

**Soort:** Probleem · **duur tijdlijn:** 3008 ms · **wat verandert:** E-mailreeks, Assistent → E-mailreeks, E-mailreeks → Landingspagina

**Uitleg**

Mail 1 draagt onderbouwing één met bewijs, mail 2 beantwoordt het grootste bezwaar met een projectvoorbeeld, mail 3 is de uitnodiging met de kleinst mogelijke stap. Elke mail eindigt bij dezelfde actie als de pagina.

> **Elk cijfer controleren.** Mail 2 bevat 'net als honderden tevreden klanten'. Dat cijfer staat nergens; Studio Noord doet twintig projecten per jaar. We laten het model de bron aanwijzen; het kan dat niet en haalt de zin weg.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `mail` | 560 | van below |
| 0 | focus | `camera` | 900 | op briefing, ai, pagina, actie, mail |
| 308 | draw | `ai>mail` | 600 |  |
| 908 | travel | `ai>mail` | 1300 | 1× response |
| 2288 | draw | `mail>pagina` | 600 |  |
| 3008 | state | `mail` | 0 | warn |

**Tekstalternatief:** E-mailreeks van drie. Verschijnt: E-mailreeks. Een antwoord reist van Assistent naar E-mailreeks. E-mailreeks leidt naar Landingspagina. E-mailreeks wordt een waarschuwing.

### 5. Vier posts en drie advertenties

**Soort:** Techniek · **duur tijdlijn:** 5720 ms · **wat verandert:** Socialposts, Advertenties, Assistent → Socialposts, Assistent → Advertenties, Socialposts → Landingspagina, Advertenties → Landingspagina

**Uitleg**

Per post één onderbouwing of één bezwaar, nooit de hele hiërarchie, elk vanuit een projectvoorbeeld met offerteprijs en eindfactuur. Advertenties dragen alleen de hoofdbelofte: drie varianten, elk met een ander concreet element. Welke wint, bepaalt straks de data, niet onze smaak.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `social` | 560 | van below |
| 90 | enter | `ads` | 560 | van below |
| 0 | focus | `camera` | 900 | op briefing, ai, pagina, actie, mail, social, ads |
| 398 | draw | `ai>social` | 561 |  |
| 959 | travel | `ai>social` | 1300 | 1× response |
| 2339 | draw | `ai>ads` | 600 |  |
| 2939 | travel | `ai>ads` | 1300 | 1× response |
| 4319 | draw | `social>pagina` | 561 |  |
| 5000 | draw | `ads>pagina` | 600 |  |
| 5720 | state | `mail` | 0 | ok |
| 5720 | state | `social` | 0 | ok |
| 5720 | state | `ads` | 0 | ok |

**Tekstalternatief:** Vier posts en drie advertenties. Verschijnt: Socialposts, Advertenties. Een antwoord reist van Assistent naar Socialposts. Een antwoord reist van Assistent naar Advertenties. Socialposts leidt naar Landingspagina. Advertenties leidt naar Landingspagina. E-mailreeks wordt gelukt. Socialposts wordt gelukt. Advertenties wordt gelukt.

### 6. Alles naast elkaar: de koppentest

**Soort:** Voorbeeld · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

Lees alleen de koppen en onderwerpregels, achter elkaar. Hoor je één campagne of twaalf losse stukken? Hier: één campagne, met één uitzondering. Post drie is afgedreven naar 'creativiteit'. Die gaat terug naar het idee.

> **Na de sessie.** Dit levert concepten op, geen publicatieklare campagne. Sam leest alles als redacteur, controleert elk cijfer en elke naam tegen de bron, en laat de twee projectklanten hun voorbeeld goedkeuren. De tijdwinst zit erin dat alle twaalf stukken in één keer dezelfde boodschap dragen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op briefing, ai, pagina, actie, mail, social, ads |
| 120 | highlight | `social` | 260 | aan |
| 120 | state | `social` | 0 | warn |
| 120 | state | `pagina` | 0 | ok |
| 120 | state | `mail` | 0 | ok |
| 120 | state | `ads` | 0 | ok |
| 1020 | highlight | `social` | 260 | uit |

**Tekstalternatief:** Alles naast elkaar: de koppentest. Socialposts wordt een waarschuwing. Landingspagina wordt gelukt. E-mailreeks wordt gelukt. Advertenties wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Mail 2 noemt 'honderden tevreden klanten'. Het cijfer staat niet in de briefing. Wat doe je?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op briefing, ai, pagina, actie, mail, social, ads |

**Keuze:** Een cijfer zonder bron

- **Het model de bron laten aanwijzen; lukt dat niet, dan gaat de zin eruit** ✓ — Elk cijfer in elke uiting controleren tegen de briefing is geen optionele stap. Het is de stap. *(speelt 5 gebeurtenissen)*
- **Laten staan: het klinkt overtuigend** ✗ — Het model verzon het uit het patroon dat zulke mails zo'n zin hebben. Een belofte die je niet kunt onderbouwen, gaat in alle kanalen mee. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Briefing, Assistent, Landingspagina, Inventarisatie, E-mailreeks, Socialposts, Advertenties.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2460 ms · **wat verandert:** Briefing → Assistent, Assistent → Landingspagina, Landingspagina → Inventarisatie, Assistent → E-mailreeks, E-mailreeks → Landingspagina, Assistent → Socialposts, Assistent → Advertenties, Socialposts → Landingspagina, Advertenties → Landingspagina

**Uitleg**

Eén briefing in een project, met de instructie: niet verzinnen, wel vragen. Alles komt daaruit. Volgorde: landingspagina eerst, dan de kanalen die ernaartoe leiden. Per uiting één rol en één deel van de boodschap; alleen de pagina draagt alles. Elk cijfer en elke naam controleren tegen de bron.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op briefing, ai, pagina, actie, mail, social, ads |
| 120 | travel | `briefing>ai` | 1300 | 1× request |
| 380 | travel | `ai>pagina` | 1300 | 1× request |
| 640 | travel | `ai>mail` | 1300 | 1× request |
| 900 | travel | `ai>social` | 1300 | 1× request |
| 1160 | travel | `ai>ads` | 1300 | 1× request |
| 1420 | state | `pagina` | 0 | ok |
| 1420 | state | `mail` | 0 | ok |
| 1420 | state | `social` | 0 | ok |
| 1420 | state | `ads` | 0 | ok |
| 1420 | state | `actie` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Briefing naar Assistent. Een vraag reist van Assistent naar Landingspagina. Landingspagina leidt naar Inventarisatie. Een vraag reist van Assistent naar E-mailreeks. E-mailreeks leidt naar Landingspagina. Een vraag reist van Assistent naar Socialposts. Een vraag reist van Assistent naar Advertenties. Socialposts leidt naar Landingspagina. Advertenties leidt naar Landingspagina. Landingspagina wordt gelukt. E-mailreeks wordt gelukt. Socialposts wordt gelukt. Advertenties wordt gelukt. Inventarisatie wordt gelukt.
