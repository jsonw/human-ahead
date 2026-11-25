# Storyboard — Tabellen, relaties en authenticatie

Scène `tabellen-relaties-authenticatie` · versie 1 · les: bouwen-met-ai/tabellen-relaties-en-authenticatie · Bouwen met AI: Lovable, API's, MCP & moderne apps · module "Database en Supabase"

Gegenereerd uit `src/content/scenes/tabellen-relaties-authenticatie.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Waarom een spreadsheet herhaalt en een database verwijst.
- Wat een relatie is en wat de _id-kolommen betekenen.
- Het verschil tussen wie je bent (authenticatie) en wat je mag (autorisatie).

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `sheet` | Spreadsheet | Spreadsheet | herhaalt namen in elke rij | (-6.44, 0.42) | — |
| `gebruikers` | Database | gebruikers | id, naam, rol | (-3.01, -3.01) | — |
| `projecten` | Database | projecten | id, klantnaam, eigenaar_id | (0.42, -6.44) | — |
| `uren` | Database | uren | project_id, gebruiker_id | (6.44, -0.42) | — |
| `auth` | Goedkeuring | Authenticatie | wie ben je | (3.01, 3.01) | — |
| `regel` | Grens | Autorisatie | wat mag je | (-0.42, 6.44) | — |

## Verbindingen

`uren` → `projecten` · `uren` → `gebruikers` · `projecten` → `gebruikers` · `auth` → `gebruikers` · `gebruikers` → `auth` · `auth` → `regel` · `regel` → `uren`

## Stappen

### 1. Een spreadsheet herhaalt, een database verwijst

**Soort:** Probleem · **duur tijdlijn:** 900 ms · **wat verandert:** Spreadsheet

**Uitleg**

Werkblad wordt tabel, rij wordt record, kolom wordt veld met een vast type. Het verschil zit in de laatste stap: een spreadsheet herhaalt de klantnaam in elke rij; een database verwijst. Eén grote tabel uren met klantnaam, projectnaam en tarief in elke rij is de fout die je het vaakst ziet in snel gegenereerde apps.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `sheet` | 560 | van below |
| 0 | focus | `camera` | 900 | op sheet |
| 308 | state | `sheet` | 0 | warn |

**Tekstalternatief:** Een spreadsheet herhaalt, een database verwijst. Verschijnt: Spreadsheet. Spreadsheet wordt een waarschuwing.

### 2. Een tabel per soort ding

**Soort:** Techniek · **duur tijdlijn:** 900 ms · **wat verandert:** gebruikers, projecten, uren

**Uitleg**

Gebruikers, projecten, uren. Elke rij heeft een unieke sleutel die de database zelf uitdeelt en die nooit verandert, ook niet als de klant van naam verandert. Elke kolom heeft een vast type: in een datumkolom kun je geen 'volgende week' typen. Dat is geen beperking maar een belofte.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `gebruikers` | 560 | van below |
| 90 | enter | `projecten` | 560 | van below |
| 180 | enter | `uren` | 560 | van below |
| 0 | focus | `camera` | 900 | op sheet, gebruikers, projecten, uren |
| 488 | state | `sheet` | 0 | waiting |

**Tekstalternatief:** Een tabel per soort ding. Verschijnt: gebruikers, projecten, uren.

### 3. Relaties: de _id-kolommen

**Soort:** Techniek · **duur tijdlijn:** 2208 ms · **wat verandert:** uren · projecten, uren · gebruikers, projecten · gebruikers

**Uitleg**

Een urenregel bevat niet de naam van het project, maar project_id. Wil je de naam weten, dan kijkt de database in de projectentabel. Zo staat elke naam één keer en gebeurt een wijziging op één plek. Eén project heeft veel urenregels; elke urenregel hoort bij precies één project.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op sheet, gebruikers, projecten, uren |
| 120 | draw | `uren>projecten` | 600 |  |
| 840 | draw | `uren>gebruikers` | 600 |  |
| 1560 | draw | `projecten>gebruikers` | 528 |  |
| 2208 | state | `uren` | 0 | ok |
| 2208 | state | `projecten` | 0 | ok |
| 2208 | state | `gebruikers` | 0 | ok |

**Tekstalternatief:** Relaties: de _id-kolommen. uren hoort bij projecten. uren hoort bij gebruikers. projecten hoort bij gebruikers. uren wordt gelukt. projecten wordt gelukt. gebruikers wordt gelukt.

### 4. Authenticatie: wie ben je

**Soort:** Techniek · **duur tijdlijn:** 4268 ms · **wat verandert:** Authenticatie, Authenticatie → gebruikers, gebruikers → Authenticatie

**Uitleg**

Je logt in met e-mail en wachtwoord, een link in je mail, of via een account bij een andere dienst. De authenticatiedienst controleert dat en geeft een toegangsbewijs terug: jouw gebruikers-id, soms je rol, een vervaltijd. Je browser stuurt het bij elk verzoek mee. Dit is het makkelijke deel; bijna elke tool regelt het goed.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `auth` | 560 | van below |
| 0 | focus | `camera` | 900 | op sheet, gebruikers, projecten, uren, auth |
| 308 | draw | `auth>gebruikers` | 600 |  |
| 908 | travel | `auth>gebruikers` | 1300 | 1× request |
| 2288 | draw | `gebruikers>auth` | 600 |  |
| 2888 | travel | `gebruikers>auth` | 1300 | 1× ok |
| 4268 | state | `auth` | 0 | ok |

**Tekstalternatief:** Authenticatie: wie ben je. Verschijnt: Authenticatie. Een vraag reist van Authenticatie naar gebruikers. Een bevestiging reist van gebruikers naar Authenticatie. Authenticatie wordt gelukt.

### 5. Autorisatie: wat mag je

**Soort:** Techniek · **duur tijdlijn:** 2936 ms · **wat verandert:** Autorisatie, Authenticatie → Autorisatie, Autorisatie · uren

**Uitleg**

Met het bewijs weet de database wie vraagt. Nu komt de regel: je mag een urenregel zien als gebruiker_id gelijk is aan jouw id, of als jouw rol eigenaar is. Die regel hoort in de database zelf, zodat hij geldt voor elke manier waarop de app gegevens ophaalt. Als jij niet zegt wie wat mag, kiest de tool voor 'het werkt'.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `regel` | 560 | van below |
| 0 | focus | `camera` | 900 | op sheet, gebruikers, projecten, uren, auth, regel |
| 308 | draw | `auth>regel` | 528 |  |
| 836 | travel | `auth>regel` | 1300 | 1× data |
| 2216 | draw | `regel>uren` | 600 |  |
| 2936 | state | `regel` | 0 | ok |

**Tekstalternatief:** Autorisatie: wat mag je. Verschijnt: Autorisatie. Een pakketje data reist van Authenticatie naar Autorisatie. Autorisatie hoort bij uren. Autorisatie wordt gelukt.

### 6. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Van Dijk wil optellen per klusadres, maar het adres staat als los tekstveld in elke aanvraag: 'Dorpsstraat 12', 'dorpsstraat 12', 'Dorpsstr. 12'. Drie adressen volgens de database. Wat is de oplossing?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op sheet, gebruikers, projecten, uren, auth, regel |

**Keuze:** Wat kies je?

- **Een tabel klussen met één adres per klus, en klus_id in elke aanvraag** ✓ — Het adres staat één keer, en optellen per klus klopt daarna altijd. Een verwijzing in plaats van een herhaalde tekst. *(speelt 3 gebeurtenissen)*
- **De spellingen met de hand gelijktrekken** ✗ — Dat werkt tot de volgende aanvraag. Een vrij tekstveld blijft een vrij tekstveld; een relatie maakt de fout onmogelijk. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Spreadsheet, gebruikers, projecten, uren, Authenticatie, Autorisatie.

### 7. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 1940 ms · **wat verandert:** uren · projecten, uren · gebruikers, projecten · gebruikers, Authenticatie → gebruikers, gebruikers → Authenticatie, Authenticatie → Autorisatie, Autorisatie · uren

**Uitleg**

Een tabel per soort ding, een rij per ding, een kolom per eigenschap met een vast type. Relaties verwijzen via een unieke sleutel; namen staan één keer. Authenticatie geeft een toegangsbewijs met je id; autorisatie koppelt dat id aan een kolom in de tabel. De _id-kolommen zijn de basis voor de toegangsregels.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op sheet, gebruikers, projecten, uren, auth, regel |
| 120 | travel | `auth>gebruikers` | 1300 | 1× request |
| 380 | travel | `gebruikers>auth` | 1300 | 1× request |
| 640 | travel | `auth>regel` | 1300 | 1× request |
| 900 | state | `uren` | 0 | ok |
| 900 | state | `regel` | 0 | ok |

**Tekstalternatief:** Samengevat. uren hoort bij projecten. uren hoort bij gebruikers. projecten hoort bij gebruikers. Een vraag reist van Authenticatie naar gebruikers. Een vraag reist van gebruikers naar Authenticatie. Een vraag reist van Authenticatie naar Autorisatie. Autorisatie hoort bij uren. uren wordt gelukt. Autorisatie wordt gelukt.
