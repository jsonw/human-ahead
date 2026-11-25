# Storyboard — Waar de meting lekt

Scène `waarom-je-niet-alles-kunt-meten` · versie 1 · les: seo-geo-ai-search/waarom-je-niet-alles-kunt-meten · SEO + GEO: gevonden worden in Google én AI · module "AI-verkeer meten"

Gegenereerd uit `src/content/scenes/waarom-je-niet-alles-kunt-meten.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- De vijf redenen waarom een deel van je AI-verkeer nooit in analytics verschijnt.
- Hoe je over een onvolledige meting rapporteert zonder te overdrijven of te bagatelliseren.
- Waarom dit de reden is dat de cursus in de volgende module iets anders gaat meten.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `assistent` | AI-assistent | AI-assistent | noemt drie bedrijven | (-6.3, 6.3) | — |
| `klant` | Klant | Klant | leest en onthoudt | (-2.1, 2.1) | — |
| `google` | Ophalen | Google | telt als organisch | (-4.7, -8.9) | — |
| `analytics` | Dashboard | AI-segment | een ondergrens | (2.1, -2.1) | — |
| `direct` | Waarschuwing | Direct | zonder herkomst | (4.7, 8.9) | — |
| `formulier` | Document | Formuliervraag | aparte bron | (8.9, 4.7) | — |
| `rapport` | Rapport | Rapport | minstens, als trend | (9.7, -2.9) | — |

## Verbindingen

`analytics` → `rapport` · `assistent` → `klant` · `klant` → `analytics` · `klant` → `direct` · `klant` → `google` · `google` → `analytics` · `klant` → `formulier` · `formulier` → `rapport`

## Stappen

### 1. 31 bezoeken, twee verkeerde conclusies

**Soort:** Probleem · **duur tijdlijn:** 2378 ms · **wat verandert:** AI-segment, Rapport, AI-segment → Rapport

**Uitleg**

Een rapport dat 31 AI-bezoeken toont, verleidt tot twee verkeerde conclusies: "AI doet niks voor ons, 31 is niks", en "AI levert ons 31 klanten per maand". Beide komen uit hetzelfde misverstand, namelijk dat het getal compleet is. Het is een ondergrens. Wie dat niet begrijpt, zet een budget op een cijfer dat de helft van de werkelijkheid mist.

**Meetwaarden:** AI-bezoeken in het rapport = 31

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `analytics` | 560 | van below |
| 90 | enter | `rapport` | 560 | van below |
| 0 | focus | `camera` | 900 | op analytics, rapport |
| 398 | draw | `analytics>rapport` | 600 |  |
| 998 | travel | `analytics>rapport` | 1300 | 1× data |
| 2378 | state | `rapport` | 0 | warn |

**Tekstalternatief:** 31 bezoeken, twee verkeerde conclusies. Verschijnt: AI-segment, Rapport. Een pakketje data reist van AI-segment naar Rapport. Rapport wordt een waarschuwing.

### 2. Attributie lukt maar gedeeltelijk

**Soort:** Idee · **duur tijdlijn:** 4358 ms · **wat verandert:** AI-assistent, Klant, AI-assistent → Klant, Klant → AI-segment

**Uitleg**

Attributie betekent: een bezoek of een klant toeschrijven aan de bron die hem bracht. Bij AI-assistenten lukt dat maar gedeeltelijk. Alleen een klik met een herkenbaar AI-domein als verwijzer komt in je segment terecht. Elke andere route haalt een stuk van het werkelijke AI-effect uit je zicht.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `assistent` | 560 | van below |
| 90 | enter | `klant` | 560 | van below |
| 0 | focus | `camera` | 900 | op assistent, klant, analytics |
| 398 | draw | `assistent>klant` | 600 |  |
| 998 | travel | `assistent>klant` | 1300 | 1× response |
| 2378 | draw | `klant>analytics` | 600 |  |
| 2978 | travel | `klant>analytics` | 1300 | 1× event |
| 4358 | state | `analytics` | 0 | ok |
| 4358 | state | `rapport` | 0 | idle |

**Tekstalternatief:** Attributie lukt maar gedeeltelijk. Verschijnt: AI-assistent, Klant. Een antwoord reist van AI-assistent naar Klant. Een gebeurtenis reist van Klant naar AI-segment. AI-segment wordt gelukt. Rapport wordt rustig.

### 3. Lek 1 en 2: geen klik, referrer weg

**Soort:** Techniek · **duur tijdlijn:** 2288 ms · **wat verandert:** Direct, Klant → Direct

**Uitleg**

Geen klik is de grootste. Een antwoord noemt drie bedrijven; de klant leest, onthoudt en gaat verder. Als hij later komt, is het via je adres of via een zoekopdracht op je naam. Analytics ziet direct of organisch verkeer, en heeft gelijk: dat is het ook.
Referrer weg: mobiele apps en browsers met strenge privacy-instellingen geven het verwijzingsadres niet door. Een klik vanuit een AI-app komt dan binnen als direct.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `direct` | 560 | van below |
| 0 | focus | `camera` | 900 | op klant, direct, analytics |
| 308 | draw | `klant>direct` | 600 |  |
| 908 | travel | `klant>direct` | 1300 | 1× request |
| 2288 | state | `direct` | 0 | warn |

**Tekstalternatief:** Lek 1 en 2: geen klik, referrer weg. Verschijnt: Direct. Een vraag reist van Klant naar Direct. Direct wordt een waarschuwing.

### 4. Lek 3 tot 5: Google, variatie, definitie

**Soort:** Techniek · **duur tijdlijn:** 4268 ms · **wat verandert:** Google, Klant → Google, Google → AI-segment

**Uitleg**

Verstopt in Google: klikken vanuit AI Overviews hebben Google als verwijzer. Je kunt ze niet van klassieke zoekresultaten scheiden, in analytics niet en in Search Console ook niet. Search Console toont sinds 2026 alleen apart hoe vaak je in die antwoorden verschijnt, zonder klikken.
Antwoorden variëren: vandaag genoemd, morgen niet; een maandcijfer is deels toeval. En er is geen gedeelde definitie: jouw 31 is niet vergelijkbaar met de 31 van een ander. Daarom legde je die vast.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `google` | 560 | van below |
| 0 | focus | `camera` | 900 | op analytics, rapport, assistent, klant, direct, google |
| 308 | draw | `klant>google` | 600 |  |
| 908 | travel | `klant>google` | 1300 | 1× request |
| 2288 | draw | `google>analytics` | 600 |  |
| 2888 | travel | `google>analytics` | 1300 | 1× event |
| 4268 | state | `google` | 0 | warn |
| 4268 | state | `assistent` | 0 | warn |
| 4268 | state | `analytics` | 0 | warn |

**Tekstalternatief:** Lek 3 tot 5: Google, variatie, definitie. Verschijnt: Google. Een vraag reist van Klant naar Google. Een gebeurtenis reist van Google naar AI-segment. Google wordt een waarschuwing. AI-assistent wordt een waarschuwing. AI-segment wordt een waarschuwing.

### 5. Eerlijk rapporteren: drie regels

**Soort:** Techniek · **duur tijdlijn:** 6808 ms · **wat verandert:** Formuliervraag, Klant → Formuliervraag, AI-segment → Rapport, Formuliervraag → Rapport

**Uitleg**

Zeg 'minstens': elk AI-verkeerscijfer is een ondergrens. Zet de formulierantwoorden ernaast, niet erbij: ze overlappen deels met het segment en deels niet. Rapporteer de trend, niet de maand: drie maanden dezelfde richting zegt iets.
De enige meting die lek 1 en 2 dicht, is de klant zelf vragen. 'Hoe heeft u ons gevonden?' op het formulier en aan de telefoon kost niets. Behandel het als een aparte bron.

> **Precies.** "Minstens 31 bezoeken zijn herleidbaar naar een AI-dienst. Daarnaast noemden 6 aanvragers een AI-assistent als vindbron, waarvan 3 niet in dat segment zaten. Het werkelijke aantal ligt hoger; hoeveel weten we niet."

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `formulier` | 560 | van below |
| 0 | focus | `camera` | 900 | op analytics, rapport, assistent, klant, direct, google, formulier |
| 308 | highlight | `rapport` | 260 | aan |
| 308 | draw | `klant>formulier` | 600 |  |
| 908 | travel | `klant>formulier` | 1300 | 1× request |
| 2288 | travel | `analytics>rapport` | 1300 | 1× data |
| 3668 | draw | `formulier>rapport` | 600 |  |
| 4268 | travel | `formulier>rapport` | 1300 | 1× data |
| 5648 | state | `formulier` | 0 | ok |
| 5648 | state | `rapport` | 0 | ok |
| 5648 | state | `assistent` | 0 | idle |
| 5648 | state | `google` | 0 | idle |
| 6548 | highlight | `rapport` | 260 | uit |

**Tekstalternatief:** Eerlijk rapporteren: drie regels. Verschijnt: Formuliervraag. Een vraag reist van Klant naar Formuliervraag. Een pakketje data reist van AI-segment naar Rapport. Een pakketje data reist van Formuliervraag naar Rapport. Formuliervraag wordt gelukt. Rapport wordt gelukt. AI-assistent wordt rustig. Google wordt rustig.

### 6. Mira: 14 sessies, drie cliënten

**Soort:** Voorbeeld · **duur tijdlijn:** 6800 ms · **wat verandert:** AI-assistent → Klant, Klant → Google, Klant → Direct, Klant → Formuliervraag

**Uitleg**

Mira zag in een kwartaal 14 sessies uit AI-diensten. Te weinig om iets mee te doen, dacht ze. In hetzelfde kwartaal zeiden drie nieuwe cliënten in het kennismakingsgesprek dat ze haar naam van een AI-assistent hadden: een kwart van haar nieuwe instroom. Geen van de drie zat in de 14 sessies: twee hadden haar naam gegoogeld, één had het adres gekregen van een vriendin. Het rapport zei 14. De werkelijkheid zei: dit is nu mijn tweede kanaal.

**Meetwaarden:** AI-sessies in het kwartaal = 14 · Cliënten via een AI-assistent = 3, geen in het segment

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op analytics, rapport, assistent, klant, direct, google, formulier |
| 120 | highlight | `formulier` | 260 | aan |
| 120 | travel | `assistent>klant` | 1300 | 1× response |
| 1500 | travel | `klant>google` | 1300 | 1× request |
| 2880 | travel | `klant>direct` | 1300 | 1× request |
| 4260 | travel | `klant>formulier` | 1300 | 1× request |
| 5640 | state | `google` | 0 | warn |
| 5640 | state | `direct` | 0 | warn |
| 5640 | state | `formulier` | 0 | ok |
| 5640 | state | `analytics` | 0 | warn |
| 6540 | highlight | `formulier` | 260 | uit |

**Tekstalternatief:** Mira: 14 sessies, drie cliënten. Een antwoord reist van AI-assistent naar Klant. Een vraag reist van Klant naar Google. Een vraag reist van Klant naar Direct. Een vraag reist van Klant naar Formuliervraag. Google wordt een waarschuwing. Direct wordt een waarschuwing. Formuliervraag wordt gelukt. AI-segment wordt een waarschuwing.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Waarom mag je de formulierantwoorden niet optellen bij het AI-segment?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op analytics, rapport, assistent, klant, direct, google, formulier |

**Keuze:** Segment en formulier: optellen of ernaast?

- **Ernaast: ze overlappen deels met het segment** ✓ — Optellen telt dezelfde mensen dubbel en de rest niet. Zet ze naast elkaar, en zeg 'minstens'. *(speelt 5 gebeurtenissen)*
- **Optellen: dan heb je het totale AI-effect** ✗ — Opgeteld krijg je een getal dat niets betekent. Je presenteert dan een ondergrens met dubbeltellingen als totaal. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: AI-segment, Rapport, AI-assistent, Klant, Direct, Google, Formuliervraag.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 3240 ms · **wat verandert:** AI-segment → Rapport, AI-assistent → Klant, Klant → AI-segment, Klant → Direct, Klant → Google, Google → AI-segment, Klant → Formuliervraag, Formuliervraag → Rapport

**Uitleg**

Vijf lekken: geen klik, referrer weg, verstopt in Google, variatie, geen gedeelde definitie. Elk AI-verkeerscijfer is een ondergrens. Rapporteer met 'minstens' en als trend. Formulier- en telefoonantwoorden zijn een aparte bron; zet ze ernaast, tel ze niet op. Omdat bezoek maar de helft meet, meet je in de volgende module zichtbaarheid apart.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op analytics, rapport, assistent, klant, direct, google, formulier |
| 120 | travel | `analytics>rapport` | 1300 | 1× request |
| 380 | travel | `assistent>klant` | 1300 | 1× request |
| 640 | travel | `klant>analytics` | 1300 | 1× request |
| 900 | travel | `klant>direct` | 1300 | 1× request |
| 1160 | travel | `klant>google` | 1300 | 1× request |
| 1420 | travel | `google>analytics` | 1300 | 1× request |
| 1680 | travel | `klant>formulier` | 1300 | 1× request |
| 1940 | travel | `formulier>rapport` | 1300 | 1× request |
| 2200 | state | `assistent` | 0 | idle |
| 2200 | state | `klant` | 0 | ok |
| 2200 | state | `analytics` | 0 | ok |
| 2200 | state | `formulier` | 0 | ok |
| 2200 | state | `rapport` | 0 | ok |
| 2200 | state | `google` | 0 | warn |
| 2200 | state | `direct` | 0 | warn |

**Tekstalternatief:** Samengevat. Een vraag reist van AI-segment naar Rapport. Een vraag reist van AI-assistent naar Klant. Een vraag reist van Klant naar AI-segment. Een vraag reist van Klant naar Direct. Een vraag reist van Klant naar Google. Een vraag reist van Google naar AI-segment. Een vraag reist van Klant naar Formuliervraag. Een vraag reist van Formuliervraag naar Rapport. AI-assistent wordt rustig. Klant wordt gelukt. AI-segment wordt gelukt. Formuliervraag wordt gelukt. Rapport wordt gelukt. Google wordt een waarschuwing. Direct wordt een waarschuwing.
