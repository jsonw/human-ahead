# Storyboard — Omgevingsvariabelen, autorisatie, validatie, least privilege

Scène `vier-beveiligingsregels` · versie 1 · les: bouwen-met-ai/omgevingsvariabelen-autorisatie-validatie-least-privilege · Bouwen met AI: Lovable, API's, MCP & moderne apps · module "Beveiliging"

Gegenereerd uit `src/content/scenes/vier-beveiligingsregels.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- De vier regels die je bij elke app controleert, ongeacht wie hem bouwde.
- Waarom AI-tools juist hier de fout in gaan.
- Hoe je elke regel zonder code controleert vóór echte gegevens.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `browser` | Website | Browser | alles hier is openbaar | (-7.28, 1.91) | — |
| `server` | Server | Server | controleert vóór hij iets doet | (-4.22, -1.16) | — |
| `env` | Kluis | Omgevingsvariabelen | sleutels buiten de code | (-1.16, -4.22) | — |
| `rls` | Grens | Autorisatie | RLS en servercontrole | (1.91, -7.28) | — |
| `validatie` | Triage | Validatie | vertrouw geen invoer | (5.75, -0.37) | — |
| `rechten` | Sleutel | Least privilege | minimale rechten | (2.69, 2.69) | — |
| `ai` | Taalmodel | AI-dienst | ook invoer | (-0.37, 5.75) | — |

## Verbindingen

`browser` → `server` · `env` → `server` · `server` → `rls` · `rls` → `server` · `browser` → `validatie` · `ai` → `validatie` · `validatie` → `server` · `rechten` → `server` · `rechten` → `ai`

## Stappen

### 1. Vier regels die je nooit overslaat

**Soort:** Idee · **duur tijdlijn:** 3142 ms · **wat verandert:** Browser, Server, Browser → Server

**Uitleg**

Omgevingsvariabelen, autorisatie, validatie, least privilege. Niet nieuw en niet ingewikkeld. Ze worden overgeslagen omdat een app zonder deze regels precies hetzelfde werkt als een app met deze regels, tot het moment dat iemand hem test die niet jouw collega is.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `browser` | 560 | van below |
| 90 | enter | `server` | 560 | van below |
| 0 | focus | `camera` | 900 | op browser, server |
| 398 | draw | `browser>server` | 555 |  |
| 953 | travel | `browser>server` | 2189 | 1× request |

**Tekstalternatief:** Vier regels die je nooit overslaat. Verschijnt: Browser, Server. Een vraag reist van Browser naar Server.

### 2. Regel 1: sleutels nooit in code

**Soort:** Techniek · **duur tijdlijn:** 3129 ms · **wat verandert:** Omgevingsvariabelen, Omgevingsvariabelen → Server

**Uitleg**

Een omgevingsvariabele staat buiten de code en wordt bij het starten ingelezen. In de code staat alleen de naam; de waarde staat bij je hostingdienst, aan de serverkant. Alleen de publieke databasesleutel mag het voorvoegsel NEXT_PUBLIC_ hebben. De snelste manier om het te laten werken is de sleutel in het scherm zetten, en dat kiest de tool als jij niet anders vraagt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `env` | 560 | van below |
| 0 | focus | `camera` | 900 | op browser, server, env |
| 308 | draw | `env>server` | 555 |  |
| 863 | travel | `env>server` | 2186 | 1× data |
| 3129 | state | `env` | 0 | ok |

**Tekstalternatief:** Regel 1: sleutels nooit in code. Verschijnt: Omgevingsvariabelen. Een pakketje data reist van Omgevingsvariabelen naar Server. Omgevingsvariabelen wordt gelukt.

### 3. Regel 2: rechten aan de serverkant

**Soort:** Techniek · **duur tijdlijn:** 10598 ms · **wat verandert:** Autorisatie, Server → Autorisatie, Autorisatie → Server

**Uitleg**

Alles in de browser kan de gebruiker lezen en veranderen. Een controle die alleen daar staat, is een suggestie. Rechten horen in de backend en de database: RLS voor gegevens, een servercontrole vóór elke actie die geld, verzending of verwijdering raakt. Een knop verbergen is één regel code; een regel in de database is een ontwerpbeslissing.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `rls` | 560 | van below |
| 0 | focus | `camera` | 900 | op browser, server, env, rls |
| 308 | draw | `server>rls` | 690 |  |
| 998 | travel | `server>rls` | 4375 | 1× request |
| 5453 | draw | `rls>server` | 690 |  |
| 6143 | travel | `rls>server` | 4375 | 1× ok |
| 10598 | state | `rls` | 0 | ok |

**Tekstalternatief:** Regel 2: rechten aan de serverkant. Verschijnt: Autorisatie. Een vraag reist van Server naar Autorisatie. Een bevestiging reist van Autorisatie naar Server. Autorisatie wordt gelukt.

### 4. Regel 3: vertrouw geen invoer

**Soort:** Techniek · **duur tijdlijn:** 16423 ms · **wat verandert:** Validatie, AI-dienst, Browser → Validatie, AI-dienst → Validatie, Validatie → Server

**Uitleg**

Formuliervelden, URL-parameters, bestanden, webhookberichten, antwoorden van een externe API. Ook het antwoord van een AI-model is invoer: een bedrag of een e-mailadres kan verkeerd zijn. De controle gebeurt op de server: is dit een getal waar een getal hoort, een keuze uit de vaste lijst, een bericht met de juiste handtekening? Validatie in het formulier is zichtbaar en voelt af; op de server wordt hij vergeten.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `validatie` | 560 | van below |
| 90 | enter | `ai` | 560 | van below |
| 0 | focus | `camera` | 900 | op browser, server, env, rls, validatie, ai |
| 398 | draw | `browser>validatie` | 757 |  |
| 1155 | travel | `browser>validatie` | 5468 | 1× data |
| 6703 | draw | `ai>validatie` | 689 |  |
| 7392 | travel | `ai>validatie` | 4371 | 1× data |
| 11843 | draw | `validatie>server` | 657 |  |
| 12500 | travel | `validatie>server` | 3843 | 1× ok |
| 16423 | state | `validatie` | 0 | ok |
| 16423 | state | `ai` | 0 | warn |

**Tekstalternatief:** Regel 3: vertrouw geen invoer. Verschijnt: Validatie, AI-dienst. Een pakketje data reist van Browser naar Validatie. Een pakketje data reist van AI-dienst naar Validatie. Een bevestiging reist van Validatie naar Server. Validatie wordt gelukt. AI-dienst wordt een waarschuwing.

### 5. Regel 4: least privilege

**Soort:** Techniek · **duur tijdlijn:** 7709 ms · **wat verandert:** Least privilege, Least privilege → Server, Least privilege → AI-dienst

**Uitleg**

Alles en iedereen krijgt de minste rechten waarmee het werk nog kan. Een leessleutel kan geen bestellingen plaatsen; een MCP-server werkt met een leesaccount; de sleutel voor de AI-dienst heeft een maandlimiet. Per externe dienst en per taak een eigen sleutel met een herkenbare naam. Een gelekte leessleutel is vervelend. Een gelekte sleutel met alle rechten is een incident.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `rechten` | 560 | van below |
| 0 | focus | `camera` | 900 | op browser, server, env, rls, validatie, ai, rechten |
| 308 | draw | `rechten>server` | 657 |  |
| 965 | travel | `rechten>server` | 3843 | 1× data |
| 4888 | draw | `rechten>ai` | 555 |  |
| 5443 | travel | `rechten>ai` | 2186 | 1× data |
| 7709 | state | `rechten` | 0 | ok |
| 7709 | state | `ai` | 0 | ok |

**Tekstalternatief:** Regel 4: least privilege. Verschijnt: Least privilege. Een pakketje data reist van Least privilege naar Server. Een pakketje data reist van Least privilege naar AI-dienst. Least privilege wordt gelukt. AI-dienst wordt gelukt.

### 6. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je vult letters in een getalveld, een datum in het jaar 1800, en klikt twee keer snel op opslaan. De pagina loopt vast en er staat een onzinrij in de database. Welke regel ontbreekt?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op browser, server, env, rls, validatie, ai, rechten |

**Keuze:** Welke regel?

- **Validatie: de server controleert elke invoer opnieuw** ✓ — Het formulier in de browser kan worden omzeild. Een nette foutmelding is goed; een vastgelopen pagina of een opgeslagen onzinrij is een gat. *(speelt 3 gebeurtenissen)*
- **Autorisatie: de gebruiker mocht dit niet** ✗ — Rechten gaan over wie wat mag. Dit is invoer die niet is gecontroleerd op type, bereik en vaste opties. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Browser, Server, Omgevingsvariabelen, Autorisatie, Validatie, AI-dienst, Least privilege.

### 7. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 6628 ms · **wat verandert:** Browser → Server, Omgevingsvariabelen → Server, Server → Autorisatie, Autorisatie → Server, Browser → Validatie, AI-dienst → Validatie, Validatie → Server, Least privilege → Server, Least privilege → AI-dienst

**Uitleg**

Sleutels in omgevingsvariabelen, rechten aan de serverkant, geen invoer vertrouwen, minimale rechten voor alles. AI-tools optimaliseren voor 'het werkt'; veilig wordt het alleen als jij het vraagt en controleert. Review vóór echte gegevens: sleutels opvragen, regels lezen, onzin invullen, rechten aflopen, documentatie nalezen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op browser, server, env, rls, validatie, ai, rechten |
| 120 | travel | `browser>server` | 2189 | 1× request |
| 380 | travel | `env>server` | 2186 | 1× request |
| 640 | travel | `server>rls` | 4375 | 1× request |
| 900 | travel | `rls>server` | 4375 | 1× request |
| 1160 | travel | `browser>validatie` | 5468 | 1× request |
| 1420 | travel | `ai>validatie` | 4371 | 1× request |
| 1680 | travel | `validatie>server` | 3843 | 1× request |
| 1940 | travel | `rechten>server` | 3843 | 1× request |
| 2200 | travel | `rechten>ai` | 2186 | 1× request |
| 2460 | state | `server` | 0 | ok |
| 2460 | state | `env` | 0 | ok |
| 2460 | state | `rls` | 0 | ok |
| 2460 | state | `validatie` | 0 | ok |
| 2460 | state | `rechten` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Browser naar Server. Een vraag reist van Omgevingsvariabelen naar Server. Een vraag reist van Server naar Autorisatie. Een vraag reist van Autorisatie naar Server. Een vraag reist van Browser naar Validatie. Een vraag reist van AI-dienst naar Validatie. Een vraag reist van Validatie naar Server. Een vraag reist van Least privilege naar Server. Een vraag reist van Least privilege naar AI-dienst. Server wordt gelukt. Omgevingsvariabelen wordt gelukt. Autorisatie wordt gelukt. Validatie wordt gelukt. Least privilege wordt gelukt.
