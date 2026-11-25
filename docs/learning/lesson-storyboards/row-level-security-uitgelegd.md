# Storyboard — Row Level Security uitgelegd

Scène `row-level-security-uitgelegd` · versie 1 · les: bouwen-met-ai/row-level-security-uitgelegd · Bouwen met AI: Lovable, API's, MCP & moderne apps · module "Database en Supabase"

Gegenereerd uit `src/content/scenes/row-level-security-uitgelegd.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Wat Row Level Security (RLS) doet, in één zin en in één voorbeeld.
- Waarom het de laatste verdedigingslinie is en niet optioneel bij gegevens van meerdere mensen.
- Hoe je zonder code controleert of RLS aan staat en of de regels kloppen.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `monteur` | Medewerker | Monteur B | vraagt aanvraag 42 | (-10.78, 2.82) | — |
| `app` | Website | App | stuurt door, filtert eventueel | (-6.24, -1.71) | — |
| `tabel` | Database | Tabel aanvragen | de rij, of niets | (-1.71, -6.24) | — |
| `regel` | Grens | RLS-regel | monteur_id = auth.uid() | (2.82, -10.78) | — |
| `server` | Server | Server | taken over alle gebruikers | (6.24, 1.71) | — |
| `sleutel` | Sleutel | Geheime sleutel | secret key, alleen op de server | (1.71, 6.24) | — |

## Verbindingen

`monteur` → `app` · `app` → `tabel` · `regel` → `tabel` · `sleutel` → `server` · `server` → `tabel`

## Stappen

### 1. Eén regel die ontbrak

**Soort:** Probleem · **duur tijdlijn:** 4304 ms · **wat verandert:** Monteur B, App, Tabel aanvragen, Monteur B → App, App → Tabel aanvragen

**Uitleg**

In module 2 kon een monteur via de URL de aanvraag van een collega openen, terwijl de lijst netjes gefilterd was. Dat was geen bug in de lijst. Het was het ontbreken van één regel in de database. Als je één technisch begrip uit deze cursus onthoudt, laat het dit zijn: het is de regel die bepaalt of een app met klantgegevens een tool is of een datalek in wording.

**Meetwaarden:** Antwoord = de rij van een collega

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `monteur` | 560 | van below |
| 90 | enter | `app` | 560 | van below |
| 180 | enter | `tabel` | 560 | van below |
| 0 | focus | `camera` | 900 | op monteur, app, tabel |
| 488 | draw | `monteur>app` | 528 |  |
| 1016 | travel | `monteur>app` | 1300 | 1× request |
| 2396 | draw | `app>tabel` | 528 |  |
| 2924 | travel | `app>tabel` | 1300 | 1× error |
| 4304 | state | `app` | 0 | warn |
| 4304 | state | `tabel` | 0 | error |

**Tekstalternatief:** Eén regel die ontbrak. Verschijnt: Monteur B, App, Tabel aanvragen. Een vraag reist van Monteur B naar App. Een fout reist van App naar Tabel aanvragen. App wordt een waarschuwing. Tabel aanvragen wordt een fout.

### 2. Wat RLS is

**Soort:** Idee · **duur tijdlijn:** 2116 ms · **wat verandert:** RLS-regel, RLS-regel · Tabel aanvragen

**Uitleg**

Row Level Security is een functie van de database (PostgreSQL, en dus ook Supabase) waarmee je per tabel regels vastlegt die bepalen welke rijen een ingelogde gebruiker mag lezen, toevoegen, wijzigen of verwijderen. De database past die regels toe op elk verzoek, ongeacht hoe of vanuit welk scherm het verzoek binnenkomt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `regel` | 560 | van below |
| 0 | focus | `camera` | 900 | op monteur, app, tabel, regel |
| 308 | highlight | `regel` | 260 | aan |
| 308 | draw | `regel>tabel` | 528 |  |
| 956 | state | `regel` | 0 | ok |
| 956 | state | `app` | 0 | idle |
| 956 | state | `tabel` | 0 | idle |
| 1856 | highlight | `regel` | 260 | uit |

**Tekstalternatief:** Wat RLS is. Verschijnt: RLS-regel. RLS-regel hoort bij Tabel aanvragen. RLS-regel wordt gelukt. App wordt rustig. Tabel aanvragen wordt rustig.

### 3. Zonder RLS vertrouwt de database de app

**Soort:** Probleem · **duur tijdlijn:** 2880 ms · **wat verandert:** Monteur B → App, App → Tabel aanvragen

**Uitleg**

Wat de app vraagt, krijgt hij. De app moet dan zelf bij elk verzoek onthouden te filteren. Op de lijst lukt dat meestal. Op het detailscherm, in een export, in een zoekfunctie die later wordt toegevoegd: één vergeten filter en alles ligt open.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op monteur, app, tabel, regel |
| 120 | travel | `monteur>app` | 1300 | 1× request |
| 1500 | travel | `app>tabel` | 1300 | 1× error |
| 2880 | state | `tabel` | 0 | warn |
| 2880 | state | `regel` | 0 | waiting |

**Tekstalternatief:** Zonder RLS vertrouwt de database de app. Een vraag reist van Monteur B naar App. Een fout reist van App naar Tabel aanvragen. Tabel aanvragen wordt een waarschuwing.

### 4. Met RLS vertrouwt de database niemand

**Soort:** Techniek · **duur tijdlijn:** 4040 ms · **wat verandert:** Monteur B → App, App → Tabel aanvragen

**Uitleg**

Elke rij wordt getoetst aan de regel. De app kan vragen wat hij wil; hij krijgt alleen de rijen die bij de ingelogde gebruiker horen. Daarom heet het de laatste verdedigingslinie: hij werkt ook als alles vóór hem faalt.

> **Lees de regel als een zin.** Zet RLS aan op de tabel aanvragen. Maak een regel "monteur ziet eigen aanvragen", voor het lezen, die alleen rijen doorlaat waarvan monteur_id gelijk is aan de id van de ingelogde gebruiker. auth.uid() is hoe Supabase die id uit het toegangsbewijs beschikbaar maakt.

**Meetwaarden:** Antwoord = niets, of 'niet gevonden'

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op monteur, app, tabel, regel |
| 120 | highlight | `regel` | 260 | aan |
| 120 | travel | `monteur>app` | 1300 | 1× request |
| 1500 | travel | `app>tabel` | 1300 | 1× ok |
| 2880 | state | `regel` | 0 | ok |
| 2880 | state | `tabel` | 0 | ok |
| 2880 | state | `app` | 0 | ok |
| 3780 | highlight | `regel` | 260 | uit |

**Tekstalternatief:** Met RLS vertrouwt de database niemand. Een vraag reist van Monteur B naar App. Een bevestiging reist van App naar Tabel aanvragen. RLS-regel wordt gelukt. Tabel aanvragen wordt gelukt. App wordt gelukt.

### 5. Drie eigenschappen die je moet kennen

**Soort:** Techniek · **duur tijdlijn:** 3026 ms · **wat verandert:** Geheime sleutel, Server, Geheime sleutel · Server, Server → Tabel aanvragen

**Uitleg**

Aan of uit, per tabel: RLS is standaard uit en iemand moet het voor elke tabel afzonderlijk aanzetten. Aan zonder regels betekent dat niemand iets ziet: veilig en onbruikbaar.
De beheersleutel omzeilt alles. In Supabase heet die de geheime sleutel (secret key, voorheen service-role-sleutel). Hij is bedoeld voor de server. Staat hij in de browser, dan is RLS betekenisloos. Controleer dus altijd samen: RLS aan én geen beheersleutel in de frontend.

> **"De pagina bleef leeg, dus RLS is uit".** Een lege pagina na het aanzetten van RLS betekent dat de regels nog ontbreken, niet dat RLS fout is. Vraag om de juiste regels per tabel. Uitzetten is kiezen voor 'het werkt' boven 'het klopt'.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `sleutel` | 560 | van below |
| 90 | enter | `server` | 560 | van below |
| 0 | focus | `camera` | 900 | op monteur, app, tabel, regel, sleutel, server |
| 398 | draw | `sleutel>server` | 528 |  |
| 1046 | draw | `server>tabel` | 600 |  |
| 1646 | travel | `server>tabel` | 1300 | 1× data |
| 3026 | state | `sleutel` | 0 | warn |
| 3026 | state | `server` | 0 | ok |

**Tekstalternatief:** Drie eigenschappen die je moet kennen. Verschijnt: Geheime sleutel, Server. Geheime sleutel hoort bij Server. Een pakketje data reist van Server naar Tabel aanvragen. Geheime sleutel wordt een waarschuwing. Server wordt gelukt.

### 6. Zo controleer je het, zonder code

**Soort:** Voorbeeld · **duur tijdlijn:** 4260 ms · **wat verandert:** Monteur B → App, App → Tabel aanvragen, Server → Tabel aanvragen

**Uitleg**

Benoem de tabellen met gegevens van meer dan één persoon. Vraag de tool per tabel of RLS aan staat en welke regels gelden voor lezen, toevoegen, wijzigen en verwijderen. Lees elke regel als een zin; een regel die altijd waar is, is een open deur. Vraag waar de beheersleutel staat: alleen aan de serverkant, in een omgevingsvariabele.
Bewijs het met twee testaccounts: log in als de ene en probeer via de URL de rij van de andere te openen. Niets of 'niet gevonden' is goed.

> **Mira: een dossier per cliënt.** Mira's intaketool slaat antwoorden op. RLS staat aan, met één regel voor lezen: alleen de rol coach. Cliënten loggen niet in; hun antwoorden komen binnen via een server-functie die als enige mag toevoegen. Omdat het om gevoelige gegevens gaat, laat ze het een uur nakijken; de review voegt een bewaartermijn toe.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op monteur, app, tabel, regel, sleutel, server |
| 120 | travel | `monteur>app` | 1300 | 1× request |
| 1500 | travel | `app>tabel` | 1300 | 1× ok |
| 2880 | travel | `server>tabel` | 1300 | 1× data |
| 4260 | state | `tabel` | 0 | ok |
| 4260 | state | `regel` | 0 | ok |
| 4260 | state | `sleutel` | 0 | ok |
| 4260 | state | `monteur` | 0 | ok |

**Tekstalternatief:** Zo controleer je het, zonder code. Een vraag reist van Monteur B naar App. Een bevestiging reist van App naar Tabel aanvragen. Een pakketje data reist van Server naar Tabel aanvragen. Tabel aanvragen wordt gelukt. RLS-regel wordt gelukt. Geheime sleutel wordt gelukt. Monteur B wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Je zet RLS aan op de tabel aanvragen en de pagina blijft leeg. Wat is er aan de hand?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op monteur, app, tabel, regel, sleutel, server |

**Keuze:** RLS aan, pagina leeg. Wat doe je?

- **Er zijn nog geen regels; vraag om regels per tabel en per actie** ✓ — Aan zonder regels betekent: de database geeft niets vrij aan gewone gebruikers. Veilig en onbruikbaar. De oplossing is regels toevoegen, niet RLS uitzetten. *(speelt 4 gebeurtenissen)*
- **RLS werkt niet goed; zet het uit zodat de pagina laadt** ✗ — Uitzetten is kiezen voor 'het werkt' boven 'het klopt'. Dan vertrouwt de database de app weer, en één vergeten filter legt alles open. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Monteur B, App, Tabel aanvragen, RLS-regel, Geheime sleutel, Server.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 1940 ms · **wat verandert:** Monteur B → App, App → Tabel aanvragen, RLS-regel · Tabel aanvragen, Geheime sleutel · Server, Server → Tabel aanvragen

**Uitleg**

RLS is een regel per tabel in de database die bepaalt welke rijen een ingelogde gebruiker mag zien of wijzigen. Het werkt op elk verzoek, ook op de schermen en exports die later komen. Daarom is het de laatste verdedigingslinie. Aan zonder regels is veilig maar leeg; de oplossing is regels toevoegen, niet uitzetten. Altijd samen controleren: RLS aan, regels per tabel, beheersleutel alleen aan de serverkant, en bewijzen met twee testaccounts.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op monteur, app, tabel, regel, sleutel, server |
| 120 | travel | `monteur>app` | 1300 | 1× request |
| 380 | travel | `app>tabel` | 1300 | 1× request |
| 640 | travel | `server>tabel` | 1300 | 1× request |
| 900 | state | `monteur` | 0 | ok |
| 900 | state | `app` | 0 | ok |
| 900 | state | `tabel` | 0 | ok |
| 900 | state | `regel` | 0 | ok |
| 900 | state | `server` | 0 | ok |
| 900 | state | `sleutel` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Monteur B naar App. Een vraag reist van App naar Tabel aanvragen. RLS-regel hoort bij Tabel aanvragen. Geheime sleutel hoort bij Server. Een vraag reist van Server naar Tabel aanvragen. Monteur B wordt gelukt. App wordt gelukt. Tabel aanvragen wordt gelukt. RLS-regel wordt gelukt. Server wordt gelukt. Geheime sleutel wordt gelukt.
