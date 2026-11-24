# Storyboard — Denk in workflows, niet in tools

Scène `workflow-zes-blokken` · versie 1 · les: ai-automatiseren/denk-in-workflows-niet-in-tools · Automatiseren met AI, n8n & Make · module "Denk in workflows, niet in tools"

Gegenereerd uit `src/content/scenes/workflow-zes-blokken.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- De zes blokken waar elke automatisering uit bestaat.
- Waarom "welke tool?" de verkeerde eerste vraag is.
- Hoe je een proces zó beschrijft dat je het daarna in elk platform kunt bouwen.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `formulier` | Website | Contactformulier | 1 · trigger | (-7.2, 7.2) | zichtbaar |
| `tool` | App | Make / n8n / Zapier | de tool | (-12, 0) | — |
| `input` | Document | Invoer | 2 · naam, e-mail, bericht | (-3.6, 3.6) | — |
| `logica` | Beslissing | Logica | 3 · ja/nee-vragen | (0, 0) | — |
| `crm` | Database | CRM | 4 · rij + label | (3.6, -3.6) | — |
| `melding` | Chat | Melding sales | 4 · bericht | (7.68, 2.88) | — |
| `output` | Antwoord | Lead zichtbaar | 5 · met bron | (7.2, -7.2) | — |
| `uitzondering` | Workflow | Uitzondering | 6 · geen e-mail | (4.8, 4.8) | — |
| `beheerder` | Medewerker | Beheerder | melding 'onvolledig' | (4.8, 9.6) | — |

## Verbindingen

`formulier` → `input` · `input` → `logica` · `logica` → `crm` · `logica` → `melding` · `crm` → `output` · `melding` → `output` · `logica` → `uitzondering` · `uitzondering` → `beheerder` · `tool` → `formulier`

## Stappen

### 1. De meeste automatiseringen mislukken vóór de tool

**Soort:** Probleem · **duur tijdlijn:** 1800 ms · **wat verandert:** Het contactformulier, De tool, nog zonder proces

**Uitleg**

Iemand opent n8n of Make en begint te klikken. In de demo werkt het. In productie blijkt er een geval te zijn waar niemand aan had gedacht.
Niet de tool faalde. Het proces was nooit opgeschreven. Daarom bouwen we hier eerst het proces, in zes blokken, en kiezen we de tool pas daarna.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 600 | op formulier, tool |
| 200 | enter | `tool` | 480 | van above |
| 800 | state | `tool` | 0 | warn |
| 800 | pulse | `tool` | 1000 |  |

**Tekstalternatief:** Links staat een website met een contactformulier. Daarboven verschijnt een applicatie die de automatiseringstool voorstelt, met een waarschuwing: de tool is er, het proces nog niet.

### 2. Blok 1 · Trigger: wat zet het in gang?

**Soort:** Techniek · **duur tijdlijn:** 650 ms · **wat verandert:** Trigger: formulier verstuurd

**Uitleg**

Een formulier dat wordt verstuurd, een e-mail die binnenkomt, een vast tijdstip, een nieuwe rij in een spreadsheet. Schrijf de trigger op in één zin: "Zodra iemand het contactformulier op de website verstuurt."

**Meetwaarden:** Blokken beschreven = 1 van 6

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | exit | `tool` | 360 |  |
| 0 | focus | `camera` | 650 | op formulier, input |
| 300 | highlight | `formulier` | 350 | aan |
| 500 | state | `formulier` | 0 | ok |

**Tekstalternatief:** De tool vervaagt. Het contactformulier licht op: dit is de trigger.

### 3. Blok 2 · Input: welke gegevens komen binnen?

**Soort:** Techniek · **duur tijdlijn:** 1750 ms · **wat verandert:** Invoer als lijst van velden

**Uitleg**

Precies welke velden, in welk formaat. Naam, e-mail, bedrijf, bericht, en de pagina waar het formulier stond. Vaag hier, is stuk verderop.

**Meetwaarden:** Blokken beschreven = 2 van 6

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `input` | 480 | van below |
| 0 | focus | `camera` | 650 | op formulier, input |
| 400 | draw | `formulier-input` | 400 |  |
| 850 | travel | `formulier-input` | 650 | 1× request |
| 850 | highlight | `formulier` | 300 | uit |
| 1450 | highlight | `input` | 300 | aan |

**Tekstalternatief:** Een document met de invoervelden verschijnt rechts van het formulier. Een pakketje reist van het formulier naar het document.

### 4. Blok 3 · Logica: wat moet er beslist worden?

**Soort:** Techniek · **duur tijdlijn:** 2500 ms · **wat verandert:** Beslissing als ja/nee-vragen

**Uitleg**

Schrijf de beslissingen als ja/nee-vragen. Is het e-mailadres zakelijk? Staat er een concrete vraag in? Is dit adres al bekend? Dit blok bepaalt welke acties volgen, en het is het blok waar de meeste fouten ontstaan.

**Meetwaarden:** Blokken beschreven = 3 van 6

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `logica` | 480 | van below |
| 0 | focus | `camera` | 650 | op formulier, input, logica |
| 400 | draw | `input-logica` | 400 |  |
| 850 | travel | `input-logica` | 650 | 1× request |
| 850 | highlight | `input` | 300 | uit |
| 1500 | state | `logica` | 0 | busy |
| 1500 | pulse | `logica` | 1000 |  |

**Tekstalternatief:** Een beslisknoop verschijnt. De invoer reist ernaartoe; de knoop gaat aan het werk.

### 5. Blok 4 · Actie: wat gebeurt er?

**Soort:** Techniek · **duur tijdlijn:** 1800 ms · **wat verandert:** CRM-rij met label, Melding naar sales

**Uitleg**

In volgorde: een rij in het CRM, een label, een bericht naar het saleskanaal, een conceptmail klaarzetten. Elke actie is één concrete handeling in één systeem.

**Meetwaarden:** Blokken beschreven = 4 van 6

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `crm` | 480 | van below |
| 160 | enter | `melding` | 480 | van below |
| 0 | focus | `camera` | 700 | op input, logica, crm, melding |
| 400 | state | `logica` | 0 | ok |
| 500 | draw | `logica-crm` | 400 |  |
| 650 | draw | `logica-melding` | 400 |  |
| 1000 | travel | `logica-crm` | 600 | 1× request |
| 1200 | travel | `logica-melding` | 600 | 1× request |
| 1600 | state | `crm` | 0 | ok |
| 1800 | state | `melding` | 0 | ok |

**Tekstalternatief:** Twee acties verschijnen: een database (het CRM) en een chatvenster (de melding). Vanuit de beslisknoop reizen pakketjes naar beide.

### 6. Blok 5 · Output: wat is het resultaat, en waar vind je het terug?

**Soort:** Techniek · **duur tijdlijn:** 2000 ms · **wat verandert:** Lead zichtbaar met bron

**Uitleg**

De lead is zichtbaar in het CRM, met label en bron, en er ligt een melding met een link. Wie later vraagt "wat is hiermee gebeurd?" moet het antwoord kunnen zien zonder de automatisering te openen.

**Meetwaarden:** Blokken beschreven = 5 van 6

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `output` | 480 | van below |
| 0 | focus | `camera` | 700 | op logica, crm, melding, output |
| 400 | draw | `crm-output` | 400 |  |
| 550 | draw | `melding-output` | 400 |  |
| 950 | travel | `crm-output` | 550 | 1× response |
| 1100 | travel | `melding-output` | 550 | 1× response |
| 1650 | highlight | `output` | 350 | aan |
| 1700 | state | `output` | 0 | ok |

**Tekstalternatief:** Een resultaatblok verschijnt rechts. Pakketjes komen aan vanuit het CRM en de melding; het resultaat licht op.

### 7. Blok 6 · Uitzondering: wat als de input niet is wat je verwachtte?

**Soort:** Voorbeeld · **duur tijdlijn:** 1050 ms · **wat verandert:** Uitzonderingspad, Beheerder

**Uitleg**

Formulier half ingevuld, bijlage te groot, CRM onbereikbaar. Dit blok wordt het vaakst vergeten, en het is de meest voorkomende reden dat automatiseringen stilletjes stukgaan.
Kies wat de flow doet als het e-mailadres ontbreekt.

**Meetwaarden:** Blokken beschreven = 6 van 6

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `uitzondering` | 480 | van below |
| 160 | enter | `beheerder` | 480 | van below |
| 0 | focus | `camera` | 700 | op logica, crm, uitzondering, beheerder |
| 450 | draw | `logica-uitzondering` | 420 |  |
| 650 | draw | `uitzondering-beheerder` | 400 |  |

**Keuze:** Het e-mailadres ontbreekt. Wat doet de flow?

- **Toch een rij in het CRM aanmaken** ✗ — Dan staat er een lead zonder contactgegevens tussen de echte leads. Niemand kan hem opvolgen, en de teller klopt niet meer. *(speelt 3 gebeurtenissen)*
- **Niet in het CRM; melding 'onvolledig' naar de beheerder** ✓ — Het CRM blijft schoon en iemand ziet dat er iets te herstellen is. Dat is blok zes: een afspraak over wat er gebeurt als het misgaat. *(speelt 5 gebeurtenissen)*

**Tekstalternatief:** Onder de beslisknoop verschijnt een uitzonderingsblok met een pad naar een beheerder. Een keuze bepaalt of een onvolledige inzending toch het CRM in gaat, of als melding bij de beheerder komt.

### 8. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 700 ms · **wat verandert:** Nadruk op de blokken

**Uitleg**

Een klant verstuurt het formulier twee keer en krijgt twee bevestigingen. In welk blok zit de fout?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 700 | op formulier, input, logica, crm, melding, output |

**Keuze:** Twee inzendingen, twee bevestigingen. Welk blok?

- **Trigger** ✗ — De trigger deed precies wat hij moest doen: hij ging twee keer af, want er kwamen twee inzendingen. *(speelt 2 gebeurtenissen)*
- **Logica** ✓ — De vraag "is deze inzending al behandeld?" ontbrak. Ontdubbelen is een beslissing, dus blok drie. *(speelt 3 gebeurtenissen)*
- **Actie** ✗ — De actie voerde uit wat de logica vroeg. Twee keer, omdat de logica niet zag dat het dezelfde klant was. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** De hele keten staat in beeld. De keuze wijst het blok aan waar de fout zit.

### 9. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2400 ms · **wat verandert:** De hele workflow in één beeld

**Uitleg**

Elke automatisering bestaat uit zes blokken: trigger, input, logica, actie, output, uitzondering. Schrijf ze op vóór je bouwt; dan is bouwen een uur in plaats van een week. Tools zijn uitwisselbaar, het proces niet.

**Meetwaarden:** Blokken beschreven = 6 van 6 · klaar om te bouwen

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 800 | op formulier, input, logica, crm, melding, output, uitzondering, beheerder |
| 0 | state | `crm` | 0 | ok |
| 0 | state | `logica` | 0 | ok |
| 600 | travel | `formulier-input` | 450 | 1× request |
| 1050 | travel | `input-logica` | 450 | 1× request |
| 1500 | travel | `logica-crm` | 450 | 1× request |
| 1950 | travel | `crm-output` | 450 | 1× response |

**Tekstalternatief:** Alle zes blokken staan in beeld met hun verbindingen. Een pakketje loopt de hele keten af, van formulier tot zichtbare lead.
