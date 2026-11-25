# Storyboard — Zero-click: genoemd zonder bezoek

Scène `zero-click-en-citatiegedrag` · versie 1 · les: seo-geo-ai-search/zero-click-en-citatiegedrag · SEO + GEO: gevonden worden in Google én AI · module "Search verandert"

Gegenereerd uit `src/content/scenes/zero-click-en-citatiegedrag.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Wat zero-click precies betekent en waarom het al bestond vóór AI.
- Hoe antwoordmachines bronnen noemen, en waarom dat gedrag per systeem verschilt.
- Waarom je verkeer en zichtbaarheid vanaf nu als twee aparte cijfers behandelt.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `klant` | Klantvraag | Klant | kiest een installateur | (-8.2, 0.2) | — |
| `assistent` | AI-assistent | AI-assistent | noemt drie namen | (-4, -4) | — |
| `website` | Website | Jouw website |  | (0.2, -8.2) | — |
| `analytics` | Dashboard | Analytics | AI-verkeer, een ondergrens | (8.2, -0.2) | — |
| `meting` | Spreadsheet | Zichtbaarheid | vermelding en citatie | (4, 4) | — |
| `telefoon` | Telefoon | Telefoon | 'ik vroeg het aan ChatGPT' | (-0.2, 8.2) | — |

## Verbindingen

`klant` → `assistent` · `assistent` → `klant` · `klant` → `telefoon` · `website` → `assistent` · `klant` → `website` · `website` → `analytics` · `meting` → `assistent`

## Stappen

### 1. Een klant die in je analytics niet bestaat

**Soort:** Probleem · **duur tijdlijn:** 6518 ms · **wat verandert:** Klant, AI-assistent, Jouw website, Telefoon, Klant → AI-assistent, AI-assistent → Klant, Klant → Telefoon

**Uitleg**

Een klant die jouw naam leest in een AI-antwoord, de naam onthoudt en twee dagen later belt, heeft je website misschien nooit bezocht. In je analytics bestaat die klant niet, of hij staat er als "direct" zonder herkomst. Wie alleen op verkeer stuurt, concludeert dan dat AI niets oplevert. Dat kan kloppen. Het kan ook precies verkeerd zijn.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `klant` | 560 | van below |
| 90 | enter | `assistent` | 560 | van below |
| 180 | enter | `website` | 560 | van below |
| 270 | enter | `telefoon` | 560 | van below |
| 0 | focus | `camera` | 900 | op klant, assistent, website, telefoon |
| 578 | draw | `klant>assistent` | 600 |  |
| 1178 | travel | `klant>assistent` | 1300 | 1× request |
| 2558 | draw | `assistent>klant` | 600 |  |
| 3158 | travel | `assistent>klant` | 1300 | 1× response |
| 4538 | draw | `klant>telefoon` | 600 |  |
| 5138 | travel | `klant>telefoon` | 1300 | 1× request |
| 6518 | state | `telefoon` | 0 | ok |
| 6518 | state | `website` | 0 | waiting |

**Tekstalternatief:** Een klant die in je analytics niet bestaat. Verschijnt: Klant, AI-assistent, Jouw website, Telefoon. Een vraag reist van Klant naar AI-assistent. Een antwoord reist van AI-assistent naar Klant. Een vraag reist van Klant naar Telefoon. Telefoon wordt gelukt.

### 2. Zero-click: het antwoord zonder bezoek

**Soort:** Idee · **duur tijdlijn:** 4040 ms · **wat verandert:** Klant → AI-assistent, AI-assistent → Klant

**Uitleg**

Zero-click is een zoekopdracht waarbij de zoeker het antwoord krijgt in de zoekomgeving zelf en niet doorklikt naar een website. Dit is niet nieuw: weerberichten, openingstijden en kennisblokken staan al jaren direct in de resultaten. AI-antwoorden maken dat deel groter, omdat ze ook complexe vragen afhandelen die vroeger wél een klik vereisten.
Het verschil zit in het soort vraag. "Hoe laat sluit het gemeentehuis" zonder klik kost niemand omzet. "Welke installateur in Amersfoort is goed in warmtepompen voor oudere woningen" zonder klik is iets anders: hier wordt een keuze voorbereid, en jouw naam staat er wel of niet in.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op klant, assistent, website, telefoon |
| 120 | highlight | `klant` | 260 | aan |
| 120 | travel | `klant>assistent` | 1300 | 1× request |
| 1500 | travel | `assistent>klant` | 1300 | 1× response |
| 2880 | state | `assistent` | 0 | ok |
| 2880 | state | `website` | 0 | idle |
| 3780 | highlight | `klant` | 260 | uit |

**Tekstalternatief:** Zero-click: het antwoord zonder bezoek. Een vraag reist van Klant naar AI-assistent. Een antwoord reist van AI-assistent naar Klant. AI-assistent wordt gelukt. Jouw website wordt rustig.

### 3. Hoe systemen bronnen noemen

**Soort:** Techniek · **duur tijdlijn:** 3480 ms · **wat verandert:** Jouw website → AI-assistent, AI-assistent → Klant

**Uitleg**

Nummers in de tekst: answer engines zoals Perplexity zetten achter zinnen een bronnummer dat naar een pagina linkt. Een bronnenlijst: AI Overviews tonen gebruikte pagina's als kaarten, soms ingeklapt. Namen zonder link: een LLM-assistent noemt "Van Dijk Installatie in Amersfoort" in een zin, zonder link en zonder bronvermelding.
Vermelding: je naam komt voor in het antwoord. Citatie: je domein of een pagina wordt expliciet als bron aangewezen. Citatie is het sterkste signaal dat je content daadwerkelijk is gebruikt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op klant, assistent, website |
| 120 | draw | `website>assistent` | 600 |  |
| 720 | travel | `website>assistent` | 1300 | 1× data |
| 2100 | travel | `assistent>klant` | 1300 | 1× response |
| 3480 | state | `website` | 0 | ok |
| 3480 | state | `assistent` | 0 | ok |

**Tekstalternatief:** Hoe systemen bronnen noemen. Een pakketje data reist van Jouw website naar AI-assistent. Een antwoord reist van AI-assistent naar Klant. Jouw website wordt gelukt. AI-assistent wordt gelukt.

### 4. Cijfer 1: AI-verkeer

**Soort:** Techniek · **duur tijdlijn:** 4268 ms · **wat verandert:** Analytics, Klant → Jouw website, Jouw website → Analytics

**Uitleg**

AI-verkeer: bezoeken met een herkenbare AI-dienst als verwijzer. Technisch meetbaar in je analytics, maar altijd een ondergrens. Alles zonder klik en alles wat als direct bezoek binnenkomt, ontbreekt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `analytics` | 560 | van below |
| 0 | focus | `camera` | 900 | op klant, website, analytics |
| 308 | draw | `klant>website` | 600 |  |
| 908 | travel | `klant>website` | 1300 | 1× request |
| 2288 | draw | `website>analytics` | 600 |  |
| 2888 | travel | `website>analytics` | 1300 | 1× event |
| 4268 | state | `analytics` | 0 | ok |

**Tekstalternatief:** Cijfer 1: AI-verkeer. Verschijnt: Analytics. Een vraag reist van Klant naar Jouw website. Een gebeurtenis reist van Jouw website naar Analytics. Analytics wordt gelukt.

### 5. Cijfer 2: AI-zichtbaarheid

**Soort:** Techniek · **duur tijdlijn:** 2288 ms · **wat verandert:** Zichtbaarheid, Zichtbaarheid → AI-assistent

**Uitleg**

AI-zichtbaarheid: hoe vaak je wordt genoemd en geciteerd bij vragen die klanten stellen. Alleen te meten door die vragen zelf te stellen en vast te leggen. Niet in analytics te vinden.
Wie ze optelt, of het ene als vervanging van het andere ziet, meet niets. Een pagina kan veel AI-verkeer trekken en nooit geciteerd worden bij de vragen die commercieel tellen.

> **De verleiding van één getal.** Een "AI-zichtbaarheidsscore van 64" zonder uitleg verbergt precies het onderscheid dat ertoe doet. Vraag altijd: is dit verkeer, vermelding of citatie? Bij hoeveel vragen, hoe vaak gemeten, in welke systemen?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `meting` | 560 | van below |
| 0 | focus | `camera` | 900 | op assistent, meting, analytics |
| 308 | draw | `meting>assistent` | 600 |  |
| 908 | travel | `meting>assistent` | 1300 | 1× request |
| 2288 | state | `meting` | 0 | ok |

**Tekstalternatief:** Cijfer 2: AI-zichtbaarheid. Verschijnt: Zichtbaarheid. Een vraag reist van Zichtbaarheid naar AI-assistent. Zichtbaarheid wordt gelukt.

### 6. Van Dijk: achttien bezoeken, zes bellers

**Soort:** Voorbeeld · **duur tijdlijn:** 4040 ms · **wat verandert:** Jouw website → Analytics, Klant → Telefoon

**Uitleg**

In de analytics van Van Dijk: achttien bezoeken in twee maanden met Perplexity of ChatGPT als verwijzer, bijna allemaal op één artikel over de isolatie-eisen voor een warmtepomp. Weinig, zou je zeggen.
De kantoormedewerker houdt bij hoe bellers het bedrijf hebben gevonden. Zes bellers in diezelfde maand zeggen iets als "ik had het gevraagd aan ChatGPT". Geen van die zes staat in de analytics als AI-verwijzing; vijf kwamen binnen als direct bezoek, één via een Google-zoekopdracht op de bedrijfsnaam.

> **Het serieuzere meetinstrument.** De vraag "hoe heb je ons gevonden" aan de telefoon is op dit moment een serieuzer meetinstrument dan het verwijzingsrapport.

**Meetwaarden:** AI-verwijzingen = 18 · Bellers via AI = 6

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op klant, assistent, website, telefoon, analytics, meting |
| 120 | highlight | `telefoon` | 260 | aan |
| 120 | travel | `website>analytics` | 1300 | 1× event |
| 1500 | travel | `klant>telefoon` | 1300 | 1× request |
| 2880 | state | `analytics` | 0 | warn |
| 2880 | state | `telefoon` | 0 | ok |
| 3780 | highlight | `telefoon` | 260 | uit |

**Tekstalternatief:** Van Dijk: achttien bezoeken, zes bellers. Een gebeurtenis reist van Jouw website naar Analytics. Een vraag reist van Klant naar Telefoon. Analytics wordt een waarschuwing. Telefoon wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Waarom mag je AI-verkeer en AI-zichtbaarheid niet bij elkaar optellen?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op klant, assistent, website, telefoon, analytics, meting |

**Keuze:** Twee cijfers: optellen of apart houden?

- **Apart: ze meten verschillende dingen met verschillende methoden** ✓ — Verkeer is een ondergrens uit analytics, zichtbaarheid is een aandeel uit herhaalde metingen. Opgeteld verbergen ze wat je moet weten. *(speelt 7 gebeurtenissen)*
- **Optellen: samen geven ze het totale effect van AI** ✗ — Een pagina kan veel AI-verkeer trekken en nooit geciteerd worden; een bedrijf kan vaak genoemd worden en nauwelijks klikken krijgen. Beide situaties vragen om verschillende acties. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Klant, AI-assistent, Jouw website, Telefoon, Analytics, Zichtbaarheid.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2980 ms · **wat verandert:** Klant → AI-assistent, AI-assistent → Klant, Klant → Telefoon, Jouw website → AI-assistent, Klant → Jouw website, Jouw website → Analytics, Zichtbaarheid → AI-assistent

**Uitleg**

Zero-click bestond al; AI-antwoorden breiden het uit naar vragen waarbij een keuze wordt voorbereid. Systemen citeren verschillend: bronnummers, bronkaarten of alleen een naam zonder link. Vermelding en citatie zijn twee signalen; citatie bewijst dat je content is gebruikt. Verkeer en zichtbaarheid meet je apart.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op klant, assistent, website, telefoon, analytics, meting |
| 120 | travel | `klant>assistent` | 1300 | 1× request |
| 380 | travel | `assistent>klant` | 1300 | 1× request |
| 640 | travel | `klant>telefoon` | 1300 | 1× request |
| 900 | travel | `website>assistent` | 1300 | 1× request |
| 1160 | travel | `klant>website` | 1300 | 1× request |
| 1420 | travel | `website>analytics` | 1300 | 1× request |
| 1680 | travel | `meting>assistent` | 1300 | 1× request |
| 1940 | state | `klant` | 0 | ok |
| 1940 | state | `assistent` | 0 | ok |
| 1940 | state | `website` | 0 | ok |
| 1940 | state | `analytics` | 0 | ok |
| 1940 | state | `meting` | 0 | ok |
| 1940 | state | `telefoon` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Klant naar AI-assistent. Een vraag reist van AI-assistent naar Klant. Een vraag reist van Klant naar Telefoon. Een vraag reist van Jouw website naar AI-assistent. Een vraag reist van Klant naar Jouw website. Een vraag reist van Jouw website naar Analytics. Een vraag reist van Zichtbaarheid naar AI-assistent. Klant wordt gelukt. AI-assistent wordt gelukt. Jouw website wordt gelukt. Analytics wordt gelukt. Zichtbaarheid wordt gelukt. Telefoon wordt gelukt.
