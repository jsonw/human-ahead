# Storyboard — Reken je eerste use case door

Scène `reken-je-eerste-use-case-door` · versie 1 · les: ai-operating-system/reken-je-eerste-use-case-door · AI Operating System voor je bedrijf · module "ROI"

Gegenereerd uit `src/content/scenes/reken-je-eerste-use-case-door.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Een use case in drie zinnen, een nulmeting, zes kostenposten, vijf opbrengstsoorten, twee kolommen.
- Omzet en vermeden kosten herkennen als aannames, ze zo markeren en over een kwartaal meten.
- Weten wanneer een case presenteerbaar is: conservatief positief na de eenmalige kosten.
- Risico als tekst laten staan; verzonnen euro's maken de case zwakker.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `nulmeting` | Rapport | Nulmeting | drie kwartier per offerte | (-11.6, -4.4) | — |
| `usecase` | Workflow | Use case | zes offertes per week | (-8, -8) | — |
| `kosten` | Spreadsheet | Zes kostenposten | eenmalig en structureel apart | (-4.4, -11.6) | — |
| `conclusie` | Document | Samenvattende zin | positief vanaf maand drie | (5.4, -5.4) | — |
| `opbrengst` | Fragmenten | Vijf opbrengsten | conservatief en realistisch | (1.8, -1.8) | — |
| `aannames` | Waarschuwing | Aannames | nabellen verhoogt conversie? | (-1.8, 1.8) | — |
| `meetdatum` | Agenda | Meetdatum | over een kwartaal | (8, 8) | — |

## Verbindingen

`nulmeting` → `usecase` · `kosten` → `usecase` · `nulmeting` → `opbrengst` · `opbrengst` → `aannames` · `meetdatum` → `aannames` · `kosten` → `conclusie` · `opbrengst` → `conclusie`

## Stappen

### 1. Een getal dat je over een kwartaal nog verdedigt

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Use case, Nulmeting, Zes kostenposten, Vijf opbrengsten

**Uitleg**

Je rekent je eerste experiment door: één taak, één tool. Niet om een mooi getal te krijgen, maar om een getal te krijgen dat je over een kwartaal nog kunt verdedigen. Op één pagina: de taak, de nulmeting, volledige kosten, opbrengst per soort in een conservatieve en een realistische variant, en een lijst met aannames.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `usecase` | 560 | van below |
| 90 | enter | `nulmeting` | 560 | van below |
| 180 | enter | `kosten` | 560 | van below |
| 270 | enter | `opbrengst` | 560 | van below |
| 0 | focus | `camera` | 900 | op usecase, nulmeting, kosten, opbrengst |

**Tekstalternatief:** Een getal dat je over een kwartaal nog verdedigt. Verschijnt: Use case, Nulmeting, Zes kostenposten, Vijf opbrengsten.

### 2. Stap 1 en 2: use case en nulmeting

**Soort:** Techniek · **duur tijdlijn:** 900 ms · **wat verandert:** Nulmeting · Use case

**Uitleg**

Welke taak, wie doet hem, hoe vaak, met welke tool, en wat precies verandert. Kun je de verandering niet in drie zinnen beschrijven, dan is de use case nog niet scherp genoeg om door te rekenen.
Gebruik de cijfers van een week bijhouden: minuten per keer, keren per week, wie. Heb je die niet, schrijf dan een schatting op met het woord 'aanname' ernaast en een datum waarop je hem vervangt door een meting. Noteer ook één kwaliteitsmaat: correcties achteraf, vragen van klanten, herwerk.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op usecase, nulmeting, kosten, opbrengst |
| 120 | draw | `nulmeting>usecase` | 578 |  |
| 818 | state | `usecase` | 0 | ok |
| 818 | state | `nulmeting` | 0 | ok |

**Tekstalternatief:** Stap 1 en 2: use case en nulmeting. Nulmeting hoort bij Use case. Use case wordt gelukt. Nulmeting wordt gelukt.

### 3. Stap 3: tel de kosten volledig

**Soort:** Techniek · **duur tijdlijn:** 1978 ms · **wat verandert:** Zes kostenposten · Use case

**Uitleg**

Zes posten, elk met een getal of een eerlijk 'nul': licenties per maand, opzetten, leren, controleren, fouten, beheer. Zet eenmalige en structurele kosten apart. Een case die in maand één negatief is en vanaf maand drie positief, is een normale case; dat moet je kunnen laten zien.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op usecase, nulmeting, kosten, opbrengst |
| 120 | highlight | `kosten` | 260 | aan |
| 120 | draw | `kosten>usecase` | 578 |  |
| 818 | state | `kosten` | 0 | ok |
| 1718 | highlight | `kosten` | 260 | uit |

**Tekstalternatief:** Stap 3: tel de kosten volledig. Zes kostenposten hoort bij Use case. Zes kostenposten wordt gelukt.

### 4. Stap 4: vijf soorten opbrengst, twee keer

**Soort:** Techniek · **duur tijdlijn:** 4246 ms · **wat verandert:** Aannames, Nulmeting → Vijf opbrengsten, Vijf opbrengsten → Aannames

**Uitleg**

Tijd: nulmeting min nieuwe tijd, maal frequentie, min controletijd; conservatief de helft, met de bestemming van die tijd in woorden. Omzet: conservatief nul. Vermeden kosten: opgezegde abonnementen zijn een feit, niet-ingehuurde uren een aanname. Kwaliteit: conservatief gelijk. Risico: in woorden, geen bedrag.
Een case die in de conservatieve kolom positief is na de eenmalige kosten, is een case die je kunt presenteren.

> **De verleiding zit bij omzet.** 'Sneller reageren levert vast meer klanten op' is een hypothese, geen opbrengst. Zet hem in de realistische kolom met 'aanname' ernaast, en in de conservatieve kolom als nul. Dat is geen zwakte van de case; het is wat hem geloofwaardig maakt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `aannames` | 560 | van below |
| 0 | focus | `camera` | 900 | op usecase, nulmeting, kosten, opbrengst, aannames |
| 308 | draw | `nulmeting>opbrengst` | 600 |  |
| 908 | travel | `nulmeting>opbrengst` | 1300 | 1× data |
| 2288 | draw | `opbrengst>aannames` | 578 |  |
| 2866 | travel | `opbrengst>aannames` | 1300 | 1× data |
| 4246 | state | `opbrengst` | 0 | ok |
| 4246 | state | `aannames` | 0 | warn |

**Tekstalternatief:** Stap 4: vijf soorten opbrengst, twee keer. Verschijnt: Aannames. Een pakketje data reist van Nulmeting naar Vijf opbrengsten. Een pakketje data reist van Vijf opbrengsten naar Aannames. Vijf opbrengsten wordt gelukt. Aannames wordt een waarschuwing.

### 5. Stap 5: aannames, meetdatum, één zin

**Soort:** Techniek · **duur tijdlijn:** 3696 ms · **wat verandert:** Meetdatum, Samenvattende zin, Meetdatum · Aannames, Zes kostenposten → Samenvattende zin, Vijf opbrengsten → Samenvattende zin

**Uitleg**

Elke regel die niet uit een meting komt, staat onderaan: wat je aanneemt, waarom, en hoe je het over een kwartaal meet. Zet de datum van de volgende meting in de agenda van de beleidseigenaar. Sluit af met één zin die de case in gewone taal samenvat, zodat een directie hem zonder toelichting begrijpt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `meetdatum` | 560 | van below |
| 90 | enter | `conclusie` | 560 | van below |
| 0 | focus | `camera` | 900 | op usecase, nulmeting, kosten, opbrengst, aannames, meetdatum, conclusie |
| 398 | highlight | `conclusie` | 260 | aan |
| 398 | draw | `meetdatum>aannames` | 600 |  |
| 1118 | draw | `kosten>conclusie` | 600 |  |
| 1838 | draw | `opbrengst>conclusie` | 578 |  |
| 2536 | state | `meetdatum` | 0 | ok |
| 2536 | state | `conclusie` | 0 | ok |
| 3436 | highlight | `conclusie` | 260 | uit |

**Tekstalternatief:** Stap 5: aannames, meetdatum, één zin. Verschijnt: Meetdatum, Samenvattende zin. Meetdatum hoort bij Aannames. Zes kostenposten leidt naar Samenvattende zin. Vijf opbrengsten leidt naar Samenvattende zin. Meetdatum wordt gelukt. Samenvattende zin wordt gelukt.

### 6. Van Dijk: de offertes doorgerekend

**Soort:** Voorbeeld · **duur tijdlijn:** 3000 ms · **wat verandert:** Nulmeting → Vijf opbrengsten, Vijf opbrengsten → Aannames, Vijf opbrengsten → Samenvattende zin

**Uitleg**

Nulmeting uit een week bijhouden: zes offertes, drie kwartier per stuk. Met de assistent vanuit het inspectieformulier: twintig minuten, waarvan vijf minuten lezen. Tijdwinst ruim twee uur per week; conservatief één uur. Bestemming: openstaande offertes nabellen, wat voorheen bleef liggen. Conservatief positief vanaf de derde maand.

> **Feit en aanname, apart.** Omzet: conservatief nul; realistisch een aanname dat nabellen de conversie verhoogt, te meten over een kwartaal. Vermeden kosten: de losse transcriptietool opgezegd, een feit. Kwaliteit: twee correcties tegenover gemiddeld vier, te klein om iets te concluderen, dus als voorlopig genoteerd.

**Meetwaarden:** Per offerte = 45 naar 20 minuten · Tijdwinst, conservatief = 1 uur per week

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op usecase, nulmeting, kosten, opbrengst, aannames, meetdatum, conclusie |
| 120 | travel | `nulmeting>opbrengst` | 1300 | 1× data |
| 1500 | travel | `opbrengst>aannames` | 1300 | 1× data |
| 3000 | state | `opbrengst` | 0 | ok |
| 3000 | state | `aannames` | 0 | warn |
| 3000 | state | `conclusie` | 0 | ok |

**Tekstalternatief:** Van Dijk: de offertes doorgerekend. Een pakketje data reist van Nulmeting naar Vijf opbrengsten. Een pakketje data reist van Vijf opbrengsten naar Aannames. Vijf opbrengsten leidt naar Samenvattende zin. Vijf opbrengsten wordt gelukt. Aannames wordt een waarschuwing. Samenvattende zin wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

'Sneller reageren levert vast meer klanten op.' Waar zet je dat in je case?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op usecase, nulmeting, kosten, opbrengst, aannames, meetdatum, conclusie |

**Keuze:** Een verwacht omzeteffect. Welke kolom?

- **Realistisch, met 'aanname' erbij; conservatief op nul** ✓ — Een hypothese, geen opbrengst. Over een kwartaal weet je het, en dan vervang je de aanname door een meting. Dat maakt de case geloofwaardig. *(speelt 6 gebeurtenissen)*
- **In beide kolommen; het is logisch dat het zo werkt** ✗ — Logisch is nog geen meting. Een conservatieve kolom met aannames erin is niet meer conservatief, en de samenvattende zin klopt dan niet. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Use case, Nulmeting, Zes kostenposten, Vijf opbrengsten, Aannames, Meetdatum, Samenvattende zin.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 1680 ms · **wat verandert:** Nulmeting · Use case, Zes kostenposten · Use case, Nulmeting → Vijf opbrengsten, Vijf opbrengsten → Aannames, Meetdatum · Aannames, Zes kostenposten → Samenvattende zin, Vijf opbrengsten → Samenvattende zin

**Uitleg**

Drie zinnen, een nulmeting, zes kostenposten, vijf opbrengstsoorten, twee kolommen. Omzet en vermeden kosten zijn meestal aannames; markeer ze zo en meet ze over een kwartaal. Een case die conservatief positief is na de eenmalige kosten, kun je presenteren. Risico blijft tekst. Verzonnen euro's maken de case zwakker, niet sterker.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op usecase, nulmeting, kosten, opbrengst, aannames, meetdatum, conclusie |
| 120 | travel | `nulmeting>opbrengst` | 1300 | 1× request |
| 380 | travel | `opbrengst>aannames` | 1300 | 1× request |
| 640 | state | `usecase` | 0 | ok |
| 640 | state | `nulmeting` | 0 | ok |
| 640 | state | `kosten` | 0 | ok |
| 640 | state | `opbrengst` | 0 | ok |
| 640 | state | `aannames` | 0 | warn |
| 640 | state | `meetdatum` | 0 | ok |
| 640 | state | `conclusie` | 0 | ok |

**Tekstalternatief:** Samengevat. Nulmeting hoort bij Use case. Zes kostenposten hoort bij Use case. Een vraag reist van Nulmeting naar Vijf opbrengsten. Een vraag reist van Vijf opbrengsten naar Aannames. Meetdatum hoort bij Aannames. Zes kostenposten leidt naar Samenvattende zin. Vijf opbrengsten leidt naar Samenvattende zin. Use case wordt gelukt. Nulmeting wordt gelukt. Zes kostenposten wordt gelukt. Vijf opbrengsten wordt gelukt. Aannames wordt een waarschuwing. Meetdatum wordt gelukt. Samenvattende zin wordt gelukt.
