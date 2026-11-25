# Storyboard — Je eerste API-aanroep

Scène `je-eerste-api-aanroep` · versie 1 · les: bouwen-met-ai/je-eerste-api-aanroep · Bouwen met AI: Lovable, API's, MCP & moderne apps · module "API's"

Gegenereerd uit `src/content/scenes/je-eerste-api-aanroep.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- In een adres aanwijzen wat het endpoint is en wat de parameters zijn.
- Een JSON-antwoord van buiten naar binnen lezen en het pad naar een waarde opschrijven.
- Een foutantwoord herkennen en weten welke vraag je daarover aan je app stelt.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `parameters` | Fragmenten | Parameters | na het vraagteken | (-12.23, 3.2) | — |
| `browser` | Website | Je browser | adresbalk, GET-verzoek | (-7.09, -1.94) | — |
| `endpoint` | API | Endpoint | loket voor weersverwachtingen | (-1.94, -7.09) | — |
| `antwoord` | Datapakket | JSON-antwoord | current, dan temperature_2m | (3.2, -12.23) | — |
| `fout` | Waarschuwing | Foutantwoord | statuscode in de 400-reeks | (9.66, -0.63) | — |
| `assistent` | AI-assistent | Assistent | legt het antwoord uit | (4.51, 4.51) | — |
| `notitie` | Document | Notitie | één pagina, je referentie | (-0.63, 9.66) | — |

## Verbindingen

`parameters` → `browser` · `browser` → `endpoint` · `endpoint` → `antwoord` · `antwoord` → `notitie` · `endpoint` → `fout` · `antwoord` → `assistent` · `assistent` → `notitie`

## Stappen

### 1. Een aanroep, zonder code

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Je browser, Endpoint, JSON-antwoord, Notitie

**Uitleg**

Je gebruikt een openbare API die geen sleutel vraagt, vanuit je gewone browser. Je schrijft geen code. Na deze oefening heb je een endpoint aangeroepen, een JSON-antwoord gelezen, een parameter veranderd en een foutmelding gezien, en weet je uit ervaring wat elk begrip betekent.

> **Welke API we gebruiken.** Open-Meteo, een openbare weer-API die geen sleutel vraagt en in de browser werkt. Parameters en velden kunnen in de loop van de tijd veranderen; klopt iets niet, controleer dan de actuele documentatie op open-meteo.com. De werkwijze blijft gelijk.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `browser` | 560 | van below |
| 90 | enter | `endpoint` | 560 | van below |
| 180 | enter | `antwoord` | 560 | van below |
| 270 | enter | `notitie` | 560 | van below |
| 0 | focus | `camera` | 900 | op browser, endpoint, antwoord, notitie |

**Tekstalternatief:** Een aanroep, zonder code. Verschijnt: Je browser, Endpoint, JSON-antwoord, Notitie.

### 2. Stap 1: roep het endpoint aan

**Soort:** Techniek · **duur tijdlijn:** 4772 ms · **wat verandert:** Parameters, Parameters · Je browser, Je browser → Endpoint, Endpoint → JSON-antwoord

**Uitleg**

Plak het adres in de adresbalk en druk op enter. Alles vóór het vraagteken is het endpoint: het loket voor weersverwachtingen. Alles erna zijn parameters, gescheiden door een ampersand: een breedtegraad, een lengtegraad (dit is Utrecht) en de vraag om de huidige temperatuur.
Je browser doet een GET-verzoek, omdat je iets ophaalt. Je krijgt tekst terug, geen webpagina. Dat is het JSON-antwoord.

**Meetwaarden:** Plek = Utrecht

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `parameters` | 560 | van below |
| 0 | focus | `camera` | 900 | op browser, endpoint, antwoord, notitie, parameters |
| 308 | draw | `parameters>browser` | 528 |  |
| 956 | draw | `browser>endpoint` | 528 |  |
| 1484 | travel | `browser>endpoint` | 1300 | 1× request |
| 2864 | draw | `endpoint>antwoord` | 528 |  |
| 3392 | travel | `endpoint>antwoord` | 1300 | 1× data |
| 4772 | state | `antwoord` | 0 | ok |

**Tekstalternatief:** Stap 1: roep het endpoint aan. Verschijnt: Parameters. Parameters hoort bij Je browser. Een vraag reist van Je browser naar Endpoint. Een pakketje data reist van Endpoint naar JSON-antwoord. JSON-antwoord wordt gelukt.

### 3. Stap 2: lees het antwoord

**Soort:** Techniek · **duur tijdlijn:** 3260 ms · **wat verandert:** JSON-antwoord → Notitie

**Uitleg**

Zoek drie dingen en schrijf ze op in je notitie. De plek: de waarden achter latitude en longitude. De tijd: time binnen het blok current. De temperatuur: temperature_2m binnen datzelfde blok, de temperatuur op twee meter hoogte. Een blok met eenheden zegt dat het graden Celsius zijn.

> **Lees van buiten naar binnen.** De temperatuur staat niet bovenaan, maar binnen current. Een waarde kan in een blok staan, dat weer in een blok staat. Als je het pad kunt opschrijven, 'current, dan temperature_2m', snap je het formaat.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op browser, endpoint, antwoord, notitie, parameters |
| 120 | highlight | `antwoord` | 260 | aan |
| 120 | draw | `antwoord>notitie` | 600 |  |
| 720 | travel | `antwoord>notitie` | 1300 | 1× data |
| 2100 | state | `notitie` | 0 | ok |
| 3000 | highlight | `antwoord` | 260 | uit |

**Tekstalternatief:** Stap 2: lees het antwoord. Een pakketje data reist van JSON-antwoord naar Notitie. Notitie wordt gelukt.

### 4. Stap 3: verander een parameter

**Soort:** Techniek · **duur tijdlijn:** 4160 ms · **wat verandert:** Parameters · Je browser, Je browser → Endpoint, Endpoint → JSON-antwoord

**Uitleg**

Pas de coördinaten aan naar Rotterdam, ongeveer breedtegraad 51.92 en lengtegraad 4.48, en vergelijk de temperatuur. Vervang daarna current=temperature_2m door current=temperature_2m,wind_speed_10m. Nu krijg je ook de windsnelheid terug. Je hebt het verzoek veranderd en het antwoord veranderde mee. Dat is wat een parameter doet.

**Meetwaarden:** Plek = Rotterdam · Velden = temperatuur en wind

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op browser, endpoint, antwoord, notitie, parameters |
| 120 | highlight | `parameters` | 260 | aan |
| 240 | travel | `browser>endpoint` | 1300 | 1× request |
| 1620 | travel | `endpoint>antwoord` | 1300 | 1× data |
| 3000 | state | `parameters` | 0 | ok |
| 3000 | state | `antwoord` | 0 | ok |
| 3900 | highlight | `parameters` | 260 | uit |

**Tekstalternatief:** Stap 3: verander een parameter. Parameters hoort bij Je browser. Een vraag reist van Je browser naar Endpoint. Een pakketje data reist van Endpoint naar JSON-antwoord. Parameters wordt gelukt. JSON-antwoord wordt gelukt.

### 5. Stap 4: maak het bewust kapot

**Soort:** Probleem · **duur tijdlijn:** 3668 ms · **wat verandert:** Foutantwoord, Je browser → Endpoint, Endpoint → Foutantwoord

**Uitleg**

Verwijder de parameter latitude uit het adres en druk op enter. Je krijgt een JSON-blok dat een fout meldt en uitlegt wat er ontbreekt. In de ontwikkelaarshulpmiddelen (meestal F12, tab Netwerk) zie je de statuscode: een getal in de 400-reeks, omdat jouw verzoek niet klopte.
Dit is precies wat een app meemaakt als een koppeling stuk is. De vraag die je vanaf nu altijd stelt: wat doet mijn app met dit antwoord? Een nette melding, een leeg veld, of iets wat hij verzint?

**Meetwaarden:** Statuscode = 400-reeks

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `fout` | 560 | van below |
| 0 | focus | `camera` | 900 | op browser, endpoint, antwoord, notitie, parameters, fout |
| 308 | travel | `browser>endpoint` | 1300 | 1× request |
| 1688 | draw | `endpoint>fout` | 600 |  |
| 2288 | travel | `endpoint>fout` | 1300 | 1× error |
| 3668 | state | `parameters` | 0 | warn |
| 3668 | state | `fout` | 0 | error |

**Tekstalternatief:** Stap 4: maak het bewust kapot. Verschijnt: Foutantwoord. Een vraag reist van Je browser naar Endpoint. Een fout reist van Endpoint naar Foutantwoord. Parameters wordt een waarschuwing. Foutantwoord wordt een fout.

### 6. Stap 5: laat een assistent het uitleggen

**Soort:** Techniek · **duur tijdlijn:** 4196 ms · **wat verandert:** Assistent, JSON-antwoord → Assistent, Assistent → Notitie

**Uitleg**

Plak het volledige JSON-antwoord uit stap 3 in je AI-assistent en vraag om uitleg voor iemand zonder programmeerervaring: welke velden zijn er, wat betekenen ze, en welke zou ik gebruiken als ik alleen de temperatuur wil tonen? Vergelijk de uitleg met je eigen notitie. Zo lees je straks de documentatie van een echte API: laten uitleggen en controleren of je het begrijpt.

> **Met een sleutel verandert één regel.** Je hebt geen sleutel gebruikt; dat kon omdat deze API openbaar is. Bij bijna elke API die je in je bedrijf gebruikt, komt er een sleutel bij. De sleutel gaat mee met het verzoek, en daarom mag dat verzoek niet meer vanuit de browser.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `assistent` | 560 | van below |
| 0 | focus | `camera` | 900 | op browser, endpoint, antwoord, notitie, parameters, fout, assistent |
| 308 | draw | `antwoord>assistent` | 600 |  |
| 908 | travel | `antwoord>assistent` | 1300 | 1× data |
| 2288 | draw | `assistent>notitie` | 528 |  |
| 2816 | travel | `assistent>notitie` | 1300 | 1× response |
| 4196 | state | `assistent` | 0 | ok |
| 4196 | state | `notitie` | 0 | ok |
| 4196 | state | `parameters` | 0 | ok |
| 4196 | state | `fout` | 0 | waiting |

**Tekstalternatief:** Stap 5: laat een assistent het uitleggen. Verschijnt: Assistent. Een pakketje data reist van JSON-antwoord naar Assistent. Een antwoord reist van Assistent naar Notitie. Assistent wordt gelukt. Notitie wordt gelukt. Parameters wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je laat latitude weg en krijgt een JSON-blok met een fout en een statuscode in de 400-reeks. Wat zegt dat, en welke vraag stel je?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op browser, endpoint, antwoord, notitie, parameters, fout, assistent |

**Keuze:** Een foutantwoord. Wat betekent het?

- **Mijn verzoek klopte niet; wat doet mijn app met zo'n antwoord?** ✓ — Een getal in de 400-reeks, omdat jouw verzoek niet klopte. Een fout verzoek geeft een foutantwoord met statuscode, en je app moet daar iets fatsoenlijks mee doen: een nette melding, geen leeg veld en niets verzinnen. *(speelt 5 gebeurtenissen)*
- **De weer-API is stuk; later opnieuw proberen** ✗ — De 400-reeks zegt dat jouw verzoek niet klopte. Het foutblok legt uit wat er ontbreekt. Opnieuw proberen met hetzelfde adres geeft hetzelfde antwoord. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Je browser, Endpoint, JSON-antwoord, Notitie, Parameters, Foutantwoord, Assistent.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2720 ms · **wat verandert:** Parameters · Je browser, Je browser → Endpoint, Endpoint → JSON-antwoord, JSON-antwoord → Notitie, Endpoint → Foutantwoord, JSON-antwoord → Assistent, Assistent → Notitie

**Uitleg**

Een GET-verzoek kun je in je browser doen: endpoint plus parameters, enter, JSON terug. JSON lees je van buiten naar binnen; het pad naar een waarde opschrijven is begrijpen. Een fout verzoek geeft een foutantwoord met statuscode. Je app moet daar iets fatsoenlijks mee doen. Zonder sleutel mag het vanuit de browser. Met sleutel niet meer.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op browser, endpoint, antwoord, notitie, parameters, fout, assistent |
| 120 | travel | `browser>endpoint` | 1300 | 1× request |
| 380 | travel | `endpoint>antwoord` | 1300 | 1× request |
| 640 | travel | `antwoord>notitie` | 1300 | 1× request |
| 900 | travel | `endpoint>fout` | 1300 | 1× request |
| 1160 | travel | `antwoord>assistent` | 1300 | 1× request |
| 1420 | travel | `assistent>notitie` | 1300 | 1× request |
| 1680 | state | `parameters` | 0 | ok |
| 1680 | state | `browser` | 0 | ok |
| 1680 | state | `endpoint` | 0 | ok |
| 1680 | state | `antwoord` | 0 | ok |
| 1680 | state | `assistent` | 0 | idle |
| 1680 | state | `notitie` | 0 | ok |
| 1680 | state | `fout` | 0 | idle |

**Tekstalternatief:** Samengevat. Parameters hoort bij Je browser. Een vraag reist van Je browser naar Endpoint. Een vraag reist van Endpoint naar JSON-antwoord. Een vraag reist van JSON-antwoord naar Notitie. Een vraag reist van Endpoint naar Foutantwoord. Een vraag reist van JSON-antwoord naar Assistent. Een vraag reist van Assistent naar Notitie. Parameters wordt gelukt. Je browser wordt gelukt. Endpoint wordt gelukt. JSON-antwoord wordt gelukt. Assistent wordt rustig. Notitie wordt gelukt. Foutantwoord wordt rustig.
