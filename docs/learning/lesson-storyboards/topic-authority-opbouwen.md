# Storyboard — Eén kernpagina, een handvol deelvragen

Scène `topic-authority-opbouwen` · versie 1 · les: seo-geo-ai-search/topic-authority-opbouwen · SEO + GEO: gevonden worden in Google én AI · module "GEO: Generative Engine Optimization"

Gegenereerd uit `src/content/scenes/topic-authority-opbouwen.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Wat topic authority is en waarom het iets anders is dan veel content hebben.
- Hoe je een onderwerpcluster opbouwt: één kernpagina, een handvol deelvragen, en de links ertussen.
- Hoe je kiest welk onderwerp je als eerste claimt, en welke je bewust laat liggen.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `kern` | Artikel | Kernpagina | hoofdvraag, met oordeel | (0, 0) | — |
| `isolatie` | Document | Isolatie | wat is minimaal nodig? | (-5, 0) | — |
| `hybride` | Document | Hybride? | of volledig elektrisch? | (0, -5) | — |
| `kosten` | Document | Kosten | met en zonder subsidie | (5, 0) | — |
| `geluid` | Document | Geluid | van de buitenunit | (0, 5) | — |
| `systeem` | AI-assistent | Antwoordmachine | splitst in deelvragen | (6.5, -6.5) | — |
| `blog` | Documenten | Losse artikelen | breed, zonder samenhang | (-6.5, 6.5) | — |

## Verbindingen

`kern` → `systeem` · `kern` → `isolatie` · `kern` → `hybride` · `kern` → `kosten` · `kern` → `geluid` · `hybride` → `systeem` · `kosten` → `systeem` · `isolatie` → `hybride` · `hybride` → `kosten` · `blog` → `kern`

## Stappen

### 1. Eén pagina, of zes kanten?

**Soort:** Probleem · **duur tijdlijn:** 2468 ms · **wat verandert:** Kernpagina, Antwoordmachine, Losse artikelen, Kernpagina → Antwoordmachine

**Uitleg**

Een systeem dat een vraag over warmtepompen in oudere woningen moet beantwoorden, kiest tussen een site met daar één pagina over en een site die het onderwerp van zes kanten belicht: rendement, isolatie-eisen, kosten, subsidie, geluid, voorbeelden. De tweede site heeft niet per se betere tekst, wel meer bewijs dat hij het onderwerp beheerst. Het is een oproep om samenhangender te schrijven, over minder.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `kern` | 560 | van below |
| 90 | enter | `systeem` | 560 | van below |
| 180 | enter | `blog` | 560 | van below |
| 0 | focus | `camera` | 900 | op kern, systeem, blog |
| 488 | draw | `kern>systeem` | 600 |  |
| 1088 | travel | `kern>systeem` | 1300 | 1× data |
| 2468 | state | `systeem` | 0 | busy |
| 2468 | state | `blog` | 0 | warn |

**Tekstalternatief:** Eén pagina, of zes kanten?. Verschijnt: Kernpagina, Antwoordmachine, Losse artikelen. Een pakketje data reist van Kernpagina naar Antwoordmachine. Antwoordmachine wordt bezig. Losse artikelen wordt een waarschuwing.

### 2. Topic authority: een cluster

**Soort:** Idee · **duur tijdlijn:** 3178 ms · **wat verandert:** Isolatie, Hybride?, Kosten, Geluid, Kernpagina · Isolatie, Kernpagina · Hybride?, Kernpagina · Kosten, Kernpagina · Geluid

**Uitleg**

Topic authority is de mate waarin een site een afgebakend onderwerp volledig en samenhangend behandelt. De bouwsteen is een cluster: één kernpagina die de hoofdvraag beantwoordt, met daaromheen een handvol pagina's die elk één deelvraag beantwoorden. Alle deelpagina's linken naar de kernpagina; de kernpagina linkt naar alle deelpagina's.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `isolatie` | 560 | van below |
| 90 | enter | `hybride` | 560 | van below |
| 180 | enter | `kosten` | 560 | van below |
| 270 | enter | `geluid` | 560 | van below |
| 0 | focus | `camera` | 900 | op kern, systeem, blog, isolatie, hybride, kosten, geluid |
| 578 | draw | `kern>isolatie` | 530 |  |
| 1228 | draw | `kern>hybride` | 530 |  |
| 1878 | draw | `kern>kosten` | 530 |  |
| 2528 | draw | `kern>geluid` | 530 |  |
| 3178 | state | `kern` | 0 | ok |
| 3178 | state | `systeem` | 0 | idle |
| 3178 | state | `blog` | 0 | waiting |

**Tekstalternatief:** Topic authority: een cluster. Verschijnt: Isolatie, Hybride?, Kosten, Geluid. Kernpagina hoort bij Isolatie. Kernpagina hoort bij Hybride?. Kernpagina hoort bij Kosten. Kernpagina hoort bij Geluid. Kernpagina wordt gelukt. Antwoordmachine wordt rustig.

### 3. Waarom het werkt, voor drie lezers

**Soort:** Techniek · **duur tijdlijn:** 4072 ms · **wat verandert:** Hybride? → Antwoordmachine, Kosten → Antwoordmachine

**Uitleg**

Mensen vinden de deelvraag die ze hebben, en zien dat de rest er ook is. Zoekmachines zien aan de interne links dat de site het onderwerp serieus neemt. AI Overviews splitsen vragen op in deelvragen; een cluster heeft voor elke deelvraag een antwoord klaar.
Antwoordmachines vinden bij een specifieke vraag een specifieke pagina, en bij het controleren van de bron een site die er meer over weet. Dat laatste is plausibel een signaal, geen bewezen factor.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op kern, hybride, kosten, systeem |
| 120 | draw | `hybride>systeem` | 596 |  |
| 716 | travel | `hybride>systeem` | 1300 | 1× data |
| 2096 | draw | `kosten>systeem` | 596 |  |
| 2692 | travel | `kosten>systeem` | 1300 | 1× data |
| 4072 | state | `hybride` | 0 | ok |
| 4072 | state | `kosten` | 0 | ok |
| 4072 | state | `systeem` | 0 | ok |

**Tekstalternatief:** Waarom het werkt, voor drie lezers. Een pakketje data reist van Hybride? naar Antwoordmachine. Een pakketje data reist van Kosten naar Antwoordmachine. Hybride? wordt gelukt. Kosten wordt gelukt. Antwoordmachine wordt gelukt.

### 4. Kies, verzamel, controleer

**Soort:** Techniek · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

Kies één onderwerp: het onderwerp dat commercieel het meest telt en waar je echt iets over weet. Van Dijk kiest warmtepompen in oudere woningen, niet "duurzame installaties". Verzamel vijf tot acht echte deelvragen uit je inbox, offertegesprekken en telefoon.
Controleer wat je al hebt: pagina's die een deelvraag half beantwoorden, worden deelpagina's na herschrijven. Twee pagina's over dezelfde deelvraag voeg je samen.

> **Welk onderwerp eerst.** Veel kennis en veel commerciële waarde: je eerste cluster. Veel commerciële waarde, weinig kennis: later, of met een partner. Veel kennis, weinig commerciële waarde: hooguit één pagina. Geen van beide: laten liggen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op kern, systeem, blog, isolatie, hybride, kosten, geluid |
| 120 | highlight | `kern` | 260 | aan |
| 120 | state | `isolatie` | 0 | ok |
| 120 | state | `geluid` | 0 | ok |
| 1020 | highlight | `kern` | 260 | uit |

**Tekstalternatief:** Kies, verzamel, controleer. Isolatie wordt gelukt. Geluid wordt gelukt.

### 5. Kernpagina, links, en dan stoppen

**Soort:** Techniek · **duur tijdlijn:** 1560 ms · **wat verandert:** Isolatie → Hybride?, Hybride? → Kosten

**Uitleg**

De kernpagina beantwoordt de hoofdvraag direct en vat elke deelvraag in twee of drie zinnen samen, met een link. Hij is geen inhoudsopgave; hij geeft een oordeel. Elke deelpagina linkt in de eerste alinea naar de kernpagina, met beschrijvende tekst. Deelpagina's linken naar elkaar waar een lezer logisch verder wil.
Als de vijf tot acht deelvragen beantwoord zijn, is het cluster klaar. Nieuwe pagina's komen er alleen bij als klanten een nieuwe vraag gaan stellen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op kern, isolatie, hybride, kosten, geluid |
| 120 | draw | `isolatie>hybride` | 600 |  |
| 840 | draw | `hybride>kosten` | 600 |  |
| 1560 | state | `kern` | 0 | ok |
| 1560 | state | `isolatie` | 0 | ok |
| 1560 | state | `hybride` | 0 | ok |
| 1560 | state | `kosten` | 0 | ok |
| 1560 | state | `geluid` | 0 | ok |

**Tekstalternatief:** Kernpagina, links, en dan stoppen. Isolatie leidt naar Hybride?. Hybride? leidt naar Kosten. Kernpagina wordt gelukt. Isolatie wordt gelukt. Hybride? wordt gelukt. Kosten wordt gelukt. Geluid wordt gelukt.

### 6. Mira: van 48 losse artikelen naar één cluster

**Soort:** Voorbeeld · **duur tijdlijn:** 2000 ms · **wat verandert:** Losse artikelen → Kernpagina

**Uitleg**

Mira's blog telde na drie jaar 48 artikelen over twintig onderwerpen. Geen enkel onderwerp had meer dan twee artikelen. Niets linkte naar iets anders. Ze koos één onderwerp: de overgang van vakspecialist naar eerste leidinggevende rol.
Uit de 48 pasten er negen bij dat onderwerp. Zes herschreef ze tot deelpagina's, met één nieuwe kernpagina bovenop. De overige 39 liet ze staan zonder ze te promoten; drie met veel bezoek kregen een link naar de kernpagina. Haar site is nu smaller, maar ergens goed in.

**Meetwaarden:** Artikelen vooraf = 48 · Deelpagina's in het cluster = 6

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op kern, systeem, blog, isolatie, hybride, kosten, geluid |
| 120 | highlight | `kern` | 260 | aan |
| 120 | draw | `blog>kern` | 600 |  |
| 840 | state | `blog` | 0 | warn |
| 840 | state | `kern` | 0 | ok |
| 1740 | highlight | `kern` | 260 | uit |

**Tekstalternatief:** Mira: van 48 losse artikelen naar één cluster. Losse artikelen leidt naar Kernpagina. Losse artikelen wordt een waarschuwing. Kernpagina wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je hebt veel kennis over een onderwerp dat nauwelijks klanten oplevert. Bouw je er een cluster over?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op kern, systeem, blog, isolatie, hybride, kosten, geluid |

**Keuze:** Veel kennis, weinig commerciële waarde. Cluster of niet?

- **Nee: hooguit één goede pagina** ✓ — Een cluster kost onderhoud en hoort bij een onderwerp dat zowel kennis als commerciële waarde heeft. *(speelt 4 gebeurtenissen)*
- **Ja: hoe meer pagina's, hoe meer topic authority** ✗ — Topic authority is diepte en samenhang op één onderwerp, geen groot aantal pagina's. Breedte zonder diepte leert systemen dat je over alles een beetje schrijft. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Kernpagina, Antwoordmachine, Losse artikelen, Isolatie, Hybride?, Kosten, Geluid.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 1940 ms · **wat verandert:** Kernpagina → Antwoordmachine, Kernpagina · Isolatie, Kernpagina · Hybride?, Kernpagina · Kosten, Kernpagina · Geluid, Hybride? → Antwoordmachine, Kosten → Antwoordmachine, Isolatie → Hybride?, Hybride? → Kosten

**Uitleg**

Topic authority is aantoonbare diepte op één onderwerp, niet een groot aantal pagina's. Bouwsteen: een cluster met één kernpagina, vijf tot acht deelpagina's en links in beide richtingen. Deelvragen komen uit echte klantgesprekken; het cluster is klaar als die beantwoord zijn. Kies het onderwerp waar kennis en commerciële waarde samenkomen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op kern, systeem, blog, isolatie, hybride, kosten, geluid |
| 120 | travel | `kern>systeem` | 1300 | 1× request |
| 380 | travel | `hybride>systeem` | 1300 | 1× request |
| 640 | travel | `kosten>systeem` | 1300 | 1× request |
| 900 | state | `kern` | 0 | ok |
| 900 | state | `isolatie` | 0 | ok |
| 900 | state | `hybride` | 0 | ok |
| 900 | state | `kosten` | 0 | ok |
| 900 | state | `geluid` | 0 | ok |
| 900 | state | `systeem` | 0 | ok |
| 900 | state | `blog` | 0 | waiting |

**Tekstalternatief:** Samengevat. Een vraag reist van Kernpagina naar Antwoordmachine. Kernpagina hoort bij Isolatie. Kernpagina hoort bij Hybride?. Kernpagina hoort bij Kosten. Kernpagina hoort bij Geluid. Een vraag reist van Hybride? naar Antwoordmachine. Een vraag reist van Kosten naar Antwoordmachine. Isolatie leidt naar Hybride?. Hybride? leidt naar Kosten. Kernpagina wordt gelukt. Isolatie wordt gelukt. Hybride? wordt gelukt. Kosten wordt gelukt. Geluid wordt gelukt. Antwoordmachine wordt gelukt.
