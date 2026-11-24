# Storyboard — Bijlage, projectkennis, gespreksstatus

Scène `drie-manieren-context` · versie 1 · les: ai-assistenten/bijlagen-projectkennis-en-gespreksstatus · Werken met ChatGPT, Claude & AI-assistenten · module "Context is belangrijker dan trucs"

Gegenereerd uit `src/content/scenes/drie-manieren-context.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- De drie manieren om context in het venster te krijgen.
- Eén regel die bepaalt welke je wanneer gebruikt: hoe lang geldt het?
- Hoe je een lang gesprek overdraagt zonder iets te verliezen.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `bijlage` | Document | Bijlage | geldt voor deze taak | (-5.75, 0.38) | — |
| `project` | Kennisbank | Projectkennis | geldt altijd | (-2.69, -2.69) | — |
| `status` | Samenvatting | Gespreksstatus | geldt vanaf nu | (0.38, -5.75) | — |
| `venster` | Contextvenster | Contextvenster | wat het model ziet | (4.22, 1.16) | — |
| `model` | Taalmodel | Taalmodel |  | (1.16, 4.22) | — |

## Verbindingen

`venster` → `model` · `bijlage` → `venster` · `project` → `venster` · `status` → `venster`

## Stappen

### 1. Alles moet in het venster

**Soort:** Idee · **duur tijdlijn:** 3139 ms · **wat verandert:** Contextvenster, Taalmodel, Contextvenster → Taalmodel

**Uitleg**

Het model ziet alleen wat in het contextvenster staat. Context komt daar op drie manieren in, elk met een eigen houdbaarheid.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `venster` | 560 | van below |
| 90 | enter | `model` | 560 | van below |
| 0 | focus | `camera` | 900 | op venster, model |
| 398 | draw | `venster>model` | 555 |  |
| 953 | travel | `venster>model` | 2186 | 1× data |

**Tekstalternatief:** Alles moet in het venster. Verschijnt: Contextvenster, Taalmodel. Een pakketje data reist van Contextvenster naar Taalmodel.

### 2. Bijlage: geldt voor de taak

**Soort:** Techniek · **duur tijdlijn:** 4883 ms · **wat verandert:** Bijlage, Bijlage → Contextvenster

**Uitleg**

Het materiaal van vandaag: de mail die beantwoord moet worden, het rapport dat je wilt samenvatten. Je voegt het toe aan dit gesprek, en daarna is het weg. Twijfel? Bijlage.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `bijlage` | 560 | van below |
| 0 | focus | `camera` | 900 | op venster, model, bijlage |
| 308 | draw | `bijlage>venster` | 656 |  |
| 964 | travel | `bijlage>venster` | 3839 | 1× data |
| 4883 | state | `bijlage` | 0 | ok |

**Tekstalternatief:** Bijlage: geldt voor de taak. Verschijnt: Bijlage. Een pakketje data reist van Bijlage naar Contextvenster. Bijlage wordt gelukt.

### 3. Projectkennis: geldt altijd

**Soort:** Techniek · **duur tijdlijn:** 4888 ms · **wat verandert:** Projectkennis, Projectkennis → Contextvenster

**Uitleg**

Bedrijfscontext, toonvoorbeelden, sjablonen. Dit staat in elk gesprek binnen het project klaar. Alleen wat je bewust hebt geschreven of geselecteerd: geen archief, geen klantgegevens.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `project` | 560 | van below |
| 0 | focus | `camera` | 900 | op venster, model, bijlage, project |
| 308 | draw | `project>venster` | 657 |  |
| 965 | travel | `project>venster` | 3843 | 1× data |
| 4888 | state | `project` | 0 | ok |

**Tekstalternatief:** Projectkennis: geldt altijd. Verschijnt: Projectkennis. Een pakketje data reist van Projectkennis naar Contextvenster. Projectkennis wordt gelukt.

### 4. Gespreksstatus: geldt vanaf nu

**Soort:** Techniek · **duur tijdlijn:** 4884 ms · **wat verandert:** Gespreksstatus, Gespreksstatus → Contextvenster

**Uitleg**

Een lang gesprek wordt vaag. Vraag de status op met vier kopjes (besloten, open, afgekeurd, volgende stap) en neem die mee naar een nieuw gesprek. Het kopje Afgekeurd voorkomt herhaling.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `status` | 560 | van below |
| 0 | focus | `camera` | 900 | op venster, model, bijlage, project, status |
| 308 | draw | `status>venster` | 657 |  |
| 965 | travel | `status>venster` | 3839 | 1× data |
| 4884 | state | `status` | 0 | ok |

**Tekstalternatief:** Gespreksstatus: geldt vanaf nu. Verschijnt: Gespreksstatus. Een pakketje data reist van Gespreksstatus naar Contextvenster. Gespreksstatus wordt gelukt.

### 5. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je toonprofiel: korte regels over hoe jullie schrijven, geldig voor elk gesprek. Waar hoort het?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op venster, model, bijlage, project, status |

**Keuze:** Waar zet je het toonprofiel?

- **Projectkennis** ✓ — Het geldt altijd, dus het hoort in de laag die in elk gesprek klaarstaat. *(speelt 3 gebeurtenissen)*
- **Als bijlage bij elk gesprek** ✗ — Dat werkt, maar je vergeet het een keer. Wat altijd geldt, zet je één keer in projectkennis. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Contextvenster, Taalmodel, Bijlage, Projectkennis, Gespreksstatus.

### 6. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 4739 ms · **wat verandert:** Contextvenster → Taalmodel, Bijlage → Contextvenster, Projectkennis → Contextvenster, Gespreksstatus → Contextvenster

**Uitleg**

Drie manieren, drie houdbaarheden: bijlage voor de taak, projectkennis altijd, gespreksstatus vanaf nu. Vraag je af hoe lang het geldt. Twijfel? Bijlage.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op venster, model, bijlage, project, status |
| 120 | travel | `venster>model` | 2186 | 1× request |
| 380 | travel | `bijlage>venster` | 3839 | 1× request |
| 640 | travel | `project>venster` | 3843 | 1× request |
| 900 | travel | `status>venster` | 3839 | 1× request |

**Tekstalternatief:** Samengevat. Een vraag reist van Contextvenster naar Taalmodel. Een vraag reist van Bijlage naar Contextvenster. Een vraag reist van Projectkennis naar Contextvenster. Een vraag reist van Gespreksstatus naar Contextvenster.
