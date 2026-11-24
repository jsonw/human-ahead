# Storyboard — FAQ-bot, retrieval-assistent, transactionele assistent, agent

Scène `vier-soorten-assistenten` · versie 1 · les: ai-klantcontact/faq-bot-retrieval-assistent-transactioneel-agent · AI voor klantcontact & KCC · module "Chatbots en assistenten"

Gegenereerd uit `src/content/scenes/vier-soorten-assistenten.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Vier types klantcontactsystemen, van vaste antwoorden tot een agent die zelf handelt.
- Waarom de keuze gaat over hoeveel het systeem mag doen zonder mens, niet over techniek.
- Twee vragen die het type bepalen, en waarom de meeste MKB-bedrijven bij twee stoppen.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `klant` | Klantvraag | Klantvraag | voorspelbaar of variërend | (-9.32, 2.44) | — |
| `faq` | Chat | FAQ-bot | toont een vast antwoord | (-5.4, -1.48) | — |
| `retrieval` | Ophalen | Retrieval-assistent | zoekt en formuleert | (-1.48, -5.4) | — |
| `transact` | App | Transactionele assistent | begrensde handelingen | (2.44, -9.32) | — |
| `agent` | AI-agent | Agent | kiest zelf stappen en tools | (7.36, -0.48) | — |
| `kb` | Kennisbank | Kennisbank | met het veld grens | (3.44, 3.44) | — |
| `systeem` | CRM | Jouw software | rechten, bevestiging, log | (-0.48, 7.36) | — |

## Verbindingen

`klant` → `faq` · `faq` → `klant` · `klant` → `retrieval` · `retrieval` → `kb` · `kb` → `retrieval` · `retrieval` → `klant` · `klant` → `transact` · `transact` → `systeem` · `systeem` → `transact` · `agent` → `systeem`

## Stappen

### 1. Vier types, oplopende kracht en oplopend risico

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** FAQ-bot, Retrieval-assistent, Transactionele assistent, Agent

**Uitleg**

'Wij willen een chatbot' is geen keuze. Het is een categorie waar vier heel verschillende dingen in zitten. Elk volgende type kan meer en kan meer kapotmaken. De vraag bij elke demo: wat mag dit ding doen, en wat gebeurt er als het dat verkeerd doet?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `faq` | 560 | van below |
| 90 | enter | `retrieval` | 560 | van below |
| 180 | enter | `transact` | 560 | van below |
| 270 | enter | `agent` | 560 | van below |
| 0 | focus | `camera` | 900 | op faq, retrieval, transact, agent |

**Tekstalternatief:** Vier types, oplopende kracht en oplopend risico. Verschijnt: FAQ-bot, Retrieval-assistent, Transactionele assistent, Agent.

### 2. FAQ-bot: saai, voorspelbaar, veilig

**Soort:** Techniek · **duur tijdlijn:** 7252 ms · **wat verandert:** Klantvraag, Klantvraag → FAQ-bot, FAQ-bot → Klantvraag

**Uitleg**

Herkent waar een vraag over gaat en toont het bijbehorende vaste antwoord, via een menu of trefwoorden. Formuleert niets zelf. Een vraag die niet in de lijst staat, beantwoordt hij niet, en dat zegt hij ook. Een fout is een niet-herkende vraag, geen fout antwoord.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `klant` | 560 | van below |
| 0 | focus | `camera` | 900 | op faq, retrieval, transact, agent, klant |
| 308 | draw | `klant>faq` | 592 |  |
| 900 | travel | `klant>faq` | 2800 | 1× request |
| 3780 | draw | `faq>klant` | 592 |  |
| 4372 | travel | `faq>klant` | 2800 | 1× response |
| 7252 | state | `faq` | 0 | ok |

**Tekstalternatief:** FAQ-bot: saai, voorspelbaar, veilig. Verschijnt: Klantvraag. Een vraag reist van Klantvraag naar FAQ-bot. Een antwoord reist van FAQ-bot naar Klantvraag. FAQ-bot wordt gelukt.

### 3. Retrieval-assistent: zoekt in je kennisbank

**Soort:** Techniek · **duur tijdlijn:** 24632 ms · **wat verandert:** Kennisbank, Klantvraag → Retrieval-assistent, Retrieval-assistent → Kennisbank, Kennisbank → Retrieval-assistent, Retrieval-assistent → Klantvraag

**Uitleg**

Zoekt bij elke vraag de relevante regels op en formuleert daar een antwoord mee, in gewone taal, liefst met de bron erbij. Begrijpt vragen die anders zijn geformuleerd dan in je lijst. Kan ook verkeerd ophalen of twee regels onjuist combineren. Voor de meeste kleine bedrijven ligt hier de grens.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `kb` | 560 | van below |
| 0 | focus | `camera` | 900 | op faq, retrieval, transact, agent, klant, kb |
| 308 | draw | `klant>retrieval` | 765 |  |
| 1073 | travel | `klant>retrieval` | 5600 | 1× request |
| 6753 | draw | `retrieval>kb` | 723 |  |
| 7476 | travel | `retrieval>kb` | 4914 | 1× request |
| 12470 | draw | `kb>retrieval` | 723 |  |
| 13193 | travel | `kb>retrieval` | 4914 | 1× data |
| 18187 | draw | `retrieval>klant` | 765 |  |
| 18952 | travel | `retrieval>klant` | 5600 | 1× response |
| 24632 | state | `retrieval` | 0 | ok |
| 24632 | state | `kb` | 0 | ok |

**Tekstalternatief:** Retrieval-assistent: zoekt in je kennisbank. Verschijnt: Kennisbank. Een vraag reist van Klantvraag naar Retrieval-assistent. Een vraag reist van Retrieval-assistent naar Kennisbank. Een pakketje data reist van Kennisbank naar Retrieval-assistent. Een antwoord reist van Retrieval-assistent naar Klantvraag. Retrieval-assistent wordt gelukt. Kennisbank wordt gelukt.

### 4. Transactioneel en agent: een nieuwe soort fout

**Soort:** Probleem · **duur tijdlijn:** 32032 ms · **wat verandert:** Jouw software, Klantvraag → Transactionele assistent, Transactionele assistent → Jouw software, Jouw software → Transactionele assistent, Agent → Jouw software

**Uitleg**

Een transactionele assistent doet iets: een orderstatus nakijken, een afspraak verzetten, een retour in gang zetten. De fout is dan geen verkeerd antwoord maar een verkeerde handeling, die al is gebeurd. Daarom: begrensde rechten, bevestiging vóór de handeling, een logregel erna. Een agent krijgt een doel en kiest zelf stappen en tools: het krachtigste en minst voorspelbare type. In klantcontact wil je dat zelden.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `systeem` | 560 | van below |
| 0 | focus | `camera` | 900 | op faq, retrieval, transact, agent, klant, kb, systeem |
| 308 | draw | `klant>transact` | 937 |  |
| 1245 | travel | `klant>transact` | 8400 | 1× request |
| 9725 | draw | `transact>systeem` | 851 |  |
| 10576 | travel | `transact>systeem` | 7000 | 1× request |
| 17656 | draw | `systeem>transact` | 851 |  |
| 18507 | travel | `systeem>transact` | 7000 | 1× ok |
| 25587 | draw | `agent>systeem` | 765 |  |
| 26352 | travel | `agent>systeem` | 5600 | 1× request |
| 32032 | state | `transact` | 0 | warn |
| 32032 | state | `agent` | 0 | error |

**Tekstalternatief:** Transactioneel en agent: een nieuwe soort fout. Verschijnt: Jouw software. Een vraag reist van Klantvraag naar Transactionele assistent. Een vraag reist van Transactionele assistent naar Jouw software. Een bevestiging reist van Jouw software naar Transactionele assistent. Een vraag reist van Agent naar Jouw software. Transactionele assistent wordt een waarschuwing. Agent wordt een fout.

### 5. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Een klant vraagt in de chat om een retour te regelen en het geld terug te storten. Welk type mag dat?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op faq, retrieval, transact, agent, klant, kb, systeem |

**Keuze:** Welk type?

- **Alleen een transactionele assistent met begrensde rechten, bevestiging en logging; boven de grens naar een mens** ✓ — Geld en wijzigingen zijn transacties. Een afspraak verzetten binnen twee weken: ja. Een terugbetaling boven vijftig euro: nee, naar een mens. De grenzen staan in de kennisbank. *(speelt 4 gebeurtenissen)*
- **Elke bot, zolang de kennisbank het retourbeleid kent** ✗ — Geld is een handeling, geen antwoord. Een retrieval-assistent mag informeren over het beleid; hij mag niets toezeggen of uitvoeren. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: FAQ-bot, Retrieval-assistent, Transactionele assistent, Agent, Klantvraag, Kennisbank, Jouw software.

### 6. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 10080 ms · **wat verandert:** Klantvraag → FAQ-bot, FAQ-bot → Klantvraag, Klantvraag → Retrieval-assistent, Retrieval-assistent → Kennisbank, Kennisbank → Retrieval-assistent, Retrieval-assistent → Klantvraag, Klantvraag → Transactionele assistent, Transactionele assistent → Jouw software, Jouw software → Transactionele assistent, Agent → Jouw software

**Uitleg**

FAQ-bot, retrieval-assistent, transactionele assistent, agent. Twee vragen bepalen de keuze: variëren de vragen sterk, en moet het systeem iets doen? Kies het laagste type dat je vragen afdekt. Omhoog kan altijd; terug is duur. Een formulier is vaak de veiligere versie van een handeling.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op faq, retrieval, transact, agent, klant, kb, systeem |
| 120 | travel | `klant>faq` | 2800 | 1× request |
| 380 | travel | `faq>klant` | 2800 | 1× request |
| 640 | travel | `klant>retrieval` | 5600 | 1× request |
| 900 | travel | `retrieval>kb` | 4914 | 1× request |
| 1160 | travel | `kb>retrieval` | 4914 | 1× request |
| 1420 | travel | `retrieval>klant` | 5600 | 1× request |
| 1680 | travel | `klant>transact` | 8400 | 1× request |
| 1940 | travel | `transact>systeem` | 7000 | 1× request |
| 2200 | travel | `systeem>transact` | 7000 | 1× request |
| 2460 | travel | `agent>systeem` | 5600 | 1× request |
| 2720 | state | `faq` | 0 | ok |
| 2720 | state | `retrieval` | 0 | ok |
| 2720 | state | `transact` | 0 | ok |
| 2720 | state | `agent` | 0 | idle |

**Tekstalternatief:** Samengevat. Een vraag reist van Klantvraag naar FAQ-bot. Een vraag reist van FAQ-bot naar Klantvraag. Een vraag reist van Klantvraag naar Retrieval-assistent. Een vraag reist van Retrieval-assistent naar Kennisbank. Een vraag reist van Kennisbank naar Retrieval-assistent. Een vraag reist van Retrieval-assistent naar Klantvraag. Een vraag reist van Klantvraag naar Transactionele assistent. Een vraag reist van Transactionele assistent naar Jouw software. Een vraag reist van Jouw software naar Transactionele assistent. Een vraag reist van Agent naar Jouw software. FAQ-bot wordt gelukt. Retrieval-assistent wordt gelukt. Transactionele assistent wordt gelukt. Agent wordt rustig.
