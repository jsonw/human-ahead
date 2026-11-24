# Storyboard — Host, client, server, tools en context

Scène `mcp-host-client-server` · versie 1 · les: bouwen-met-ai/host-client-server-tools-en-context · Bouwen met AI: Lovable, API's, MCP & moderne apps · module "MCP: Model Context Protocol"

Gegenereerd uit `src/content/scenes/mcp-host-client-server.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- De vijf onderdelen van MCP en wat elk doet, zonder jargon.
- Waar in de keten de drie controles zitten.
- Vijf vragen die je stelt vóór je een MCP-server aansluit op bedrijfsgegevens.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `medewerker` | Medewerker | Medewerker | wie kan donderdag in Leusden? | (-5.15, 0.34) | — |
| `host` | AI-assistent | Host | waar je praat; de ja/nee-knop | (-2.41, -2.41) | — |
| `client` | Gateway | Client | het verkeer, onzichtbaar | (0.34, -5.15) | — |
| `server` | Integratiehub | MCP-server | de grens: wat hij aanbiedt | (5.15, -0.34) | — |
| `planning` | Agenda | Planning | jouw systeem | (2.41, 2.41) | — |
| `account` | Sleutel | Leesaccount | alleen lezen | (-0.34, 5.15) | — |

## Verbindingen

`medewerker` → `host` · `host` → `client` · `client` → `server` · `account` → `server` · `server` → `planning` · `planning` → `server` · `server` → `client` · `client` → `host` · `host` → `medewerker`

## Stappen

### 1. Vijf onderdelen, één grens

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Host, Client, MCP-server, Planning

**Uitleg**

Host: de app waarin je met de assistent praat. Client: het onzichtbare deel dat met één server praat. Server: maakt één systeem beschikbaar. Tools doen iets, context geeft iets te lezen. De server is de grens: wat hij niet aanbiedt, bestaat voor de assistent niet. Een MCP-server is geen AI; hij denkt niet, hij biedt aan.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `host` | 560 | van below |
| 90 | enter | `client` | 560 | van below |
| 180 | enter | `server` | 560 | van below |
| 270 | enter | `planning` | 560 | van below |
| 0 | focus | `camera` | 900 | op host, client, server, planning |

**Tekstalternatief:** Vijf onderdelen, één grens. Verschijnt: Host, Client, MCP-server, Planning.

### 2. De vraag komt binnen bij de host

**Soort:** Techniek · **duur tijdlijn:** 2890 ms · **wat verandert:** Medewerker, Medewerker → Host

**Uitleg**

De assistent ziet welke servers zijn aangesloten en welke tools die aanbieden. Hij kiest de tool 'lees planning' en vult de velden in: donderdag, regio Leusden. De host toont wat de assistent wil doen en vraagt toestemming, per keer of vooraf voor lezen. Dat is controle één.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `medewerker` | 560 | van below |
| 0 | focus | `camera` | 900 | op host, client, server, planning, medewerker |
| 308 | draw | `medewerker>host` | 541 |  |
| 849 | travel | `medewerker>host` | 1961 | 1× request |
| 2890 | state | `host` | 0 | busy |

**Tekstalternatief:** De vraag komt binnen bij de host. Verschijnt: Medewerker. Een vraag reist van Medewerker naar Host. Host wordt bezig.

### 3. Client naar server, met het account van de server

**Soort:** Techniek · **duur tijdlijn:** 16865 ms · **wat verandert:** Leesaccount, Host → Client, Client → MCP-server, Leesaccount → MCP-server, MCP-server → Planning, Planning → MCP-server

**Uitleg**

De client vertaalt de aanroep naar een bericht dat de server begrijpt. De server vraagt met zijn eigen account de planningssoftware om de gegevens. Dat account kan alleen lezen. De assistent erft de rechten van dat account: controle twee.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `account` | 560 | van below |
| 0 | focus | `camera` | 900 | op host, client, server, planning, medewerker, account |
| 308 | draw | `host>client` | 541 |  |
| 849 | travel | `host>client` | 1961 | 1× request |
| 2890 | draw | `client>server` | 632 |  |
| 3522 | travel | `client>server` | 3436 | 1× request |
| 7038 | draw | `account>server` | 662 |  |
| 7700 | travel | `account>server` | 3921 | 1× data |
| 11701 | draw | `server>planning` | 541 |  |
| 12242 | travel | `server>planning` | 1961 | 1× request |
| 14283 | draw | `planning>server` | 541 |  |
| 14824 | travel | `planning>server` | 1961 | 1× data |
| 16865 | state | `account` | 0 | ok |
| 16865 | state | `server` | 0 | ok |

**Tekstalternatief:** Client naar server, met het account van de server. Verschijnt: Leesaccount. Een vraag reist van Host naar Client. Een vraag reist van Client naar MCP-server. Een pakketje data reist van Leesaccount naar MCP-server. Een vraag reist van MCP-server naar Planning. Een pakketje data reist van Planning naar MCP-server. Leesaccount wordt gelukt. MCP-server wordt gelukt.

### 4. Antwoord terug, en de grens

**Soort:** Voorbeeld · **duur tijdlijn:** 9432 ms · **wat verandert:** MCP-server → Client, Client → Host, Host → Medewerker

**Uitleg**

Twee monteurs zijn donderdag in de buurt, één heeft een gat van twee uur. Vraagt de medewerker daarna om de klus in de agenda te zetten, dan gebeurt er niets: de server biedt geen schrijftool aan. De assistent meldt dat en verzint niet dat het gelukt is. De lijst met tools is controle drie.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op host, client, server, planning, medewerker, account |
| 120 | draw | `server>client` | 632 |  |
| 752 | travel | `server>client` | 3436 | 1× response |
| 4268 | draw | `client>host` | 541 |  |
| 4809 | travel | `client>host` | 1961 | 1× response |
| 6850 | draw | `host>medewerker` | 541 |  |
| 7391 | travel | `host>medewerker` | 1961 | 1× response |
| 9432 | state | `host` | 0 | ok |
| 9432 | state | `medewerker` | 0 | ok |

**Tekstalternatief:** Antwoord terug, en de grens. Een antwoord reist van MCP-server naar Client. Een antwoord reist van Client naar Host. Een antwoord reist van Host naar Medewerker. Host wordt gelukt. Medewerker wordt gelukt.

### 5. Niet met je beheerdersaccount

**Soort:** Probleem · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

De server aansluiten met je eigen beheerdersaccount werkt het snelst. Geef je de assistent alles, dan kan een fout of misbruik ook alles. Een apart account per server, met alleen de rechten die de aangeboden tools nodig hebben. Schrijven komt pas na een kwartaal lezen zonder verrassingen, en dan als voorstel dat een mens bevestigt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op host, client, server, planning, medewerker, account |
| 120 | highlight | `account` | 260 | aan |
| 120 | state | `account` | 0 | warn |
| 1020 | highlight | `account` | 260 | uit |

**Tekstalternatief:** Niet met je beheerdersaccount. Leesaccount wordt een waarschuwing.

### 6. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Een MCP-server van een onbekende partij, voor je CRM met klantgegevens. Hij biedt alleen leestools aan. Sluit je aan?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op host, client, server, planning, medewerker, account |

**Keuze:** Wat doe je?

- **Nee, eerst de vijf vragen: wie maakte hem, welke tools, welk account, waar gaan de gegevens heen, is er logging** ✓ — Bij een onbekende maker: niet op iets met klantgegevens. Alleen lezen zegt niets over waar de gegevens heen gaan. *(speelt 3 gebeurtenissen)*
- **Ja, het is toch alleen lezen** ✗ — Lezen van klantgegevens via een server die je niet kent, is precies hoe gegevens bij een derde partij belanden. Lees de lijst, controleer het account, vraag naar logging. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Host, Client, MCP-server, Planning, Medewerker, Leesaccount.

### 7. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 5116 ms · **wat verandert:** Medewerker → Host, Host → Client, Client → MCP-server, Leesaccount → MCP-server, MCP-server → Planning, Planning → MCP-server, MCP-server → Client, Client → Host, Host → Medewerker

**Uitleg**

Host (waar je praat), client (het verkeer), server (de grens), tools (doen), context (lezen). De assistent kan alleen wat de server aanbiedt, met de rechten van het account van de server. Drie controlelagen: toestemming in de host, rechten van het account, de lijst met tools.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op host, client, server, planning, medewerker, account |
| 120 | travel | `medewerker>host` | 1961 | 1× request |
| 380 | travel | `host>client` | 1961 | 1× request |
| 640 | travel | `client>server` | 3436 | 1× request |
| 900 | travel | `account>server` | 3921 | 1× request |
| 1160 | travel | `server>planning` | 1961 | 1× request |
| 1420 | travel | `planning>server` | 1961 | 1× request |
| 1680 | travel | `server>client` | 3436 | 1× request |
| 1940 | travel | `client>host` | 1961 | 1× request |
| 2200 | travel | `host>medewerker` | 1961 | 1× request |
| 2460 | state | `account` | 0 | ok |
| 2460 | state | `server` | 0 | ok |
| 2460 | state | `host` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Medewerker naar Host. Een vraag reist van Host naar Client. Een vraag reist van Client naar MCP-server. Een vraag reist van Leesaccount naar MCP-server. Een vraag reist van MCP-server naar Planning. Een vraag reist van Planning naar MCP-server. Een vraag reist van MCP-server naar Client. Een vraag reist van Client naar Host. Een vraag reist van Host naar Medewerker. Leesaccount wordt gelukt. MCP-server wordt gelukt. Host wordt gelukt.
