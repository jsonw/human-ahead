# Storyboard — Eén belofte, drie onderbouwingen, bewijs

Scène `boodschaphierarchie` · versie 1 · les: ai-marketing/waardepropositie-en-boodschaphierarchie · AI Marketing · module "Positionering en boodschap"

Gegenereerd uit `src/content/scenes/boodschaphierarchie.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Wat een boodschaphiërarchie is.
- Hoe AI twintig varianten maakt en jij er met je onderzoek één kiest.
- Geen bewijs is geen onderbouwing.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `pijn` | Klantvraag | Grootste pijnpunt | uit je onderzoek | (-9.32, 2.44) | — |
| `belofte` | Prompt | Hoofdbelofte | één zin, zonder "en" | (-5.4, -1.48) | — |
| `o1` | Document | Onderbouwing 1 |  | (-1.48, -5.4) | — |
| `o2` | Document | Onderbouwing 2 |  | (2.44, -9.32) | — |
| `o3` | Document | Onderbouwing 3 |  | (7.36, -0.48) | — |
| `bewijs` | Rapport | Bewijs | controleerbaar · eigen cijfer | (3.44, 3.44) | — |
| `ai` | AI-assistent | AI | twintig varianten | (-0.48, 7.36) | — |

## Verbindingen

`pijn` → `belofte` · `belofte` → `o1` · `belofte` → `o2` · `belofte` → `o3` · `bewijs` → `o1` · `bewijs` → `o2` · `belofte` → `ai` · `ai` → `belofte`

## Stappen

### 1. De hoofdbelofte komt uit het pijnpunt

**Soort:** Idee · **duur tijdlijn:** 2306 ms · **wat verandert:** Grootste pijnpunt, Hoofdbelofte, Grootste pijnpunt → Hoofdbelofte

**Uitleg**

Niet wat je doet ("wij ontwerpen kantoren") maar wat de klant daarna heeft ("een kantoor dat past bij hoe je nu werkt, zonder verrassingen op de factuur"). Eén zin. Staat er een "en" in, dan zijn het twee beloftes.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `pijn` | 560 | van below |
| 90 | enter | `belofte` | 560 | van below |
| 0 | focus | `camera` | 900 | op pijn, belofte |
| 398 | draw | `pijn>belofte` | 528 |  |
| 926 | travel | `pijn>belofte` | 1300 | 1× data |
| 2306 | state | `belofte` | 0 | ok |

**Tekstalternatief:** De hoofdbelofte komt uit het pijnpunt. Verschijnt: Grootste pijnpunt, Hoofdbelofte. Een pakketje data reist van Grootste pijnpunt naar Hoofdbelofte. Hoofdbelofte wordt gelukt.

### 2. Drie onderbouwingen

**Soort:** Techniek · **duur tijdlijn:** 2456 ms · **wat verandert:** Onderbouwing 1, Onderbouwing 2, Onderbouwing 3, Hoofdbelofte · Onderbouwing 1, Hoofdbelofte · Onderbouwing 2, Hoofdbelofte · Onderbouwing 3

**Uitleg**

De redenen waarom de klant de belofte kan geloven, elk liefst aan een ander pijnpunt gehaakt. Drie is het maximum dat iemand onthoudt; twee mag ook.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `o1` | 560 | van below |
| 90 | enter | `o2` | 560 | van below |
| 180 | enter | `o3` | 560 | van below |
| 0 | focus | `camera` | 900 | op pijn, belofte, o1, o2, o3 |
| 488 | draw | `belofte>o1` | 528 |  |
| 1136 | draw | `belofte>o2` | 600 |  |
| 1856 | draw | `belofte>o3` | 600 |  |

**Tekstalternatief:** Drie onderbouwingen. Verschijnt: Onderbouwing 1, Onderbouwing 2, Onderbouwing 3. Hoofdbelofte hoort bij Onderbouwing 1. Hoofdbelofte hoort bij Onderbouwing 2. Hoofdbelofte hoort bij Onderbouwing 3.

### 3. Bewijs: het schaarse onderdeel

**Soort:** Probleem · **duur tijdlijn:** 1748 ms · **wat verandert:** Bewijs, Bewijs · Onderbouwing 1, Bewijs · Onderbouwing 2

**Uitleg**

Een onderbouwing zonder bewijs is een bewering, en die doet je concurrent ook. Van sterk naar zwak: iets dat de klant kan controleren, een cijfer uit je administratie, een klantcitaat, een voorbeeldproject.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `bewijs` | 560 | van below |
| 0 | focus | `camera` | 900 | op pijn, belofte, o1, o2, o3, bewijs |
| 308 | draw | `bewijs>o1` | 600 |  |
| 1028 | draw | `bewijs>o2` | 600 |  |
| 1748 | state | `o1` | 0 | ok |
| 1748 | state | `o2` | 0 | ok |
| 1748 | state | `o3` | 0 | error |

**Tekstalternatief:** Bewijs: het schaarse onderdeel. Verschijnt: Bewijs. Bewijs hoort bij Onderbouwing 1. Bewijs hoort bij Onderbouwing 2. Onderbouwing 1 wordt gelukt. Onderbouwing 2 wordt gelukt. Onderbouwing 3 wordt een fout.

### 4. AI maakt twintig varianten; jij kiest

**Soort:** Techniek · **duur tijdlijn:** 4268 ms · **wat verandert:** AI, Hoofdbelofte → AI, AI → Hoofdbelofte

**Uitleg**

Laat het model twintig formuleringen van de belofte maken. Kies met de klantcitaten ernaast, niet met je smaak.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `ai` | 560 | van below |
| 0 | focus | `camera` | 900 | op pijn, belofte, o1, o2, o3, bewijs, ai |
| 308 | draw | `belofte>ai` | 600 |  |
| 908 | travel | `belofte>ai` | 1300 | 1× data |
| 2288 | draw | `ai>belofte` | 600 |  |
| 2888 | travel | `ai>belofte` | 1300 | 1× response |
| 4268 | state | `ai` | 0 | ok |

**Tekstalternatief:** AI maakt twintig varianten; jij kiest. Verschijnt: AI. Een pakketje data reist van Hoofdbelofte naar AI. Een antwoord reist van AI naar Hoofdbelofte. AI wordt gelukt.

### 5. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Onderbouwing drie heeft geen bewijs. Wat doe je?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op pijn, belofte, o1, o2, o3, bewijs, ai |

**Keuze:** Wat is de regel?

- **Maak het bewijs, of schrap de regel** ✓ — Zonder bewijs is het een bewering. Meet het cijfer, vraag het citaat, of laat de onderbouwing weg. *(speelt 2 gebeurtenissen)*
- **Laten staan, het klinkt goed** ✗ — Klinkt goed is wat elke concurrent ook heeft. Bewijs is het verschil. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Grootste pijnpunt, Hoofdbelofte, Onderbouwing 1, Onderbouwing 2, Onderbouwing 3, Bewijs, AI.

### 6. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 1940 ms · **wat verandert:** Grootste pijnpunt → Hoofdbelofte, Hoofdbelofte · Onderbouwing 1, Hoofdbelofte · Onderbouwing 2, Hoofdbelofte · Onderbouwing 3, Bewijs · Onderbouwing 1, Bewijs · Onderbouwing 2, Hoofdbelofte → AI, AI → Hoofdbelofte

**Uitleg**

Eén hoofdbelofte in klanttaal, drie onderbouwingen, bewijs per onderbouwing. Alles wat je maakt, komt hieruit.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op pijn, belofte, o1, o2, o3, bewijs, ai |
| 120 | travel | `pijn>belofte` | 1300 | 1× request |
| 380 | travel | `belofte>ai` | 1300 | 1× request |
| 640 | travel | `ai>belofte` | 1300 | 1× request |
| 900 | state | `o3` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Grootste pijnpunt naar Hoofdbelofte. Hoofdbelofte hoort bij Onderbouwing 1. Hoofdbelofte hoort bij Onderbouwing 2. Hoofdbelofte hoort bij Onderbouwing 3. Bewijs hoort bij Onderbouwing 1. Bewijs hoort bij Onderbouwing 2. Een vraag reist van Hoofdbelofte naar AI. Een vraag reist van AI naar Hoofdbelofte. Onderbouwing 3 wordt gelukt.
