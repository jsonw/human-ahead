# Storyboard — Jouw leadflow, blok voor blok

Scène `bouw-je-eigen-versie` · versie 1 · les: ai-automatiseren/bouw-je-eigen-versie · Automatiseren met AI, n8n & Make · module "Bouwen"

Gegenereerd uit `src/content/scenes/bouw-je-eigen-versie.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Hoe je de leadflow uit de vorige les vertaalt naar je eigen formulier, CRM en categorieën.
- Waar je afwijkt van het voorbeeld en waar je dat beter niet doet.
- Hoe je stap voor stap test, zodat je aan het eind weet dat het werkt en niet hoopt dat het werkt.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `formulier` | Trigger | Jouw formulier | webhook of trigger-node | (-11.95, 5.3) | — |
| `poort` | Grens | Noodstop + ontdubbeling | direct na de trigger | (-6.41, -0.25) | — |
| `kwalificatie` | Triage | Kwalificatie | jouw categorieën plus ONZEKER | (-0.86, -5.79) | — |
| `crm` | CRM | Jouw CRM | of voorlopig een spreadsheet | (4.68, -11.33) | — |
| `concept` | Antwoord | Concept | jouw toon, geen prijzen | (11.64, -4.38) | — |
| `verzender` | Medewerker | Verzender | jij of een collega | (6.09, 1.16) | — |
| `uitzondering` | Wachtrij | Uitzonderingen | onvolledig, dubbel, systeem weg | (-7.52, -12.44) | — |

## Verbindingen

`formulier` → `poort` · `poort` → `uitzondering` · `poort` → `kwalificatie` · `kwalificatie` → `crm` · `crm` → `uitzondering` · `crm` → `concept` · `concept` → `verzender`

## Stappen

### 1. Dezelfde blokken, jouw systemen

**Soort:** Idee · **duur tijdlijn:** 1010 ms · **wat verandert:** Jouw formulier, Noodstop + ontdubbeling, Kwalificatie, Jouw CRM, Concept, Verzender

**Uitleg**

Je bouwt dezelfde flow als in de vorige les, met jouw systemen en jouw aanvragen. Je bouwt verder op de workflow uit module 2, 4 en 6; je begint niet opnieuw. Leg de procestekening en je testset van twintig berichten naast je.
Vul eerst op papier in: welk formulier, welke categorieën, waar de lead landt, wie het concept verstuurt. Een spreadsheet als CRM is voor je eerste versie prima; het systeem waar de lead landt, wissel je later zonder de rest te raken.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `formulier` | 560 | van below |
| 90 | enter | `poort` | 560 | van below |
| 180 | enter | `kwalificatie` | 560 | van below |
| 270 | enter | `crm` | 560 | van below |
| 360 | enter | `concept` | 560 | van below |
| 450 | enter | `verzender` | 560 | van below |
| 0 | focus | `camera` | 900 | op formulier, poort, kwalificatie, crm, concept, verzender |

**Tekstalternatief:** Dezelfde blokken, jouw systemen. Verschijnt: Jouw formulier, Noodstop + ontdubbeling, Kwalificatie, Jouw CRM, Concept, Verzender.

### 2. Trigger, noodstop en ontdubbeling

**Soort:** Techniek · **duur tijdlijn:** 4268 ms · **wat verandert:** Uitzonderingen, Jouw formulier → Noodstop + ontdubbeling, Noodstop + ontdubbeling → Uitzonderingen

**Uitleg**

Vervang de ingebouwde formulier-trigger door de trigger van je echte formulier. Zet de noodstop-controle en de ontdubbeling direct daarachter, in die volgorde. Uniek kenmerk: het inzending-id, of anders e-mail plus tijdstip op het uur plus de eerste vijftig tekens.
Test: twee inzendingen binnen een paar seconden. De tweede moet stoppen met 'dubbel'.

> **Veldnamen uit je formuliertool.** Een veld dat in je formulier 'E-mailadres' heet, komt in de webhook soms binnen als 'email', 'fields.email' of een nummer. Kopieer de veldverwijzingen uit de echte testinzending; typ ze niet over.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `uitzondering` | 560 | van below |
| 0 | focus | `camera` | 900 | op formulier, poort, kwalificatie, crm, concept, verzender, uitzondering |
| 308 | draw | `formulier>poort` | 600 |  |
| 908 | travel | `formulier>poort` | 1300 | 1× request |
| 2288 | draw | `poort>uitzondering` | 600 |  |
| 2888 | travel | `poort>uitzondering` | 1300 | 1× error |
| 4268 | state | `poort` | 0 | ok |
| 4268 | state | `uitzondering` | 0 | warn |

**Tekstalternatief:** Trigger, noodstop en ontdubbeling. Verschijnt: Uitzonderingen. Een vraag reist van Jouw formulier naar Noodstop + ontdubbeling. Een fout reist van Noodstop + ontdubbeling naar Uitzonderingen. Noodstop + ontdubbeling wordt gelukt. Uitzonderingen wordt een waarschuwing.

### 3. Kwalificatie met jouw categorieën

**Soort:** Techniek · **duur tijdlijn:** 2100 ms · **wat verandert:** Noodstop + ontdubbeling → Kwalificatie

**Uitleg**

Vervang in de kwalificatie-instructie de bedrijfscontext, de categorieën en de velden die je wilt extraheren. Laat de antwoordregels staan: vaste volgorde, leeg als onbekend, verzin niets. Knip het bericht af op 3.000 tekens vóór de node, en bouw de controle-node erachter.
Test met je twintig berichten. Minder dan zestien goed: pas de omschrijvingen aan en draai opnieuw. Dit is de stap waar je de meeste tijd kwijt bent, en terecht.

**Meetwaarden:** Score op je testset = 16 of meer van 20

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op formulier, poort, kwalificatie, crm, concept, verzender, uitzondering |
| 120 | draw | `poort>kwalificatie` | 600 |  |
| 720 | travel | `poort>kwalificatie` | 1300 | 1× data |
| 2100 | state | `kwalificatie` | 0 | ok |
| 2100 | state | `uitzondering` | 0 | idle |

**Tekstalternatief:** Kwalificatie met jouw categorieën. Een pakketje data reist van Noodstop + ontdubbeling naar Kwalificatie. Kwalificatie wordt gelukt. Uitzonderingen wordt rustig.

### 4. Routering, CRM en onvolledige leads

**Soort:** Techniek · **duur tijdlijn:** 4080 ms · **wat verandert:** Kwalificatie → Jouw CRM, Jouw CRM → Uitzonderingen

**Uitleg**

Alleen categorieën die een echte aanvraag zijn, gaan door. Vóór de CRM-stap: is het e-mailadres geldig? Zo niet: melding 'onvolledige lead' en stop. Dan zoeken op e-mail: bestaat het contact, notitie toevoegen, anders aanmaken. Timeout 20 seconden, drie retries; faalt het, dan naar de wachtrij en een melding.
Test: een nep-e-mailadres, een bestaand contact, en een tijdelijk ongeldige CRM-sleutel.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op formulier, poort, kwalificatie, crm, concept, verzender, uitzondering |
| 120 | draw | `kwalificatie>crm` | 600 |  |
| 720 | travel | `kwalificatie>crm` | 1300 | 1× data |
| 2100 | draw | `crm>uitzondering` | 600 |  |
| 2700 | travel | `crm>uitzondering` | 1300 | 1× error |
| 4080 | state | `crm` | 0 | ok |
| 4080 | state | `uitzondering` | 0 | warn |

**Tekstalternatief:** Routering, CRM en onvolledige leads. Een pakketje data reist van Kwalificatie naar Jouw CRM. Een fout reist van Jouw CRM naar Uitzonderingen. Jouw CRM wordt gelukt. Uitzonderingen wordt een waarschuwing.

### 5. Concept, melding en taak

**Soort:** Techniek · **duur tijdlijn:** 5240 ms · **wat verandert:** Jouw CRM → Concept, Concept → Verzender

**Uitleg**

Vervang in de concept-instructie het stemprofiel door het jouwe. De verboden blijven: geen prijzen, geen termijnen, geen beloftes. Het concept gaat naar de concepten-map van degene die verstuurt. Nooit naar de lead. Daarna de interne melding en de opvolgtaak.
Test met drie echte aanvragen: zou je de concepten met één aanpassing versturen? Zo niet, dan is het meestal het stemprofiel.

> **Het concept dat te goed is.** Is een concept zo compleet dat je het blind zou versturen, dan is dat een reden voor extra aandacht. Een model beweert iets over jouw bedrijf met evenveel overtuiging als wanneer het klopt. Lees elke zin met een belofte erin.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op formulier, poort, kwalificatie, crm, concept, verzender, uitzondering |
| 120 | highlight | `verzender` | 260 | aan |
| 120 | draw | `crm>concept` | 600 |  |
| 720 | travel | `crm>concept` | 1300 | 1× data |
| 2100 | draw | `concept>verzender` | 600 |  |
| 2700 | travel | `concept>verzender` | 1300 | 1× response |
| 4080 | state | `concept` | 0 | ok |
| 4080 | state | `verzender` | 0 | ok |
| 4080 | state | `uitzondering` | 0 | idle |
| 4980 | highlight | `verzender` | 260 | uit |

**Tekstalternatief:** Concept, melding en taak. Een pakketje data reist van Jouw CRM naar Concept. Een antwoord reist van Concept naar Verzender. Concept wordt gelukt. Verzender wordt gelukt. Uitzonderingen wordt rustig.

### 6. Samenvatting, stilte-alarm en live

**Soort:** Techniek · **duur tijdlijn:** 7020 ms · **wat verandert:** Jouw formulier → Noodstop + ontdubbeling, Noodstop + ontdubbeling → Kwalificatie, Kwalificatie → Jouw CRM, Jouw CRM → Concept, Concept → Verzender

**Uitleg**

Kopieer de samenvatting-workflow uit module 6 en richt hem op deze log. Zet de workflow aan en wissel naar het productieadres. Stuur één echte testinzending via de live website en volg hem door de log.
Laat hem een week draaien met de goedkeuring erin en kijk elke ochtend naar de vijf regels.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op formulier, poort, kwalificatie, crm, concept, verzender, uitzondering |
| 120 | travel | `formulier>poort` | 1300 | 1× request |
| 1500 | travel | `poort>kwalificatie` | 1300 | 1× data |
| 2880 | travel | `kwalificatie>crm` | 1300 | 1× data |
| 4260 | travel | `crm>concept` | 1300 | 1× data |
| 5640 | travel | `concept>verzender` | 1300 | 1× response |
| 7020 | state | `formulier` | 0 | ok |
| 7020 | state | `poort` | 0 | ok |
| 7020 | state | `kwalificatie` | 0 | ok |
| 7020 | state | `crm` | 0 | ok |
| 7020 | state | `concept` | 0 | ok |
| 7020 | state | `verzender` | 0 | ok |

**Tekstalternatief:** Samenvatting, stilte-alarm en live. Een vraag reist van Jouw formulier naar Noodstop + ontdubbeling. Een pakketje data reist van Noodstop + ontdubbeling naar Kwalificatie. Een pakketje data reist van Kwalificatie naar Jouw CRM. Een pakketje data reist van Jouw CRM naar Concept. Een antwoord reist van Concept naar Verzender. Jouw formulier wordt gelukt. Noodstop + ontdubbeling wordt gelukt. Kwalificatie wordt gelukt. Jouw CRM wordt gelukt. Concept wordt gelukt. Verzender wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Na een paar dagen zijn de concepten zo goed dat je ze bijna blind verstuurt. Wat doe je met de goedkeuring?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op formulier, poort, kwalificatie, crm, concept, verzender, uitzondering |

**Keuze:** De concepten zijn goed. En nu?

- **Blijven lezen: elke zin met een belofte erin extra goed** ✓ — Een compleet concept is een reden voor extra aandacht, geen reden om de goedkeuring te schrappen. De verzender blijft vóór de lead staan. *(speelt 4 gebeurtenissen)*
- **Het concept voortaan direct naar de lead sturen** ✗ — Het concept gaat nooit naar de lead. Een model dat iets beweert over wat jouw bedrijf kan of wanneer, doet dat met evenveel overtuiging als wanneer het klopt. *(speelt 2 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Jouw formulier, Noodstop + ontdubbeling, Kwalificatie, Jouw CRM, Concept, Verzender, Uitzonderingen.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 2980 ms · **wat verandert:** Jouw formulier → Noodstop + ontdubbeling, Noodstop + ontdubbeling → Uitzonderingen, Noodstop + ontdubbeling → Kwalificatie, Kwalificatie → Jouw CRM, Jouw CRM → Uitzonderingen, Jouw CRM → Concept, Concept → Verzender

**Uitleg**

Dezelfde blokken, jouw systemen. Een spreadsheet als CRM is voor de eerste versie prima. Veldnamen kopieer je uit een echte inzending. Test elke stap door de uitzondering te veroorzaken: dubbel, UIT, ongeldig adres, bestaand contact, ongeldige sleutel. Een week draaien met goedkeuring en dagelijks vijf regels lezen, vóór je het eindproject afrondt.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op formulier, poort, kwalificatie, crm, concept, verzender, uitzondering |
| 120 | travel | `formulier>poort` | 1300 | 1× request |
| 380 | travel | `poort>uitzondering` | 1300 | 1× request |
| 640 | travel | `poort>kwalificatie` | 1300 | 1× request |
| 900 | travel | `kwalificatie>crm` | 1300 | 1× request |
| 1160 | travel | `crm>uitzondering` | 1300 | 1× request |
| 1420 | travel | `crm>concept` | 1300 | 1× request |
| 1680 | travel | `concept>verzender` | 1300 | 1× request |
| 1940 | state | `formulier` | 0 | ok |
| 1940 | state | `poort` | 0 | ok |
| 1940 | state | `kwalificatie` | 0 | ok |
| 1940 | state | `crm` | 0 | ok |
| 1940 | state | `concept` | 0 | ok |
| 1940 | state | `verzender` | 0 | ok |
| 1940 | state | `uitzondering` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Jouw formulier naar Noodstop + ontdubbeling. Een vraag reist van Noodstop + ontdubbeling naar Uitzonderingen. Een vraag reist van Noodstop + ontdubbeling naar Kwalificatie. Een vraag reist van Kwalificatie naar Jouw CRM. Een vraag reist van Jouw CRM naar Uitzonderingen. Een vraag reist van Jouw CRM naar Concept. Een vraag reist van Concept naar Verzender. Jouw formulier wordt gelukt. Noodstop + ontdubbeling wordt gelukt. Kwalificatie wordt gelukt. Jouw CRM wordt gelukt. Concept wordt gelukt. Verzender wordt gelukt. Uitzonderingen wordt gelukt.
