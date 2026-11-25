# Storyboard — Onderzoek je eigen klanten

Scène `onderzoek-je-eigen-klanten` · versie 1 · les: ai-marketing/onderzoek-je-eigen-klanten · AI Marketing · module "Klantonderzoek"

Gegenereerd uit `src/content/scenes/onderzoek-je-eigen-klanten.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Vijf pijnpunten in klanttaal, met aantal en bron.
- Anonimiseer vóór je plakt; classificeer vóór je samenvat; controleer citaten tegen de bron.
- Kleine, felle thema's en stemmen van afhakers verdienen een eigen plek.
- Noteer wie je niet hebt gehoord.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `bronnen` | Documenten | Bronnen | reviews, mails, gesprekken, afhakers | (-11, 3.8) | — |
| `bestand` | Document | Eén bestand | één uiting per regel | (-6.2, -1) | — |
| `classificeer` | Triage | Classificeren | thema, lading, zinsdeel | (-1.4, -5.8) | — |
| `tellen` | Rapport | Tellen | op grootte en op aandeel negatief | (3.2, -10.4) | — |
| `ondernemer` | Ondernemer | Ondernemer | Sam, controleert de citaten | (9.8, 1) | — |
| `pijnpunten` | Document | Vijf pijnpunten | 'ik wist niet wat het zou kosten' | (14.2, -3.4) | — |

## Verbindingen

`bronnen` → `bestand` · `bestand` → `classificeer` · `classificeer` → `ondernemer` · `bestand` → `ondernemer` · `classificeer` → `tellen` · `tellen` → `ondernemer` · `ondernemer` → `pijnpunten`

## Stappen

### 1. Klein en hard

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Bronnen, Ondernemer

**Uitleg**

Het eindresultaat: vijf pijnpunten, elk in een zin die een klant letterlijk heeft gezegd, met erbij hoe vaak het voorkwam en wie je nog niet hebt gehoord. Eén pagina, en de grondstof voor je boodschaphiërarchie in module 3.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `bronnen` | 560 | van below |
| 90 | enter | `ondernemer` | 560 | van below |
| 0 | focus | `camera` | 900 | op bronnen, ondernemer |

**Tekstalternatief:** Klein en hard. Verschijnt: Bronnen, Ondernemer.

### 2. Stap 1 en 2: verzamel en anonimiseer

**Soort:** Techniek · **duur tijdlijn:** 2288 ms · **wat verandert:** Eén bestand, Bronnen → Eén bestand

**Uitleg**

Zet in één tekstbestand, één uiting per regel, met bron en datum: reviews, klantmails, gespreksnotities, en de antwoorden van de stille groep en de afhakers. Streef naar minstens dertig. Haal daarna namen, mailadressen en andere herleidbare details weg. Identiteit heb je niet nodig.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `bestand` | 560 | van below |
| 0 | focus | `camera` | 900 | op bronnen, ondernemer, bestand |
| 308 | draw | `bronnen>bestand` | 600 |  |
| 908 | travel | `bronnen>bestand` | 1300 | 1× data |
| 2288 | state | `bestand` | 0 | ok |

**Tekstalternatief:** Stap 1 en 2: verzamel en anonimiseer. Verschijnt: Eén bestand. Een pakketje data reist van Bronnen naar Eén bestand. Eén bestand wordt gelukt.

### 3. Stap 3: classificeer

**Soort:** Techniek · **duur tijdlijn:** 2288 ms · **wat verandert:** Classificeren, Eén bestand → Classificeren

**Uitleg**

Laat het model eerst acht à tien thema's voorstellen en kort die lijst in tot hij klopt met jouw bedrijf. Draai dan de classificatie: tabel met nummer, thema, lading, letterlijk zinsdeel. Meer dan honderd uitingen? Batches van veertig, met dezelfde themalijst.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `classificeer` | 560 | van below |
| 0 | focus | `camera` | 900 | op bronnen, ondernemer, bestand, classificeer |
| 308 | draw | `bestand>classificeer` | 600 |  |
| 908 | travel | `bestand>classificeer` | 1300 | 1× data |
| 2288 | state | `classificeer` | 0 | busy |

**Tekstalternatief:** Stap 3: classificeer. Verschijnt: Classificeren. Een pakketje data reist van Eén bestand naar Classificeren. Classificeren wordt bezig.

### 4. Controleer de kolom met citaten

**Soort:** Probleem · **duur tijdlijn:** 3980 ms · **wat verandert:** Classificeren → Ondernemer, Eén bestand · Ondernemer

**Uitleg**

Pak vijf willekeurige rijen en zoek het citaat op in je bronbestand. Staat het er woord voor woord? Zo niet, dan herformuleert het model. Zeg het expliciet en draai de batch opnieuw. Een geparafraseerd citaat is geen citaat.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op bronnen, ondernemer, bestand, classificeer |
| 120 | highlight | `ondernemer` | 260 | aan |
| 120 | draw | `classificeer>ondernemer` | 600 |  |
| 720 | travel | `classificeer>ondernemer` | 1300 | 1× response |
| 2100 | draw | `bestand>ondernemer` | 600 |  |
| 2820 | state | `classificeer` | 0 | warn |
| 2820 | state | `ondernemer` | 0 | busy |
| 3720 | highlight | `ondernemer` | 260 | uit |

**Tekstalternatief:** Controleer de kolom met citaten. Een antwoord reist van Classificeren naar Ondernemer. Eén bestand hoort bij Ondernemer. Classificeren wordt een waarschuwing. Ondernemer wordt bezig.

### 5. Stap 4: tel, en zoek de kleine felle thema's

**Soort:** Techniek · **duur tijdlijn:** 2288 ms · **wat verandert:** Tellen, Classificeren → Tellen

**Uitleg**

Per thema: aantal, verdeling positief, negatief, gemengd, en drie representatieve citaten. Sorteer op grootte en op aandeel negatief. Een thema dat klein is maar vrijwel alleen negatieve uitingen heeft, markeer je apart. Dat is vaak de twijfel die toekomstige klanten ook hebben.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `tellen` | 560 | van below |
| 0 | focus | `camera` | 900 | op bronnen, ondernemer, bestand, classificeer, tellen |
| 308 | draw | `classificeer>tellen` | 600 |  |
| 908 | travel | `classificeer>tellen` | 1300 | 1× data |
| 2288 | state | `classificeer` | 0 | ok |
| 2288 | state | `tellen` | 0 | ok |
| 2288 | state | `ondernemer` | 0 | idle |

**Tekstalternatief:** Stap 4: tel, en zoek de kleine felle thema's. Verschijnt: Tellen. Een pakketje data reist van Classificeren naar Tellen. Classificeren wordt gelukt. Tellen wordt gelukt. Ondernemer wordt rustig.

### 6. Stap 5: vijf pijnpunten in klanttaal

**Soort:** Voorbeeld · **duur tijdlijn:** 5428 ms · **wat verandert:** Vijf pijnpunten, Tellen → Ondernemer, Ondernemer → Vijf pijnpunten

**Uitleg**

Kies vijf thema's die een probleem of twijfel beschrijven; complimenten tellen niet. Per pijnpunt: één zin in klanttaal, hoe vaak, uit welke bronnen, en één regel betrouwbaarheid. Bovenaan: totaal, bronnen, periode, en wie je niet hebt gehoord.

> **Studio Noord.** Sams nummer één, uit elf uitingen: 'ik wist niet wat het uiteindelijk zou kosten, inclusief de dingen die niet in het ontwerp stonden.' Nummer vier, uit drie uitingen van afhakers: 'ik dacht dat een studio alleen voor grote kantoren was.' Dat stond op zijn lijst omdat hij vijf mensen had gemaild die na de offerte stil werden.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `pijnpunten` | 560 | van below |
| 0 | focus | `camera` | 900 | op bronnen, ondernemer, bestand, classificeer, tellen, pijnpunten |
| 308 | highlight | `pijnpunten` | 260 | aan |
| 308 | draw | `tellen>ondernemer` | 600 |  |
| 908 | travel | `tellen>ondernemer` | 1300 | 1× data |
| 2288 | draw | `ondernemer>pijnpunten` | 600 |  |
| 2888 | travel | `ondernemer>pijnpunten` | 1300 | 1× request |
| 4268 | state | `pijnpunten` | 0 | ok |
| 5168 | highlight | `pijnpunten` | 260 | uit |

**Tekstalternatief:** Stap 5: vijf pijnpunten in klanttaal. Verschijnt: Vijf pijnpunten. Een pakketje data reist van Tellen naar Ondernemer. Een vraag reist van Ondernemer naar Vijf pijnpunten. Vijf pijnpunten wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Het model stelt een pijnpunt voor dat je niet herkent. Wat doe je?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op bronnen, ondernemer, bestand, classificeer, tellen, pijnpunten |

**Keuze:** Een onbekend pijnpunt

- **De uitingen opzoeken waar het thema aan hangt** ✓ — Staan ze er echt en zijn ze van verschillende klanten, dan heb je iets geleerd. Hangt het aan één uiting die het model heeft opgeblazen, dan niet. Jij kijkt; het model sorteert. *(speelt 4 gebeurtenissen)*
- **Schrappen: jij kent je klanten beter** ✗ — Niet herkennen is geen reden om het te schrappen. Juist de thema's die je niet verwacht, zoals stemmen van afhakers, zijn vaak de waardevolste. *(speelt 2 gebeurtenissen)*
- **Overnemen: het model zag een patroon** ✗ — Ook geen reden om het over te nemen. Een thema kan aan één uiting hangen die het model heeft opgeblazen. Eerst kijken, dan pas kiezen. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Bronnen, Ondernemer, Eén bestand, Classificeren, Tellen, Vijf pijnpunten.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2720 ms · **wat verandert:** Bronnen → Eén bestand, Eén bestand → Classificeren, Classificeren → Ondernemer, Eén bestand · Ondernemer, Classificeren → Tellen, Tellen → Ondernemer, Ondernemer → Vijf pijnpunten

**Uitleg**

Vijf pijnpunten in klanttaal, met aantal en bron, zijn meer waard dan een rapport van veertig pagina's. Anonimiseer vóór je plakt; classificeer vóór je samenvat; controleer citaten tegen de bron. Kleine, felle thema's en stemmen van afhakers verdienen een eigen plek. Noteer wie je niet hebt gehoord; dat is onderdeel van het resultaat.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op bronnen, ondernemer, bestand, classificeer, tellen, pijnpunten |
| 120 | travel | `bronnen>bestand` | 1300 | 1× request |
| 380 | travel | `bestand>classificeer` | 1300 | 1× request |
| 640 | travel | `classificeer>ondernemer` | 1300 | 1× request |
| 900 | travel | `classificeer>tellen` | 1300 | 1× request |
| 1160 | travel | `tellen>ondernemer` | 1300 | 1× request |
| 1420 | travel | `ondernemer>pijnpunten` | 1300 | 1× request |
| 1680 | state | `bestand` | 0 | ok |
| 1680 | state | `classificeer` | 0 | ok |
| 1680 | state | `tellen` | 0 | ok |
| 1680 | state | `pijnpunten` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Bronnen naar Eén bestand. Een vraag reist van Eén bestand naar Classificeren. Een vraag reist van Classificeren naar Ondernemer. Eén bestand hoort bij Ondernemer. Een vraag reist van Classificeren naar Tellen. Een vraag reist van Tellen naar Ondernemer. Een vraag reist van Ondernemer naar Vijf pijnpunten. Eén bestand wordt gelukt. Classificeren wordt gelukt. Tellen wordt gelukt. Vijf pijnpunten wordt gelukt.
