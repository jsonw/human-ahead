# Storyboard — Bezwaren en bewijs

Scène `bezwaren-en-bewijs` · versie 1 · les: ai-marketing/bezwaren-en-bewijs · AI Marketing · module "Positionering en boodschap"

Gegenereerd uit `src/content/scenes/bezwaren-en-bewijs.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Waarom bezwaren het deel van je boodschap zijn dat je het liefst overslaat, en waarom dat precies verkeerd is.
- Hoe je AI je klant laat spelen om alle bezwaren te verzamelen, en hoe je die lijst corrigeert met je onderzoek.
- Hoe je per bezwaar het bewijs vindt, of eerlijk concludeert dat je het niet hebt.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `klant` | Klant | Klant | zegt nee zonder het hardop te zeggen | (-8.96, 8.96) | — |
| `bezwaren` | Rangschikking | Bezwaren | risico bovenaan, niet prijs | (-2.88, 2.88) | — |
| `ai` | AI-assistent | AI als klant | vijftien bezwaren | (-11.52, -3.2) | — |
| `onderzoek` | Documenten | Je onderzoek | pijnpunten, zoekvragen, afhakers | (-5.44, -9.28) | — |
| `bewijs` | Document | Bewijs | berekening per woning, garantie | (3.2, -3.2) | — |
| `geen` | Waarschuwing | Geen bewijs | 'geen lawaai voor de buren' | (10.88, 10.24) | — |
| `pagina` | Website | Landingspagina | huiseigenaar met naam en bouwjaar | (9.28, -9.28) | — |

## Verbindingen

`klant` → `bezwaren` · `ai` → `bezwaren` · `onderzoek` → `bezwaren` · `bezwaren` → `bewijs` · `bezwaren` → `geen` · `bewijs` → `pagina`

## Stappen

### 1. Redenen om nee te zeggen

**Soort:** Probleem · **duur tijdlijn:** 900 ms · **wat verandert:** Klant, Landingspagina

**Uitleg**

Een boodschaphiërarchie zegt waarom iemand ja moet zeggen. Een klant heeft ondertussen vijf redenen om nee te zeggen, en die zegt hij niet hardop. Hij sluit de pagina, reageert niet op de offerte, kiest de concurrent. Een campagne die de bezwaren negeert, verliest precies die groep.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `klant` | 560 | van below |
| 90 | enter | `pagina` | 560 | van below |
| 0 | focus | `camera` | 900 | op klant, pagina |
| 398 | state | `klant` | 0 | warn |

**Tekstalternatief:** Redenen om nee te zeggen. Verschijnt: Klant, Landingspagina. Klant wordt een waarschuwing.

### 2. Vijf soorten, elk een ander bewijs

**Soort:** Idee · **duur tijdlijn:** 2175 ms · **wat verandert:** Bezwaren, Klant · Bezwaren

**Uitleg**

Prijs ('ik zie niet wat ik ervoor terugkrijg'), risico ('wat als het misgaat?'), timing ('nu even niet'), geloofwaardigheid ('waarom jij?') en zelftwijfel ('is dit wel voor mij?'). Die laatste wordt het vaakst gemist, omdat klanten hem niet uitspreken.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `bezwaren` | 560 | van below |
| 0 | focus | `camera` | 900 | op klant, pagina, bezwaren |
| 308 | highlight | `bezwaren` | 260 | aan |
| 308 | draw | `klant>bezwaren` | 587 |  |
| 1915 | highlight | `bezwaren` | 260 | uit |

**Tekstalternatief:** Vijf soorten, elk een ander bewijs. Verschijnt: Bezwaren. Klant hoort bij Bezwaren.

### 3. AI speelt de klant

**Soort:** Techniek · **duur tijdlijn:** 2288 ms · **wat verandert:** AI als klant, AI als klant → Bezwaren

**Uitleg**

Geef het model je doelgroepomschrijving, je hoofdbelofte en je drie onderbouwingen. Vraag het die klant te spelen en, zonder beleefdheid, alle redenen te geven om niet te kopen. Laat de lijst daarna sorteren op de vijf soorten.

> **Een goed startpunt, een slecht eindpunt.** Het model speelt de gemiddelde klant; jouw klant heeft bezwaren die alleen uit je eigen onderzoek komen. Gebruik het model om niets te vergeten, je pijnpunten en afhakers om te weten wat er echt toe doet.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `ai` | 560 | van below |
| 0 | focus | `camera` | 900 | op klant, pagina, bezwaren, ai |
| 308 | draw | `ai>bezwaren` | 600 |  |
| 908 | travel | `ai>bezwaren` | 1300 | 1× response |
| 2288 | state | `ai` | 0 | ok |
| 2288 | state | `bezwaren` | 0 | warn |

**Tekstalternatief:** AI speelt de klant. Verschijnt: AI als klant. Een antwoord reist van AI als klant naar Bezwaren. AI als klant wordt gelukt. Bezwaren wordt een waarschuwing.

### 4. Je onderzoek sorteert

**Soort:** Techniek · **duur tijdlijn:** 2288 ms · **wat verandert:** Je onderzoek, Je onderzoek → Bezwaren

**Uitleg**

Leg je onderzoek naast de lijst. Welke bezwaren komen in je pijnpunten voor? Welke noemden de afhakers? Die zet je bovenaan. Bezwaren die alleen het model noemde en die in geen enkele klantuiting voorkomen, zet je onderaan of schrap je.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `onderzoek` | 560 | van below |
| 0 | focus | `camera` | 900 | op klant, pagina, bezwaren, ai, onderzoek |
| 308 | draw | `onderzoek>bezwaren` | 600 |  |
| 908 | travel | `onderzoek>bezwaren` | 1300 | 1× data |
| 2288 | state | `bezwaren` | 0 | ok |
| 2288 | state | `ai` | 0 | idle |

**Tekstalternatief:** Je onderzoek sorteert. Verschijnt: Je onderzoek. Een pakketje data reist van Je onderzoek naar Bezwaren. Bezwaren wordt gelukt. AI als klant wordt rustig.

### 5. Per bezwaar: bewijs dat de klant kan controleren

**Soort:** Techniek · **duur tijdlijn:** 1825 ms · **wat verandert:** Bewijs, Geen bewijs, Bezwaren · Bewijs, Bezwaren · Geen bewijs

**Uitleg**

Een tabel met drie kolommen: bezwaar, antwoord in één zin, bewijs dat de klant kan controleren. Lege bewijscel betekent: dit bezwaar kun je nu niet wegnemen. Dat is een conclusie. Soms de belangrijkste van je marketingplan, want het zegt wat je eerst moet regelen.

> **Controleerbaar wint van beloofd.** 'Bij ons geen verrassingen achteraf' zegt iedereen. 'De offerte is de eindprijs. Staat in artikel 4 van onze voorwaarden.' is hetzelfde bezwaar, met iets dat de klant kan controleren.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `bewijs` | 560 | van below |
| 90 | enter | `geen` | 560 | van below |
| 0 | focus | `camera` | 900 | op klant, pagina, bezwaren, ai, onderzoek, bewijs, geen |
| 398 | draw | `bezwaren>bewijs` | 587 |  |
| 1105 | draw | `bezwaren>geen` | 600 |  |
| 1825 | state | `bewijs` | 0 | ok |
| 1825 | state | `geen` | 0 | warn |

**Tekstalternatief:** Per bezwaar: bewijs dat de klant kan controleren. Verschijnt: Bewijs, Geen bewijs. Bezwaren hoort bij Bewijs. Bezwaren hoort bij Geen bewijs. Bewijs wordt gelukt. Geen bewijs wordt een waarschuwing.

### 6. Van Dijk: risico, niet prijs

**Soort:** Voorbeeld · **duur tijdlijn:** 3247 ms · **wat verandert:** Bewijs → Landingspagina

**Uitleg**

Vijftien bezwaren van het model; zes kwamen ook in de zoekvragen en reviews voor. Nummer één was risico: 'en als het in de winter niet warm genoeg wordt?' Bewijs dat ontbrak: een klant die het met naam wilde zeggen. Ze belden drie klanten uit de vorige winter; twee zeiden ja. Het lawaaibezwaar staat als eerlijk antwoord op de pagina.

**Meetwaarden:** Bezwaren van het model = 15 · Ook in zoekvragen en reviews = 6

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op klant, pagina, bezwaren, ai, onderzoek, bewijs, geen |
| 120 | highlight | `pagina` | 260 | aan |
| 120 | draw | `bewijs>pagina` | 587 |  |
| 707 | travel | `bewijs>pagina` | 1300 | 1× data |
| 2087 | state | `pagina` | 0 | ok |
| 2087 | state | `klant` | 0 | ok |
| 2087 | state | `geen` | 0 | warn |
| 2987 | highlight | `pagina` | 260 | uit |

**Tekstalternatief:** Van Dijk: risico, niet prijs. Een pakketje data reist van Bewijs naar Landingspagina. Landingspagina wordt gelukt. Klant wordt gelukt. Geen bewijs wordt een waarschuwing.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je hebt een bezwaar waar je geen bewijs voor hebt. Wat doe je?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op klant, pagina, bezwaren, ai, onderzoek, bewijs, geen |

**Keuze:** Een lege bewijscel

- **Het bewijs eerst maken, of het bezwaar eerlijk benoemen** ✓ — Klant bellen, cijfer tellen, garantie op papier. Lukt dat niet snel, dan benoem je het bezwaar zonder het weg te praten. *(speelt 4 gebeurtenissen)*
- **Weglaten: wat je niet noemt, speelt niet** ✗ — Een bezwaar verdwijnt niet als je het negeert; het verdwijnt als je het benoemt en beantwoordt met iets dat de klant kan controleren. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Klant, Landingspagina, Bezwaren, AI als klant, Je onderzoek, Bewijs, Geen bewijs.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 1940 ms · **wat verandert:** Klant · Bezwaren, AI als klant → Bezwaren, Je onderzoek → Bezwaren, Bezwaren · Bewijs, Bezwaren · Geen bewijs, Bewijs → Landingspagina

**Uitleg**

Bezwaren zijn de redenen om nee te zeggen die klanten niet uitspreken; de afhakers hadden ze allemaal. Vijf soorten: prijs, risico, timing, geloofwaardigheid, zelftwijfel. Elk vraagt een ander bewijs. AI verzamelt; je onderzoek sorteert. Geen bewijs is een conclusie: maak het vóór de campagne, of benoem het eerlijk.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op klant, pagina, bezwaren, ai, onderzoek, bewijs, geen |
| 120 | travel | `ai>bezwaren` | 1300 | 1× request |
| 380 | travel | `onderzoek>bezwaren` | 1300 | 1× request |
| 640 | travel | `bewijs>pagina` | 1300 | 1× request |
| 900 | state | `bezwaren` | 0 | ok |
| 900 | state | `bewijs` | 0 | ok |
| 900 | state | `pagina` | 0 | ok |
| 900 | state | `klant` | 0 | ok |

**Tekstalternatief:** Samengevat. Klant hoort bij Bezwaren. Een vraag reist van AI als klant naar Bezwaren. Een vraag reist van Je onderzoek naar Bezwaren. Bezwaren hoort bij Bewijs. Bezwaren hoort bij Geen bewijs. Een vraag reist van Bewijs naar Landingspagina. Bezwaren wordt gelukt. Bewijs wordt gelukt. Landingspagina wordt gelukt. Klant wordt gelukt.
