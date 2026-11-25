# Storyboard — Een gestructureerde briefing schrijven

Scène `een-gestructureerde-briefing-schrijven` · versie 1 · les: ai-assistenten/een-gestructureerde-briefing-schrijven · Werken met ChatGPT, Claude & AI-assistenten · module "Context is belangrijker dan trucs"

Gegenereerd uit `src/content/scenes/een-gestructureerde-briefing-schrijven.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Een bedrijfscontext in vier blokken: wie je bent, voor wie, hoe je klinkt en wat je nooit zegt.
- Waarom voorbeelden van je eigen teksten meer doen dan toonregels.
- Hoe je met een karige testopdracht vindt welk blok nog te vaag is.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `wie` | Organisatie | Wie je bent | installateur, regio Amersfoort | (-13.98, 3.66) | — |
| `lezer` | Klant | Voor wie | particulier: geluid, kosten | (-8.1, -2.22) | — |
| `toon` | Documenten | Hoe je klinkt | vier regels, twee eigen mails | (-2.22, -8.1) | — |
| `nooit` | Grens | Wat je nooit zegt | geen datum buiten de offerte | (3.66, -13.98) | — |
| `context` | Document | Bedrijfscontext | driekwart pagina, met datum | (11.04, -0.72) | — |
| `assistent` | AI-assistent | Assistent | nieuw gesprek, kale opdracht | (5.16, 5.16) | — |
| `test` | Antwoord | Testmail | begon met 'Bedankt voor…' | (-0.72, 11.04) | — |

## Verbindingen

`wie` → `context` · `lezer` → `context` · `toon` → `context` · `nooit` → `context` · `context` → `assistent` · `assistent` → `test` · `test` → `nooit`

## Stappen

### 1. Eén pagina, vier blokken

**Soort:** Idee · **duur tijdlijn:** 920 ms · **wat verandert:** Wie je bent, Voor wie, Hoe je klinkt, Wat je nooit zegt, Bedrijfscontext

**Uitleg**

Alles wat je tot nu toe per opdracht typte over je bedrijf, schrijf je één keer goed op. Een bedrijfscontext in vier blokken: wie je bent, voor wie je werkt, hoe je klinkt en wat je nooit zegt. Elk blok is kort en feitelijk. Het resultaat is een document van maximaal één pagina dat je als projectkennis gebruikt, of aan het begin van elk gesprek plakt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `wie` | 560 | van below |
| 90 | enter | `lezer` | 560 | van below |
| 180 | enter | `toon` | 560 | van below |
| 270 | enter | `nooit` | 560 | van below |
| 360 | enter | `context` | 560 | van below |
| 0 | focus | `camera` | 900 | op wie, lezer, toon, nooit, context |

**Tekstalternatief:** Eén pagina, vier blokken. Verschijnt: Wie je bent, Voor wie, Hoe je klinkt, Wat je nooit zegt, Bedrijfscontext.

### 2. Blok 1: wie je bent, in feiten

**Soort:** Techniek · **duur tijdlijn:** 900 ms · **wat verandert:** Wie je bent · Bedrijfscontext

**Uitleg**

Vijf tot acht regels. Wat je doet, in de woorden die een klant zou gebruiken: niet 'integrale interieuroplossingen' maar 'we richten kantoren en winkels in'. Voor welke klanten en in welke regio. Wat je onderscheidt, in één zin. Wat je níet doet, als klanten dat vaak verwachten. Schrijf het zoals je het aan een nieuwe collega op de eerste ochtend zou vertellen. Geen missie, geen visie. Feiten.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op wie, lezer, toon, nooit, context |
| 120 | draw | `wie>context` | 600 |  |
| 840 | state | `wie` | 0 | ok |

**Tekstalternatief:** Blok 1: wie je bent, in feiten. Wie je bent hoort bij Bedrijfscontext. Wie je bent wordt gelukt.

### 3. Blok 2: voor wie je schrijft

**Soort:** Techniek · **duur tijdlijn:** 2000 ms · **wat verandert:** Voor wie · Bedrijfscontext

**Uitleg**

Beschrijf de persoon die je mails en offertes echt opent. Wat is zijn situatie als hij jouw tekst leest? Wat weet hij al en wat moet je uitleggen? En waar maakt hij zich zorgen over? Dit is de belangrijkste regel van het blok. Een model dat de zorg van de lezer kent, schrijft er vanzelf naartoe.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op wie, lezer, toon, nooit, context |
| 120 | highlight | `lezer` | 260 | aan |
| 120 | draw | `lezer>context` | 600 |  |
| 840 | state | `lezer` | 0 | ok |
| 1740 | highlight | `lezer` | 260 | uit |

**Tekstalternatief:** Blok 2: voor wie je schrijft. Voor wie hoort bij Bedrijfscontext. Voor wie wordt gelukt.

### 4. Blok 3: hoe je klinkt, met bewijs

**Soort:** Techniek · **duur tijdlijn:** 2000 ms · **wat verandert:** Hoe je klinkt · Bedrijfscontext

**Uitleg**

Deel één: drie tot vijf toonregels, concreet en controleerbaar. 'Je-vorm. Korte zinnen. Geen uitroeptekens.' Deel twee doet het werk: twee of drie teksten van jezelf waarin je klinkt zoals je wilt klinken, letterlijk geplakt onder het kopje 'Zo klinken wij'. Voorbeelden sturen het model harder dan welke beschrijving ook.

> **Kies je eigen teksten.** Kies teksten die je zelf hebt geschreven, niet teksten die eerder door een assistent zijn gemaakt. Anders leer je het model zijn eigen gemiddelde terug, en klink je over een maand als iedereen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op wie, lezer, toon, nooit, context |
| 120 | highlight | `toon` | 260 | aan |
| 120 | draw | `toon>context` | 600 |  |
| 840 | state | `toon` | 0 | ok |
| 1740 | highlight | `toon` | 260 | uit |

**Tekstalternatief:** Blok 3: hoe je klinkt, met bewijs. Hoe je klinkt hoort bij Bedrijfscontext. Hoe je klinkt wordt gelukt.

### 5. Blok 4: wat je nooit zegt

**Soort:** Techniek · **duur tijdlijn:** 900 ms · **wat verandert:** Wat je nooit zegt · Bedrijfscontext

**Uitleg**

Vijf tot tien regels. Woorden die je niet gebruikt, beloftes die je nooit doet, onderwerpen waar je je niet over uitspreekt, en dingen die je nooit doet zonder mens: kortingen toezeggen, een afspraak bevestigen, een klacht afsluiten. Deze niet-lijst voorkomt meer fouten dan alle toonregels samen. Formuleer elke regel als een verbod dat het model kan controleren.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op wie, lezer, toon, nooit, context |
| 120 | draw | `nooit>context` | 600 |  |
| 840 | state | `nooit` | 0 | ok |
| 840 | state | `context` | 0 | ok |

**Tekstalternatief:** Blok 4: wat je nooit zegt. Wat je nooit zegt hoort bij Bedrijfscontext. Wat je nooit zegt wordt gelukt. Bedrijfscontext wordt gelukt.

### 6. Test het op een kale opdracht

**Soort:** Voorbeeld · **duur tijdlijn:** 6094 ms · **wat verandert:** Assistent, Testmail, Bedrijfscontext → Assistent, Assistent → Testmail, Testmail → Wat je nooit zegt

**Uitleg**

Plak je bedrijfscontext als eerste bericht in een nieuw gesprek en geef een bewust karige opdracht: 'Schrijf een korte mail aan een klant die vraagt of we volgende week kunnen beginnen.' Klinkt het als jouw voorbeelden? Richt het zich tot de lezer uit blok 2? Overtreedt het iets uit je niet-lijst? Elke misser wijst naar een blok dat nog te vaag is.
De eerste test bij Van Dijk leverde een mail op die begon met 'Bedankt voor je interesse in Van Dijk Installatie'. Dat stond niet in de niet-lijst, en nu wel.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `assistent` | 560 | van below |
| 90 | enter | `test` | 560 | van below |
| 0 | focus | `camera` | 900 | op wie, lezer, toon, nooit, context, assistent, test |
| 398 | highlight | `nooit` | 260 | aan |
| 398 | draw | `context>assistent` | 528 |  |
| 926 | travel | `context>assistent` | 1300 | 1× data |
| 2306 | draw | `assistent>test` | 528 |  |
| 2834 | travel | `assistent>test` | 1300 | 1× response |
| 4214 | draw | `test>nooit` | 600 |  |
| 4934 | state | `test` | 0 | warn |
| 4934 | state | `nooit` | 0 | ok |
| 5834 | highlight | `nooit` | 260 | uit |

**Tekstalternatief:** Test het op een kale opdracht. Verschijnt: Assistent, Testmail. Een pakketje data reist van Bedrijfscontext naar Assistent. Een antwoord reist van Assistent naar Testmail. Testmail leidt naar Wat je nooit zegt. Testmail wordt een waarschuwing. Wat je nooit zegt wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je wilt voorkomen dat je mails als reclame klinken. Welke regel zet je in de niet-lijst?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op wie, lezer, toon, nooit, context, assistent, test |

**Keuze:** Welke regel kan het model controleren?

- **Nooit het woord 'aanbieding'** ✓ — Formuleer elke regel als een verbod dat het model kan controleren. 'Nooit het woord aanbieding' kan het controleren. *(speelt 4 gebeurtenissen)*
- **Niet te commercieel** ✗ — 'Niet te commercieel' kan het model niet controleren. Het vult dan zelf in wat te commercieel is, en dat is het gemiddelde. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Wie je bent, Voor wie, Hoe je klinkt, Wat je nooit zegt, Bedrijfscontext, Assistent, Testmail.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 1680 ms · **wat verandert:** Wie je bent · Bedrijfscontext, Voor wie · Bedrijfscontext, Hoe je klinkt · Bedrijfscontext, Wat je nooit zegt · Bedrijfscontext, Bedrijfscontext → Assistent, Assistent → Testmail, Testmail → Wat je nooit zegt

**Uitleg**

Vier blokken: wie je bent, voor wie, hoe je klinkt, wat je nooit zegt. Maximaal één pagina. Voorbeelden van je eigen teksten doen meer dan toonregels; gebruik geen AI-teksten als voorbeeld. De niet-lijst bestaat uit controleerbare verboden en voorkomt de meeste fouten. Test op een karige opdracht; elke misser wijst naar een blok dat nog te vaag is.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op wie, lezer, toon, nooit, context, assistent, test |
| 120 | travel | `context>assistent` | 1300 | 1× request |
| 380 | travel | `assistent>test` | 1300 | 1× request |
| 640 | state | `wie` | 0 | ok |
| 640 | state | `lezer` | 0 | ok |
| 640 | state | `toon` | 0 | ok |
| 640 | state | `nooit` | 0 | ok |
| 640 | state | `context` | 0 | ok |
| 640 | state | `assistent` | 0 | idle |
| 640 | state | `test` | 0 | ok |

**Tekstalternatief:** Samengevat. Wie je bent hoort bij Bedrijfscontext. Voor wie hoort bij Bedrijfscontext. Hoe je klinkt hoort bij Bedrijfscontext. Wat je nooit zegt hoort bij Bedrijfscontext. Een vraag reist van Bedrijfscontext naar Assistent. Een vraag reist van Assistent naar Testmail. Testmail leidt naar Wat je nooit zegt. Wie je bent wordt gelukt. Voor wie wordt gelukt. Hoe je klinkt wordt gelukt. Wat je nooit zegt wordt gelukt. Bedrijfscontext wordt gelukt. Assistent wordt rustig. Testmail wordt gelukt.
