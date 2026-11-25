# Storyboard — Frontend, backend, database, authenticatie, hosting

Scène `vijf-lagen-webapp` · versie 1 · les: bouwen-met-ai/frontend-backend-database-auth-hosting · Bouwen met AI: Lovable, API's, MCP & moderne apps · module "De moderne webstack"

Gegenereerd uit `src/content/scenes/vijf-lagen-webapp.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- De vijf lagen waaruit elke moderne webapp bestaat, en wat elke laag wel en niet mag.
- Waar een controle als 'mag deze gebruiker dit zien' thuishoort, en waarom nooit alleen in het scherm.
- Hoe Next.js, Supabase en Vercel op die lagen passen.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `sam` | Ondernemer | Sam | eigenaar Studio Noord | (-7.2, 7.2) | zichtbaar |
| `frontend` | Website | Frontend | draait in de browser | (-3.6, 3.6) | zichtbaar |
| `auth` | Grens | Authenticatie | wie ben je | (1.2, 8.4) | — |
| `backend` | API | Backend | logica op de server | (0, 0) | — |
| `db` | Database | Database | toegangsregels per rij | (3.6, -3.6) | — |
| `hosting` | Server | Hosting | omgevingsvariabelen | (4.8, 4.8) | — |
| `sleutel` | Document | Geheime sleutel | service role | (8.4, 2.4) | — |
| `project` | Antwoord | Project | van Sam | (-12, 0) | — |

## Verbindingen

`sam` → `frontend` · `frontend` → `auth` · `frontend` → `backend` · `backend` → `db` · `frontend` → `project` · `hosting` → `backend` · `sleutel` → `hosting` · `sleutel` → `frontend`

## Stappen

### 1. Je ziet een scherm en denkt dat het scherm de app is

**Soort:** Probleem · **duur tijdlijn:** 1050 ms · **wat verandert:** Sam en de frontend

**Uitleg**

Als je een app laat genereren, krijg je alle lagen tegelijk. De beslissingen die ertoe doen, wie mag wat, waar staan de gegevens, waar staan de sleutels, spelen zich af in lagen die je niet ziet. Wie de lagen kent, weet waar hij moet kijken.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 600 | op sam, frontend |
| 300 | draw | `sam-frontend` | 400 |  |
| 700 | highlight | `frontend` | 350 | aan |

**Tekstalternatief:** Links staat Sam, daarnaast een applicatiescherm: de frontend. Een lijn verbindt beide; de frontend licht op.

### 2. Laag 1 · Frontend: de computer van de gebruiker

**Soort:** Techniek · **duur tijdlijn:** 1500 ms · **wat verandert:** Frontend: zichtbaar en aanpasbaar

**Uitleg**

Alles wat in de browser draait: schermen, knoppen, formulieren. Het staat op de computer van de gebruiker, die er alles in kan lezen en veranderen. Een knop verbergen is daarom geen beveiliging. Een sleutel in de frontend is een sleutel voor iedereen.

**Meetwaarden:** Lagen = 1 van 5

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 200 | state | `frontend` | 0 | warn |
| 200 | pulse | `frontend` | 1000 |  |
| 1200 | highlight | `frontend` | 300 | uit |

**Tekstalternatief:** De frontend krijgt een waarschuwingsmarkering: alles hierin is zichtbaar voor de gebruiker.

### 3. Laag 4 · Authenticatie: wie ben je

**Soort:** Techniek · **duur tijdlijn:** 2550 ms · **wat verandert:** Authenticatiedienst, Toegangsbewijs terug naar de browser

**Uitleg**

Sam typt e-mail en wachtwoord. De authenticatiedienst controleert ze en geeft een toegangsbewijs terug: 'dit is Sam, rol eigenaar, geldig tot vanavond'. De browser stuurt dat bewijs voortaan bij elk verzoek mee. Inloggen is het makkelijke deel; rechten zijn waar het misgaat.

**Meetwaarden:** Lagen = 2 van 5

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `auth` | 480 | van below |
| 0 | focus | `camera` | 650 | op sam, frontend, auth |
| 0 | state | `frontend` | 0 | idle |
| 450 | draw | `frontend-auth` | 400 |  |
| 900 | travel | `frontend-auth` | 650 | 1× request |
| 1550 | state | `auth` | 0 | busy |
| 1900 | travel | `frontend-auth` | 650 | 1× response, terug |
| 2550 | state | `auth` | 0 | ok |

**Tekstalternatief:** Onder de frontend verschijnt een beveiligingsblok. Een pakketje gaat van de frontend naar de dienst en een groen pakketje komt terug: het toegangsbewijs.

### 4. Laag 2 en 3 · Backend en database: waar de controle hoort

**Soort:** Techniek · **duur tijdlijn:** 4350 ms · **wat verandert:** Backend, Database, Project terug naar Sam

**Uitleg**

Sam klikt op een project. De browser vraagt de gegevens op, met het toegangsbewijs erbij. Op de server wordt gecontroleerd of Sam dit project mag zien: eigenaren zien alle projecten, ontwerpers alleen hun eigen.
De database geeft alleen rijen terug die bij die regel passen. Als frontend en backend allebei een fout maken, is de database de laatste verdedigingslinie.

> **Niet omdat de knop zichtbaar was.** Zet je de controle alleen in de frontend, dan kan een ontwerper met wat kennis van URL's alsnog elk project opvragen. De frontend is zijn computer.

**Meetwaarden:** Lagen = 4 van 5

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `backend` | 480 | van below |
| 180 | enter | `db` | 480 | van below |
| 0 | focus | `camera` | 750 | op sam, frontend, backend, db, project |
| 500 | draw | `frontend-backend` | 400 |  |
| 700 | draw | `backend-db` | 400 |  |
| 1100 | travel | `frontend-backend` | 600 | 1× request |
| 1700 | state | `backend` | 0 | busy |
| 1800 | travel | `backend-db` | 550 | 1× request |
| 2350 | state | `db` | 0 | busy |
| 2700 | travel | `backend-db` | 550 | 1× response, terug |
| 2700 | state | `db` | 0 | ok |
| 3250 | travel | `frontend-backend` | 600 | 1× response, terug |
| 3250 | state | `backend` | 0 | ok |
| 3700 | enter | `project` | 450 | van below |
| 3700 | draw | `frontend-project` | 350 |  |
| 3900 | travel | `frontend-project` | 450 | 1× response |
| 4350 | state | `project` | 0 | ok |

**Tekstalternatief:** Backend en database verschijnen rechts. Een pakketje met het toegangsbewijs reist van de frontend via de backend naar de database; alleen de toegestane rijen komen terug en het project verschijnt bij Sam.

### 5. Laag 5 · Hosting: waar het draait, en waar de sleutels staan

**Soort:** Voorbeeld · **duur tijdlijn:** 920 ms · **wat verandert:** Hosting, Geheime sleutel

**Uitleg**

De hostingdienst zet de app op internet en bewaart de omgevingsvariabelen: instellingen en sleutels die de backend nodig heeft, buiten de code. Supabase heeft een publieke sleutel (publishable key) die binnen de toegangsregels werkt, en een geheime sleutel (secret key, voorheen service-role) die ze allemaal omzeilt.
Waar zet je die tweede sleutel?

**Meetwaarden:** Lagen = 5 van 5

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `hosting` | 480 | van below |
| 200 | enter | `sleutel` | 480 | van below |
| 0 | focus | `camera` | 750 | op frontend, backend, hosting, sleutel |
| 500 | draw | `hosting-backend` | 420 |  |
| 0 | state | `project` | 0 | idle |

**Keuze:** Waar hoort de geheime sleutel?

- **In de frontend, dan kan de app overal bij** ✗ — De frontend is de computer van de gebruiker. Een sleutel daar is van iedereen, en deze sleutel omzeilt alle toegangsregels. In Next.js gebeurt dit precies door één verkeerd voorvoegsel: NEXT_PUBLIC_. *(speelt 5 gebeurtenissen)*
- **Als omgevingsvariabele bij de hosting, alleen voor de server** ✓ — De backend heeft de sleutel, de frontend vraagt de backend om iets te doen. De sleutel staat buiten de code, per omgeving anders, en nooit in de browser. *(speelt 6 gebeurtenissen)*

**Tekstalternatief:** Een hostingblok verschijnt met een boog naar de backend, en daarnaast een rood document: de geheime sleutel. De keuze bepaalt waar de sleutel terechtkomt.

### 6. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 700 ms · **wat verandert:** Nadruk op de lagen

**Uitleg**

De app toont per gebruiker alleen zijn eigen gegevens. Zijn de rechten daarmee geregeld?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 700 | op frontend, backend, db |

**Keuze:** Alleen eigen gegevens in beeld. Geregeld?

- **Ja, de gebruiker ziet alleen wat van hem is** ✗ — Dat is een filter in de frontend. Wie het verzoek zelf doet, krijgt alsnog alles. *(speelt 2 gebeurtenissen)*
- **Nee, pas als backend of database een verzoek om andermans gegevens weigert** ✓ — Rechten zijn geregeld als ze worden afgedwongen waar de gebruiker niet bij kan: op de server en in de database. *(speelt 4 gebeurtenissen)*

**Tekstalternatief:** Alle lagen in beeld. De keuze wijst de laag aan waar rechten worden afgedwongen.

### 7. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 3350 ms · **wat verandert:** De vijf lagen in één beeld

**Uitleg**

Vijf lagen, elk met één taak. De frontend is de computer van de gebruiker: niets daar is geheim of afgedwongen. Rechten horen in de backend en de database. Sleutels staan in omgevingsvariabelen aan de serverkant. Eén verkeerd voorvoegsel maakt een sleutel openbaar.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 800 | op sam, frontend, auth, backend, db, hosting, sleutel, project |
| 0 | undraw | `sleutel-frontend` | 200 |  |
| 0 | draw | `sleutel-hosting` | 300 |  |
| 0 | state | `frontend` | 0 | idle |
| 0 | state | `sleutel` | 0 | ok |
| 0 | state | `hosting` | 0 | ok |
| 700 | travel | `sam-frontend` | 450 | 1× request |
| 1150 | travel | `frontend-backend` | 450 | 1× request |
| 1600 | travel | `backend-db` | 450 | 1× request |
| 2050 | travel | `backend-db` | 450 | 1× response, terug |
| 2500 | travel | `frontend-backend` | 450 | 1× response, terug |
| 2950 | travel | `frontend-project` | 400 | 1× response |
| 3350 | state | `project` | 0 | ok |

**Tekstalternatief:** Alle lagen staan in beeld: Sam, frontend, authenticatie, backend, database, hosting en de sleutel bij de hosting. Een pakketje loopt de keten af en het project komt bij Sam terug.
