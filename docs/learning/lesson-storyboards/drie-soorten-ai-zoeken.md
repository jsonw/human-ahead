# Storyboard — Weten of ophalen: hoe een AI-antwoord aan zijn bronnen komt

Scène `drie-soorten-ai-zoeken` · versie 1 · les: seo-geo-ai-search/answer-engines-ai-overviews-en-llm-antwoorden · SEO + GEO: gevonden worden in Google én AI · module "Search verandert"

Gegenereerd uit `src/content/scenes/drie-soorten-ai-zoeken.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- De drie soorten AI-zoeken die je klanten gebruiken.
- Parametrische kennis versus retrieval, en waarom dat voor het MKB alles bepaalt.
- Waarom "in ChatGPT staan" geen doel is: herhaal, vergelijk, noteer.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `vraag` | Klantvraag | Vraag | "installateur warmtepomp Amersfoort" | (-5.75, 0.38) | — |
| `model` | Taalmodel | Taalmodel | weet of zoekt | (-2.69, -2.69) | — |
| `training` | Archief | Trainingsdata | wat het ooit las | (0.38, -5.75) | — |
| `index` | Database | Webindex | wat het nu ophaalt | (5.75, -0.37) | — |
| `site` | Website | Jouw pagina | crawlbaar, duidelijk | (2.69, 2.69) | — |
| `antwoord` | Antwoord | Antwoord | met of zonder bron | (-0.37, 5.75) | — |

## Verbindingen

`vraag` → `model` · `model` → `training` · `training` → `model` · `model` → `antwoord` · `model` → `index` · `index` → `site` · `site` → `model`

## Stappen

### 1. Elk AI-antwoord komt uit twee plekken

**Soort:** Idee · **duur tijdlijn:** 3322 ms · **wat verandert:** Vraag, Taalmodel, Trainingsdata, Webindex, Vraag → Taalmodel

**Uitleg**

Uit wat het model tijdens de training las (parametrische kennis), of uit pagina's die het op het moment van de vraag ophaalt (retrieval). Dat onderscheid is belangrijker dan het logo boven het antwoord.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `vraag` | 560 | van below |
| 90 | enter | `model` | 560 | van below |
| 180 | enter | `training` | 560 | van below |
| 270 | enter | `index` | 560 | van below |
| 0 | focus | `camera` | 900 | op vraag, model, training, index |
| 578 | draw | `vraag>model` | 555 |  |
| 1133 | travel | `vraag>model` | 2189 | 1× request |

**Tekstalternatief:** Elk AI-antwoord komt uit twee plekken. Verschijnt: Vraag, Taalmodel, Trainingsdata, Webindex. Een vraag reist van Vraag naar Taalmodel.

### 2. Weten: geen bron om te noemen

**Soort:** Probleem · **duur tijdlijn:** 10536 ms · **wat verandert:** Antwoord, Taalmodel → Trainingsdata, Trainingsdata → Taalmodel, Taalmodel → Antwoord

**Uitleg**

Een bekend merk komt vaak genoeg voor in de trainingsdata en wordt genoemd zonder link. Een klein installatiebedrijf in Amersfoort komt daar zelden in voor.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `antwoord` | 560 | van below |
| 0 | focus | `camera` | 900 | op vraag, model, training, index, antwoord |
| 308 | draw | `model>training` | 555 |  |
| 863 | travel | `model>training` | 2189 | 1× data |
| 3132 | draw | `training>model` | 555 |  |
| 3687 | travel | `training>model` | 2189 | 1× data |
| 5956 | draw | `model>antwoord` | 657 |  |
| 6613 | travel | `model>antwoord` | 3843 | 1× response |
| 10536 | state | `antwoord` | 0 | warn |

**Tekstalternatief:** Weten: geen bron om te noemen. Verschijnt: Antwoord. Een pakketje data reist van Taalmodel naar Trainingsdata. Een pakketje data reist van Trainingsdata naar Taalmodel. Een antwoord reist van Taalmodel naar Antwoord. Antwoord wordt een waarschuwing.

### 3. Ophalen: alleen wat in de index staat

**Soort:** Techniek · **duur tijdlijn:** 16212 ms · **wat verandert:** Jouw pagina, Taalmodel → Webindex, Webindex → Jouw pagina, Jouw pagina → Taalmodel, Taalmodel → Antwoord

**Uitleg**

Het systeem zoekt eerst in een webindex, haalt een handvol pagina's op, leest ze en formuleert het antwoord. De bronnen zijn te noemen. Alleen pagina's die opgehaald en begrepen kunnen worden, komen in aanmerking.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `site` | 560 | van below |
| 0 | focus | `camera` | 900 | op vraag, model, training, index, antwoord, site |
| 308 | draw | `model>index` | 657 |  |
| 965 | travel | `model>index` | 3843 | 1× data |
| 4888 | draw | `index>site` | 555 |  |
| 5443 | travel | `index>site` | 2186 | 1× data |
| 7709 | draw | `site>model` | 657 |  |
| 8366 | travel | `site>model` | 3843 | 1× data |
| 12289 | travel | `model>antwoord` | 3843 | 1× response |
| 16212 | state | `site` | 0 | ok |
| 16212 | state | `antwoord` | 0 | ok |

**Tekstalternatief:** Ophalen: alleen wat in de index staat. Verschijnt: Jouw pagina. Een pakketje data reist van Taalmodel naar Webindex. Een pakketje data reist van Webindex naar Jouw pagina. Een pakketje data reist van Jouw pagina naar Taalmodel. Een antwoord reist van Taalmodel naar Antwoord. Jouw pagina wordt gelukt. Antwoord wordt gelukt.

### 4. Drie types, één eis

**Soort:** Voorbeeld · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

Googles antwoordlaag, answer engines die altijd zoeken, en LLM-assistenten die schakelen tussen weten en zoeken. Ze verschillen in bronkeuze en zichtbaarheid van citaties, maar delen één eis: crawlbaar, duidelijk, consistent.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op vraag, model, training, index, antwoord, site |
| 120 | highlight | `site` | 260 | aan |
| 1020 | highlight | `site` | 260 | uit |

**Tekstalternatief:** Drie types, één eis. In beeld: Vraag, Taalmodel, Trainingsdata, Webindex, Antwoord, Jouw pagina.

### 5. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je vraagt ChatGPT één keer naar je bedrijf en je wordt niet genoemd. Wat weet je nu?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op vraag, model, training, index, antwoord, site |

**Keuze:** Wat is de juiste conclusie?

- **Weinig: één antwoord is geen meting** ✓ — Antwoorden variëren per keer, per systeem, per formulering. Herhaal, vergelijk, noteer. *(speelt 3 gebeurtenissen)*
- **Je bent onzichtbaar in AI** ✗ — Eén antwoord is een steekproef van één. Zonder herhaling over een vaste set vragen weet je niets. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Vraag, Taalmodel, Trainingsdata, Webindex, Antwoord, Jouw pagina.

### 6. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 5523 ms · **wat verandert:** Vraag → Taalmodel, Taalmodel → Trainingsdata, Trainingsdata → Taalmodel, Taalmodel → Antwoord, Taalmodel → Webindex, Webindex → Jouw pagina, Jouw pagina → Taalmodel

**Uitleg**

Weten of ophalen. Voor het MKB telt de retrieval-stap: alleen pagina's die opgehaald en begrepen kunnen worden, worden bron. Eén antwoord is geen meting.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op vraag, model, training, index, antwoord, site |
| 120 | travel | `vraag>model` | 2189 | 1× request |
| 380 | travel | `model>training` | 2189 | 1× request |
| 640 | travel | `training>model` | 2189 | 1× request |
| 900 | travel | `model>antwoord` | 3843 | 1× request |
| 1160 | travel | `model>index` | 3843 | 1× request |
| 1420 | travel | `index>site` | 2186 | 1× request |
| 1680 | travel | `site>model` | 3843 | 1× request |
| 1940 | state | `site` | 0 | ok |
| 1940 | state | `antwoord` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Vraag naar Taalmodel. Een vraag reist van Taalmodel naar Trainingsdata. Een vraag reist van Trainingsdata naar Taalmodel. Een vraag reist van Taalmodel naar Antwoord. Een vraag reist van Taalmodel naar Webindex. Een vraag reist van Webindex naar Jouw pagina. Een vraag reist van Jouw pagina naar Taalmodel. Jouw pagina wordt gelukt. Antwoord wordt gelukt.
