# Storyboard — Varianten zonder verwatering

Scène `varianten-maken-zonder-te-verwateren` · versie 1 · les: ai-marketing/varianten-maken-zonder-te-verwateren · AI Marketing · module "Campagneontwikkeling"

Gegenereerd uit `src/content/scenes/varianten-maken-zonder-te-verwateren.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Een variant verschilt op één as en is verder gelijk.
- Kiezen met een criterium dat je vooraf opschrijft: klanttaal, controleerbaar, rol.
- Nummer twee bewaren als testvariant.
- Alle winnaars achter elkaar lezen; verwatering ontstaat in kleine redelijke stappen.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `vast` | Grens | Wat vast blijft | hoofdbelofte, idee, stem | (-9.32, 2.44) | — |
| `ai` | AI-assistent | Assistent | drie varianten op één as | (-5.4, -1.48) | — |
| `a` | Antwoord | Variant A | 'Je hoeft niet vast te zitten om te beginnen.' | (-1.48, -5.4) | — |
| `b` | Antwoord | Variant B | 'Zes gesprekken, geen traject van een jaar.' | (2.44, -9.32) | — |
| `c` | Antwoord | Variant C | 'Voor leidinggevenden in hun eerste half jaar.' | (7.36, -0.48) | — |
| `criterium` | Test | Criterium | klanttaal, controleerbaar, rol | (3.44, 3.44) | — |
| `keuzeblad` | Document | Keuzeblad | A gekozen, B bewaard | (-0.48, 7.36) | — |

## Verbindingen

`vast` → `ai` · `ai` → `a` · `ai` → `b` · `ai` → `c` · `a` → `criterium` · `b` → `criterium` · `c` → `criterium` · `criterium` → `keuzeblad` · `vast` → `keuzeblad`

## Stappen

### 1. Drie keer zoveel keus

**Soort:** Probleem · **duur tijdlijn:** 900 ms · **wat verandert:** Assistent, Variant A, Variant B, Variant C

**Uitleg**

Met een goede briefing zijn drie varianten drie keer zoveel keus, en daar gaat het mis: je kiest op gevoel, de variant met het beste ritme wint, en na drie rondes kiezen is de boodschap langzaam weggedreven van het idee.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `ai` | 560 | van below |
| 90 | enter | `a` | 560 | van below |
| 180 | enter | `b` | 560 | van below |
| 270 | enter | `c` | 560 | van below |
| 0 | focus | `camera` | 900 | op ai, a, b, c |

**Tekstalternatief:** Drie keer zoveel keus. Verschijnt: Assistent, Variant A, Variant B, Variant C.

### 2. Stap 1: kies per kanaal één as

**Soort:** Techniek · **duur tijdlijn:** 2116 ms · **wat verandert:** Wat vast blijft, Wat vast blijft · Assistent

**Uitleg**

Welke onderbouwing voorop, welk bezwaar wordt aangepakt, welk concreet element, welke vorm van de actie. Eén as per uiting, opgeschreven voordat je iets laat maken. De hoofdbelofte, het idee en de stem veranderen in geen enkele variant.

> **Wat een variant is en wat niet.** Drie koppen die elk een andere onderbouwing voorop zetten, zijn varianten. Drie koppen met elk een andere toon, lengte en belofte zijn drie campagnes. Als één wint, weet je niet waarom.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `vast` | 560 | van below |
| 0 | focus | `camera` | 900 | op ai, a, b, c, vast |
| 308 | highlight | `vast` | 260 | aan |
| 308 | draw | `vast>ai` | 528 |  |
| 1856 | highlight | `vast` | 260 | uit |

**Tekstalternatief:** Stap 1: kies per kanaal één as. Verschijnt: Wat vast blijft. Wat vast blijft hoort bij Assistent.

### 3. Stap 2: laat de varianten maken, met de as expliciet

**Soort:** Techniek · **duur tijdlijn:** 5988 ms · **wat verandert:** Assistent → Variant A, Assistent → Variant B, Assistent → Variant C

**Uitleg**

Per uiting één prompt waarin de as staat en wat vast moet blijven. Lees de drie naast elkaar: zijn dit drie versies van hetzelfde idee, of is er een weggedreven? Een variant met een nieuwe belofte of een ander woord voor het probleem stuur je terug.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op ai, a, b, c, vast |
| 120 | draw | `ai>a` | 528 |  |
| 648 | travel | `ai>a` | 1300 | 1× response |
| 2028 | draw | `ai>b` | 600 |  |
| 2628 | travel | `ai>b` | 1300 | 1× response |
| 4008 | draw | `ai>c` | 600 |  |
| 4608 | travel | `ai>c` | 1300 | 1× response |
| 5988 | state | `a` | 0 | ok |
| 5988 | state | `b` | 0 | ok |
| 5988 | state | `c` | 0 | ok |

**Tekstalternatief:** Stap 2: laat de varianten maken, met de as expliciet. Een antwoord reist van Assistent naar Variant A. Een antwoord reist van Assistent naar Variant B. Een antwoord reist van Assistent naar Variant C. Variant A wordt gelukt. Variant B wordt gelukt. Variant C wordt gelukt.

### 4. Stap 3: leg je criterium vast vóór je kiest

**Soort:** Techniek · **duur tijdlijn:** 1468 ms · **wat verandert:** Criterium

**Uitleg**

Drie criteria, in deze volgorde. Klanttaal: welke variant gebruikt de woorden uit je pijnpunten? Controleerbaar: welke bevat iets dat de klant kan natrekken? Rol: welke doet wat het kanaalplan dit kanaal opdraagt, en niets meer? 'Klinkt het beste' staat er niet bij.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `criterium` | 560 | van below |
| 0 | focus | `camera` | 900 | op ai, a, b, c, vast, criterium |
| 308 | highlight | `criterium` | 260 | aan |
| 308 | state | `a` | 0 | idle |
| 308 | state | `b` | 0 | idle |
| 308 | state | `c` | 0 | idle |
| 308 | state | `criterium` | 0 | ok |
| 1208 | highlight | `criterium` | 260 | uit |

**Tekstalternatief:** Stap 3: leg je criterium vast vóór je kiest. Verschijnt: Criterium. Variant A wordt rustig. Variant B wordt rustig. Variant C wordt rustig. Criterium wordt gelukt.

### 5. Stap 4: kies, en bewaar de verliezers

**Soort:** Voorbeeld · **duur tijdlijn:** 8084 ms · **wat verandert:** Keuzeblad, Variant A → Criterium, Variant B → Criterium, Variant C → Criterium, Criterium → Keuzeblad

**Uitleg**

Scoor elke variant op de drie criteria en kies de winnaar. Bij Mira won A op klanttaal: die zin kwam bijna letterlijk van een afhaker. Op controleerbaar won B. Op rol scoorden A en C. Ze koos A en bewaarde B als testvariant.

**Meetwaarden:** Klanttaal = A · Controleerbaar = B

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `keuzeblad` | 560 | van below |
| 0 | focus | `camera` | 900 | op ai, a, b, c, vast, criterium, keuzeblad |
| 308 | draw | `a>criterium` | 600 |  |
| 908 | travel | `a>criterium` | 1300 | 1× data |
| 2288 | draw | `b>criterium` | 600 |  |
| 2888 | travel | `b>criterium` | 1300 | 1× data |
| 4268 | draw | `c>criterium` | 528 |  |
| 4796 | travel | `c>criterium` | 1300 | 1× data |
| 6176 | draw | `criterium>keuzeblad` | 528 |  |
| 6704 | travel | `criterium>keuzeblad` | 1300 | 1× data |
| 8084 | state | `a` | 0 | ok |
| 8084 | state | `keuzeblad` | 0 | ok |

**Tekstalternatief:** Stap 4: kies, en bewaar de verliezers. Verschijnt: Keuzeblad. Een pakketje data reist van Variant A naar Criterium. Een pakketje data reist van Variant B naar Criterium. Een pakketje data reist van Variant C naar Criterium. Een pakketje data reist van Criterium naar Keuzeblad. Variant A wordt gelukt. Keuzeblad wordt gelukt.

### 6. Stap 5: herlees de winnaars als één campagne

**Soort:** Techniek · **duur tijdlijn:** 900 ms · **wat verandert:** Wat vast blijft · Keuzeblad

**Uitleg**

Lees de gekozen varianten van alle kanalen achter elkaar. Hoor je één idee? Zit in elke uiting de hoofdbelofte? Eindigt alles bij dezelfde actie? Verwatering ontstaat zelden in één stap, maar in drie kleine keuzes die elk redelijk waren.

> **Mira, een maand later.** B bleek beter te converteren. Haar onderzoek had het bezwaar goed; de volgorde waarin klanten het wilden horen niet. Dat leer je alleen door te kiezen met een criterium en te bewaren wat je niet koos.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op ai, a, b, c, vast, criterium, keuzeblad |
| 120 | draw | `vast>keuzeblad` | 600 |  |
| 840 | state | `b` | 0 | ok |
| 840 | state | `vast` | 0 | ok |
| 840 | state | `c` | 0 | waiting |

**Tekstalternatief:** Stap 5: herlees de winnaars als één campagne. Wat vast blijft hoort bij Keuzeblad. Variant B wordt gelukt. Wat vast blijft wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je hebt drie koppen: elk met een andere toon, een andere lengte en een andere belofte. Wat zijn dat?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op ai, a, b, c, vast, criterium, keuzeblad |

**Keuze:** Varianten of campagnes?

- **Drie campagnes: als er één wint, weet je niet waarom** ✓ — Een variant verschilt op één as en is verder gelijk. Kies vooraf de as, en laat hoofdbelofte, idee en stem in alle drie gelijk. *(speelt 3 gebeurtenissen)*
- **Drie varianten om te testen** ✗ — Ze verschillen op alles tegelijk. Je kunt er niets uit leren, want het verschil in uitkomst is niet terug te voeren op één keuze. *(speelt 4 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Assistent, Variant A, Variant B, Variant C, Wat vast blijft, Criterium, Keuzeblad.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2980 ms · **wat verandert:** Wat vast blijft · Assistent, Assistent → Variant A, Assistent → Variant B, Assistent → Variant C, Variant A → Criterium, Variant B → Criterium, Variant C → Criterium, Criterium → Keuzeblad, Wat vast blijft · Keuzeblad

**Uitleg**

Een variant verschilt op één as en is verder gelijk. Drie varianten die op alles verschillen zijn drie campagnes. Kies met een criterium dat je vooraf opschrijft: klanttaal, controleerbaar, rol. Niet 'klinkt het beste'. Bewaar nummer twee als testvariant. Lees alle winnaars achter elkaar; verwatering ontstaat in kleine redelijke stappen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op ai, a, b, c, vast, criterium, keuzeblad |
| 120 | travel | `ai>a` | 1300 | 1× request |
| 380 | travel | `ai>b` | 1300 | 1× request |
| 640 | travel | `ai>c` | 1300 | 1× request |
| 900 | travel | `a>criterium` | 1300 | 1× request |
| 1160 | travel | `b>criterium` | 1300 | 1× request |
| 1420 | travel | `c>criterium` | 1300 | 1× request |
| 1680 | travel | `criterium>keuzeblad` | 1300 | 1× request |
| 1940 | state | `a` | 0 | ok |
| 1940 | state | `b` | 0 | ok |
| 1940 | state | `c` | 0 | idle |
| 1940 | state | `criterium` | 0 | ok |
| 1940 | state | `keuzeblad` | 0 | ok |
| 1940 | state | `vast` | 0 | ok |

**Tekstalternatief:** Samengevat. Wat vast blijft hoort bij Assistent. Een vraag reist van Assistent naar Variant A. Een vraag reist van Assistent naar Variant B. Een vraag reist van Assistent naar Variant C. Een vraag reist van Variant A naar Criterium. Een vraag reist van Variant B naar Criterium. Een vraag reist van Variant C naar Criterium. Een vraag reist van Criterium naar Keuzeblad. Wat vast blijft hoort bij Keuzeblad. Variant A wordt gelukt. Variant B wordt gelukt. Variant C wordt rustig. Criterium wordt gelukt. Keuzeblad wordt gelukt. Wat vast blijft wordt gelukt.
