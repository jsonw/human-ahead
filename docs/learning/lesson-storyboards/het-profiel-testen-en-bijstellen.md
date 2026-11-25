# Storyboard — Het profiel testen en bijstellen

Scène `het-profiel-testen-en-bijstellen` · versie 1 · les: ai-content/het-profiel-testen-en-bijstellen · AI Content Engine · module "Merkstemsysteem"

Gegenereerd uit `src/content/scenes/het-profiel-testen-en-bijstellen.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Het profiel testen met drie opdrachten in drie vormen, zonder bij te sturen.
- Markeren in vier categorieën (woord, ritme, structuur, toon) en niets aan de tekst verbeteren.
- Wat twee keer voorkomt wordt een regel die iets uitsluit; de rest gaat in het logboek.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `profiel` | Document | Stemprofiel | v1 is een hypothese | (-10.78, 2.82) | — |
| `opdrachten` | Fragmenten | Drie opdrachten | post, klantmail, intro | (-6.24, -1.71) | — |
| `assistent` | AI-assistent | Assistent | schrijft, zonder bijsturen | (-1.71, -6.24) | — |
| `teksten` | Antwoord | Drie teksten | onder elkaar in één document | (2.82, -10.78) | — |
| `markeringen` | Test | Markeringen | woord, ritme, structuur, toon | (6.24, 1.71) | — |
| `logboek` | Archief | Logboek | wat één keer voorkwam | (1.71, 6.24) | — |

## Verbindingen

`profiel` → `assistent` · `opdrachten` → `assistent` · `assistent` → `teksten` · `teksten` → `markeringen` · `markeringen` → `profiel` · `markeringen` → `logboek`

## Stappen

### 1. Een profiel is een hypothese

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Stemprofiel, Drie opdrachten, Assistent

**Uitleg**

Een stemprofiel v1 is een hypothese over hoe jij klinkt. Deze oefening test die hypothese: je laat drie teksten schrijven, markeert alles wat niet klopt, en vertaalt elke markering naar een regel. De tekst zelf verbeter je niet. Dat voelt tegennatuurlijk en het is de hele les.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `profiel` | 560 | van below |
| 90 | enter | `opdrachten` | 560 | van below |
| 180 | enter | `assistent` | 560 | van below |
| 0 | focus | `camera` | 900 | op profiel, opdrachten, assistent |
| 488 | state | `profiel` | 0 | warn |

**Tekstalternatief:** Een profiel is een hypothese. Verschijnt: Stemprofiel, Drie opdrachten, Assistent. Stemprofiel wordt een waarschuwing.

### 2. Stap 1: drie opdrachten in drie vormen

**Soort:** Techniek · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

Kies drie korte opdrachten die je echt zou geven, in drie verschillende vormen. Bijvoorbeeld een LinkedIn-post van 120 woorden, een mail aan een klant die twijfelt over een offerte, en de inleiding van een artikel onder een van je pijlers. Per opdracht twee of drie regels eigen materiaal. Een profiel dat werkt voor posts en faalt bij mails, is half af.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op profiel, opdrachten, assistent |
| 120 | highlight | `opdrachten` | 260 | aan |
| 120 | state | `opdrachten` | 0 | ok |
| 1020 | highlight | `opdrachten` | 260 | uit |

**Tekstalternatief:** Stap 1: drie opdrachten in drie vormen. Drie opdrachten wordt gelukt.

### 3. Stap 2: laten schrijven, zonder bijsturen

**Soort:** Techniek · **duur tijdlijn:** 5404 ms · **wat verandert:** Drie teksten, Stemprofiel · Assistent, Drie opdrachten → Assistent, Assistent → Drie teksten

**Uitleg**

Geef de drie opdrachten in het project waar je profiel in staat, één per keer. Verander niets aan de instructie, voeg geen extra aanwijzingen toe. Je test het profiel, niet je vaardigheid om bij te sturen. Zet de drie teksten onder elkaar in een document.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `teksten` | 560 | van below |
| 0 | focus | `camera` | 900 | op profiel, opdrachten, assistent, teksten |
| 308 | draw | `profiel>assistent` | 600 |  |
| 1028 | draw | `opdrachten>assistent` | 528 |  |
| 1556 | travel | `opdrachten>assistent` | 1300 | 3× request |
| 3216 | draw | `assistent>teksten` | 528 |  |
| 3744 | travel | `assistent>teksten` | 1300 | 3× response |
| 5404 | state | `assistent` | 0 | ok |

**Tekstalternatief:** Stap 2: laten schrijven, zonder bijsturen. Verschijnt: Drie teksten. Stemprofiel hoort bij Assistent. Een vraag reist van Drie opdrachten naar Assistent. Een antwoord reist van Assistent naar Drie teksten. Assistent wordt gelukt.

### 4. Stap 3: markeren, niet verbeteren

**Soort:** Probleem · **duur tijdlijn:** 2288 ms · **wat verandert:** Markeringen, Drie teksten → Markeringen

**Uitleg**

Markeer elke plek waar je denkt "dit zou ik niet zo zeggen" en schrijf er één woord achter: woord, ritme, structuur of toon. Verbeter niets. Als je een zin herschrijft, verlies je de informatie over wat er mis was.
Verwacht tien tot twintig markeringen over drie teksten; minder betekent meestal dat je te snel leest.

> **De verleiding om even snel te herschrijven.** Elke zin die je herschrijft, moet je volgende maand opnieuw herschrijven. Elke markering die een regel wordt, hoef je nooit meer te maken. Dat is het hele verschil tussen content maken en een systeem bouwen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `markeringen` | 560 | van below |
| 0 | focus | `camera` | 900 | op profiel, opdrachten, assistent, teksten, markeringen |
| 308 | draw | `teksten>markeringen` | 600 |  |
| 908 | travel | `teksten>markeringen` | 1300 | 1× data |
| 2288 | state | `teksten` | 0 | warn |
| 2288 | state | `markeringen` | 0 | busy |
| 2288 | state | `assistent` | 0 | idle |

**Tekstalternatief:** Stap 3: markeren, niet verbeteren. Verschijnt: Markeringen. Een pakketje data reist van Drie teksten naar Markeringen. Drie teksten wordt een waarschuwing. Markeringen wordt bezig. Assistent wordt rustig.

### 5. Stap 4: markeringen worden regels

**Soort:** Techniek · **duur tijdlijn:** 4196 ms · **wat verandert:** Logboek, Markeringen → Stemprofiel, Markeringen → Logboek

**Uitleg**

Groepeer de markeringen per categorie. Alles wat twee keer of vaker voorkomt, wordt een regel. Een regel moet iets uitsluiten en, waar het kan, een voorbeeld hebben van goed en fout.
Markeringen die één keer voorkomen, laat je staan in het logboek. Komt dezelfde markering bij het volgende concept terug, dan is het alsnog een regel. Werk de regels in het profiel en verhoog het versienummer.

> **Van markering naar regel.** Drie keer "toon: te enthousiast" wordt: geen uitroeptekens, geen zinnen over hoe wij ons voelen over een project. Fout: 'We zijn enorm trots op het resultaat.' Goed: 'De vergaderzaal wordt nu vier dagen per week gebruikt.'

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `logboek` | 560 | van below |
| 0 | focus | `camera` | 900 | op profiel, opdrachten, assistent, teksten, markeringen, logboek |
| 308 | draw | `markeringen>profiel` | 600 |  |
| 908 | travel | `markeringen>profiel` | 1300 | 1× data |
| 2288 | draw | `markeringen>logboek` | 528 |  |
| 2816 | travel | `markeringen>logboek` | 1300 | 1× data |
| 4196 | state | `markeringen` | 0 | ok |
| 4196 | state | `profiel` | 0 | ok |
| 4196 | state | `logboek` | 0 | ok |

**Tekstalternatief:** Stap 4: markeringen worden regels. Verschijnt: Logboek. Een pakketje data reist van Markeringen naar Stemprofiel. Een pakketje data reist van Markeringen naar Logboek. Markeringen wordt gelukt. Stemprofiel wordt gelukt. Logboek wordt gelukt.

### 6. Stap 5: opnieuw, en tellen

**Soort:** Voorbeeld · **duur tijdlijn:** 4820 ms · **wat verandert:** Drie opdrachten → Assistent, Assistent → Drie teksten, Drie teksten → Markeringen

**Uitleg**

Geef dezelfde drie opdrachten opnieuw, met v2, en tel de markeringen. Minder dan de helft van de eerste ronde is een goed resultaat. Nog steeds veel? "Schrijf menselijker" doet niets, "geen drie bijvoeglijke naamwoorden in één zin" wel.
De kantoormedewerker van Van Dijk testte v1 met een offertemail, een post en een FAQ-antwoord. Achttien markeringen, waarvan twaalf in de categorie woord. V2 kreeg vijftien verboden woorden en één positieve regel: zeg wat de klant op zijn energierekening ziet. Tweede ronde: vijf markeringen.

**Meetwaarden:** Ronde 1 (v1) = 18 markeringen · Ronde 2 (v2) = 5 markeringen

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op profiel, opdrachten, assistent, teksten, markeringen, logboek |
| 120 | travel | `opdrachten>assistent` | 1300 | 3× request |
| 1780 | travel | `assistent>teksten` | 1300 | 3× response |
| 3440 | travel | `teksten>markeringen` | 1300 | 1× data |
| 4820 | state | `teksten` | 0 | ok |
| 4820 | state | `markeringen` | 0 | ok |
| 4820 | state | `assistent` | 0 | idle |

**Tekstalternatief:** Stap 5: opnieuw, en tellen. Een vraag reist van Drie opdrachten naar Assistent. Een antwoord reist van Assistent naar Drie teksten. Een pakketje data reist van Drie teksten naar Markeringen. Drie teksten wordt gelukt. Markeringen wordt gelukt. Assistent wordt rustig.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

In twee van de drie teksten staat een zin die veel te enthousiast is. Je weet precies hoe het beter moet. Wat doe je?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op profiel, opdrachten, assistent, teksten, markeringen, logboek |

**Keuze:** Twee keer dezelfde fout. Wat doe je?

- **Markeren met "toon" en er een regel van maken die iets uitsluit** ✓ — Alles wat twee keer voorkomt, wordt een regel. Elke markering die een regel wordt, hoef je nooit meer te maken. *(speelt 5 gebeurtenissen)*
- **De twee zinnen zelf even goed herschrijven** ✗ — Als je een zin herschrijft, verlies je de informatie over wat er mis was. Elke zin die je herschrijft, moet je volgende maand opnieuw herschrijven. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Stemprofiel, Drie opdrachten, Assistent, Drie teksten, Markeringen, Logboek.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2460 ms · **wat verandert:** Stemprofiel · Assistent, Drie opdrachten → Assistent, Assistent → Drie teksten, Drie teksten → Markeringen, Markeringen → Stemprofiel, Markeringen → Logboek

**Uitleg**

Test het profiel met drie opdrachten in drie vormen, zonder bij te sturen. Markeer in vier categorieën en verbeter niets aan de tekst. Alles wat twee keer voorkomt wordt een regel die iets uitsluit, liefst met een fout-en-goed-voorbeeld. Houd een logboek bij; het profiel groeit, het redactiewerk krimpt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op profiel, opdrachten, assistent, teksten, markeringen, logboek |
| 120 | travel | `opdrachten>assistent` | 1300 | 1× request |
| 380 | travel | `assistent>teksten` | 1300 | 1× request |
| 640 | travel | `teksten>markeringen` | 1300 | 1× request |
| 900 | travel | `markeringen>profiel` | 1300 | 1× request |
| 1160 | travel | `markeringen>logboek` | 1300 | 1× request |
| 1420 | state | `profiel` | 0 | ok |
| 1420 | state | `opdrachten` | 0 | ok |
| 1420 | state | `assistent` | 0 | idle |
| 1420 | state | `teksten` | 0 | ok |
| 1420 | state | `markeringen` | 0 | ok |
| 1420 | state | `logboek` | 0 | ok |

**Tekstalternatief:** Samengevat. Stemprofiel hoort bij Assistent. Een vraag reist van Drie opdrachten naar Assistent. Een vraag reist van Assistent naar Drie teksten. Een vraag reist van Drie teksten naar Markeringen. Een vraag reist van Markeringen naar Stemprofiel. Een vraag reist van Markeringen naar Logboek. Stemprofiel wordt gelukt. Drie opdrachten wordt gelukt. Assistent wordt rustig. Drie teksten wordt gelukt. Markeringen wordt gelukt. Logboek wordt gelukt.
