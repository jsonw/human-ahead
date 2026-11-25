# Storyboard — Chatbots en AI-assistenten

Scène `chatbots-en-ai-assistants` · versie 1 · les: ai-voor-ondernemers/chatbots-en-ai-assistants · AI voor ondernemers · module "Het nieuwe AI-landschap"

Gegenereerd uit `src/content/scenes/chatbots-en-ai-assistants.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Het verschil tussen de FAQ-bot van tien jaar geleden en een assistent die jouw documenten meeleest.
- De drie vragen die bepalen wat een assistent voor je kan: wat leest hij mee, wat onthoudt hij, wat mag hij doen?
- Waarom de kwaliteit van een assistent vooral afhangt van wat jij hem geeft.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `klant` | Klantvraag | Klantvraag | warmtepomp in jaren-30-woning? | (4.34, 15.26) | — |
| `faq` | Workflow | FAQ-bot | beslisboom, vaste antwoorden | (-8.19, 8.19) | — |
| `chat` | Taalmodel | Chat-assistent | weet niets van jouw bedrijf | (-2.73, 2.73) | — |
| `assistent` | AI-assistent | Assistent met context | leest jouw materiaal mee | (2.73, -2.73) | — |
| `map` | Map | Projectmap | prijslijst, vragen, offertes | (15.26, 4.34) | — |
| `concept` | Antwoord | Conceptantwoord | op een klantmail | (9.8, 9.8) | — |
| `geheugen` | Geheugen | Geheugen | wat bewaart hij over je? | (8.19, -8.19) | — |

## Verbindingen

`faq` → `chat` · `chat` → `assistent` · `klant` → `faq` · `chat` → `concept` · `map` → `assistent` · `assistent` → `concept` · `assistent` → `geheugen` · `klant` → `assistent`

## Stappen

### 1. Drie generaties, naast elkaar

**Soort:** Idee · **duur tijdlijn:** 1792 ms · **wat verandert:** FAQ-bot, Chat-assistent, Assistent met context, FAQ-bot → Chat-assistent, Chat-assistent → Assistent met context

**Uitleg**

'Chatbot' en 'AI-assistent' worden door elkaar gebruikt, maar het zijn verschillende generaties technologie met totaal verschillende mogelijkheden. Er zijn drie generaties, en ze bestaan alle drie nog naast elkaar. Wie ze verwart, verwacht óf te veel van de klikbot op een website, óf te weinig van de assistent die hij al in zijn abonnement heeft zitten.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `faq` | 560 | van below |
| 90 | enter | `chat` | 560 | van below |
| 180 | enter | `assistent` | 560 | van below |
| 0 | focus | `camera` | 900 | op faq, chat, assistent |
| 488 | draw | `faq>chat` | 592 |  |
| 1200 | draw | `chat>assistent` | 592 |  |

**Tekstalternatief:** Drie generaties, naast elkaar. Verschijnt: FAQ-bot, Chat-assistent, Assistent met context. FAQ-bot leidt naar Chat-assistent. Chat-assistent leidt naar Assistent met context.

### 2. Generatie één: de FAQ-bot

**Soort:** Probleem · **duur tijdlijn:** 2288 ms · **wat verandert:** Klantvraag, Klantvraag → FAQ-bot

**Uitleg**

Een beslisboom met een gesprekslaagje erover. Hij herkent trefwoorden en geeft het antwoord dat iemand ervoor heeft ingetypt. Hij verzint niets, maar hij begrijpt ook niets. Stel een vraag die niet in de boom zit en je krijgt 'Dat heb ik niet begrepen.'

> **Van Dijk Installatie.** Klanten vragen de websitechatbot: 'doen jullie ook warmtepompen in een jaren-30-woning?' en krijgen 'Ik heb u niet begrepen. Kies een onderwerp.' Generatie één. De eigenaar vindt het gênant en wil 'een betere AI-chatbot'.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `klant` | 560 | van below |
| 0 | focus | `camera` | 900 | op faq, chat, assistent, klant |
| 308 | draw | `klant>faq` | 600 |  |
| 908 | travel | `klant>faq` | 1300 | 1× request |
| 2288 | state | `faq` | 0 | warn |

**Tekstalternatief:** Generatie één: de FAQ-bot. Verschijnt: Klantvraag. Een vraag reist van Klantvraag naar FAQ-bot. FAQ-bot wordt een waarschuwing.

### 3. Generatie twee: de chat-assistent

**Soort:** Techniek · **duur tijdlijn:** 2288 ms · **wat verandert:** Conceptantwoord, Chat-assistent → Conceptantwoord

**Uitleg**

Een taalmodel achter een gesprekvenster. Het antwoordt op vrijwel elke vraag in vloeiende taal, over elk onderwerp. Maar het model kent alleen wat het tijdens de training heeft gezien, plus wat jij in het gesprek typt. Over jouw bedrijf weet het niets.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `concept` | 560 | van below |
| 0 | focus | `camera` | 900 | op faq, chat, assistent, klant, concept |
| 308 | draw | `chat>concept` | 600 |  |
| 908 | travel | `chat>concept` | 1300 | 1× response |
| 2288 | state | `concept` | 0 | warn |
| 2288 | state | `faq` | 0 | waiting |

**Tekstalternatief:** Generatie twee: de chat-assistent. Verschijnt: Conceptantwoord. Een antwoord reist van Chat-assistent naar Conceptantwoord. Conceptantwoord wordt een waarschuwing.

### 4. Generatie drie: de assistent met context

**Soort:** Techniek · **duur tijdlijn:** 4268 ms · **wat verandert:** Projectmap, Projectmap → Assistent met context, Assistent met context → Conceptantwoord

**Uitleg**

Hetzelfde taalmodel, maar nu met toegang tot materiaal: documenten die je uploadt, een projectmap met je huisstijl en prijslijst, een zoekfunctie voor actuele informatie. Het verschil met generatie twee is niet het model. Het verschil is wat het model te lezen krijgt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `map` | 560 | van below |
| 0 | focus | `camera` | 900 | op faq, chat, assistent, klant, concept, map |
| 308 | draw | `map>assistent` | 600 |  |
| 908 | travel | `map>assistent` | 1300 | 1× data |
| 2288 | draw | `assistent>concept` | 600 |  |
| 2888 | travel | `assistent>concept` | 1300 | 1× response |
| 4268 | state | `assistent` | 0 | ok |
| 4268 | state | `concept` | 0 | ok |
| 4268 | state | `chat` | 0 | waiting |

**Tekstalternatief:** Generatie drie: de assistent met context. Verschijnt: Projectmap. Een pakketje data reist van Projectmap naar Assistent met context. Een antwoord reist van Assistent met context naar Conceptantwoord. Assistent met context wordt gelukt. Conceptantwoord wordt gelukt.

### 5. Drie vragen bij elk gesprekvenster

**Soort:** Techniek · **duur tijdlijn:** 3440 ms · **wat verandert:** Geheugen, Assistent met context → Geheugen

**Uitleg**

Wat leest hij mee? Alleen je vraag: generatie twee, algemene antwoorden. Je documenten, je website, actuele zoekresultaten: generatie drie, specifieke antwoorden.
Wat onthoudt hij? Niets na dit gesprek, een projectmap die je zelf vult, of een geheugen dat zelf bijhoudt wat je vertelt. Dat laatste bepaalt ook wat er over je bedrijf wordt opgeslagen: controleer de instellingen. Wat mag hij doen? Zodra het antwoord 'doen' is, ben je bij agents.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `geheugen` | 560 | van below |
| 0 | focus | `camera` | 900 | op faq, chat, assistent, klant, concept, map, geheugen |
| 308 | highlight | `map` | 260 | aan |
| 308 | draw | `assistent>geheugen` | 592 |  |
| 900 | travel | `assistent>geheugen` | 1300 | 1× data |
| 2280 | state | `geheugen` | 0 | warn |
| 3180 | highlight | `map` | 260 | uit |

**Tekstalternatief:** Drie vragen bij elk gesprekvenster. Verschijnt: Geheugen. Een pakketje data reist van Assistent met context naar Geheugen. Geheugen wordt een waarschuwing.

### 6. Van Dijk vult een projectmap

**Soort:** Voorbeeld · **duur tijdlijn:** 6020 ms · **wat verandert:** Klantvraag → Assistent met context, Projectmap → Assistent met context, Assistent met context → Conceptantwoord

**Uitleg**

Voordat de eigenaar een nieuwe chatbot koopt, stelt hij de drie vragen aan wat hij al heeft: het betaalde account van de kantoormedewerker. Wat leest het mee? Alles wat ze erin zet. Ze maakt een projectmap met de prijslijst, de twintig meest gestelde klantvragen en de drie standaardoffertes.
Vanaf dat moment schrijft de assistent conceptantwoorden op klantmails die klinken als Van Dijk en kloppen met de prijslijst. De website-chatbot vervangen ze pas later.

> **De praktische conclusie.** Een assistent zonder jouw materiaal is een goede generalist. Een assistent mét jouw materiaal is een collega die de dossiers heeft gelezen. Het verschil zit in tien minuten werk van jou.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op faq, chat, assistent, klant, concept, map, geheugen |
| 120 | highlight | `assistent` | 260 | aan |
| 120 | draw | `klant>assistent` | 600 |  |
| 720 | travel | `klant>assistent` | 1300 | 1× request |
| 2100 | travel | `map>assistent` | 1300 | 1× data |
| 3480 | travel | `assistent>concept` | 1300 | 1× response |
| 4860 | state | `map` | 0 | ok |
| 4860 | state | `concept` | 0 | ok |
| 5760 | highlight | `assistent` | 260 | uit |

**Tekstalternatief:** Van Dijk vult een projectmap. Een vraag reist van Klantvraag naar Assistent met context. Een pakketje data reist van Projectmap naar Assistent met context. Een antwoord reist van Assistent met context naar Conceptantwoord. Projectmap wordt gelukt. Conceptantwoord wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je assistent geeft een algemeen antwoord over jouw branche. Wat is de eerste verbetering die je probeert?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op faq, chat, assistent, klant, concept, map, geheugen |

**Keuze:** Een algemeen antwoord. Wat probeer je eerst?

- **Materiaal meegeven: documenten, voorbeelden, een projectmap** ✓ — Het model is niet het probleem, de context is het probleem. Geef eerst het materiaal en stel daarna dezelfde vraag. Nu beoordeel je generatie drie in plaats van generatie twee. *(speelt 6 gebeurtenissen)*
- **Een betere AI-chatbot of een zwaarder model kopen** ✗ — Het verschil met generatie twee is niet het model. Het verschil is wat het model te lezen krijgt. Een assistent zonder jouw materiaal blijft een generalist. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: FAQ-bot, Chat-assistent, Assistent met context, Klantvraag, Conceptantwoord, Projectmap, Geheugen.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2720 ms · **wat verandert:** FAQ-bot → Chat-assistent, Chat-assistent → Assistent met context, Klantvraag → FAQ-bot, Chat-assistent → Conceptantwoord, Projectmap → Assistent met context, Assistent met context → Conceptantwoord, Assistent met context → Geheugen, Klantvraag → Assistent met context

**Uitleg**

Drie generaties bestaan naast elkaar: FAQ-bot (regels), chat-assistent (generatief, algemeen) en assistent met context (leest jouw materiaal). Stel bij elk venster drie vragen: wat leest hij mee, wat onthoudt hij, wat mag hij doen? De kwaliteit van een assistent hangt meer af van het meegegeven materiaal dan van het model. Controleer de geheugen- en gegevensinstellingen van je eigen assistent.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op faq, chat, assistent, klant, concept, map, geheugen |
| 120 | travel | `klant>faq` | 1300 | 1× request |
| 380 | travel | `chat>concept` | 1300 | 1× request |
| 640 | travel | `map>assistent` | 1300 | 1× request |
| 900 | travel | `assistent>concept` | 1300 | 1× request |
| 1160 | travel | `assistent>geheugen` | 1300 | 1× request |
| 1420 | travel | `klant>assistent` | 1300 | 1× request |
| 1680 | state | `faq` | 0 | idle |
| 1680 | state | `chat` | 0 | idle |
| 1680 | state | `assistent` | 0 | ok |
| 1680 | state | `map` | 0 | ok |
| 1680 | state | `concept` | 0 | ok |
| 1680 | state | `geheugen` | 0 | idle |

**Tekstalternatief:** Samengevat. FAQ-bot leidt naar Chat-assistent. Chat-assistent leidt naar Assistent met context. Een vraag reist van Klantvraag naar FAQ-bot. Een vraag reist van Chat-assistent naar Conceptantwoord. Een vraag reist van Projectmap naar Assistent met context. Een vraag reist van Assistent met context naar Conceptantwoord. Een vraag reist van Assistent met context naar Geheugen. Een vraag reist van Klantvraag naar Assistent met context. FAQ-bot wordt rustig. Chat-assistent wordt rustig. Assistent met context wordt gelukt. Projectmap wordt gelukt. Conceptantwoord wordt gelukt. Geheugen wordt rustig.
