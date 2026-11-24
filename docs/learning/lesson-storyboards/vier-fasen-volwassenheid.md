# Storyboard — Verkennen, adopteren, integreren, opschalen

Scène `vier-fasen-volwassenheid` · versie 1 · les: ai-operating-system/verkennen-adopteren-integreren-opschalen · AI Operating System voor je bedrijf · module "AI-volwassenheid"

Gegenereerd uit `src/content/scenes/vier-fasen-volwassenheid.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- De vier fasen van AI-volwassenheid en waaraan je ze herkent.
- Waarom intensief gebruik door een paar collega's nog geen adoptie is.
- Per fase de valkuil en de toegangseis voor de volgende.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `verkennen` | Mens | Verkennen | individueel, zonder structuur | (-8.51, 0.56) | — |
| `adopteren` | Team | Adopteren | afspraken, zakelijke tools, eerste meting | (-3.98, -3.98) | — |
| `integreren` | Workflow | Integreren | AI zit in processen | (0.56, -8.51) | — |
| `opschalen` | Organisatie | Opschalen | meerdere processen, ROI per kwartaal | (8.51, -0.56) | — |
| `register` | Spreadsheet | Register | hoeveel privé-accounts? | (3.98, 3.98) | — |
| `meting` | Rapport | Eén getal | vóór en ná | (-0.56, 8.51) | — |

## Verbindingen

`register` → `verkennen` · `meting` → `verkennen` · `verkennen` → `adopteren` · `adopteren` → `integreren` · `integreren` → `opschalen`

## Stappen

### 1. Vier fasen, over het bedrijf

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Verkennen, Adopteren, Integreren, Opschalen

**Uitleg**

Verkennen, adopteren, integreren, opschalen. De fasen zeggen iets over je bedrijf, niet over de vaardigheid van individuen. Eén briljante collega die alles met AI doet, maakt je bedrijf niet volwassener. Een team van tien dat met dezelfde afspraken drie taken sneller doet, wel. Bijna elk bedrijf schat zichzelf te hoog in.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `verkennen` | 560 | van below |
| 90 | enter | `adopteren` | 560 | van below |
| 180 | enter | `integreren` | 560 | van below |
| 270 | enter | `opschalen` | 560 | van below |
| 0 | focus | `camera` | 900 | op verkennen, adopteren, integreren, opschalen |

**Tekstalternatief:** Vier fasen, over het bedrijf. Verschijnt: Verkennen, Adopteren, Integreren, Opschalen.

### 2. Verkennen: de grootste valkuil

**Soort:** Probleem · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

Een paar mensen gebruiken AI uit eigen beweging, vaak met gratis of privé-accounts. Geen afspraken over gegevens, niemand meet iets. De valkuil: denken dat je verder bent dan je bent. Intensief gebruik door enkelen voelt als voortgang. Het is nieuwsgierigheid, en die is waardevol, maar het is geen manier van werken.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op verkennen, adopteren, integreren, opschalen |
| 120 | highlight | `verkennen` | 260 | aan |
| 120 | state | `verkennen` | 0 | warn |
| 1020 | highlight | `verkennen` | 260 | uit |

**Tekstalternatief:** Verkennen: de grootste valkuil. Verkennen wordt een waarschuwing.

### 3. Toegangseis voor adopteren

**Soort:** Techniek · **duur tijdlijn:** 17398 ms · **wat verandert:** Register, Eén getal, Register → Verkennen, Eén getal → Verkennen, Verkennen → Adopteren

**Uitleg**

Een eerlijk register, één gekozen zakelijke omgeving, één taak waarvan je weet hoeveel tijd hij nu kost. Adopteren is dan: zakelijke accounts met verwerkersovereenkomst, een A4-beleid dat mensen kennen, een gedeelde werkwijze, een meting voor en na. Licenties zijn geen adoptie; gebruik is adoptie.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `register` | 560 | van below |
| 90 | enter | `meting` | 560 | van below |
| 0 | focus | `camera` | 900 | op verkennen, adopteren, integreren, opschalen, register, meting |
| 398 | draw | `register>verkennen` | 770 |  |
| 1168 | travel | `register>verkennen` | 5682 | 1× data |
| 6930 | draw | `meting>verkennen` | 770 |  |
| 7700 | travel | `meting>verkennen` | 5679 | 1× data |
| 13459 | draw | `verkennen>adopteren` | 620 |  |
| 14079 | travel | `verkennen>adopteren` | 3239 | 1× ok |
| 17398 | state | `register` | 0 | ok |
| 17398 | state | `meting` | 0 | ok |
| 17398 | state | `verkennen` | 0 | ok |
| 17398 | state | `adopteren` | 0 | ok |

**Tekstalternatief:** Toegangseis voor adopteren. Verschijnt: Register, Eén getal. Een pakketje data reist van Register naar Verkennen. Een pakketje data reist van Eén getal naar Verkennen. Een bevestiging reist van Verkennen naar Adopteren. Register wordt gelukt. Eén getal wordt gelukt. Verkennen wordt gelukt. Adopteren wordt gelukt.

### 4. Integreren en opschalen

**Soort:** Techniek · **duur tijdlijn:** 10588 ms · **wat verandert:** Adopteren → Integreren, Integreren → Opschalen

**Uitleg**

Integreren: standaardbriefings, een gedeelde bedrijfscontext, controle ingepland als werk, een leerplan per rol. Valkuil: automatiseren zonder uitzonderingen te ontwerpen. Opschalen: nieuwe toepassingen via een vaste route, een eigenaar, ROI per kwartaal in vijf soorten. Valkuil: tempo boven controle; dan gaan mensen om de route heen en zit je weer in verkennen, met meer tools.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op verkennen, adopteren, integreren, opschalen, register, meting |
| 120 | draw | `adopteren>integreren` | 620 |  |
| 740 | travel | `adopteren>integreren` | 3239 | 1× ok |
| 4059 | draw | `integreren>opschalen` | 770 |  |
| 4829 | travel | `integreren>opschalen` | 5679 | 1× ok |
| 10588 | state | `integreren` | 0 | ok |
| 10588 | state | `opschalen` | 0 | ok |

**Tekstalternatief:** Integreren en opschalen. Een bevestiging reist van Adopteren naar Integreren. Een bevestiging reist van Integreren naar Opschalen. Integreren wordt gelukt. Opschalen wordt gelukt.

### 5. Je fase is de laagste die past

**Soort:** Techniek · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

Niet de hoogste. De fase wordt bepaald door je zwakste onderdeel, want dat breekt als je verder bouwt. Jaren en licenties zeggen niets. Van Dijk werkte al anderhalf jaar met AI en dacht aan integreren; het register zei verkennen, met één been in adopteren. Even slikken, en toen een opluchting: de volgende stap was ineens klein en duidelijk.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op verkennen, adopteren, integreren, opschalen, register, meting |
| 120 | highlight | `register` | 260 | aan |
| 1020 | highlight | `register` | 260 | uit |

**Tekstalternatief:** Je fase is de laagste die past. In beeld: Verkennen, Adopteren, Integreren, Opschalen, Register, Eén getal.

### 6. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Drie collega's gebruiken AI dagelijks, de rest niet, er zijn geen afspraken. Welke fase?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op verkennen, adopteren, integreren, opschalen, register, meting |

**Keuze:** Welke fase?

- **Verkennen: individueel gebruik zonder structuur** ✓ — Intensief gebruik door enkelen is nog geen adoptie. De stap ernaartoe: afspraken, een zakelijke omgeving, één taak met een nulmeting. *(speelt 3 gebeurtenissen)*
- **Adopteren, want het gebruik is intensief** ✗ — Adoptie is dat mensen met gedeelde afspraken een concrete taak anders doen en dat je dat kunt meten. Zonder afspraken ben je nog aan het verkennen, hoe vaak je ook inlogt. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Verkennen, Adopteren, Integreren, Opschalen, Register, Eén getal.

### 7. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 6839 ms · **wat verandert:** Register → Verkennen, Eén getal → Verkennen, Verkennen → Adopteren, Adopteren → Integreren, Integreren → Opschalen

**Uitleg**

Vier fasen: verkennen, adopteren, integreren, opschalen. Ze gaan over het bedrijf, niet over individuen. Elke fase heeft een toegangseis; springen kost later meer tijd dan het nu bespaart. De grootste valkuil zit bij verkennen. Je fase is de laagste fase die past.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op verkennen, adopteren, integreren, opschalen, register, meting |
| 120 | travel | `register>verkennen` | 5682 | 1× request |
| 380 | travel | `meting>verkennen` | 5679 | 1× request |
| 640 | travel | `verkennen>adopteren` | 3239 | 1× request |
| 900 | travel | `adopteren>integreren` | 3239 | 1× request |
| 1160 | travel | `integreren>opschalen` | 5679 | 1× request |
| 1420 | state | `verkennen` | 0 | ok |
| 1420 | state | `adopteren` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Register naar Verkennen. Een vraag reist van Eén getal naar Verkennen. Een vraag reist van Verkennen naar Adopteren. Een vraag reist van Adopteren naar Integreren. Een vraag reist van Integreren naar Opschalen. Verkennen wordt gelukt. Adopteren wordt gelukt.
