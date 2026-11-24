# Storyboard — Menselijke controle: vooraf, tussen, achteraf

Scène `controle-drie-plekken` · versie 1 · les: ai-assistenten/menselijke-controle-inbouwen · Werken met ChatGPT, Claude & AI-assistenten · module "Betrouwbaarheid"

Gegenereerd uit `src/content/scenes/controle-drie-plekken.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- De drie plekken in een workflow waar controle kan zitten.
- Twee vragen die bepalen hoeveel controle een taak verdient.
- Vier middelen tegen de stempelautomaat.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `invoer` | Document | Invoer | briefing en materiaal | (-6.44, 0.42) | — |
| `vooraf` | Grens | Vooraf | goedkoopste controle | (-3.01, -3.01) | — |
| `model` | Taalmodel | Model |  | (0.42, -6.44) | — |
| `tussen` | Medewerker | Tussen | de kritiekronde | (6.44, -0.42) | — |
| `achteraf` | Goedkeuring | Achteraf | slijt het snelst | (3.01, 3.01) | — |
| `uit` | E-mail | Naar buiten |  | (-0.42, 6.44) | — |

## Verbindingen

`invoer` → `vooraf` · `vooraf` → `model` · `model` → `tussen` · `tussen` → `achteraf` · `achteraf` → `uit`

## Stappen

### 1. Controle kan op drie plekken zitten

**Soort:** Idee · **duur tijdlijn:** 1010 ms · **wat verandert:** Invoer, Vooraf, Model, Tussen, Achteraf, Naar buiten

**Uitleg**

Vooraf controleer je wat erin gaat, tussen controleer je het concept, achteraf controleer je wat naar buiten gaat. Niet elke taak heeft alle drie nodig.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `invoer` | 560 | van below |
| 90 | enter | `vooraf` | 560 | van below |
| 180 | enter | `model` | 560 | van below |
| 270 | enter | `tussen` | 560 | van below |
| 360 | enter | `achteraf` | 560 | van below |
| 450 | enter | `uit` | 560 | van below |
| 0 | focus | `camera` | 900 | op invoer, vooraf, model, tussen, achteraf, uit |

**Tekstalternatief:** Controle kan op drie plekken zitten. Verschijnt: Invoer, Vooraf, Model, Tussen, Achteraf, Naar buiten.

### 2. Vooraf: de goedkoopste controle

**Soort:** Techniek · **duur tijdlijn:** 6322 ms · **wat verandert:** Invoer → Vooraf, Vooraf → Model

**Uitleg**

Is de briefing compleet, is het materiaal juist, zijn gevoelige gegevens weggelaten? Een fout die hier wordt gevangen, hoeft nergens anders meer gevangen te worden.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op invoer, vooraf, model, tussen, achteraf, uit |
| 120 | draw | `invoer>vooraf` | 571 |  |
| 691 | travel | `invoer>vooraf` | 2450 | 1× data |
| 3221 | draw | `vooraf>model` | 571 |  |
| 3792 | travel | `vooraf>model` | 2450 | 1× data |
| 6322 | state | `vooraf` | 0 | ok |

**Tekstalternatief:** Vooraf: de goedkoopste controle. Een pakketje data reist van Invoer naar Vooraf. Een pakketje data reist van Vooraf naar Model. Vooraf wordt gelukt.

### 3. Tussen: de inhoudelijke keuzes

**Soort:** Techniek · **duur tijdlijn:** 5185 ms · **wat verandert:** Model → Tussen

**Uitleg**

Het concept lezen vóór er verbeterd wordt: jij en het model. Hier maak je de keuzes die ertoe doen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op invoer, vooraf, model, tussen, achteraf, uit |
| 120 | draw | `model>tussen` | 685 |  |
| 805 | travel | `model>tussen` | 4300 | 1× response |
| 5185 | state | `tussen` | 0 | ok |

**Tekstalternatief:** Tussen: de inhoudelijke keuzes. Een antwoord reist van Model naar Tussen. Tussen wordt gelukt.

### 4. Achteraf: de blik die slijt

**Soort:** Probleem · **duur tijdlijn:** 6322 ms · **wat verandert:** Tussen → Achteraf, Achteraf → Naar buiten

**Uitleg**

Cijfers, namen, beloftes, de niet-lijst. De controle die iedereen kent, en die het snelst een stempelautomaat wordt. Vier middelen: een lijst in plaats van gevoel, het model laten aanwijzen waar je kijkt, een vaste steekproef, afstand tussen maken en controleren.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op invoer, vooraf, model, tussen, achteraf, uit |
| 120 | draw | `tussen>achteraf` | 571 |  |
| 691 | travel | `tussen>achteraf` | 2450 | 1× response |
| 3221 | draw | `achteraf>uit` | 571 |  |
| 3792 | travel | `achteraf>uit` | 2450 | 1× ok |
| 6322 | state | `achteraf` | 0 | warn |
| 6322 | state | `uit` | 0 | ok |

**Tekstalternatief:** Achteraf: de blik die slijt. Een antwoord reist van Tussen naar Achteraf. Een bevestiging reist van Achteraf naar Naar buiten. Achteraf wordt een waarschuwing. Naar buiten wordt gelukt.

### 5. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Een interne samenvatting voor jezelf, klein gevolg, makkelijk te herstellen. Hoeveel controle?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op invoer, vooraf, model, tussen, achteraf, uit |

**Keuze:** Hoeveel controle verdient dit?

- **Alleen achteraf, kort** ✓ — Twee vragen: hoe groot is het gevolg, hoe makkelijk het herstel. Klein en makkelijk: één blik volstaat. *(speelt 2 gebeurtenissen)*
- **Alle drie, altijd** ✗ — Controle die niet nodig is, slijt. Bewaar de volle keten voor wat naar buiten gaat met groot gevolg. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Invoer, Vooraf, Model, Tussen, Achteraf, Naar buiten.

### 6. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 4940 ms · **wat verandert:** Invoer → Vooraf, Vooraf → Model, Model → Tussen, Tussen → Achteraf, Achteraf → Naar buiten

**Uitleg**

Vooraf is het goedkoopst, achteraf slijt het snelst. Twee vragen bepalen hoeveel: gevolg en herstel. En de sterkste controle is soms de beslissing dat het model dit niet doet.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op invoer, vooraf, model, tussen, achteraf, uit |
| 120 | travel | `invoer>vooraf` | 2450 | 1× request |
| 380 | travel | `vooraf>model` | 2450 | 1× request |
| 640 | travel | `model>tussen` | 4300 | 1× request |
| 900 | travel | `tussen>achteraf` | 2450 | 1× request |
| 1160 | travel | `achteraf>uit` | 2450 | 1× request |
| 1420 | state | `uit` | 0 | ok |
| 1420 | state | `achteraf` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Invoer naar Vooraf. Een vraag reist van Vooraf naar Model. Een vraag reist van Model naar Tussen. Een vraag reist van Tussen naar Achteraf. Een vraag reist van Achteraf naar Naar buiten. Naar buiten wordt gelukt. Achteraf wordt gelukt.
