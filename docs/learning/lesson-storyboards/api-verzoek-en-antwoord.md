# Storyboard — Endpoint, verzoek, antwoord, authenticatie, JSON

Scène `api-verzoek-en-antwoord` · versie 1 · les: bouwen-met-ai/endpoint-verzoek-antwoord-authenticatie-json · Bouwen met AI: Lovable, API's, MCP & moderne apps · module "API's"

Gegenereerd uit `src/content/scenes/api-verzoek-en-antwoord.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- De vijf begrippen die in elke API-uitleg terugkomen, in gewone taal.
- Waarom de sleutel aan de serverkant hoort en nooit in de browser.
- Wat een webhook is en welke controle erbij hoort.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `app` | Website | Jouw app | de frontend | (-5.75, 0.38) | — |
| `server` | Server | Jouw server | houdt de sleutel | (-2.69, -2.69) | — |
| `endpoint` | API | Endpoint | het adres van het loket | (0.38, -5.75) | — |
| `sleutel` | Sleutel | API-sleutel | omgevingsvariabele | (5.75, -0.37) | — |
| `antwoord` | Datapakket | JSON-antwoord | met statuscode | (2.69, 2.69) | — |
| `webhook` | Trigger | Webhook | de API andersom | (-0.37, 5.75) | — |

## Verbindingen

`app` → `server` · `server` → `endpoint` · `sleutel` → `server` · `endpoint` → `antwoord` · `antwoord` → `server` · `server` → `app` · `webhook` → `server`

## Stappen

### 1. Een API is een loket voor software

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Jouw app, Endpoint

**Uitleg**

Het ene systeem stelt een vraag in een vast formaat; het andere antwoordt in een vast formaat. Je weet waar je moet zijn, wat je meeneemt en wat je terugkrijgt. Vijf begrippen zijn genoeg om elk gesprek over een koppeling te voeren.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `app` | 560 | van below |
| 90 | enter | `endpoint` | 560 | van below |
| 0 | focus | `camera` | 900 | op app, endpoint |

**Tekstalternatief:** Een API is een loket voor software. Verschijnt: Jouw app, Endpoint.

### 2. Verzoek naar het endpoint

**Soort:** Techniek · **duur tijdlijn:** 4124 ms · **wat verandert:** Jouw server, Jouw app → Jouw server, Jouw server → Endpoint

**Uitleg**

Het endpoint is een URL, maar in plaats van een pagina voor mensen krijg je gegevens voor systemen terug. Een verzoek heeft een werkwoord: GET haalt op, POST maakt aan, PUT of PATCH wijzigt, DELETE verwijdert. De frontend vraagt jouw server; jouw server roept de API aan.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `server` | 560 | van below |
| 0 | focus | `camera` | 900 | op app, endpoint, server |
| 308 | draw | `app>server` | 528 |  |
| 836 | travel | `app>server` | 1300 | 1× request |
| 2216 | draw | `server>endpoint` | 528 |  |
| 2744 | travel | `server>endpoint` | 1300 | 1× request |
| 4124 | state | `server` | 0 | busy |

**Tekstalternatief:** Verzoek naar het endpoint. Verschijnt: Jouw server. Een vraag reist van Jouw app naar Jouw server. Een vraag reist van Jouw server naar Endpoint. Jouw server wordt bezig.

### 3. Authenticatie: de sleutel is het geld

**Soort:** Probleem · **duur tijdlijn:** 2288 ms · **wat verandert:** API-sleutel, API-sleutel → Jouw server

**Uitleg**

Het andere systeem wil weten wie jij bent, meestal via een API-sleutel die je bij elk verzoek meestuurt. Wie de sleutel heeft, is jij. Bij een betaalde dienst is hij een creditcardnummer zonder limiet. Daarom hoort hij aan de serverkant, in een omgevingsvariabele, nooit in code die naar de browser gaat.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `sleutel` | 560 | van below |
| 0 | focus | `camera` | 900 | op app, endpoint, server, sleutel |
| 308 | draw | `sleutel>server` | 600 |  |
| 908 | travel | `sleutel>server` | 1300 | 1× data |
| 2288 | state | `sleutel` | 0 | ok |
| 2288 | state | `server` | 0 | ok |

**Tekstalternatief:** Authenticatie: de sleutel is het geld. Verschijnt: API-sleutel. Een pakketje data reist van API-sleutel naar Jouw server. API-sleutel wordt gelukt. Jouw server wordt gelukt.

### 4. Antwoord in JSON, met statuscode

**Soort:** Techniek · **duur tijdlijn:** 6176 ms · **wat verandert:** JSON-antwoord, Endpoint → JSON-antwoord, JSON-antwoord → Jouw server, Jouw server → Jouw app

**Uitleg**

200 gelukt, 400 je verzoek klopte niet, 401 of 403 je mocht niet, 404 bestaat niet, 500 fout aan hun kant. Als een koppeling het niet doet, is de statuscode het eerste wat je vraagt. Het antwoord is meestal JSON: sleutel-waardeparen die je moet kunnen lezen, niet schrijven. Een plek, een tijdstip, een temperatuur van 14,2.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `antwoord` | 560 | van below |
| 0 | focus | `camera` | 900 | op app, endpoint, server, sleutel, antwoord |
| 308 | draw | `endpoint>antwoord` | 600 |  |
| 908 | travel | `endpoint>antwoord` | 1300 | 1× response |
| 2288 | draw | `antwoord>server` | 600 |  |
| 2888 | travel | `antwoord>server` | 1300 | 1× data |
| 4268 | draw | `server>app` | 528 |  |
| 4796 | travel | `server>app` | 1300 | 1× response |
| 6176 | state | `antwoord` | 0 | ok |
| 6176 | state | `app` | 0 | ok |

**Tekstalternatief:** Antwoord in JSON, met statuscode. Verschijnt: JSON-antwoord. Een antwoord reist van Endpoint naar JSON-antwoord. Een pakketje data reist van JSON-antwoord naar Jouw server. Een antwoord reist van Jouw server naar Jouw app. JSON-antwoord wordt gelukt. Jouw app wordt gelukt.

### 5. Webhook: de API andersom

**Soort:** Voorbeeld · **duur tijdlijn:** 2288 ms · **wat verandert:** Webhook, Webhook → Jouw server

**Uitleg**

Bij een webhook roept het andere systeem jouw app aan zodra er iets gebeurt: een betaling is gelukt, een formulier is ingevuld. Dat is een open deur. Serieuze diensten ondertekenen elk bericht met een geheim dat alleen jullie twee kennen; jouw server controleert die handtekening voordat hij iets doet.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `webhook` | 560 | van below |
| 0 | focus | `camera` | 900 | op app, endpoint, server, sleutel, antwoord, webhook |
| 308 | draw | `webhook>server` | 600 |  |
| 908 | travel | `webhook>server` | 1300 | 1× event |
| 2288 | state | `webhook` | 0 | warn |

**Tekstalternatief:** Webhook: de API andersom. Verschijnt: Webhook. Een gebeurtenis reist van Webhook naar Jouw server. Webhook wordt een waarschuwing.

### 6. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je bouwtool roept de API van de meubelleverancier rechtstreeks vanuit het scherm aan, met de sleutel erin. Wat doe je?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op app, endpoint, server, sleutel, antwoord, webhook |

**Keuze:** Wat is juist?

- **Afkeuren: via de server, sleutel in een omgevingsvariabele** ✓ — De app vraagt de eigen server, de server haalt met de sleutel de prijzen op. Bij een fout toont de app 'prijs tijdelijk niet beschikbaar', geen verzonnen bedrag. *(speelt 4 gebeurtenissen)*
- **Laten staan, het werkt** ✗ — Alles in de frontend is openbaar. Een sleutel daar staat in een openbare bron, en bij een betaalde dienst betaal jij de rekening van wie hem vindt. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Jouw app, Endpoint, Jouw server, API-sleutel, JSON-antwoord, Webhook.

### 7. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2980 ms · **wat verandert:** Jouw app → Jouw server, Jouw server → Endpoint, API-sleutel → Jouw server, Endpoint → JSON-antwoord, JSON-antwoord → Jouw server, Jouw server → Jouw app, Webhook → Jouw server

**Uitleg**

Endpoint (adres), verzoek (vraag plus methode), antwoord (met statuscode), authenticatie (sleutel of token), JSON (het formaat). JSON lezen is genoeg. De sleutel hoort aan de serverkant. Een webhook is de API andersom en vraagt om een handtekeningcontrole.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op app, endpoint, server, sleutel, antwoord, webhook |
| 120 | travel | `app>server` | 1300 | 1× request |
| 380 | travel | `server>endpoint` | 1300 | 1× request |
| 640 | travel | `sleutel>server` | 1300 | 1× request |
| 900 | travel | `endpoint>antwoord` | 1300 | 1× request |
| 1160 | travel | `antwoord>server` | 1300 | 1× request |
| 1420 | travel | `server>app` | 1300 | 1× request |
| 1680 | travel | `webhook>server` | 1300 | 1× request |
| 1940 | state | `server` | 0 | ok |
| 1940 | state | `antwoord` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Jouw app naar Jouw server. Een vraag reist van Jouw server naar Endpoint. Een vraag reist van API-sleutel naar Jouw server. Een vraag reist van Endpoint naar JSON-antwoord. Een vraag reist van JSON-antwoord naar Jouw server. Een vraag reist van Jouw server naar Jouw app. Een vraag reist van Webhook naar Jouw server. Jouw server wordt gelukt. JSON-antwoord wordt gelukt.
