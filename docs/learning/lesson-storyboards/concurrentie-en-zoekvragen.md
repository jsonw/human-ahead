# Storyboard — Concurrentie en zoekvragen

Scène `concurrentie-en-zoekvragen` · versie 1 · les: ai-marketing/concurrentie-en-zoekvragen · AI Marketing · module "Klantonderzoek"

Gegenereerd uit `src/content/scenes/concurrentie-en-zoekvragen.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Hoe je in een uur in kaart brengt wat concurrenten beloven en wat ze allemaal hetzelfde zeggen.
- Hoe zoekvragen je vertellen wat klanten willen weten vóór ze iemand bellen.
- Waar het gat zit tussen die twee, en waarom dat gat jouw boodschap is.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `concurrenten` | Organisatie | Concurrenten | vier installateurs uit de regio | (-11.1, 3.9) | — |
| `teksten` | Documenten | Teksten | homepage en dienstenpagina | (-7.6, 0.4) | — |
| `ai` | AI-assistent | Assistent | maakt de tabel | (-4.4, -2.8) | — |
| `tabel` | Spreadsheet | Tabel | wat zeggen ze allemaal? | (-1, -6.2) | — |
| `zoekmachine` | Ophalen | Zoekmachine | suggesties, 'mensen vragen ook' | (1.2, 6) | — |
| `vragen` | Fragmenten | Zoekvragen | 'warmtepomp geluid buren' | (5, 2.2) | — |
| `gat` | Klantvraag | Het gat | vier vragen, nul antwoorden | (5.8, -5.8) | — |

## Verbindingen

`concurrenten` → `teksten` · `teksten` → `ai` · `ai` → `tabel` · `zoekmachine` → `vragen` · `tabel` → `gat` · `vragen` → `gat`

## Stappen

### 1. Twee bronnen naast elkaar

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Concurrenten, Zoekmachine

**Uitleg**

Je eigen klanten vertellen je wat ze van jou vinden, niet wat de markt verder zegt. Dat doen twee andere bronnen: de websites van concurrenten (wat wordt er beloofd) en zoekvragen (wat willen mensen weten).

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `concurrenten` | 560 | van below |
| 90 | enter | `zoekmachine` | 560 | van below |
| 0 | focus | `camera` | 900 | op concurrenten, zoekmachine |

**Tekstalternatief:** Twee bronnen naast elkaar. Verschijnt: Concurrenten, Zoekmachine.

### 2. Wat belooft iedereen?

**Soort:** Techniek · **duur tijdlijn:** 6333 ms · **wat verandert:** Teksten, Assistent, Tabel, Concurrenten → Teksten, Teksten → Assistent, Assistent → Tabel

**Uitleg**

Neem drie tot vijf concurrenten die je klant ook zou overwegen. Kopieer de tekst van de homepage en de belangrijkste dienstenpagina, plak het in een assistent en vraag om een tabel: hoofdbelofte, drie onderbouwingen, bewijs, toon. Geen rapport van veertig pagina's.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `teksten` | 560 | van below |
| 90 | enter | `ai` | 560 | van below |
| 180 | enter | `tabel` | 560 | van below |
| 0 | focus | `camera` | 900 | op concurrenten, zoekmachine, teksten, ai, tabel |
| 488 | draw | `concurrenten>teksten` | 574 |  |
| 1062 | travel | `concurrenten>teksten` | 1300 | 1× data |
| 2442 | draw | `teksten>ai` | 561 |  |
| 3003 | travel | `teksten>ai` | 1300 | 1× data |
| 4383 | draw | `ai>tabel` | 570 |  |
| 4953 | travel | `ai>tabel` | 1300 | 1× response |
| 6333 | state | `ai` | 0 | busy |
| 6333 | state | `tabel` | 0 | ok |

**Tekstalternatief:** Wat belooft iedereen?. Verschijnt: Teksten, Assistent, Tabel. Een pakketje data reist van Concurrenten naar Teksten. Een pakketje data reist van Teksten naar Assistent. Een antwoord reist van Assistent naar Tabel. Assistent wordt bezig. Tabel wordt gelukt.

### 3. De belangrijkste regel: wat zeggen ze allemaal?

**Soort:** Probleem · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

Vraag om één extra regel: wat zeggen ze allemaal? Alles wat erin staat, kun jij niet meer als onderscheid gebruiken, hoe waar het ook is. Gebruik concurrentieteksten om te schrappen, niet om te kiezen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op concurrenten, zoekmachine, teksten, ai, tabel |
| 120 | highlight | `tabel` | 260 | aan |
| 120 | state | `ai` | 0 | idle |
| 120 | state | `tabel` | 0 | warn |
| 1020 | highlight | `tabel` | 260 | uit |

**Tekstalternatief:** De belangrijkste regel: wat zeggen ze allemaal?. Assistent wordt rustig. Tabel wordt een waarschuwing.

### 4. Zoekvragen: de twijfels vóór de koop

**Soort:** Techniek · **duur tijdlijn:** 2275 ms · **wat verandert:** Zoekvragen, Zoekmachine → Zoekvragen

**Uitleg**

Mensen typen in een zoekmachine wat ze niemand durven te vragen. Noteer de suggesties en de 'mensen vragen ook'-blokken. Vraag je het een assistent, behandel het antwoord dan als hypothese: een model weet niet wat mensen typen, het weet wat plausibel klinkt.

> **Zoekvolume is niet het punt.** Je doet dit om de taal en de twijfels van je klant te leren. Een vraag die honderd keer per maand wordt gezocht en die geen concurrent beantwoordt, is voor een campagne waardevoller dan een term waar iedereen op schrijft.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `vragen` | 560 | van below |
| 0 | focus | `camera` | 900 | op concurrenten, zoekmachine, teksten, ai, tabel, vragen |
| 308 | draw | `zoekmachine>vragen` | 587 |  |
| 895 | travel | `zoekmachine>vragen` | 1300 | 1× data |
| 2275 | state | `vragen` | 0 | ok |
| 2275 | state | `tabel` | 0 | idle |

**Tekstalternatief:** Zoekvragen: de twijfels vóór de koop. Verschijnt: Zoekvragen. Een pakketje data reist van Zoekmachine naar Zoekvragen. Zoekvragen wordt gelukt. Tabel wordt rustig.

### 5. Het gat

**Soort:** Techniek · **duur tijdlijn:** 2886 ms · **wat verandert:** Het gat, Tabel → Het gat, Zoekvragen → Het gat

**Uitleg**

Leg de twee lijsten naast elkaar: welke klantvragen worden door geen enkele concurrent beantwoord? Vaak zijn het ongemakkelijke vragen: wat kost het echt, wat gaat er mis, hoe lang duurt het werkelijk. Precies daarom beantwoordt niemand ze.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `gat` | 560 | van below |
| 0 | focus | `camera` | 900 | op concurrenten, zoekmachine, teksten, ai, tabel, vragen, gat |
| 308 | highlight | `gat` | 260 | aan |
| 308 | draw | `tabel>gat` | 578 |  |
| 1006 | draw | `vragen>gat` | 600 |  |
| 1726 | state | `gat` | 0 | ok |
| 2626 | highlight | `gat` | 260 | uit |

**Tekstalternatief:** Het gat. Verschijnt: Het gat. Tabel leidt naar Het gat. Zoekvragen leidt naar Het gat. Het gat wordt gelukt.

### 6. Van Dijk: vier vragen, nul antwoorden

**Soort:** Voorbeeld · **duur tijdlijn:** 900 ms · **wat verandert:** Tabel → Het gat, Zoekvragen → Het gat

**Uitleg**

Vier installateurs uit de regio, allemaal 'duurzaam', 'vakkundig', 'gecertificeerd', 'persoonlijk advies'. Niemand noemde een prijs, een doorlooptijd of wat er kan misgaan. De zoekvragen: geluid voor de buren, zinvol in een oud huis, kosten per maand, wachttijd. De campagne hoefde alleen die vier eerlijk te beantwoorden, met een vaste prijs en een vaste datum erbij.

**Meetwaarden:** Zoekvragen = 4 · Beantwoord op de vier sites = 0

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op concurrenten, zoekmachine, teksten, ai, tabel, vragen, gat |
| 360 | state | `tabel` | 0 | warn |
| 360 | state | `vragen` | 0 | ok |
| 360 | state | `gat` | 0 | ok |

**Tekstalternatief:** Van Dijk: vier vragen, nul antwoorden. Tabel leidt naar Het gat. Zoekvragen leidt naar Het gat. Tabel wordt een waarschuwing. Zoekvragen wordt gelukt. Het gat wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Een assistent noemt tien vragen die mensen stellen voordat ze een installateur bellen. Wat zijn dat?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op concurrenten, zoekmachine, teksten, ai, tabel, vragen, gat |

**Keuze:** Tien vragen van een assistent

- **Een hypothese; echte zoekdata of je eigen inbox zijn betrouwbaarder** ✓ — Een model weet niet wat mensen daadwerkelijk typen; het weet wat plausibel klinkt. AI versnelt het sorteren; de zoekdata zelf haal je uit echte bronnen. *(speelt 5 gebeurtenissen)*
- **Data over wat mensen typen** ✗ — Het model geeft wat plausibel klinkt, niet wat mensen typen. Bouw je daar je boodschap op, dan beantwoord je misschien vragen die niemand stelt. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Concurrenten, Zoekmachine, Teksten, Assistent, Tabel, Zoekvragen, Het gat.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2200 ms · **wat verandert:** Concurrenten → Teksten, Teksten → Assistent, Assistent → Tabel, Zoekmachine → Zoekvragen, Tabel → Het gat, Zoekvragen → Het gat

**Uitleg**

Concurrentieteksten vertellen je wat iedereen zegt, en dus wat je moet schrappen. Zoekvragen vertellen je wat klanten willen weten voordat ze bellen, in hun eigen woorden. Het gat tussen beide is je boodschap: vragen die klanten stellen en niemand beantwoordt. AI versnelt het sorteren; de zoekdata zelf haal je uit echte bronnen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op concurrenten, zoekmachine, teksten, ai, tabel, vragen, gat |
| 120 | travel | `concurrenten>teksten` | 1300 | 1× request |
| 380 | travel | `teksten>ai` | 1300 | 1× request |
| 640 | travel | `ai>tabel` | 1300 | 1× request |
| 900 | travel | `zoekmachine>vragen` | 1300 | 1× request |
| 1160 | state | `tabel` | 0 | ok |
| 1160 | state | `vragen` | 0 | ok |
| 1160 | state | `gat` | 0 | ok |
| 1160 | state | `ai` | 0 | idle |

**Tekstalternatief:** Samengevat. Een vraag reist van Concurrenten naar Teksten. Een vraag reist van Teksten naar Assistent. Een vraag reist van Assistent naar Tabel. Een vraag reist van Zoekmachine naar Zoekvragen. Tabel leidt naar Het gat. Zoekvragen leidt naar Het gat. Tabel wordt gelukt. Zoekvragen wordt gelukt. Het gat wordt gelukt. Assistent wordt rustig.
