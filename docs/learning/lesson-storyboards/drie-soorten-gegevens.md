# Storyboard — Persoonsgegevens, bedrijfsvertrouwelijke data en verwerkers

Scène `drie-soorten-gegevens` · versie 1 · les: ai-operating-system/persoonsgegevens-bedrijfsvertrouwelijke-data-en-verwerkers · AI Operating System voor je bedrijf · module "Privacy en beveiliging"

Gegenereerd uit `src/content/scenes/drie-soorten-gegevens.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Drie soorten gegevens en de regels die bij elke soort horen.
- Wat een verwerker is, waarom je een verwerkersovereenkomst nodig hebt en waarom een gratis account afvalt.
- Wat de AI-verordening nu van een klein bedrijf vraagt, en wanneer je advies inwint.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `openbaar` | Website | Openbaar | websiteteksten, productinformatie | (-13.98, 3.66) | — |
| `vertrouwelijk` | Map | Bedrijfsvertrouwelijk | contracten, NDA's, marges | (-8.1, -2.22) | — |
| `persoons` | Klant | Persoonsgegevens | AVG; bijzondere categorieën rood | (-2.22, -8.1) | — |
| `gratis` | Chat | Gratis account | training vaak aan | (3.66, -13.98) | — |
| `jij` | Ondernemer | Verantwoordelijke | jij bepaalt waarom en hoe | (11.04, -0.72) | — |
| `overeenkomst` | Document | Verwerkersovereenkomst | artikel 28 AVG | (5.16, 5.16) | — |
| `verwerker` | Cloud | Verwerker | alleen in jouw opdracht | (-0.72, 11.04) | — |

## Verbindingen

`jij` → `verwerker` · `overeenkomst` → `verwerker` · `persoons` → `verwerker`

## Stappen

### 1. Drie soorten gegevens, drie regimes

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Openbaar, Bedrijfsvertrouwelijk, Persoonsgegevens

**Uitleg**

Openbaar: geen bijzondere regels, wel je eigen reputatie. Bedrijfsvertrouwelijk: contracten, NDA's, bedrijfsgeheimen; sommige NDA's sluiten verwerking door derden expliciet uit. Persoonsgegevens: de AVG, en soms de AI-verordening. Groen, oranje en rood uit je beleid zijn de praktische vertaling van dit onderscheid. Deze les is educatief, geen juridisch advies.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `openbaar` | 560 | van below |
| 90 | enter | `vertrouwelijk` | 560 | van below |
| 180 | enter | `persoons` | 560 | van below |
| 0 | focus | `camera` | 900 | op openbaar, vertrouwelijk, persoons |
| 488 | state | `persoons` | 0 | warn |

**Tekstalternatief:** Drie soorten gegevens, drie regimes. Verschijnt: Openbaar, Bedrijfsvertrouwelijk, Persoonsgegevens. Persoonsgegevens wordt een waarschuwing.

### 2. Wat een persoonsgegeven is

**Soort:** Techniek · **duur tijdlijn:** 1280 ms · **wat verandert:** —

**Uitleg**

Alle informatie over een geïdentificeerde of identificeerbare persoon. Een gespreksverslag zonder naam maar met 'de eigenaar van de bakkerij op de hoek' is er nog steeds een. Bijzondere categorieën (gezondheid, religie, etniciteit, politieke opvattingen) en het BSN hebben extra strenge regels. Dat is je rode categorie: niet in een AI-tool, punt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op openbaar, vertrouwelijk, persoons |
| 120 | highlight | `persoons` | 260 | aan |
| 1020 | highlight | `persoons` | 260 | uit |

**Tekstalternatief:** Wat een persoonsgegeven is. In beeld: Openbaar, Bedrijfsvertrouwelijk, Persoonsgegevens.

### 3. Verantwoordelijke en verwerker

**Soort:** Techniek · **duur tijdlijn:** 3116 ms · **wat verandert:** Verantwoordelijke, Verwerker, Verwerkersovereenkomst, Verantwoordelijke → Verwerker, Verwerkersovereenkomst · Verwerker

**Uitleg**

Jij bepaalt waarom en hoe persoonsgegevens worden verwerkt: jij bent de verwerkingsverantwoordelijke. Een leverancier die uitsluitend in jouw opdracht verwerkt, is verwerker. Daar hoort een verwerkersovereenkomst bij: wat hij mag, hoe hij beveiligt, welke sub-verwerkers, wat er bij beëindiging gebeurt. Zakelijke abonnementen bieden die meestal, met de mogelijkheid training op je gegevens uit te zetten.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `jij` | 560 | van below |
| 90 | enter | `verwerker` | 560 | van below |
| 180 | enter | `overeenkomst` | 560 | van below |
| 0 | focus | `camera` | 900 | op openbaar, vertrouwelijk, persoons, jij, verwerker, overeenkomst |
| 488 | draw | `jij>verwerker` | 600 |  |
| 1088 | travel | `jij>verwerker` | 1300 | 1× data |
| 2468 | draw | `overeenkomst>verwerker` | 528 |  |
| 3116 | state | `jij` | 0 | ok |
| 3116 | state | `overeenkomst` | 0 | ok |
| 3116 | state | `verwerker` | 0 | ok |

**Tekstalternatief:** Verantwoordelijke en verwerker. Verschijnt: Verantwoordelijke, Verwerker, Verwerkersovereenkomst. Een pakketje data reist van Verantwoordelijke naar Verwerker. Verwerkersovereenkomst hoort bij Verwerker. Verantwoordelijke wordt gelukt. Verwerkersovereenkomst wordt gelukt. Verwerker wordt gelukt.

### 4. Waarom het gratis account afvalt

**Soort:** Probleem · **duur tijdlijn:** 1468 ms · **wat verandert:** Gratis account

**Uitleg**

Bij consumentenversies kan de leverancier je invoer voor eigen doelen gebruiken, zoals het trainen van modellen; de standaardinstelling verschilt per leverancier. Hij handelt dan niet uitsluitend in jouw opdracht, er is doorgaans geen verwerkersovereenkomst, en jij hebt als verantwoordelijke een probleem dat je niet kunt oplossen. Controleer de actuele voorwaarden; ze veranderen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `gratis` | 560 | van below |
| 0 | focus | `camera` | 900 | op openbaar, vertrouwelijk, persoons, jij, verwerker, overeenkomst, gratis |
| 308 | highlight | `gratis` | 260 | aan |
| 308 | state | `gratis` | 0 | error |
| 1208 | highlight | `gratis` | 260 | uit |

**Tekstalternatief:** Waarom het gratis account afvalt. Verschijnt: Gratis account. Gratis account wordt een fout.

### 5. Zes beginselen en de AI-verordening

**Soort:** Techniek · **duur tijdlijn:** 2100 ms · **wat verandert:** Persoonsgegevens → Verwerker

**Uitleg**

Grondslag, doelbinding, minimalisatie (telefoonnummer en adres eruit als de taak ze niet nodig heeft), bewaartermijn, beveiliging, transparantie in je privacyverklaring. Buiten de EER alleen met een geldige basis; vraag waar je gegevens worden verwerkt. AI-verordening: verboden praktijken en AI-geletterdheid gelden sinds februari 2025; hoog-risico vraagt veel meer. Bijzondere gegevens, beslissingen over mensen, grote volumes: dan win je advies in.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op openbaar, vertrouwelijk, persoons, jij, verwerker, overeenkomst, gratis |
| 120 | draw | `persoons>verwerker` | 600 |  |
| 720 | travel | `persoons>verwerker` | 1300 | 1× data |
| 2100 | state | `persoons` | 0 | ok |

**Tekstalternatief:** Zes beginselen en de AI-verordening. Een pakketje data reist van Persoonsgegevens naar Verwerker. Persoonsgegevens wordt gelukt.

### 6. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Een leverancier zegt 'wij zijn AVG-compliant'. Wat vraag je?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op openbaar, vertrouwelijk, persoons, jij, verwerker, overeenkomst, gratis |

**Keuze:** Wat vraag je?

- **Verwerkersovereenkomst, gegevenslocatie, gebruik voor training, bewaartermijn, sub-verwerkers** ✓ — Compliant is een claim over de leverancier, geen garantie voor jouw verwerking. De vragen maken hem controleerbaar. Dit is geen wantrouwen maar zorgvuldigheid. *(speelt 3 gebeurtenissen)*
- **Niets, dat is genoeg** ✗ — Zonder verwerkersovereenkomst is de leverancier geen verwerker in jouw opdracht, en blijf jij verantwoordelijk voor wat hij met de gegevens doet. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Openbaar, Bedrijfsvertrouwelijk, Persoonsgegevens, Verantwoordelijke, Verwerker, Verwerkersovereenkomst, Gratis account.

### 7. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 1680 ms · **wat verandert:** Verantwoordelijke → Verwerker, Verwerkersovereenkomst · Verwerker, Persoonsgegevens → Verwerker

**Uitleg**

Openbaar, bedrijfsvertrouwelijk (contracten), persoonsgegevens (AVG); bijzondere persoonsgegevens zijn rood. Jij bent verantwoordelijke; een leverancier die alleen in jouw opdracht werkt is verwerker, met een verwerkersovereenkomst. Zes beginselen die je zelf toepast. Verboden praktijken en geletterdheid gelden nu; bij hoog-risico win je advies in.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op openbaar, vertrouwelijk, persoons, jij, verwerker, overeenkomst, gratis |
| 120 | travel | `jij>verwerker` | 1300 | 1× request |
| 380 | travel | `persoons>verwerker` | 1300 | 1× request |
| 640 | state | `verwerker` | 0 | ok |
| 640 | state | `persoons` | 0 | ok |
| 640 | state | `gratis` | 0 | idle |

**Tekstalternatief:** Samengevat. Een vraag reist van Verantwoordelijke naar Verwerker. Verwerkersovereenkomst hoort bij Verwerker. Een vraag reist van Persoonsgegevens naar Verwerker. Verwerker wordt gelukt. Persoonsgegevens wordt gelukt. Gratis account wordt rustig.
