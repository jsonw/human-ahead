# Storyboard — Autoriteit komt van buiten

Scène `autoriteit-en-prestaties` · versie 1 · les: seo-geo-ai-search/autoriteit-en-prestaties · SEO + GEO: gevonden worden in Google én AI · module "SEO-fundamenten blijven belangrijk"

Gegenereerd uit `src/content/scenes/autoriteit-en-prestaties.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Wat autoriteit in zoeken concreet betekent: links, vermeldingen en aantoonbare expertise.
- Waarom die signalen ook meewegen bij antwoordmachines, en waar dat een hypothese blijft.
- Wat Core Web Vitals meten, en hoeveel aandacht snelheid verdient.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `links` | Website | Andere sites | vier inkomende links | (-9.7, 2.9) | — |
| `pagina` | Artikel | Jouw pagina | Studio Noord | (-5.5, -1.3) | — |
| `systeem` | Ophalen | Zoeksysteem | kiest, niet willekeurig | (-1.3, -5.5) | — |
| `vermeldingen` | Documenten | Vermeldingen | vakblad, zonder link | (2.9, -9.7) | — |
| `snelheid` | Dashboard | Core Web Vitals | LCP, INP, CLS | (7.6, -0.8) | — |
| `auteur` | Expert | Auteur | naam en functie erbij | (3.4, 3.4) | — |
| `gekocht` | Waarschuwing | Gekochte links | werken tegen je | (-0.8, 7.6) | — |

## Verbindingen

`pagina` → `systeem` · `links` → `pagina` · `gekocht` → `pagina` · `vermeldingen` → `systeem` · `auteur` → `pagina` · `snelheid` → `pagina`

## Stappen

### 1. Twee pagina's, even goed. Welke wordt gekozen?

**Soort:** Probleem · **duur tijdlijn:** 2378 ms · **wat verandert:** Jouw pagina, Zoeksysteem, Jouw pagina → Zoeksysteem

**Uitleg**

Twee pagina's beantwoorden dezelfde vraag even goed. Daar komt autoriteit in beeld: de redenen die een systeem heeft om de ene bron meer te vertrouwen dan de andere. Dat was al zo bij Google en het is logischerwijs ook zo bij systemen die uit meerdere bronnen één antwoord bouwen. Ze moeten kiezen, en ze kiezen niet willekeurig.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `pagina` | 560 | van below |
| 90 | enter | `systeem` | 560 | van below |
| 0 | focus | `camera` | 900 | op pagina, systeem |
| 398 | draw | `pagina>systeem` | 600 |  |
| 998 | travel | `pagina>systeem` | 1300 | 1× data |
| 2378 | state | `systeem` | 0 | busy |

**Tekstalternatief:** Twee pagina's, even goed. Welke wordt gekozen?. Verschijnt: Jouw pagina, Zoeksysteem. Een pakketje data reist van Jouw pagina naar Zoeksysteem. Zoeksysteem wordt bezig.

### 2. Links: een stem, niet alle stemmen gelijk

**Soort:** Idee · **duur tijdlijn:** 1838 ms · **wat verandert:** Andere sites, Gekochte links, Andere sites → Jouw pagina, Gekochte links → Jouw pagina

**Uitleg**

Autoriteit is geen score die je kunt opzoeken. Het is een verzameling signalen van buiten je eigen site. Een verwijzing van een andere site is nog steeds een stem. Een link van een brancheorganisatie, een gemeente, een vakblad of een leverancier zegt meer dan honderd links uit een gekochte directory.

> **Wat je niet koopt.** Linkpakketten, "autoriteitsboost" en gastblogs op sites die alleen bestaan om links te verkopen. Autoriteit die werkt, komt uit dingen die je ook zonder zoekmachines zou willen: vakpublicaties, samenwerkingen, pers, tevreden klanten die het opschrijven.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `links` | 560 | van below |
| 90 | enter | `gekocht` | 560 | van below |
| 0 | focus | `camera` | 900 | op pagina, systeem, links, gekocht |
| 398 | draw | `links>pagina` | 600 |  |
| 1118 | draw | `gekocht>pagina` | 600 |  |
| 1838 | state | `links` | 0 | ok |
| 1838 | state | `gekocht` | 0 | error |
| 1838 | state | `systeem` | 0 | idle |

**Tekstalternatief:** Links: een stem, niet alle stemmen gelijk. Verschijnt: Andere sites, Gekochte links. Andere sites leidt naar Jouw pagina. Gekochte links leidt naar Jouw pagina. Andere sites wordt gelukt. Gekochte links wordt een fout. Zoeksysteem wordt rustig.

### 3. Vermeldingen en aantoonbare expertise

**Soort:** Techniek · **duur tijdlijn:** 3098 ms · **wat verandert:** Vermeldingen, Auteur, Vermeldingen → Zoeksysteem, Auteur · Jouw pagina

**Uitleg**

Vermeldingen: je bedrijfsnaam in een krantenartikel, een review, een KvK-vermelding of een ledenlijst, ook zonder link. Voor systemen die entiteiten herkennen, bevestigt elke consistente vermelding dat jij bestaat, wat je doet en waar.
Aantoonbare expertise: Google beschrijft in zijn richtlijnen voor beoordelaars E-E-A-T (ervaring, expertise, autoriteit en betrouwbaarheid). Geen rankingfactor die je aanzet, maar wat beoordelaars moeten herkennen: een herkenbare auteur met een echte achtergrond, eigen ervaring, bronnen bij beweringen, kloppende bedrijfsinformatie.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `vermeldingen` | 560 | van below |
| 90 | enter | `auteur` | 560 | van below |
| 0 | focus | `camera` | 900 | op pagina, systeem, links, gekocht, vermeldingen, auteur |
| 398 | draw | `vermeldingen>systeem` | 600 |  |
| 998 | travel | `vermeldingen>systeem` | 1300 | 1× data |
| 2378 | draw | `auteur>pagina` | 600 |  |
| 3098 | state | `vermeldingen` | 0 | ok |
| 3098 | state | `auteur` | 0 | ok |
| 3098 | state | `gekocht` | 0 | waiting |

**Tekstalternatief:** Vermeldingen en aantoonbare expertise. Verschijnt: Vermeldingen, Auteur. Een pakketje data reist van Vermeldingen naar Zoeksysteem. Auteur hoort bij Jouw pagina. Vermeldingen wordt gelukt. Auteur wordt gelukt.

### 4. Bekend, plausibel, hypothese

**Soort:** Techniek · **duur tijdlijn:** 3000 ms · **wat verandert:** Andere sites → Jouw pagina, Jouw pagina → Zoeksysteem, Vermeldingen → Zoeksysteem

**Uitleg**

Bekend: Google AI Overviews bouwen op de Google-index en de bijbehorende kwaliteitssignalen. Plausibel: systemen die bronnen ophalen, geven vaker de voorkeur aan bronnen die elders vaak genoemd en gelinkt worden, omdat die signalen al in de onderliggende webindex zitten.
Hypothese: dat vermeldingen zonder link een eigen gewicht hebben in de bronkeuze van LLM-assistenten. Niemand buiten de makers kan het aantonen. Je werkt eraan omdat het ook voor klassieke vindbaarheid en voor klanten goed is.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op pagina, systeem, links, gekocht, vermeldingen, auteur |
| 240 | travel | `pagina>systeem` | 1300 | 1× data |
| 1620 | travel | `vermeldingen>systeem` | 1300 | 1× data |
| 3000 | state | `pagina` | 0 | ok |
| 3000 | state | `systeem` | 0 | ok |
| 3000 | state | `vermeldingen` | 0 | warn |

**Tekstalternatief:** Bekend, plausibel, hypothese. Andere sites leidt naar Jouw pagina. Een pakketje data reist van Jouw pagina naar Zoeksysteem. Een pakketje data reist van Vermeldingen naar Zoeksysteem. Jouw pagina wordt gelukt. Zoeksysteem wordt gelukt. Vermeldingen wordt een waarschuwing.

### 5. Core Web Vitals: een drempel

**Soort:** Techniek · **duur tijdlijn:** 1028 ms · **wat verandert:** Core Web Vitals, Core Web Vitals · Jouw pagina

**Uitleg**

Google meet bij echte bezoekers drie dingen per pagina, voor het trage kwart: LCP (grootste element geladen, binnen 2,5 seconden), INP (reactie op klikken of typen, binnen 200 milliseconden) en CLS (verspringen tijdens laden, lager dan 0,1).
Snelheid is een bevestigde rankingfactor, maar een bescheiden: een trage pagina met het beste antwoord wint nog steeds van een snelle pagina zonder antwoord. Een trage server wordt wel minder vaak en minder diep gecrawld.

**Meetwaarden:** LCP = binnen 2,5 s · INP = binnen 200 ms · CLS = lager dan 0,1

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `snelheid` | 560 | van below |
| 0 | focus | `camera` | 900 | op snelheid, pagina, systeem |
| 308 | draw | `snelheid>pagina` | 600 |  |
| 1028 | state | `snelheid` | 0 | ok |

**Tekstalternatief:** Core Web Vitals: een drempel. Verschijnt: Core Web Vitals. Core Web Vitals hoort bij Jouw pagina. Core Web Vitals wordt gelukt.

### 6. Studio Noord: drie kleine dingen

**Soort:** Voorbeeld · **duur tijdlijn:** 4280 ms · **wat verandert:** Andere sites → Jouw pagina, Vermeldingen → Zoeksysteem, Auteur · Jouw pagina, Jouw pagina → Zoeksysteem

**Uitleg**

Studio Noord had vier inkomende links en bleek in drie artikelen van een vakblad te zijn genoemd, telkens zonder link, en één keer onder een oude bedrijfsnaam.
Sam vroeg het vakblad de oude naam te corrigeren (één mail), schreef een gastbijdrage voor de nieuwsbrief van de ondernemersvereniging met zijn naam en functie erbij, en zette bij artikelen een korte auteursvermelding met een link naar een pagina over wie Studio Noord is. Geen van de drie is spectaculair. Samen maken ze de studio beter herkenbaar als een echte, consistente, deskundige bron.

**Meetwaarden:** Inkomende links = 4 · Vermeldingen in vakblad = 3, één onder oude naam

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op pagina, systeem, links, gekocht, vermeldingen, auteur, snelheid |
| 120 | highlight | `vermeldingen` | 260 | aan |
| 240 | travel | `vermeldingen>systeem` | 1300 | 1× data |
| 1740 | travel | `pagina>systeem` | 1300 | 1× data |
| 3120 | state | `links` | 0 | ok |
| 3120 | state | `vermeldingen` | 0 | ok |
| 3120 | state | `auteur` | 0 | ok |
| 3120 | state | `pagina` | 0 | ok |
| 4020 | highlight | `vermeldingen` | 260 | uit |

**Tekstalternatief:** Studio Noord: drie kleine dingen. Andere sites leidt naar Jouw pagina. Een pakketje data reist van Vermeldingen naar Zoeksysteem. Auteur hoort bij Jouw pagina. Een pakketje data reist van Jouw pagina naar Zoeksysteem. Andere sites wordt gelukt. Vermeldingen wordt gelukt. Auteur wordt gelukt. Jouw pagina wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je Core Web Vitals zijn groen. Wat doe je met de tijd die je aan snelheid had willen besteden?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op pagina, systeem, links, gekocht, vermeldingen, auteur, snelheid |

**Keuze:** Groen. En nu?

- **Besteden aan inhoud** ✓ — Groen is een drempel, geen wedstrijd. Een snelle pagina zonder antwoord wint niets. *(speelt 5 gebeurtenissen)*
- **Nog sneller maken, want snelheid is een rankingfactor** ✗ — Snelheid is een bescheiden rankingfactor. Een lege snelle pagina scoort perfect en zegt niets zinnigs. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Jouw pagina, Zoeksysteem, Andere sites, Gekochte links, Vermeldingen, Auteur, Core Web Vitals.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 1680 ms · **wat verandert:** Jouw pagina → Zoeksysteem, Andere sites → Jouw pagina, Vermeldingen → Zoeksysteem, Auteur · Jouw pagina, Core Web Vitals · Jouw pagina

**Uitleg**

Autoriteit komt van buiten: links, vermeldingen en aantoonbare expertise. Voor AI Overviews tellen Googles signalen direct; voor andere systemen is het plausibel, deels hypothese. Gekochte autoriteit werkt tegen je. Core Web Vitals zijn een drempel: haal groen, en besteed de rest van je tijd aan inhoud.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op pagina, systeem, links, gekocht, vermeldingen, auteur, snelheid |
| 120 | travel | `pagina>systeem` | 1300 | 1× request |
| 380 | travel | `vermeldingen>systeem` | 1300 | 1× request |
| 640 | state | `links` | 0 | ok |
| 640 | state | `pagina` | 0 | ok |
| 640 | state | `systeem` | 0 | ok |
| 640 | state | `vermeldingen` | 0 | ok |
| 640 | state | `snelheid` | 0 | ok |
| 640 | state | `auteur` | 0 | ok |
| 640 | state | `gekocht` | 0 | waiting |

**Tekstalternatief:** Samengevat. Een vraag reist van Jouw pagina naar Zoeksysteem. Andere sites leidt naar Jouw pagina. Een vraag reist van Vermeldingen naar Zoeksysteem. Auteur hoort bij Jouw pagina. Core Web Vitals hoort bij Jouw pagina. Andere sites wordt gelukt. Jouw pagina wordt gelukt. Zoeksysteem wordt gelukt. Vermeldingen wordt gelukt. Core Web Vitals wordt gelukt. Auteur wordt gelukt.
