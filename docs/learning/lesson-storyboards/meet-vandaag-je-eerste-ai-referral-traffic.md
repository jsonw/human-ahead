# Storyboard — Meet vandaag je eerste AI referral traffic

Scène `meet-vandaag-je-eerste-ai-referral-traffic` · versie 1 · les: seo-geo-ai-search/meet-vandaag-je-eerste-ai-referral-traffic · SEO + GEO: gevonden worden in Google én AI · module "GEO-audit en groeisysteem"

Gegenereerd uit `src/content/scenes/meet-vandaag-je-eerste-ai-referral-traffic.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Eén standaardrapport, Sessiebron als dimensie, 90 dagen, vijf zoekopdrachten.
- Nul is ook een meting. Schrijf 'minstens' voor elk getal.
- Het getal mist alles zonder klik, zonder verwijzing of via AI Overviews. Daarom meet je zichtbaarheid apart.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `assistenten` | AI-assistent | AI-assistenten | noemen je in een antwoord | (-9.73, -0.77) | — |
| `bezoeker` | Klant | Bezoeker | klikt door naar je site | (-5.25, -5.25) | — |
| `rapport` | Rapport | Verkeersrapport | Sessiebron, 90 dagen | (-0.77, -9.73) | — |
| `zoekvak` | Ophalen | Zoekvak | vijf bronnen, vijf keer | (9.73, 0.77) | — |
| `regel` | Document | Eén regel | Mira: 'Minstens 14' | (5.25, 5.25) | — |
| `mist` | Waarschuwing | Wat het mist | zonder klik of verwijzing | (0.77, 9.73) | — |

## Verbindingen

`assistenten` → `bezoeker` · `bezoeker` → `rapport` · `rapport` → `zoekvak` · `zoekvak` → `regel` · `mist` → `regel`

## Stappen

### 1. Komt er nu al iets binnen?

**Soort:** Probleem · **duur tijdlijn:** 4290 ms · **wat verandert:** AI-assistenten, Bezoeker, Verkeersrapport, AI-assistenten → Bezoeker, Bezoeker → Verkeersrapport

**Uitleg**

Misschien heb je in module 6 een segment, een verkenning en een dashboard gebouwd. Misschien ook niet; die module is de zwaarste van de cursus. Dit is de versie van vijf minuten. Aan het einde weet je of er nu al iets binnenkomt, en heb je het eerste getal voor je AI-referral-baseline.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `assistenten` | 560 | van below |
| 90 | enter | `bezoeker` | 560 | van below |
| 180 | enter | `rapport` | 560 | van below |
| 0 | focus | `camera` | 900 | op assistenten, bezoeker, rapport |
| 488 | draw | `assistenten>bezoeker` | 561 |  |
| 1049 | travel | `assistenten>bezoeker` | 1300 | 1× response |
| 2429 | draw | `bezoeker>rapport` | 561 |  |
| 2990 | travel | `bezoeker>rapport` | 1300 | 1× event |

**Tekstalternatief:** Komt er nu al iets binnen?. Verschijnt: AI-assistenten, Bezoeker, Verkeersrapport. Een antwoord reist van AI-assistenten naar Bezoeker. Een gebeurtenis reist van Bezoeker naar Verkeersrapport.

### 2. Stap 1: verkeersrapport, Sessiebron, 90 dagen

**Soort:** Techniek · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

In Google Analytics 4: Rapporten, Acquisitie, Verkeersacquisitie. Klik op de dimensienaam boven de eerste kolom en kies Sessiebron. Zet het datumbereik op de afgelopen 90 dagen; een maand is te kort, AI-verkeer is bij de meeste MKB-sites nog klein. In Plausible, Matomo of Fathom heet het Bronnen of Referrers.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op assistenten, bezoeker, rapport |
| 120 | highlight | `rapport` | 260 | aan |
| 120 | state | `rapport` | 0 | ok |
| 1020 | highlight | `rapport` | 260 | uit |

**Tekstalternatief:** Stap 1: verkeersrapport, Sessiebron, 90 dagen. Verkeersrapport wordt gelukt.

### 3. Stap 2: zoek vijf keer

**Soort:** Techniek · **duur tijdlijn:** 2848 ms · **wat verandert:** Zoekvak, Verkeersrapport → Zoekvak

**Uitleg**

Typ in het zoekvak boven de tabel achter elkaar chatgpt, perplexity, copilot, gemini en claude, en noteer per keer het aantal sessies. Nul treffers is ook een meting. Zie je een bron met 'ai' of 'chat' in de naam die je niet kent, noteer hem apart; AI Visibility herkent er nog meer.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `zoekvak` | 560 | van below |
| 0 | focus | `camera` | 900 | op assistenten, bezoeker, rapport, zoekvak |
| 308 | draw | `rapport>zoekvak` | 600 |  |
| 908 | travel | `rapport>zoekvak` | 1300 | 5× data |
| 2848 | state | `zoekvak` | 0 | busy |

**Tekstalternatief:** Stap 2: zoek vijf keer. Verschijnt: Zoekvak. Een pakketje data reist van Verkeersrapport naar Zoekvak. Zoekvak wordt bezig.

### 4. Stap 3: noteer één regel, met 'minstens'

**Soort:** Techniek · **duur tijdlijn:** 3020 ms · **wat verandert:** Eén regel, Wat het mist, Zoekvak → Eén regel, Wat het mist · Eén regel

**Uitleg**

Datum van vandaag, periode, per bron het aantal, het totaal, en het woord 'minstens' ervoor. Dus: 'Minstens 41 sessies uit herkenbare AI-bronnen in de 90 dagen tot vandaag: ChatGPT 28, Perplexity 9, Copilot 4, Gemini 0, Claude 0.' Over een maand komt de tweede regel.

> **Wat dit getal mist.** Assistenten die geen verwijzing meesturen (die bezoeken staan onder direct). Een klant die je naam leest en later je adres intypt. Een vermelding zonder klik. En klikken uit AI Overviews, die binnenkomen als gewoon Google-verkeer.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `regel` | 560 | van below |
| 90 | enter | `mist` | 560 | van below |
| 0 | focus | `camera` | 900 | op assistenten, bezoeker, rapport, zoekvak, regel, mist |
| 398 | draw | `zoekvak>regel` | 561 |  |
| 959 | travel | `zoekvak>regel` | 1300 | 1× data |
| 2339 | draw | `mist>regel` | 561 |  |
| 3020 | state | `zoekvak` | 0 | ok |
| 3020 | state | `regel` | 0 | ok |
| 3020 | state | `mist` | 0 | warn |

**Tekstalternatief:** Stap 3: noteer één regel, met 'minstens'. Verschijnt: Eén regel, Wat het mist. Een pakketje data reist van Zoekvak naar Eén regel. Wat het mist hoort bij Eén regel. Zoekvak wordt gelukt. Eén regel wordt gelukt. Wat het mist wordt een waarschuwing.

### 5. Mira, in zes minuten

**Soort:** Voorbeeld · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

Mira had module 6 overgeslagen. Verkeersacquisitie, Sessiebron, 90 dagen, vijf zoekopdrachten. Resultaat: chatgpt 11, perplexity 3, de rest 0. Veertien sessies op ruim achthonderd. Ze schreef: 'Minstens 14, derde kwartaal.'

> **Mira Coaching.** Twee weken later vulde ze het aan met de drie cliënten die in het kennismakingsgesprek een AI-assistent noemden. Veertien sessies naast drie cliënten zei: tweede kanaal, en het rapport ziet het grootste deel niet.

**Meetwaarden:** AI-sessies = minstens 14 · Noemden een assistent = 3 cliënten

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op assistenten, bezoeker, rapport, zoekvak, regel, mist |
| 120 | highlight | `regel` | 260 | aan |
| 1020 | highlight | `regel` | 260 | uit |

**Tekstalternatief:** Mira, in zes minuten. In beeld: AI-assistenten, Bezoeker, Verkeersrapport, Zoekvak, Eén regel, Wat het mist.

### 6. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je hebt je regel genoteerd. Waarom staat er 'minstens' voor het getal?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op assistenten, bezoeker, rapport, zoekvak, regel, mist |

**Keuze:** Waarom 'minstens'?

- **Omdat bezoek zonder verwijzing, zonder klik of via AI Overviews er niet in zit** ✓ — Alle vier zijn groot. Daarom staat er 'minstens' voor het getal, en daarom meet je in module 7 ook zichtbaarheid in de antwoorden zelf. *(speelt 5 gebeurtenissen)*
- **Omdat je maar vijf bronnen zocht; met alle bronnen erbij is het compleet** ✗ — Meer bronnen tellen helpt, maar wat zonder verwijzing of zonder klik binnenkomt, of via AI Overviews, zie je in verkeersdata nooit. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: AI-assistenten, Bezoeker, Verkeersrapport, Zoekvak, Eén regel, Wat het mist.

### 7. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2200 ms · **wat verandert:** AI-assistenten → Bezoeker, Bezoeker → Verkeersrapport, Verkeersrapport → Zoekvak, Zoekvak → Eén regel, Wat het mist · Eén regel

**Uitleg**

Eén standaardrapport, Sessiebron als dimensie, 90 dagen, vijf zoekopdrachten. Zes minuten. Nul is ook een meting. Schrijf 'minstens' voor elk getal. Het getal mist alles zonder klik, zonder verwijzing of via AI Overviews; daarom meet je zichtbaarheid apart. Dit is de eerste regel van je AI-referral-baseline. De tweede komt over een maand.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op assistenten, bezoeker, rapport, zoekvak, regel, mist |
| 120 | travel | `assistenten>bezoeker` | 1300 | 1× request |
| 380 | travel | `bezoeker>rapport` | 1300 | 1× request |
| 640 | travel | `rapport>zoekvak` | 1300 | 1× request |
| 900 | travel | `zoekvak>regel` | 1300 | 1× request |
| 1160 | state | `rapport` | 0 | ok |
| 1160 | state | `zoekvak` | 0 | ok |
| 1160 | state | `regel` | 0 | ok |
| 1160 | state | `mist` | 0 | warn |

**Tekstalternatief:** Samengevat. Een vraag reist van AI-assistenten naar Bezoeker. Een vraag reist van Bezoeker naar Verkeersrapport. Een vraag reist van Verkeersrapport naar Zoekvak. Een vraag reist van Zoekvak naar Eén regel. Wat het mist hoort bij Eén regel. Verkeersrapport wordt gelukt. Zoekvak wordt gelukt. Eén regel wordt gelukt. Wat het mist wordt een waarschuwing.
