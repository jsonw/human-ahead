# Storyboard — Van prompt naar werkende app

Scène `van-prompt-naar-werkende-app` · versie 1 · les: bouwen-met-ai/van-prompt-naar-werkende-app · Bouwen met AI: Lovable, API's, MCP & moderne apps · module "Apps bouwen in Lovable-stijl"

Gegenereerd uit `src/content/scenes/van-prompt-naar-werkende-app.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Hoe een interne tool van beschrijving tot werkend prototype gaat, ronde voor ronde.
- Wat we afkeuren en opnieuw laten doen, en waarom precies dat de belangrijkste minuten zijn.
- De letterlijke opdrachten en inspectievragen, zodat je ze zelf kunt overnemen.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `opdracht` | Prompt | Opdracht | buiten de tool, tien regels | (-12.23, 3.2) | — |
| `tool` | AI-assistent | Bouwtool | bouwt in een paar minuten | (-7.09, -1.94) | — |
| `app` | Website | Aanvragen-app | lijst, formulier, detail | (-1.94, -7.09) | — |
| `tabel` | Database | Tabel aanvragen | vaste opties, RLS aan | (3.2, -12.23) | — |
| `kantoor` | Medewerker | Kantoor | ziet alles, wijzigt status | (9.66, -0.63) | — |
| `monteurs` | Team | Monteurs | ieder alleen eigen aanvragen | (4.51, 4.51) | — |
| `docs` | Document | Documentatie | tabellen, rollen, regels | (-0.63, 9.66) | — |

## Verbindingen

`opdracht` → `tool` · `tool` → `app` · `tool` → `tabel` · `app` → `tabel` · `monteurs` → `app` · `kantoor` → `app` · `tool` → `docs`

## Stappen

### 1. Wat er gebouwd wordt

**Soort:** Idee · **duur tijdlijn:** 900 ms · **wat verandert:** Monteurs, Kantoor, Aanvragen-app, Tabel aanvragen

**Uitleg**

Een materiaalaanvragen-tool voor Van Dijk Installatie. Monteurs vragen vanuit de bus materiaal aan voor een klus. Kantoor ziet alle aanvragen, keurt goed en bestelt. Nu gaat dat via appjes en een notitieblok; elke week raakt er iets kwijt.
Twee rollen: monteur en kantoor. Een monteur ziet alleen zijn eigen aanvragen en kan nieuwe aanmaken. Kantoor ziet alles, kan de status wijzigen en een notitie toevoegen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `monteurs` | 560 | van below |
| 90 | enter | `kantoor` | 560 | van below |
| 180 | enter | `app` | 560 | van below |
| 270 | enter | `tabel` | 560 | van below |
| 0 | focus | `camera` | 900 | op monteurs, kantoor, app, tabel |

**Tekstalternatief:** Wat er gebouwd wordt. Verschijnt: Monteurs, Kantoor, Aanvragen-app, Tabel aanvragen.

### 2. Ronde 1: de opdracht, buiten de tool

**Soort:** Techniek · **duur tijdlijn:** 6194 ms · **wat verandert:** Opdracht, Bouwtool, Opdracht → Bouwtool, Bouwtool → Aanvragen-app, Bouwtool → Tabel aanvragen

**Uitleg**

We beginnen in een leeg tekstdocument, niet in de tool. Drie lagen plus rechten, tien regels: rollen, wat elke rol kan, welke gegevens, status en urgentie als keuzelijsten met vaste opties. Geen extra functies.
We vragen expliciet om nog géén inloggen. Een tool zonder inloggen is makkelijker te inspecteren. Rollen en rechten voegen we toe als de kerntaak klopt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `opdracht` | 560 | van below |
| 90 | enter | `tool` | 560 | van below |
| 0 | focus | `camera` | 900 | op monteurs, kantoor, app, tabel, opdracht, tool |
| 398 | draw | `opdracht>tool` | 528 |  |
| 926 | travel | `opdracht>tool` | 1300 | 1× request |
| 2306 | draw | `tool>app` | 528 |  |
| 2834 | travel | `tool>app` | 1300 | 1× response |
| 4214 | draw | `tool>tabel` | 600 |  |
| 4814 | travel | `tool>tabel` | 1300 | 1× data |
| 6194 | state | `app` | 0 | ok |
| 6194 | state | `tool` | 0 | ok |

**Tekstalternatief:** Ronde 1: de opdracht, buiten de tool. Verschijnt: Opdracht, Bouwtool. Een vraag reist van Opdracht naar Bouwtool. Een antwoord reist van Bouwtool naar Aanvragen-app. Een pakketje data reist van Bouwtool naar Tabel aanvragen. Aanvragen-app wordt gelukt. Bouwtool wordt gelukt.

### 3. Inspectie: het formulier toont drie opties

**Soort:** Probleem · **duur tijdlijn:** 3188 ms · **wat verandert:** Aanvragen-app → Tabel aanvragen

**Uitleg**

Het werkt: een aanvraag aanmaken, hij verschijnt in de lijst. Dan stoppen we met klikken en stellen drie vragen. Welke tabellen en kolommen heb je aangemaakt? Zijn status en urgentie afgedwongen als vaste opties in de database, of alleen in het formulier? Gebruikt deze app externe diensten of sleutels?
Antwoord twee onthult het eerste probleem: urgentie is in het formulier een keuzelijst, maar in de database een vrij tekstveld.

> **Testen of inspecteren.** Het formulier toont netjes drie opties. De database accepteert alles. Dat merk je nooit door te klikken; je merkt het alleen door te vragen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op app, tabel |
| 120 | highlight | `tabel` | 260 | aan |
| 120 | draw | `app>tabel` | 528 |  |
| 648 | travel | `app>tabel` | 1300 | 1× data |
| 2028 | state | `tabel` | 0 | warn |
| 2028 | state | `tool` | 0 | idle |
| 2928 | highlight | `tabel` | 260 | uit |

**Tekstalternatief:** Inspectie: het formulier toont drie opties. Een pakketje data reist van Aanvragen-app naar Tabel aanvragen. Tabel aanvragen wordt een waarschuwing. Bouwtool wordt rustig.

### 4. Ronde 2 en 3: vaste opties, dan rollen

**Soort:** Techniek · **duur tijdlijn:** 6840 ms · **wat verandert:** Opdracht → Bouwtool, Bouwtool → Tabel aanvragen, Monteurs → Aanvragen-app, Kantoor → Aanvragen-app

**Uitleg**

Ronde 2, één gerichte wijziging: urgentie en status in de database zelf beperken tot de vaste opties. Verander verder niets. Dat is geen beleefdheid; het beperkt de kans dat de tool ongevraagd iets anders aanpast.
Ronde 3, nu pas inloggen: een rol per gebruiker, de rechten per rol, afgedwongen in de database met Row Level Security op de tabel aanvragen. Laat de regels zien. We maken drie testaccounts: twee monteurs en één kantoor.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op monteurs, kantoor, app, tabel, opdracht, tool |
| 120 | travel | `opdracht>tool` | 1300 | 1× request |
| 1500 | travel | `tool>tabel` | 1300 | 1× data |
| 2880 | draw | `monteurs>app` | 600 |  |
| 3480 | travel | `monteurs>app` | 1300 | 1× request |
| 4860 | draw | `kantoor>app` | 600 |  |
| 5460 | travel | `kantoor>app` | 1300 | 1× request |
| 6840 | state | `tabel` | 0 | ok |
| 6840 | state | `monteurs` | 0 | ok |
| 6840 | state | `kantoor` | 0 | ok |

**Tekstalternatief:** Ronde 2 en 3: vaste opties, dan rollen. Een vraag reist van Opdracht naar Bouwtool. Een pakketje data reist van Bouwtool naar Tabel aanvragen. Een vraag reist van Monteurs naar Aanvragen-app. Een vraag reist van Kantoor naar Aanvragen-app. Tabel aanvragen wordt gelukt. Monteurs wordt gelukt. Kantoor wordt gelukt.

### 5. De tweede afkeuring: de URL van een collega

**Soort:** Probleem · **duur tijdlijn:** 4040 ms · **wat verandert:** Monteurs → Aanvragen-app, Aanvragen-app → Tabel aanvragen

**Uitleg**

Ingelogd als monteur A maken we een aanvraag. Ingelogd als monteur B zien we die niet in de lijst. Goed. Dan plakken we de URL van de aanvraag van A terwijl we ingelogd zijn als B. De pagina laadt. Met alle gegevens.
De lijst filterde netjes, maar het detailscherm haalde de aanvraag rechtstreeks op zonder dat de database het weigerde. De regel voor lezen zat alleen in een filter in de app, niet in de database zelf.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op monteurs, app, tabel |
| 120 | highlight | `tabel` | 260 | aan |
| 120 | travel | `monteurs>app` | 1300 | 1× request |
| 1500 | travel | `app>tabel` | 1300 | 1× error |
| 2880 | state | `tabel` | 0 | error |
| 2880 | state | `app` | 0 | warn |
| 2880 | state | `monteurs` | 0 | warn |
| 3780 | highlight | `tabel` | 260 | uit |

**Tekstalternatief:** De tweede afkeuring: de URL van een collega. Een vraag reist van Monteurs naar Aanvragen-app. Een fout reist van Aanvragen-app naar Tabel aanvragen. Tabel aanvragen wordt een fout. Aanvragen-app wordt een waarschuwing. Monteurs wordt een waarschuwing.

### 6. Ronde 4: de database weigert, dan documentatie

**Soort:** Techniek · **duur tijdlijn:** 6428 ms · **wat verandert:** Documentatie, Opdracht → Bouwtool, Bouwtool → Tabel aanvragen, Aanvragen-app → Tabel aanvragen, Bouwtool → Documentatie

**Uitleg**

De beperking moet in de database zitten, zodat elke query alleen toegestane rijen teruggeeft, ook op het detailscherm. Daarna geeft dezelfde URL als monteur B 'niet gevonden'. Als kantoor laadt hij wel.
Laatste opdracht: één pagina documentatie met tabellen, rollen, toegangsregels en sleutels. Alleen de publieke databasesleutel gaat naar de browser, en die werkt alleen in combinatie met de toegangsregels. De geheime beheersleutel staat nergens in de app.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `docs` | 560 | van below |
| 0 | focus | `camera` | 900 | op monteurs, kantoor, app, tabel, opdracht, tool, docs |
| 308 | travel | `opdracht>tool` | 1300 | 1× request |
| 1688 | travel | `tool>tabel` | 1300 | 1× data |
| 3068 | travel | `app>tabel` | 1300 | 1× ok |
| 4448 | draw | `tool>docs` | 600 |  |
| 5048 | travel | `tool>docs` | 1300 | 1× response |
| 6428 | state | `tabel` | 0 | ok |
| 6428 | state | `app` | 0 | ok |
| 6428 | state | `monteurs` | 0 | ok |
| 6428 | state | `docs` | 0 | ok |

**Tekstalternatief:** Ronde 4: de database weigert, dan documentatie. Verschijnt: Documentatie. Een vraag reist van Opdracht naar Bouwtool. Een pakketje data reist van Bouwtool naar Tabel aanvragen. Een bevestiging reist van Aanvragen-app naar Tabel aanvragen. Een antwoord reist van Bouwtool naar Documentatie. Tabel aanvragen wordt gelukt. Aanvragen-app wordt gelukt. Monteurs wordt gelukt. Documentatie wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Ingelogd als monteur B zie je in de lijst alleen je eigen aanvragen. Is de tool daarmee veilig?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op monteurs, kantoor, app, tabel, opdracht, tool, docs |

**Keuze:** De lijst filtert goed. Klaar?

- **Nog niet bewezen: open als verkeerde rol via de URL andermans aanvraag** ✓ — De lijst filteren is wat de app doet. De URL weigeren is wat de database doet. Alleen het tweede telt. Alles wat de app doet, kan een gebruiker omzeilen. *(speelt 6 gebeurtenissen)*
- **Ja: de lijst toont per monteur alleen eigen aanvragen** ✗ — Precies zo zag het eruit vóór de tweede afkeuring. Het detailscherm gaf via de URL elke aanvraag vrij. Geen van beide afkeuringen was zichtbaar door te klikken. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Monteurs, Kantoor, Aanvragen-app, Tabel aanvragen, Opdracht, Bouwtool, Documentatie.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2980 ms · **wat verandert:** Opdracht → Bouwtool, Bouwtool → Aanvragen-app, Bouwtool → Tabel aanvragen, Aanvragen-app → Tabel aanvragen, Monteurs → Aanvragen-app, Kantoor → Aanvragen-app, Bouwtool → Documentatie

**Uitleg**

Opdracht buiten de tool schrijven, in drie lagen plus rechten, kerntaak eerst. Na elke generatie inspecteren: tabellen, vaste opties, sleutels, toegangsregels. Rollen testen door te proberen wat niet mag, ook via de URL. Twee afkeuringen per bouwdag is normaal. Ze zijn het werk, niet de uitzondering.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op monteurs, kantoor, app, tabel, opdracht, tool, docs |
| 120 | travel | `opdracht>tool` | 1300 | 1× request |
| 380 | travel | `tool>app` | 1300 | 1× request |
| 640 | travel | `tool>tabel` | 1300 | 1× request |
| 900 | travel | `app>tabel` | 1300 | 1× request |
| 1160 | travel | `monteurs>app` | 1300 | 1× request |
| 1420 | travel | `kantoor>app` | 1300 | 1× request |
| 1680 | travel | `tool>docs` | 1300 | 1× request |
| 1940 | state | `opdracht` | 0 | ok |
| 1940 | state | `tool` | 0 | idle |
| 1940 | state | `app` | 0 | ok |
| 1940 | state | `tabel` | 0 | ok |
| 1940 | state | `kantoor` | 0 | ok |
| 1940 | state | `monteurs` | 0 | ok |
| 1940 | state | `docs` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Opdracht naar Bouwtool. Een vraag reist van Bouwtool naar Aanvragen-app. Een vraag reist van Bouwtool naar Tabel aanvragen. Een vraag reist van Aanvragen-app naar Tabel aanvragen. Een vraag reist van Monteurs naar Aanvragen-app. Een vraag reist van Kantoor naar Aanvragen-app. Een vraag reist van Bouwtool naar Documentatie. Opdracht wordt gelukt. Bouwtool wordt rustig. Aanvragen-app wordt gelukt. Tabel aanvragen wordt gelukt. Kantoor wordt gelukt. Monteurs wordt gelukt. Documentatie wordt gelukt.
