# Storyboard — AI Presence Audit

Scène `ai-presence-audit` · versie 1 · les: seo-geo-ai-search/ai-presence-audit · SEO + GEO: gevonden worden in Google én AI · module "Je kanalen AI-ready maken"

Gegenereerd uit `src/content/scenes/ai-presence-audit.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Drie scores per kanaal: consistentie, volledigheid, geloofwaardigheid. Je eigen site telt mee, op vier plekken.
- Afwijkingen eerst allemaal noteren, dan sorteren op ernst, dan pas repareren.
- Verouderd gaat voor tegenstrijdig, tegenstrijdig voor afwijkend, afwijkend voor onvolledig.
- Niet impulsief verwijderen; bijwerken naar het minimum of bewust weghalen en noteren.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `kanalen` | Documenten | Kanalenlijst | Studio Noord: elf kanalen | (-11.97, 1.47) | — |
| `bron` | Document | Bron van waarheid | de meetlat, niet wijzigen | (-7.49, -3.01) | — |
| `checklist` | Spreadsheet | Kanaalchecklist | drie scores, 0 tot 2 | (-3.01, -7.49) | — |
| `afwijkingen` | Waarschuwing | Afwijkingen | staat versus moet staan | (1.47, -11.97) | — |
| `ernst` | Wachtrij | Ernst | verouderd gaat voor alles | (9.73, 0.77) | — |
| `reparatie` | Goedkeuring | Top drie | vandaag, geknipt uit de bron | (5.25, 5.25) | — |
| `plan` | Agenda | 90-dagenplan | de rest, met datum | (0.77, 9.73) | — |

## Verbindingen

`kanalen` → `checklist` · `bron` → `checklist` · `checklist` → `afwijkingen` · `afwijkingen` → `ernst` · `ernst` → `reparatie` · `bron` → `reparatie` · `ernst` → `plan`

## Stappen

### 1. Leg ze op elkaar

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Kanalenlijst, Bron van waarheid, Kanaalchecklist

**Uitleg**

Je hebt een bron van waarheid en een lijst met kanalen. Nu leg je ze op elkaar. Veertig minuten voor een gemiddeld MKB-bedrijf, en het levert een lijst afwijkingen op die je op ernst hebt gesorteerd. De drie ergste repareer je vandaag nog; de rest krijgt een datum.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `kanalen` | 560 | van below |
| 90 | enter | `bron` | 560 | van below |
| 180 | enter | `checklist` | 560 | van below |
| 0 | focus | `camera` | 900 | op kanalen, bron, checklist |

**Tekstalternatief:** Leg ze op elkaar. Verschijnt: Kanalenlijst, Bron van waarheid, Kanaalchecklist.

### 2. Stap 1 en 2: lijst compleet, meetlat ernaast

**Soort:** Techniek · **duur tijdlijn:** 2781 ms · **wat verandert:** Kanalenlijst → Kanaalchecklist, Bron van waarheid · Kanaalchecklist

**Uitleg**

Zoek je bedrijfsnaam nog een keer, nu met je plaatsnaam erachter, en met een oude naam of een oud adres. Je eigen site telt mee als kanaal, met footer, 'Over ons' en gestructureerde data als aparte regels.
Leg de bron van waarheid ernaast. Vanaf nu is dit de meetlat; wijzig hem niet tijdens de audit. Klopt hij zelf niet, noteer dat als eerste bevinding en werk door.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op kanalen, bron, checklist |
| 120 | draw | `kanalen>checklist` | 600 |  |
| 720 | travel | `kanalen>checklist` | 1300 | 1× data |
| 2100 | draw | `bron>checklist` | 561 |  |
| 2781 | state | `bron` | 0 | ok |
| 2781 | state | `kanalen` | 0 | ok |

**Tekstalternatief:** Stap 1 en 2: lijst compleet, meetlat ernaast. Een pakketje data reist van Kanalenlijst naar Kanaalchecklist. Bron van waarheid hoort bij Kanaalchecklist. Bron van waarheid wordt gelukt. Kanalenlijst wordt gelukt.

### 3. Stap 3: drie scores per kanaal

**Soort:** Techniek · **duur tijdlijn:** 2529 ms · **wat verandert:** Afwijkingen, Kanaalchecklist → Afwijkingen

**Uitleg**

Consistentie: 2 is letterlijk gelijk, 1 herkenbaar maar met andere woorden, 0 afwijkend of tegenstrijdig. Volledigheid: 2 compleet, 1 half, 0 een kaal profiel. Geloofwaardigheid: 2 bewijs aanwezig en actueel, 1 aanwezig maar oud, 0 afwezig.
Noteer elke afwijking als één regel: kanaal, wat er staat, wat er zou moeten staan. Niet oplossen tijdens het nalopen; eerst de hele lijst.

> **Je eigen website.** De meeste bedrijven scoren hun site automatisch een 2 op consistentie. Controleer het echt: footer, 'Over ons', de contactpagina en de Organization-markup. Vier plekken, en bij veel sites zeggen ze niet alle vier hetzelfde.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `afwijkingen` | 560 | van below |
| 0 | focus | `camera` | 900 | op kanalen, bron, checklist, afwijkingen |
| 308 | draw | `checklist>afwijkingen` | 561 |  |
| 869 | travel | `checklist>afwijkingen` | 1300 | 3× data |
| 2529 | state | `checklist` | 0 | busy |
| 2529 | state | `afwijkingen` | 0 | warn |

**Tekstalternatief:** Stap 3: drie scores per kanaal. Verschijnt: Afwijkingen. Een pakketje data reist van Kanaalchecklist naar Afwijkingen. Kanaalchecklist wordt bezig. Afwijkingen wordt een waarschuwing.

### 4. Stap 4: sorteer op ernst

**Soort:** Techniek · **duur tijdlijn:** 3448 ms · **wat verandert:** Ernst, Afwijkingen → Ernst

**Uitleg**

Eén: verouderd of onjuist op een kanaal dat klanten of systemen gebruiken. Twee: tegenstrijdig tussen kanalen. Drie: afwijkende formulering, zelfde betekenis met andere woorden. Vier: onvolledig. Sorteer. De bovenste drie regels zijn je taak voor vandaag.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `ernst` | 560 | van below |
| 0 | focus | `camera` | 900 | op kanalen, bron, checklist, afwijkingen, ernst |
| 308 | highlight | `ernst` | 260 | aan |
| 308 | draw | `afwijkingen>ernst` | 600 |  |
| 908 | travel | `afwijkingen>ernst` | 1300 | 1× data |
| 2288 | state | `checklist` | 0 | ok |
| 2288 | state | `ernst` | 0 | ok |
| 3188 | highlight | `ernst` | 260 | uit |

**Tekstalternatief:** Stap 4: sorteer op ernst. Verschijnt: Ernst. Een pakketje data reist van Afwijkingen naar Ernst. Kanaalchecklist wordt gelukt. Ernst wordt gelukt.

### 5. Stap 5: repareer drie, plan de rest

**Soort:** Techniek · **duur tijdlijn:** 6299 ms · **wat verandert:** Top drie, 90-dagenplan, Ernst → Top drie, Bron van waarheid → Top drie, Ernst → 90-dagenplan

**Uitleg**

Werk de drie ernstigste afwijkingen nu bij, letterlijk geknipt uit de bron van waarheid. Voor kanalen van derden: stuur een korte correctiemail met de kernzin erin. Zet de overige afwijkingen met een datum in je 90-dagenplan en plan de audit over drie maanden opnieuw; de scores van vandaag zijn je nulmeting.

> **Niet impulsief verwijderen.** Staan er reviews op, verwijzen er sites naar, komen er klanten via? Zo ja: bijwerken naar het minimum uit de bron van waarheid. Zo nee: verwijderen is prima, maar doe het bewust en noteer het.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `reparatie` | 560 | van below |
| 90 | enter | `plan` | 560 | van below |
| 0 | focus | `camera` | 900 | op kanalen, bron, checklist, afwijkingen, ernst, reparatie, plan |
| 398 | draw | `ernst>reparatie` | 561 |  |
| 959 | travel | `ernst>reparatie` | 1300 | 1× data |
| 2339 | draw | `bron>reparatie` | 600 |  |
| 2939 | travel | `bron>reparatie` | 1300 | 1× data |
| 4319 | draw | `ernst>plan` | 600 |  |
| 4919 | travel | `ernst>plan` | 1300 | 1× data |
| 6299 | state | `reparatie` | 0 | ok |
| 6299 | state | `plan` | 0 | ok |

**Tekstalternatief:** Stap 5: repareer drie, plan de rest. Verschijnt: Top drie, 90-dagenplan. Een pakketje data reist van Ernst naar Top drie. Een pakketje data reist van Bron van waarheid naar Top drie. Een pakketje data reist van Ernst naar 90-dagenplan. Top drie wordt gelukt. 90-dagenplan wordt gelukt.

### 6. Studio Noord: elf kanalen

**Soort:** Voorbeeld · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

Drie vergeten kanalen: een interieurplatform met een oud adres, een ledenpagina die de studio als 'architectenbureau' omschreef, en een Pinterest-account zonder bedrijfsinformatie. Ernst 1: het oude adres en 'architectenbureau'. Ernst 2: LinkedIn zei 'Rotterdam en Den Haag', de site 'Rotterdam en omgeving'. Ernst 3: 'interieurontwerp' tegenover 'kantoorinrichting'.

> **Studio Noord.** In veertig minuten gescoord; de drie ergste in een half uur opgelost. Pinterest ging op het minimum: naam, kernzin, link.

**Meetwaarden:** Kanalen = 11, waarvan 3 vergeten

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op kanalen, bron, checklist, afwijkingen, ernst, reparatie, plan |
| 120 | highlight | `reparatie` | 260 | aan |
| 120 | state | `afwijkingen` | 0 | warn |
| 120 | state | `reparatie` | 0 | ok |
| 1020 | highlight | `reparatie` | 260 | uit |

**Tekstalternatief:** Studio Noord: elf kanalen. Afwijkingen wordt een waarschuwing. Top drie wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Twee afwijkingen bij Studio Noord: een oud adres op een interieurplatform, en 'interieurontwerp' op het bedrijfsprofiel waar de site 'kantoorinrichting' zegt. Welke repareer je eerst?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op kanalen, bron, checklist, afwijkingen, ernst, reparatie, plan |

**Keuze:** Welke afwijking gaat voor?

- **Het oude adres: verouderd gaat voor afwijkend** ✓ — Verouderd of onjuist op een kanaal dat klanten of systemen gebruiken gaat voor alles. Een afwijkende formulering is ernst 3. *(speelt 5 gebeurtenissen)*
- **De dienstomschrijving: die gaat over wat je doet** ✗ — Zelfde betekenis, andere woorden: dat is ernst 3. Een oud adres is onjuist, en verouderd gaat voor tegenstrijdig, tegenstrijdig voor afwijkend. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Kanalenlijst, Bron van waarheid, Kanaalchecklist, Afwijkingen, Ernst, Top drie, 90-dagenplan.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2720 ms · **wat verandert:** Kanalenlijst → Kanaalchecklist, Bron van waarheid · Kanaalchecklist, Kanaalchecklist → Afwijkingen, Afwijkingen → Ernst, Ernst → Top drie, Bron van waarheid → Top drie, Ernst → 90-dagenplan

**Uitleg**

Drie scores per kanaal: consistentie, volledigheid, geloofwaardigheid. Je eigen site telt mee, op vier plekken. Afwijkingen eerst allemaal noteren, dan sorteren op ernst, dan pas repareren. Verouderd gaat voor tegenstrijdig, tegenstrijdig voor afwijkend, afwijkend voor onvolledig. Niet impulsief verwijderen; bijwerken naar het minimum of bewust weghalen en noteren.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op kanalen, bron, checklist, afwijkingen, ernst, reparatie, plan |
| 120 | travel | `kanalen>checklist` | 1300 | 1× request |
| 380 | travel | `checklist>afwijkingen` | 1300 | 1× request |
| 640 | travel | `afwijkingen>ernst` | 1300 | 1× request |
| 900 | travel | `ernst>reparatie` | 1300 | 1× request |
| 1160 | travel | `bron>reparatie` | 1300 | 1× request |
| 1420 | travel | `ernst>plan` | 1300 | 1× request |
| 1680 | state | `kanalen` | 0 | ok |
| 1680 | state | `bron` | 0 | ok |
| 1680 | state | `checklist` | 0 | ok |
| 1680 | state | `afwijkingen` | 0 | ok |
| 1680 | state | `ernst` | 0 | ok |
| 1680 | state | `reparatie` | 0 | ok |
| 1680 | state | `plan` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Kanalenlijst naar Kanaalchecklist. Bron van waarheid hoort bij Kanaalchecklist. Een vraag reist van Kanaalchecklist naar Afwijkingen. Een vraag reist van Afwijkingen naar Ernst. Een vraag reist van Ernst naar Top drie. Een vraag reist van Bron van waarheid naar Top drie. Een vraag reist van Ernst naar 90-dagenplan. Kanalenlijst wordt gelukt. Bron van waarheid wordt gelukt. Kanaalchecklist wordt gelukt. Afwijkingen wordt gelukt. Ernst wordt gelukt. Top drie wordt gelukt. 90-dagenplan wordt gelukt.
