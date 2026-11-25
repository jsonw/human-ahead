# Storyboard — Vijf standaardworkflows

Scène `vijf-standaardworkflows` · versie 1 · les: ai-assistenten/vijf-standaardworkflows · Werken met ChatGPT, Claude & AI-assistenten · module "Projecten en herbruikbare assistenten"

Gegenereerd uit `src/content/scenes/vijf-standaardworkflows.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Vijf workflowkaarten: marketing, offertes, klantmails, onderzoek en vergaderingen.
- Elke kaart met input, twee tot vier stappen, output en een controlestap.
- De kaarten als workflows.md in je assistent, met één aanroepregel in de systeeminstructie.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `bestand` | Documenten | workflows.md | vijf kaarten in de kennis | (-16.31, 4.27) | — |
| `assistent` | AI-assistent | Assistent | voert de stappen in volgorde uit | (-9.45, -2.59) | — |
| `input` | Document | Input | bezoekaantekeningen, prijsopbouw, sjabloon | (-2.59, -9.45) | — |
| `stappen` | Workflow | Stappen | extraheren, transformeren, genereren | (4.27, -16.31) | — |
| `output` | Antwoord | Offerte + mail | klaar voor verzending | (12.88, -0.84) | — |
| `controle` | Medewerker | Controle | kantoormedewerker: alleen nog bedragen | (6.02, 6.02) | — |
| `regel` | Grens | Vraagtekenregel | 'nader te bepalen bij uitvoering' | (-0.84, 12.88) | — |

## Verbindingen

`assistent` → `stappen` · `input` → `stappen` · `stappen` → `output` · `output` → `controle` · `regel` → `stappen` · `bestand` → `assistent`

## Stappen

### 1. Een vaste opdracht, met één regel aangeroepen

**Soort:** Idee · **duur tijdlijn:** 1088 ms · **wat verandert:** Assistent, Stappen, Controle, Assistent · Stappen

**Uitleg**

Een assistent met een goede systeeminstructie weet wie je bent. Hij weet nog niet wat hij op maandagochtend moet doen. Een standaardworkflow is een vaste opdracht voor een terugkerend soort werk: wat je aanlevert, welke patronen het model in welke volgorde toepast, wat het oplevert en waar de menselijke controle zit. Je schrijft hem één keer en roept hem daarna aan met één regel.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `assistent` | 560 | van below |
| 90 | enter | `stappen` | 560 | van below |
| 180 | enter | `controle` | 560 | van below |
| 0 | focus | `camera` | 900 | op assistent, stappen, controle |
| 488 | draw | `assistent>stappen` | 600 |  |

**Tekstalternatief:** Een vaste opdracht, met één regel aangeroepen. Verschijnt: Assistent, Stappen, Controle. Assistent hoort bij Stappen.

### 2. Volgorde en kaartvorm

**Soort:** Techniek · **duur tijdlijn:** 6194 ms · **wat verandert:** Input, Offerte + mail, Input → Stappen, Stappen → Offerte + mail, Offerte + mail → Controle

**Uitleg**

Zet de vijf soorten werk in volgorde van hoeveel tijd ze je per week kosten. Het soort werk bovenaan bouw je als eerste en test je het grondigst.
Elke kaart heeft vijf regels. Naam: kort, zodat je hem kunt aanroepen. Input: wat jij aanlevert. Stappen: de patronen uit je bibliotheek, in volgorde, twee tot vier; meer wordt onbetrouwbaar. Output: precies wat eruit komt. Controle: waar jij kijkt voordat het verder gaat.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `input` | 560 | van below |
| 90 | enter | `output` | 560 | van below |
| 0 | focus | `camera` | 900 | op assistent, stappen, controle, input, output |
| 398 | draw | `input>stappen` | 528 |  |
| 926 | travel | `input>stappen` | 1300 | 1× request |
| 2306 | draw | `stappen>output` | 600 |  |
| 2906 | travel | `stappen>output` | 1300 | 1× response |
| 4286 | draw | `output>controle` | 528 |  |
| 4814 | travel | `output>controle` | 1300 | 1× response |
| 6194 | state | `stappen` | 0 | busy |
| 6194 | state | `output` | 0 | ok |

**Tekstalternatief:** Volgorde en kaartvorm. Verschijnt: Input, Offerte + mail. Een vraag reist van Input naar Stappen. Een antwoord reist van Stappen naar Offerte + mail. Een antwoord reist van Offerte + mail naar Controle. Stappen wordt bezig. Offerte + mail wordt gelukt.

### 3. De kolom Controle

**Soort:** Techniek · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

De controlestap is geen formaliteit; het is de stap die bepaalt of je de workflow kunt vertrouwen. Bij offertes zijn het de bedragen, data en beloftes. Bij klantmails is het de vraag of dit een mail is die je zelf moet schrijven. Bij onderzoek zijn het de bronnen. Elke workflow heeft er een.

> **Geen controlestap te bedenken?.** Dat is geen teken dat de workflow veilig is. Het is een teken dat je nog niet hebt bedacht wat er mis kan gaan.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op assistent, stappen, controle, input, output |
| 120 | highlight | `controle` | 260 | aan |
| 120 | state | `stappen` | 0 | idle |
| 120 | state | `controle` | 0 | busy |
| 1020 | highlight | `controle` | 260 | uit |

**Tekstalternatief:** De kolom Controle. Stappen wordt rustig. Controle wordt bezig.

### 4. Test de bovenste

**Soort:** Probleem · **duur tijdlijn:** 2880 ms · **wat verandert:** Input → Stappen, Stappen → Offerte + mail

**Uitleg**

Voer de bovenste workflow uit op een echte taak van deze week. Gaat er iets mis, dan is dat meestal één van drie dingen. De input was onvolledig: vul de kaart aan. Een stap was te vaag: gebruik de sterke versie van de patroonkaart. Of het model sloeg de volgorde over: zet 'doe deze stappen één voor één en laat per stap het resultaat zien' bovenaan.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op assistent, stappen, controle, input, output |
| 120 | travel | `input>stappen` | 1300 | 1× request |
| 1500 | travel | `stappen>output` | 1300 | 1× response |
| 2880 | state | `output` | 0 | warn |
| 2880 | state | `controle` | 0 | idle |

**Tekstalternatief:** Test de bovenste. Een vraag reist van Input naar Stappen. Een antwoord reist van Stappen naar Offerte + mail. Offerte + mail wordt een waarschuwing. Controle wordt rustig.

### 5. Van Dijk: het vraagteken in de meterkast

**Soort:** Voorbeeld · **duur tijdlijn:** 6328 ms · **wat verandert:** Vraagtekenregel, Vraagtekenregel · Stappen, Input → Stappen, Stappen → Offerte + mail, Offerte + mail → Controle

**Uitleg**

Bij Van Dijk staat Offerte bovenaan: vijftien per week. De eerste test ging mis omdat de aantekeningen een vraagteken bevatten bij het aantal groepen in de meterkast, en het model vulde 'acht' in. Nu staat bovenaan de kaart: 'Alles wat in de aantekeningen een vraagteken heeft, komt in de offerte als nader te bepalen bij uitvoering en in een aparte lijst voor de monteur.' De controle van de kantoormedewerker gaat sinds die regel alleen nog over bedragen.

**Meetwaarden:** Offertes per week = vijftien

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `regel` | 560 | van below |
| 0 | focus | `camera` | 900 | op assistent, stappen, controle, input, output, regel |
| 308 | highlight | `regel` | 260 | aan |
| 308 | draw | `regel>stappen` | 600 |  |
| 1028 | travel | `input>stappen` | 1300 | 1× request |
| 2408 | travel | `stappen>output` | 1300 | 1× response |
| 3788 | travel | `output>controle` | 1300 | 1× response |
| 5168 | state | `regel` | 0 | ok |
| 5168 | state | `output` | 0 | ok |
| 5168 | state | `controle` | 0 | ok |
| 6068 | highlight | `regel` | 260 | uit |

**Tekstalternatief:** Van Dijk: het vraagteken in de meterkast. Verschijnt: Vraagtekenregel. Vraagtekenregel hoort bij Stappen. Een vraag reist van Input naar Stappen. Een antwoord reist van Stappen naar Offerte + mail. Een antwoord reist van Offerte + mail naar Controle. Vraagtekenregel wordt gelukt. Offerte + mail wordt gelukt. Controle wordt gelukt.

### 6. Bewaar ze in je assistent

**Soort:** Techniek · **duur tijdlijn:** 3376 ms · **wat verandert:** workflows.md, workflows.md → Assistent

**Uitleg**

Zet de vijf kaarten in één bestand workflows.md en upload het als kennis in je assistent. Voeg aan de systeeminstructie één regel toe: 'Als ik een workflow bij naam noem, voer je de stappen uit workflows.md uit in die volgorde en vraag je eerst om de input die ontbreekt.' Vanaf nu is 'Workflow Klantmail, hier is de mail' een complete opdracht.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `bestand` | 560 | van below |
| 0 | focus | `camera` | 900 | op assistent, stappen, controle, input, output, regel, bestand |
| 308 | highlight | `bestand` | 260 | aan |
| 308 | draw | `bestand>assistent` | 528 |  |
| 836 | travel | `bestand>assistent` | 1300 | 1× data |
| 2216 | state | `bestand` | 0 | ok |
| 2216 | state | `assistent` | 0 | ok |
| 3116 | highlight | `bestand` | 260 | uit |

**Tekstalternatief:** Bewaar ze in je assistent. Verschijnt: workflows.md. Een pakketje data reist van workflows.md naar Assistent. workflows.md wordt gelukt. Assistent wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Bij een van je workflows kun je geen controlestap bedenken. Wat betekent dat?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op assistent, stappen, controle, input, output, regel, bestand |

**Keuze:** Geen controlestap. En nu?

- **Dat je nog niet weet wat er mis kan gaan** ✓ — Geen controlestap kunnen bedenken betekent dat je nog niet weet wat er mis kan gaan. Elke workflow heeft er een. *(speelt 4 gebeurtenissen)*
- **Dat deze workflow veilig is en zonder controle kan** ✗ — Bij offertes zijn het de bedragen, bij klantmails de vraag of je de mail zelf moet schrijven, bij onderzoek de bronnen. Een workflow zonder controle laat zulke fouten door. *(speelt 4 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Assistent, Stappen, Controle, Input, Offerte + mail, Vraagtekenregel, workflows.md.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2200 ms · **wat verandert:** Assistent · Stappen, Input → Stappen, Stappen → Offerte + mail, Offerte + mail → Controle, Vraagtekenregel · Stappen, workflows.md → Assistent

**Uitleg**

Een standaardworkflow is een vaste opdracht met input, stappen, output en een controlestap. Eén keer schrijven, met één regel aanroepen. Twee tot vier patronen per workflow; meer wordt onbetrouwbaar. Geen controlestap kunnen bedenken betekent dat je nog niet weet wat er mis kan gaan. Bouw en test de workflow die het meeste tijd kost als eerste.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op assistent, stappen, controle, input, output, regel, bestand |
| 120 | travel | `input>stappen` | 1300 | 1× request |
| 380 | travel | `stappen>output` | 1300 | 1× request |
| 640 | travel | `output>controle` | 1300 | 1× request |
| 900 | travel | `bestand>assistent` | 1300 | 1× request |
| 1160 | state | `bestand` | 0 | ok |
| 1160 | state | `assistent` | 0 | ok |
| 1160 | state | `input` | 0 | ok |
| 1160 | state | `stappen` | 0 | ok |
| 1160 | state | `output` | 0 | ok |
| 1160 | state | `controle` | 0 | ok |
| 1160 | state | `regel` | 0 | ok |

**Tekstalternatief:** Samengevat. Assistent hoort bij Stappen. Een vraag reist van Input naar Stappen. Een vraag reist van Stappen naar Offerte + mail. Een vraag reist van Offerte + mail naar Controle. Vraagtekenregel hoort bij Stappen. Een vraag reist van workflows.md naar Assistent. workflows.md wordt gelukt. Assistent wordt gelukt. Input wordt gelukt. Stappen wordt gelukt. Offerte + mail wordt gelukt. Controle wordt gelukt. Vraagtekenregel wordt gelukt.
