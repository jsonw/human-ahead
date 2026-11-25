# Storyboard — Extraheren, transformeren, classificeren en plannen

Scène `extraheren-transformeren-classificeren-en-plannen` · versie 1 · les: ai-assistenten/extraheren-transformeren-classificeren-en-plannen · Werken met ChatGPT, Claude & AI-assistenten · module "Promptpatronen"

Gegenereerd uit `src/content/scenes/extraheren-transformeren-classificeren-en-plannen.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- De vier structuurpatronen: extraheren, transformeren, classificeren en plannen.
- De ene regel die bij alle vier geldt: geef het schema vooraf.
- Waarom je 200 klantreacties niet samenvat maar eerst indeelt.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `tekst` | Documenten | Losse tekst | ruim 150 evaluaties van Van Dijk | (-12.23, 3.2) | — |
| `schema` | Document | Schema vooraf | vijf vaste categorieën plus 'overig' | (-7.09, -1.94) | — |
| `assistent` | AI-assistent | Assistent | zet tekst om in structuur | (-1.94, -7.09) | — |
| `regel` | Grens | Ontbrekende waarde | 'niet genoemd', 'overig', aannames | (3.2, -12.23) | — |
| `tabel` | Spreadsheet | Tabel | planning en communicatie: grootste groep | (9.66, -0.63) | — |
| `overig` | Map | Overig | drie reacties, apart opgevolgd | (4.51, 4.51) | — |
| `medewerker` | Medewerker | Kantoormedewerker | leest 'overig' en beslist | (-0.63, 9.66) | — |

## Verbindingen

`tekst` → `assistent` · `assistent` → `tabel` · `schema` → `assistent` · `assistent` → `overig` · `regel` → `assistent` · `tabel` → `medewerker` · `overig` → `medewerker`

## Stappen

### 1. Zonder schema bedenkt het model er zelf een

**Soort:** Probleem · **duur tijdlijn:** 4448 ms · **wat verandert:** Losse tekst, Assistent, Tabel, Losse tekst → Assistent, Assistent → Tabel

**Uitleg**

De vier patronen hebben gemeen dat ze tekst omzetten in structuur. En bij structuur geldt: als jij het schema niet geeft, bedenkt het model er zelf een. Dat schema is dan elke keer anders, en dus onbruikbaar om mee verder te werken.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `tekst` | 560 | van below |
| 90 | enter | `assistent` | 560 | van below |
| 180 | enter | `tabel` | 560 | van below |
| 0 | focus | `camera` | 900 | op tekst, assistent, tabel |
| 488 | draw | `tekst>assistent` | 600 |  |
| 1088 | travel | `tekst>assistent` | 1300 | 1× data |
| 2468 | draw | `assistent>tabel` | 600 |  |
| 3068 | travel | `assistent>tabel` | 1300 | 1× response |
| 4448 | state | `tabel` | 0 | warn |

**Tekstalternatief:** Zonder schema bedenkt het model er zelf een. Verschijnt: Losse tekst, Assistent, Tabel. Een pakketje data reist van Losse tekst naar Assistent. Een antwoord reist van Assistent naar Tabel. Tabel wordt een waarschuwing.

### 2. Geef het schema vooraf

**Soort:** Idee · **duur tijdlijn:** 2116 ms · **wat verandert:** Schema vooraf, Schema vooraf · Assistent

**Uitleg**

Extraheren: van lopende tekst naar een lijst; je geeft de velden, met naam. Transformeren: van formaat A naar B; je geeft één ingevuld voorbeeld van B. Classificeren: van losse items naar categorieën; je geeft de categorieën, plus 'overig'. Plannen: van doel naar stappen; je geeft de randvoorwaarden en de vorm van een stap. Schrijf het schema vóór je de tekst plakt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `schema` | 560 | van below |
| 0 | focus | `camera` | 900 | op tekst, assistent, tabel, schema |
| 308 | highlight | `schema` | 260 | aan |
| 308 | draw | `schema>assistent` | 528 |  |
| 956 | state | `schema` | 0 | ok |
| 956 | state | `tabel` | 0 | idle |
| 1856 | highlight | `schema` | 260 | uit |

**Tekstalternatief:** Geef het schema vooraf. Verschijnt: Schema vooraf. Schema vooraf hoort bij Assistent. Schema vooraf wordt gelukt. Tabel wordt rustig.

### 3. Extraheren en transformeren

**Soort:** Techniek · **duur tijdlijn:** 2880 ms · **wat verandert:** Losse tekst → Assistent, Assistent → Tabel

**Uitleg**

'Haal de belangrijkste informatie uit deze mail' levert een samenvatting op. 'Haal uit deze mail: naam, bedrijf, wat ze vragen, deadline, en of er een budget wordt genoemd; schrijf niet genoemd als een veld ontbreekt' levert vijf velden op die je in een spreadsheet kunt plakken.
Beschrijven hoe het doelformaat eruitziet, werkt matig. Eén ingevuld voorbeeld laten zien, werkt vrijwel altijd: 'Sam stuurt het aangepaste voorstel voor vrijdag.'

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op tekst, assistent, tabel, schema |
| 120 | travel | `tekst>assistent` | 1300 | 1× data |
| 1500 | travel | `assistent>tabel` | 1300 | 1× response |
| 2880 | state | `tabel` | 0 | ok |

**Tekstalternatief:** Extraheren en transformeren. Een pakketje data reist van Losse tekst naar Assistent. Een antwoord reist van Assistent naar Tabel. Tabel wordt gelukt.

### 4. Classificeren: categorieën en een vluchtroute

**Soort:** Techniek · **duur tijdlijn:** 3448 ms · **wat verandert:** Overig, Assistent → Overig

**Uitleg**

Zodra je wilt dat de indeling bruikbaar is, geef je de categorieën zelf. En je geeft er altijd een extra bij: 'overig, met reden'. Zonder die vluchtroute duwt het model elk item in de dichtstbijzijnde categorie, ook als het er niet in past.
Een samenvatting van 200 reacties geeft een gemiddelde, en het gemiddelde zegt dat klanten 'over het algemeen tevreden' zijn. De vijftien reacties over de ene monteur die te laat komt, verdwijnen in dat gemiddelde. Na indelen zie je ze als groep.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `overig` | 560 | van below |
| 0 | focus | `camera` | 900 | op tekst, assistent, tabel, schema, overig |
| 308 | highlight | `overig` | 260 | aan |
| 308 | draw | `assistent>overig` | 600 |  |
| 908 | travel | `assistent>overig` | 1300 | 1× response |
| 2288 | state | `overig` | 0 | ok |
| 3188 | highlight | `overig` | 260 | uit |

**Tekstalternatief:** Classificeren: categorieën en een vluchtroute. Verschijnt: Overig. Een antwoord reist van Assistent naar Overig. Overig wordt gelukt.

### 5. Plannen, en een regel voor wat ontbreekt

**Soort:** Techniek · **duur tijdlijn:** 2116 ms · **wat verandert:** Ontbrekende waarde, Ontbrekende waarde · Assistent

**Uitleg**

Een plan zonder randvoorwaarden geldt voor elk bedrijf. Geef mee hoeveel tijd je hebt, wie het gaat doen, wat er al ligt en wat er absoluut niet kan, en de vorm van een stap: wat, wie, wanneer, wat is af als het af is. Vraag daarna om de aannames.
Voeg bij alle vier de ontbrekende-waarde-regel toe. 'Schrijf niet genoemd als het ontbreekt.' 'Gebruik overig als het nergens past.' 'Noem je aannames.' Dit voorkomt gokken.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `regel` | 560 | van below |
| 0 | focus | `camera` | 900 | op tekst, assistent, tabel, schema, overig, regel |
| 308 | highlight | `regel` | 260 | aan |
| 308 | draw | `regel>assistent` | 528 |  |
| 956 | state | `regel` | 0 | ok |
| 1856 | highlight | `regel` | 260 | uit |

**Tekstalternatief:** Plannen, en een regel voor wat ontbreekt. Verschijnt: Ontbrekende waarde. Ontbrekende waarde hoort bij Assistent. Ontbrekende waarde wordt gelukt.

### 6. Van Dijk: niet of de monteur kwam, maar hoe laat

**Soort:** Voorbeeld · **duur tijdlijn:** 5356 ms · **wat verandert:** Kantoormedewerker, Tabel → Kantoormedewerker, Overig → Kantoormedewerker

**Uitleg**

Na een jaar lagen er ruim 150 antwoorden op het evaluatieformulier, nooit gelezen behalve de boze. De kantoormedewerker deelde ze in met vijf vaste categorieën en 'overig'. Planning en communicatie bleek de grootste groep: niemand wist hoe laat de monteur zou komen. De oplossing was geen AI maar een sms de avond ervoor met een tijdvak van twee uur. 'Overig' bevatte drie reacties die apart werden opgevolgd, waaronder één over een factuur die nooit was ontvangen.

> **Structuur is geen rekenwerk.** Tellen per categorie laat je het model doen als indicatie, niet als eindcijfer. Bij meer dan een paar dozijn items wil je de indeling in een spreadsheet hebben en daar laten tellen. Het model deelt in; software rekent.

**Meetwaarden:** Evaluaties = ruim 150, drie in 'overig'

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `medewerker` | 560 | van below |
| 0 | focus | `camera` | 900 | op tekst, assistent, tabel, schema, overig, regel, medewerker |
| 308 | highlight | `medewerker` | 260 | aan |
| 308 | draw | `tabel>medewerker` | 600 |  |
| 908 | travel | `tabel>medewerker` | 1300 | 1× data |
| 2288 | draw | `overig>medewerker` | 528 |  |
| 2816 | travel | `overig>medewerker` | 1300 | 1× data |
| 4196 | state | `medewerker` | 0 | ok |
| 4196 | state | `tabel` | 0 | ok |
| 4196 | state | `overig` | 0 | ok |
| 5096 | highlight | `medewerker` | 260 | uit |

**Tekstalternatief:** Van Dijk: niet of de monteur kwam, maar hoe laat. Verschijnt: Kantoormedewerker. Een pakketje data reist van Tabel naar Kantoormedewerker. Een pakketje data reist van Overig naar Kantoormedewerker. Kantoormedewerker wordt gelukt. Tabel wordt gelukt. Overig wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je hebt 200 klantreacties en wilt weten wat de grootste thema's zijn. Hoe pak je dat aan?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op tekst, assistent, tabel, schema, overig, regel, medewerker |

**Keuze:** 200 reacties. Waar begin je?

- **Eerst indelen in vaste categorieën plus 'overig', dan per groep samenvatten** ✓ — Eerst indelen, dan per groep samenvatten. Zo zie je de kleine groep als groep, en 'overig' is vaak de interessantste. *(speelt 7 gebeurtenissen)*
- **Direct laten samenvatten wat klanten vinden** ✗ — Direct samenvatten geeft een vaag gemiddelde en verliest de kleine, vaak belangrijkste groep. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Losse tekst, Assistent, Tabel, Schema vooraf, Overig, Ontbrekende waarde, Kantoormedewerker.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2460 ms · **wat verandert:** Losse tekst → Assistent, Assistent → Tabel, Schema vooraf · Assistent, Assistent → Overig, Ontbrekende waarde · Assistent, Tabel → Kantoormedewerker, Overig → Kantoormedewerker

**Uitleg**

Extraheren: noem de velden. Transformeren: laat één voorbeeld zien. Classificeren: geef de categorieën plus 'overig'. Plannen: geef de randvoorwaarden en vraag naar aannames. Geef het schema vóór je de tekst plakt, en gebruik hetzelfde schema elke keer opnieuw. Een ontbrekende-waarde-regel voorkomt dat het model gaten vult met gokken. Eerst indelen, dan samenvatten per groep.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op tekst, assistent, tabel, schema, overig, regel, medewerker |
| 120 | travel | `tekst>assistent` | 1300 | 1× request |
| 380 | travel | `assistent>tabel` | 1300 | 1× request |
| 640 | travel | `assistent>overig` | 1300 | 1× request |
| 900 | travel | `tabel>medewerker` | 1300 | 1× request |
| 1160 | travel | `overig>medewerker` | 1300 | 1× request |
| 1420 | state | `tekst` | 0 | ok |
| 1420 | state | `schema` | 0 | ok |
| 1420 | state | `regel` | 0 | ok |
| 1420 | state | `tabel` | 0 | ok |
| 1420 | state | `overig` | 0 | ok |
| 1420 | state | `medewerker` | 0 | ok |
| 1420 | state | `assistent` | 0 | idle |

**Tekstalternatief:** Samengevat. Een vraag reist van Losse tekst naar Assistent. Een vraag reist van Assistent naar Tabel. Schema vooraf hoort bij Assistent. Een vraag reist van Assistent naar Overig. Ontbrekende waarde hoort bij Assistent. Een vraag reist van Tabel naar Kantoormedewerker. Een vraag reist van Overig naar Kantoormedewerker. Losse tekst wordt gelukt. Schema vooraf wordt gelukt. Ontbrekende waarde wordt gelukt. Tabel wordt gelukt. Overig wordt gelukt. Kantoormedewerker wordt gelukt. Assistent wordt rustig.
