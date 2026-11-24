# Storyboard — Doel, nulmeting, primaire conversie

Scène `doel-nulmeting-conversie` · versie 1 · les: ai-marketing/doel-nulmeting-en-conversie · AI Marketing · module "Meting"

Gegenereerd uit `src/content/scenes/doel-nulmeting-conversie.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Waarom een campagne zonder nulmeting niet te beoordelen is.
- Eén primaire conversie; al het andere is context.
- Een meetplan van één pagina dat je vóór de start invult.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `doel` | Prompt | Doel | "twaalf aanvragen in dertig dagen" | (-5.15, 0.34) | — |
| `nul` | Rapport | Nulmeting | hoe staat het nú | (-2.41, -2.41) | — |
| `campagne` | Canvas | Campagne |  | (0.34, -5.15) | — |
| `signaal` | Beoordeling | Signalen | likes, bereik, opens | (5.15, -0.34) | — |
| `conversie` | Goedkeuring | Primaire conversie | de ene handeling die telt | (2.41, 2.41) | — |
| `oordeel` | Beslissing | Oordeel | werkte het? | (-0.34, 5.15) | — |

## Verbindingen

`nul` → `oordeel` · `campagne` → `signaal` · `campagne` → `conversie` · `conversie` → `oordeel`

## Stappen

### 1. Een doel is een telbare uitkomst

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Doel, Signalen, Primaire conversie

**Uitleg**

Niet "meer bekendheid" maar "twaalf aanvragen voor een berekening". Een uitkomst in de echte wereld: een aanvraag, een gesprek, een bestelling. Likes, bereik en opens zijn signalen onderweg, en ze liegen makkelijk.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `doel` | 560 | van below |
| 90 | enter | `signaal` | 560 | van below |
| 180 | enter | `conversie` | 560 | van below |
| 0 | focus | `camera` | 900 | op doel, signaal, conversie |
| 488 | state | `doel` | 0 | ok |

**Tekstalternatief:** Een doel is een telbare uitkomst. Verschijnt: Doel, Signalen, Primaire conversie. Doel wordt gelukt.

### 2. Nulmeting: saai, een uur werk, onmisbaar

**Soort:** Techniek · **duur tijdlijn:** 4549 ms · **wat verandert:** Nulmeting, Oordeel, Nulmeting → Oordeel

**Uitleg**

Hoeveel aanvragen kwamen er de afgelopen drie maanden per maand, uit welke bron? Zonder dat kun je achteraf niet zeggen wat de campagne toevoegde.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `nul` | 560 | van below |
| 90 | enter | `oordeel` | 560 | van below |
| 0 | focus | `camera` | 900 | op doel, signaal, conversie, nul, oordeel |
| 398 | draw | `nul>oordeel` | 632 |  |
| 1030 | travel | `nul>oordeel` | 3439 | 1× data |
| 4549 | state | `nul` | 0 | ok |

**Tekstalternatief:** Nulmeting: saai, een uur werk, onmisbaar. Verschijnt: Nulmeting, Oordeel. Een pakketje data reist van Nulmeting naar Oordeel. Nulmeting wordt gelukt.

### 3. Eén primaire conversie

**Soort:** Techniek · **duur tijdlijn:** 11189 ms · **wat verandert:** Campagne, Campagne → Signalen, Campagne → Primaire conversie, Primaire conversie → Oordeel

**Uitleg**

De ene handeling die je telt als "het werkte": het formulier, de aanvraag, de afspraak. Alles ervoor (klik, bezoek, open) is tussenstap; alles erna (omzet) volg je ook, maar komt te laat om op te sturen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `campagne` | 560 | van below |
| 0 | focus | `camera` | 900 | op doel, signaal, conversie, nul, oordeel, campagne |
| 308 | draw | `campagne>signaal` | 632 |  |
| 940 | travel | `campagne>signaal` | 3436 | 1× event |
| 4456 | draw | `campagne>conversie` | 632 |  |
| 5088 | travel | `campagne>conversie` | 3439 | 1× ok |
| 8607 | draw | `conversie>oordeel` | 541 |  |
| 9148 | travel | `conversie>oordeel` | 1961 | 1× data |
| 11189 | state | `conversie` | 0 | ok |

**Tekstalternatief:** Eén primaire conversie. Verschijnt: Campagne. Een gebeurtenis reist van Campagne naar Signalen. Een bevestiging reist van Campagne naar Primaire conversie. Een pakketje data reist van Primaire conversie naar Oordeel. Primaire conversie wordt gelukt.

### 4. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Post A: vierhonderd likes, nul aanvragen. Post B: twaalf likes, drie aanvragen. Welke is geslaagd?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op doel, signaal, conversie, nul, oordeel, campagne |

**Keuze:** Welke post werkte?

- **Post B** ✓ — Drie aanvragen is de primaire conversie. Likes zijn een signaal dat makkelijk liegt. *(speelt 3 gebeurtenissen)*
- **Post A** ✗ — Als je dat niet vooraf vastlegt, kies je achteraf het cijfer dat er het beste uitziet. Dat is troosten, niet leren. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Doel, Signalen, Primaire conversie, Nulmeting, Oordeel, Campagne.

### 5. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 4079 ms · **wat verandert:** Nulmeting → Oordeel, Campagne → Signalen, Campagne → Primaire conversie, Primaire conversie → Oordeel

**Uitleg**

Doel als telbare uitkomst over dertig dagen, nulmeting vóór je iets doet, één primaire conversie. Leg het vast op één pagina vóór de start.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op doel, signaal, conversie, nul, oordeel, campagne |
| 120 | travel | `nul>oordeel` | 3439 | 1× request |
| 380 | travel | `campagne>signaal` | 3436 | 1× request |
| 640 | travel | `campagne>conversie` | 3439 | 1× request |
| 900 | travel | `conversie>oordeel` | 1961 | 1× request |
| 1160 | state | `oordeel` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Nulmeting naar Oordeel. Een vraag reist van Campagne naar Signalen. Een vraag reist van Campagne naar Primaire conversie. Een vraag reist van Primaire conversie naar Oordeel. Oordeel wordt gelukt.
