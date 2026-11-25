# Storyboard — API: het loket

Scène `apis-het-loket` · versie 1 · les: ai-automatiseren/apis-het-loket · Automatiseren met AI, n8n & Make · module "Webhooks en API's"

Gegenereerd uit `src/content/scenes/apis-het-loket.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Wat een API is, met de vier woorden die in elke uitleg terugkomen: endpoint, verzoek, antwoord, sleutel.
- Hoe je een API-aanroep in je browser probeert, zonder code.
- Hoe je een API-koppeling in een workflow bouwt als er geen kant-en-klaar blokje is.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `systeem` | Server | Systeem | planningssoftware van Van Dijk | (-12.86, 8.31) | — |
| `endpoint` | API | Endpoint | de balie voor één soort vraag | (-6.81, 2.26) | — |
| `node` | Workflow | HTTP-node | jouw workflow stelt de vraag | (0, -4.55) | — |
| `kluis` | Kluis | Credential-opslag | versleuteld, apart | (7.56, -12.11) | — |
| `sleutel` | Sleutel | Sleutel | alleen leesrechten | (14.37, -5.3) | — |
| `antwoord` | Datapakket | Antwoord | JSON plus statuscode | (0, 9.07) | — |
| `uitzondering` | Waarschuwing | Niet 200 | 401 stop, 429 of 500 wacht | (-6.05, 15.12) | — |

## Verbindingen

`endpoint` → `systeem` · `node` → `endpoint` · `endpoint` → `antwoord` · `sleutel` → `kluis` · `node` → `kluis` · `antwoord` → `uitzondering`

## Stappen

### 1. Het loket van een systeem

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** HTTP-node, Endpoint, Systeem

**Uitleg**

Een API is het loket van een systeem voor andere systemen. Je stelt een vraag in een afgesproken vorm, aan een afgesproken adres, met een bewijs dat je dat mag. Het systeem geeft een antwoord in een afgesproken vorm terug.
Mensen gebruiken het scherm; software gebruikt het loket. Wie het loket begrijpt, is niet meer afhankelijk van wat de platformleverancier toevallig heeft gebouwd.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `node` | 560 | van below |
| 90 | enter | `endpoint` | 560 | van below |
| 180 | enter | `systeem` | 560 | van below |
| 0 | focus | `camera` | 900 | op node, endpoint, systeem |

**Tekstalternatief:** Het loket van een systeem. Verschijnt: HTTP-node, Endpoint, Systeem.

### 2. Endpoint: het adres van de balie

**Soort:** Techniek · **duur tijdlijn:** 2000 ms · **wat verandert:** Endpoint · Systeem

**Uitleg**

Een webadres dat één soort vraag beantwoordt, bijvoorbeeld 'geef mij de klant met dit e-mailadres' of 'maak een nieuwe taak aan'. Een systeem heeft meestal tientallen endpoints, één per soort vraag.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op node, endpoint, systeem |
| 120 | highlight | `endpoint` | 260 | aan |
| 120 | draw | `endpoint>systeem` | 600 |  |
| 840 | state | `endpoint` | 0 | ok |
| 1740 | highlight | `endpoint` | 260 | uit |

**Tekstalternatief:** Endpoint: het adres van de balie. Endpoint hoort bij Systeem. Endpoint wordt gelukt.

### 3. Verzoek en antwoord

**Soort:** Techniek · **duur tijdlijn:** 4268 ms · **wat verandert:** Antwoord, HTTP-node → Endpoint, Endpoint → Antwoord

**Uitleg**

Het verzoek heeft een type (meestal GET om iets op te halen, POST om iets aan te maken), eventueel parameters en bij het aanmaken een inhoud. Je krijgt gestructureerde tekst (JSON) met velden terug, plus een statuscode.
200 betekent gelukt, 401 dat je bewijs niet klopt, 404 dat het gevraagde niet bestaat, 429 dat je te vaak hebt gevraagd, en alles vanaf 500 dat het systeem zelf een probleem heeft.

> **Probeer het in je browser.** Een browser doet niets anders dan GET-verzoeken sturen. Plak het adres van de open weer-API uit de les in je adresbalk: je krijgt geen webpagina maar een blok tekst met velden. Het deel tot het vraagteken is het endpoint, alles erna zijn de parameters.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `antwoord` | 560 | van below |
| 0 | focus | `camera` | 900 | op node, endpoint, systeem, antwoord |
| 308 | draw | `node>endpoint` | 600 |  |
| 908 | travel | `node>endpoint` | 1300 | 1× request |
| 2288 | draw | `endpoint>antwoord` | 600 |  |
| 2888 | travel | `endpoint>antwoord` | 1300 | 1× data |
| 4268 | state | `antwoord` | 0 | ok |

**Tekstalternatief:** Verzoek en antwoord. Verschijnt: Antwoord. Een vraag reist van HTTP-node naar Endpoint. Een pakketje data reist van Endpoint naar Antwoord. Antwoord wordt gelukt.

### 4. Sleutel: je bewijs

**Soort:** Techniek · **duur tijdlijn:** 1838 ms · **wat verandert:** Sleutel, Credential-opslag, Sleutel · Credential-opslag, HTTP-node → Credential-opslag

**Uitleg**

Een API-sleutel of token dat je in het systeem aanmaakt en bij elk verzoek meestuurt. De sleutel bepaalt wat je mag: alleen lezen, ook schrijven, ook verwijderen. Maak een sleutel die alleen mag wat de workflow nodig heeft.
Bewaar hem in de credential-opslag van je platform en verwijs ernaar vanuit de HTTP-node. Nooit de sleutel als platte tekst in een veld plakken.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `sleutel` | 560 | van below |
| 90 | enter | `kluis` | 560 | van below |
| 0 | focus | `camera` | 900 | op node, endpoint, systeem, antwoord, sleutel, kluis |
| 398 | draw | `sleutel>kluis` | 600 |  |
| 1118 | draw | `node>kluis` | 600 |  |
| 1838 | state | `sleutel` | 0 | ok |
| 1838 | state | `kluis` | 0 | ok |

**Tekstalternatief:** Sleutel: je bewijs. Verschijnt: Sleutel, Credential-opslag. Sleutel hoort bij Credential-opslag. HTTP-node leidt naar Credential-opslag. Sleutel wordt gelukt. Credential-opslag wordt gelukt.

### 5. Ontwerp elk antwoord dat geen 200 is

**Soort:** Probleem · **duur tijdlijn:** 1028 ms · **wat verandert:** Niet 200, Antwoord → Niet 200

**Uitleg**

Bij 401: stop en meld, de sleutel is verlopen of klopt niet. Bij 429 of 500: wacht en probeer opnieuw, een beperkt aantal keren. Dit is je uitzonderingsblok.

> **Limieten.** Bijna elke API heeft een limiet op het aantal verzoeken per minuut of per dag. Een workflow die per lead drie keer het CRM bevraagt en 300 leads per uur verwerkt, krijgt 429 terug. Bouw hem zo dat hij netjes wacht in plaats van blijft hameren.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `uitzondering` | 560 | van below |
| 0 | focus | `camera` | 900 | op node, endpoint, systeem, antwoord, sleutel, kluis, uitzondering |
| 308 | draw | `antwoord>uitzondering` | 600 |  |
| 1028 | state | `antwoord` | 0 | warn |
| 1028 | state | `uitzondering` | 0 | warn |

**Tekstalternatief:** Ontwerp elk antwoord dat geen 200 is. Verschijnt: Niet 200. Antwoord leidt naar Niet 200. Antwoord wordt een waarschuwing. Niet 200 wordt een waarschuwing.

### 6. Van Dijk: eerst alleen lezen

**Soort:** Voorbeeld · **duur tijdlijn:** 4040 ms · **wat verandert:** HTTP-node → Endpoint, Endpoint → Antwoord

**Uitleg**

De planningssoftware van Van Dijk had geen koppeling in hun platform, wel een API. In de documentatie vond de kantoormedewerker twee endpoints: 'beschikbaarheid monteurs opvragen' (GET) en 'afspraak aanmaken' (POST).
Ze maakte een sleutel met alleen leesrechten en bouwde eerst het ophalen. Het aanmaken van de afspraak liet ze bewust bij zichzelf. De sleutel krijgt pas schrijfrechten als een kwartaal lezen zonder verrassingen is verlopen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op node, endpoint, systeem, antwoord, sleutel, kluis, uitzondering |
| 120 | highlight | `sleutel` | 260 | aan |
| 120 | travel | `node>endpoint` | 1300 | 1× request |
| 1500 | travel | `endpoint>antwoord` | 1300 | 1× data |
| 2880 | state | `systeem` | 0 | ok |
| 2880 | state | `antwoord` | 0 | ok |
| 2880 | state | `uitzondering` | 0 | idle |
| 2880 | state | `sleutel` | 0 | ok |
| 3780 | highlight | `sleutel` | 260 | uit |

**Tekstalternatief:** Van Dijk: eerst alleen lezen. Een vraag reist van HTTP-node naar Endpoint. Een pakketje data reist van Endpoint naar Antwoord. Systeem wordt gelukt. Antwoord wordt gelukt. Niet 200 wordt rustig. Sleutel wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je workflow krijgt statuscode 401 terug. Wat is er aan de hand en wat doe je?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op node, endpoint, systeem, antwoord, sleutel, kluis, uitzondering |

**Keuze:** Statuscode 401. Wat nu?

- **Stoppen en melden: de sleutel klopt niet of is verlopen** ✓ — 401 betekent dat je bewijs niet klopt. Opnieuw proberen helpt niet; stop de workflow en meld het. *(speelt 4 gebeurtenissen)*
- **Even wachten en opnieuw proberen** ✗ — Wachten en opnieuw proberen is voor 429 en 500. Bij 401 verandert er niets aan je sleutel door te wachten. *(speelt 2 gebeurtenissen)*
- **De sleutel van je beheerdersaccount gebruiken, die mag alles** ✗ — Een aparte sleutel per workflow, met alleen de rechten die die workflow nodig heeft. Lekt hij, dan is de schade beperkt. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: HTTP-node, Endpoint, Systeem, Antwoord, Sleutel, Credential-opslag, Niet 200.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 1680 ms · **wat verandert:** Endpoint · Systeem, HTTP-node → Endpoint, Endpoint → Antwoord, Sleutel · Credential-opslag, HTTP-node → Credential-opslag, Antwoord → Niet 200

**Uitleg**

Een API is het loket van een systeem voor software: endpoint (de balie), verzoek (je vraag), antwoord (JSON plus statuscode), sleutel (je bewijs). Sleutels met minimale rechten, in de credential-opslag, één per workflow. Ontwerp wat je doet bij elk ander antwoord dan 200, en respecteer de limieten.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op node, endpoint, systeem, antwoord, sleutel, kluis, uitzondering |
| 120 | travel | `node>endpoint` | 1300 | 1× request |
| 380 | travel | `endpoint>antwoord` | 1300 | 1× request |
| 640 | state | `node` | 0 | ok |
| 640 | state | `endpoint` | 0 | ok |
| 640 | state | `systeem` | 0 | ok |
| 640 | state | `antwoord` | 0 | ok |
| 640 | state | `sleutel` | 0 | ok |
| 640 | state | `kluis` | 0 | ok |
| 640 | state | `uitzondering` | 0 | idle |

**Tekstalternatief:** Samengevat. Endpoint hoort bij Systeem. Een vraag reist van HTTP-node naar Endpoint. Een vraag reist van Endpoint naar Antwoord. Sleutel hoort bij Credential-opslag. HTTP-node leidt naar Credential-opslag. Antwoord leidt naar Niet 200. HTTP-node wordt gelukt. Endpoint wordt gelukt. Systeem wordt gelukt. Antwoord wordt gelukt. Sleutel wordt gelukt. Credential-opslag wordt gelukt. Niet 200 wordt rustig.
