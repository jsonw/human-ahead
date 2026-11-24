# Storyboard — AI-beleid op één A4

Scène `governance-vijf-onderdelen` · versie 1 · les: ai-operating-system/eigenaarschap-goedgekeurde-tools-gegevensomgang-controle-risiconiveaus · AI Operating System voor je bedrijf · module "Governance"

Gegenereerd uit `src/content/scenes/governance-vijf-onderdelen.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- De vijf onderdelen van een AI-beleid dat op één A4 past.
- Waarom risiconiveaus het verschil maken tussen een beleid dat werkt en een beleid dat wordt omzeild.
- Waarom eigen voorbeelden bij groen, oranje en rood het beleid onthoudbaar maken.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `a4` | Document | AI-beleid op één A4 | een werkafspraak | (-7.28, 1.91) | — |
| `medewerker` | Mens | Medewerker | moet het kunnen navertellen | (-4.22, -1.16) | — |
| `eigenaar` | Medewerker | Eigenaarschap | één naam, één datum | (-1.16, -4.22) | — |
| `tools` | Services | Goedgekeurde tools | bij naam, met accounttype | (1.91, -7.28) | — |
| `gegevens` | Triage | Gegevensomgang | groen, oranje, rood | (5.75, -0.37) | — |
| `controle` | Goedkeuring | Controle | een mens leest wat naar buiten gaat | (2.69, 2.69) | — |
| `risico` | Grens | Risiconiveaus | laag, midden, hoog | (-0.37, 5.75) | — |

## Verbindingen

`a4` → `medewerker` · `eigenaar` → `a4` · `tools` → `a4` · `gegevens` → `a4` · `controle` → `a4` · `risico` → `a4`

## Stappen

### 1. Geen juridisch document, een werkafspraak

**Soort:** Idee · **duur tijdlijn:** 3142 ms · **wat verandert:** AI-beleid op één A4, Medewerker, AI-beleid op één A4 → Medewerker

**Uitleg**

Dit mag, zo doen we het, hier kijkt een mens, en bij twijfel vraag je die persoon. Een beleid van twintig pagina's leest niemand. Een beleid dat alleen verbiedt, verplaatst het gebruik naar privé-accounts waar je het niet meer ziet. Vijf onderdelen; de volgorde op het A4 mag anders, de onderdelen niet.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `a4` | 560 | van below |
| 90 | enter | `medewerker` | 560 | van below |
| 0 | focus | `camera` | 900 | op a4, medewerker |
| 398 | draw | `a4>medewerker` | 555 |  |
| 953 | travel | `a4>medewerker` | 2189 | 1× data |

**Tekstalternatief:** Geen juridisch document, een werkafspraak. Verschijnt: AI-beleid op één A4, Medewerker. Een pakketje data reist van AI-beleid op één A4 naar Medewerker.

### 2. Eigenaarschap en goedgekeurde tools

**Soort:** Techniek · **duur tijdlijn:** 13011 ms · **wat verandert:** Eigenaarschap, Goedgekeurde tools, Eigenaarschap → AI-beleid op één A4, Goedgekeurde tools → AI-beleid op één A4

**Uitleg**

Eén naam, niet 'de directie'. Die persoon houdt de toollijst bij, beantwoordt vragen en loopt het A4 elk half jaar na. Tools bij naam mét accounttype: 'de zakelijke assistent via het bedrijfsaccount' is een regel; een toolnaam zonder accounttype niet, want daar valt het gratis account van een collega ook onder. Plus één zin over de route voor iets nieuws.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `eigenaar` | 560 | van below |
| 90 | enter | `tools` | 560 | van below |
| 0 | focus | `camera` | 900 | op a4, medewerker, eigenaar, tools |
| 398 | draw | `eigenaar>a4` | 690 |  |
| 1088 | travel | `eigenaar>a4` | 4375 | 1× data |
| 5543 | draw | `tools>a4` | 824 |  |
| 6367 | travel | `tools>a4` | 6564 | 1× data |
| 13011 | state | `eigenaar` | 0 | ok |
| 13011 | state | `tools` | 0 | ok |

**Tekstalternatief:** Eigenaarschap en goedgekeurde tools. Verschijnt: Eigenaarschap, Goedgekeurde tools. Een pakketje data reist van Eigenaarschap naar AI-beleid op één A4. Een pakketje data reist van Goedgekeurde tools naar AI-beleid op één A4. Eigenaarschap wordt gelukt. Goedgekeurde tools wordt gelukt.

### 3. Gegevensomgang: groen, oranje, rood

**Soort:** Techniek · **duur tijdlijn:** 6613 ms · **wat verandert:** Gegevensomgang, Gegevensomgang → AI-beleid op één A4

**Uitleg**

Groen mag in elke goedgekeurde tool: websiteteksten, geanonimiseerde voorbeelden. Oranje alleen in de zakelijke omgeving met verwerkersovereenkomst en training uit: klantnamen, offertes, gespreksverslagen. Rood nooit: gezondheid, BSN, wachtwoorden, financiële gegevens van klanten. Twee eigen voorbeelden per categorie. 'Oranje: persoonsgegevens' onthoudt niemand; 'oranje: de intakeverslagen' onthoudt iedereen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `gegevens` | 560 | van below |
| 0 | focus | `camera` | 900 | op a4, medewerker, eigenaar, tools, gegevens |
| 308 | draw | `gegevens>a4` | 757 |  |
| 1065 | travel | `gegevens>a4` | 5468 | 1× data |
| 6613 | state | `gegevens` | 0 | ok |

**Tekstalternatief:** Gegevensomgang: groen, oranje, rood. Verschijnt: Gegevensomgang. Een pakketje data reist van Gegevensomgang naar AI-beleid op één A4. Gegevensomgang wordt gelukt.

### 4. Controle en risiconiveaus

**Soort:** Techniek · **duur tijdlijn:** 9550 ms · **wat verandert:** Controle, Risiconiveaus, Controle → AI-beleid op één A4, Risiconiveaus → AI-beleid op één A4

**Uitleg**

De kernregel: alles wat naar buiten gaat, heeft een mens gelezen en goedgekeurd. Vijf plekken waar modellen verzinnen: bronnen, cijfers, regels, citaten, lokale details. Harde grens: geen AI als beslisser over mensen. Risiconiveaus maken het werkbaar: laag vrij, midden met een leesronde in de goedgekeurde tool, hoog niet of met advies. Eén regel voor alles is te streng voor een interne memo en te los voor een klantmail.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `controle` | 560 | van below |
| 90 | enter | `risico` | 560 | van below |
| 0 | focus | `camera` | 900 | op a4, medewerker, eigenaar, tools, gegevens, controle, risico |
| 398 | draw | `controle>a4` | 657 |  |
| 1055 | travel | `controle>a4` | 3839 | 1× data |
| 4974 | draw | `risico>a4` | 657 |  |
| 5631 | travel | `risico>a4` | 3839 | 1× data |
| 9550 | state | `controle` | 0 | ok |
| 9550 | state | `risico` | 0 | ok |
| 9550 | state | `a4` | 0 | ok |

**Tekstalternatief:** Controle en risiconiveaus. Verschijnt: Controle, Risiconiveaus. Een pakketje data reist van Controle naar AI-beleid op één A4. Een pakketje data reist van Risiconiveaus naar AI-beleid op één A4. Controle wordt gelukt. Risiconiveaus wordt gelukt. AI-beleid op één A4 wordt gelukt.

### 5. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Een medewerker plakt een klantmail met naam in een gratis account. Wat zegt het beleid, en wat doe jij?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op a4, medewerker, eigenaar, tools, gegevens, controle, risico |

**Keuze:** Wat doe je?

- **Vragen waarom niet het zakelijke account, en dat account de makkelijkste route maken** ✓ — Oranje gegevens in een niet-goedgekeurde omgeving. Geen reprimande; het beleid zegt wat wél mag en hoe, en de goedgekeurde route moet de makkelijkste zijn. *(speelt 4 gebeurtenissen)*
- **Een reprimande en een verbod op AI in klantmails** ✗ — Verbieden zonder alternatief verplaatst het gebruik naar waar je het niet ziet. Dat is precies hoe het register vol privé-accounts is gekomen. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: AI-beleid op één A4, Medewerker, Eigenaarschap, Goedgekeurde tools, Gegevensomgang, Controle, Risiconiveaus.

### 6. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 7204 ms · **wat verandert:** AI-beleid op één A4 → Medewerker, Eigenaarschap → AI-beleid op één A4, Goedgekeurde tools → AI-beleid op één A4, Gegevensomgang → AI-beleid op één A4, Controle → AI-beleid op één A4, Risiconiveaus → AI-beleid op één A4

**Uitleg**

Eigenaarschap, goedgekeurde tools, gegevensomgang, controle, risiconiveaus. Eén A4. Eigen voorbeelden bij groen, oranje en rood maken het onthoudbaar. Risiconiveaus maken het werkbaar: laag vrij, midden met leesronde, hoog niet of met advies. Je interne niveaus zijn een werkafspraak; de AI-verordening heeft eigen categorieën met eigen verplichtingen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op a4, medewerker, eigenaar, tools, gegevens, controle, risico |
| 120 | travel | `a4>medewerker` | 2189 | 1× request |
| 380 | travel | `eigenaar>a4` | 4375 | 1× request |
| 640 | travel | `tools>a4` | 6564 | 1× request |
| 900 | travel | `gegevens>a4` | 5468 | 1× request |
| 1160 | travel | `controle>a4` | 3839 | 1× request |
| 1420 | travel | `risico>a4` | 3839 | 1× request |
| 1680 | state | `a4` | 0 | ok |
| 1680 | state | `medewerker` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van AI-beleid op één A4 naar Medewerker. Een vraag reist van Eigenaarschap naar AI-beleid op één A4. Een vraag reist van Goedgekeurde tools naar AI-beleid op één A4. Een vraag reist van Gegevensomgang naar AI-beleid op één A4. Een vraag reist van Controle naar AI-beleid op één A4. Een vraag reist van Risiconiveaus naar AI-beleid op één A4. AI-beleid op één A4 wordt gelukt. Medewerker wordt gelukt.
