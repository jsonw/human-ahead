# Storyboard — De storingsagent ontleed

Scène `wat-er-misgaat-in-deze-automation` · versie 1 · les: ai-automatiseren/wat-er-misgaat-in-deze-automation · Automatiseren met AI, n8n & Make · module "Agents versus workflows"

Gegenereerd uit `src/content/scenes/wat-er-misgaat-in-deze-automation.ts` door `scripts/scene-storyboards.ts`. Niet met de hand bewerken; pas de scène aan.

## Leerdoelen

- Hoe een agent-opzet die in de demo overtuigt, in productie op vier plekken misgaat.
- Welke van de vijf vragen uit de vorige les zijn overgeslagen, en waar dat zichtbaar wordt.
- Hoe de ombouw naar een workflow eruitziet, en wat er van de agent overblijft.

## Objecten

| id | soort | label | toelichting | positie | bij start |
|---|---|---|---|---|:---:|
| `inbox` | E-mail | Storingen-inbox | klant mailt, soms twee keer | (-10.78, 2.82) | — |
| `agent` | AI-agent | Agent | eerst vijf tools, daarna alleen lezen | (-6.24, -1.71) | — |
| `planning` | Agenda | Planning | beschikbaarheid en afspraken | (-1.71, -6.24) | — |
| `mail` | Antwoord | Mail aan klant | bevestiging of concept | (2.82, -10.78) | — |
| `kantoor` | Medewerker | Kantoormedewerker | bevestigt met één klik | (8.51, -0.56) | — |
| `regels` | Workflow | Regels + AI-stap | type, urgentie, monteur op regio | (3.98, 3.98) | — |
| `grens` | Grens | Logica vooraf | open zaak? plafond, 2x retry | (-0.56, 8.51) | — |

## Verbindingen

`inbox` → `agent` · `agent` → `planning` · `agent` → `mail` · `inbox` → `grens` · `grens` → `regels` · `regels` → `agent` · `agent` → `kantoor` · `kantoor` → `planning` · `kantoor` → `mail`

## Stappen

### 1. De opzet zoals gebouwd

**Soort:** Idee · **duur tijdlijn:** 6374 ms · **wat verandert:** Storingen-inbox, Agent, Planning, Mail aan klant, Storingen-inbox → Agent, Agent → Planning, Agent → Mail aan klant

**Uitleg**

Een leverancier bouwt voor Van Dijk een 'storingsagent'. Elke mail in de storingen-inbox gaat naar een agent met het doel: handel deze melding af. Vijf tools: lees mail, zoek klant, bekijk beschikbaarheid, maak afspraak aan, verstuur mail naar klant. In de demo met drie nette testmails werkt het vlekkeloos.
Wat opvalt: geen logica-blok, geen mens, geen uitzondering. Alles zit in één AI-stap die zelf kiest. En de laatste twee tools zijn onomkeerbaar.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `inbox` | 560 | van below |
| 90 | enter | `agent` | 560 | van below |
| 180 | enter | `planning` | 560 | van below |
| 270 | enter | `mail` | 560 | van below |
| 0 | focus | `camera` | 900 | op inbox, agent, planning, mail |
| 578 | draw | `inbox>agent` | 528 |  |
| 1106 | travel | `inbox>agent` | 1300 | 1× request |
| 2486 | draw | `agent>planning` | 528 |  |
| 3014 | travel | `agent>planning` | 1300 | 1× response |
| 4394 | draw | `agent>mail` | 600 |  |
| 4994 | travel | `agent>mail` | 1300 | 1× response |
| 6374 | state | `agent` | 0 | ok |
| 6374 | state | `planning` | 0 | ok |
| 6374 | state | `mail` | 0 | ok |

**Tekstalternatief:** De opzet zoals gebouwd. Verschijnt: Storingen-inbox, Agent, Planning, Mail aan klant. Een vraag reist van Storingen-inbox naar Agent. Een antwoord reist van Agent naar Planning. Een antwoord reist van Agent naar Mail aan klant. Agent wordt gelukt. Planning wordt gelukt. Mail aan klant wordt gelukt.

### 2. Dinsdag: de dubbele afspraak

**Soort:** Probleem · **duur tijdlijn:** 3160 ms · **wat verandert:** Storingen-inbox → Agent, Agent → Planning

**Uitleg**

Een klant mailt over een lekkende cv-ketel, krijgt geen antwoord binnen een uur en mailt opnieuw met 'zie onder'. Twee mails, twee agent-runs, twee afspraken bij twee verschillende monteurs. Geen ontdubbeling op klant plus klacht, en geen stap die vraagt 'is hier al een afspraak voor?'.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op inbox, agent, planning, mail |
| 120 | travel | `inbox>agent` | 1300 | 2× request |
| 1640 | travel | `agent>planning` | 1300 | 2× response |
| 3160 | state | `planning` | 0 | error |
| 3160 | state | `agent` | 0 | warn |

**Tekstalternatief:** Dinsdag: de dubbele afspraak. Een vraag reist van Storingen-inbox naar Agent. Een antwoord reist van Agent naar Planning. Planning wordt een fout. Agent wordt een waarschuwing.

### 3. Woensdag: de belofte

**Soort:** Probleem · **duur tijdlijn:** 1500 ms · **wat verandert:** Agent → Mail aan klant

**Uitleg**

Een klant vraagt 'wat gaat dit kosten?' De agent beantwoordt het in de bevestigingsmail met een bedrag uit een oude mail in de inbox. Het bedrag klopte voor een ander toestel. De klant houdt Van Dijk aan de prijs. Een fout bereikt de klant én geld, en er zat niemand voor de verzending.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op inbox, agent, planning, mail |
| 120 | travel | `agent>mail` | 1300 | 1× response |
| 1500 | state | `mail` | 0 | error |
| 1500 | state | `planning` | 0 | idle |

**Tekstalternatief:** Woensdag: de belofte. Een antwoord reist van Agent naar Mail aan klant. Mail aan klant wordt een fout. Planning wordt rustig.

### 4. Donderdag en vrijdag: de lus en de stilte

**Soort:** Probleem · **duur tijdlijn:** 2200 ms · **wat verandert:** Agent → Planning

**Uitleg**

De planning is twintig minuten in onderhoud. De agent probeert het opnieuw, en opnieuw: veertig keer, elk met een nieuwe aanroep van het model. De kosten van die ene run waren hoger dan die van de hele week ervoor. Geen plafond, geen timeout.
Vrijdag wacht een klant een ochtend op een monteur die vrij had. De beschikbaarheidstool gaf de verkeerde week terug. Niemand had het gezien, omdat niemand de afspraken las.

**Meetwaarden:** Incidenten = vier in de eerste week

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op inbox, agent, planning, mail |
| 120 | travel | `agent>planning` | 1300 | 6× error |
| 2200 | state | `agent` | 0 | error |
| 2200 | state | `planning` | 0 | error |
| 2200 | state | `mail` | 0 | idle |

**Tekstalternatief:** Donderdag en vrijdag: de lus en de stilte. Een fout reist van Agent naar Planning. Agent wordt een fout. Planning wordt een fout. Mail aan klant wordt rustig.

### 5. Ombouw: alles wat een regel kan zijn, wordt een regel

**Soort:** Techniek · **duur tijdlijn:** 6266 ms · **wat verandert:** Logica vooraf, Regels + AI-stap, Storingen-inbox → Logica vooraf, Logica vooraf → Regels + AI-stap, Regels + AI-stap → Agent

**Uitleg**

Van Dijk zette de agent niet weg; ze zetten hem op de juiste plek. Logica vooraf: is er voor dit adres een open melding van de afgelopen 48 uur? Dan toevoegen, niets nieuws aanmaken. Een AI-stap classificeert type en urgentie. Vaste regels kiezen de monteur op regio en specialisme.
Om de agent heen: een plafond van tien stappen per run. Bij een fout van een systeem twee keer opnieuw met wachttijd, daarna stoppen en een mens waarschuwen.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `grens` | 560 | van below |
| 90 | enter | `regels` | 560 | van below |
| 0 | focus | `camera` | 900 | op inbox, agent, planning, mail, grens, regels |
| 398 | draw | `inbox>grens` | 600 |  |
| 998 | travel | `inbox>grens` | 1300 | 1× request |
| 2378 | draw | `grens>regels` | 528 |  |
| 2906 | travel | `grens>regels` | 1300 | 1× data |
| 4286 | draw | `regels>agent` | 600 |  |
| 4886 | travel | `regels>agent` | 1300 | 1× data |
| 6266 | state | `grens` | 0 | ok |
| 6266 | state | `regels` | 0 | ok |
| 6266 | state | `agent` | 0 | idle |
| 6266 | state | `planning` | 0 | idle |

**Tekstalternatief:** Ombouw: alles wat een regel kan zijn, wordt een regel. Verschijnt: Logica vooraf, Regels + AI-stap. Een vraag reist van Storingen-inbox naar Logica vooraf. Een pakketje data reist van Logica vooraf naar Regels + AI-stap. Een pakketje data reist van Regels + AI-stap naar Agent. Logica vooraf wordt gelukt. Regels + AI-stap wordt gelukt. Agent wordt rustig. Planning wordt rustig.

### 6. Een mens vóór alles wat de klant raakt

**Soort:** Techniek · **duur tijdlijn:** 8788 ms · **wat verandert:** Kantoormedewerker, Agent → Planning, Agent → Kantoormedewerker, Kantoormedewerker → Planning, Kantoormedewerker → Mail aan klant

**Uitleg**

Wat van de agent overbleef, is het deel dat echt variabel is: een goed tijdstip voorstellen en een passend concept schrijven. Alleen lezen. Prijzen staan nooit in een concept.
De kantoormedewerker bevestigt afspraak en mail met één klik. Dertig seconden per melding, en de fout van vrijdag was in die dertig seconden opgevallen.

**Meetwaarden:** Incidenten = van vier per week naar nul · Handwerk = dertig seconden per melding

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | enter | `kantoor` | 560 | van below |
| 0 | focus | `camera` | 900 | op inbox, agent, planning, mail, grens, regels, kantoor |
| 308 | highlight | `kantoor` | 260 | aan |
| 308 | travel | `agent>planning` | 1300 | 1× response |
| 1688 | draw | `agent>kantoor` | 600 |  |
| 2288 | travel | `agent>kantoor` | 1300 | 1× response |
| 3668 | draw | `kantoor>planning` | 600 |  |
| 4268 | travel | `kantoor>planning` | 1300 | 1× request |
| 5648 | draw | `kantoor>mail` | 600 |  |
| 6248 | travel | `kantoor>mail` | 1300 | 1× request |
| 7628 | state | `agent` | 0 | ok |
| 7628 | state | `kantoor` | 0 | ok |
| 7628 | state | `planning` | 0 | ok |
| 7628 | state | `mail` | 0 | ok |
| 8528 | highlight | `kantoor` | 260 | uit |

**Tekstalternatief:** Een mens vóór alles wat de klant raakt. Verschijnt: Kantoormedewerker. Een antwoord reist van Agent naar Planning. Een antwoord reist van Agent naar Kantoormedewerker. Een vraag reist van Kantoormedewerker naar Planning. Een vraag reist van Kantoormedewerker naar Mail aan klant. Agent wordt gelukt. Kantoormedewerker wordt gelukt. Planning wordt gelukt. Mail aan klant wordt gelukt.

### 7. Controleer jezelf

**Soort:** Check · **duur tijdlijn:** 900 ms · **wat verandert:** —

**Uitleg**

Waar hoort het plafond van tien stappen per run: in de instructie van de agent, of in de workflow om de agent heen?

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op inbox, agent, planning, mail, grens, regels, kantoor |

**Keuze:** Waar zet je het plafond?

- **In de workflow om de agent heen** ✓ — Een plafond in de workflow is een harde grens die altijd geldt. Dat hoort om de agent heen, niet in zijn instructie. *(speelt 4 gebeurtenissen)*
- **In de instructie van de agent** ✗ — Een instructie is een verzoek aan het model en kan worden genegeerd of verkeerd gelezen. Donderdag liet zien wat er dan gebeurt. *(speelt 3 gebeurtenissen)*

**Tekstalternatief:** Controleer jezelf. In beeld: Storingen-inbox, Agent, Planning, Mail aan klant, Logica vooraf, Regels + AI-stap, Kantoormedewerker.

### 8. Samengevat

**Soort:** Samenvatting · **duur tijdlijn:** 3500 ms · **wat verandert:** Storingen-inbox → Agent, Agent → Planning, Agent → Mail aan klant, Storingen-inbox → Logica vooraf, Logica vooraf → Regels + AI-stap, Regels + AI-stap → Agent, Agent → Kantoormedewerker, Kantoormedewerker → Planning, Kantoormedewerker → Mail aan klant

**Uitleg**

Een opzet zonder logica-blok, mens en uitzondering is een demo, geen productie. De vier klassieke fouten: geen ontdubbeling, onomkeerbare tools bij de agent, geen plafond of timeout, niemand die het resultaat leest. De ombouw maakt van alles wat een regel kan zijn een regel, en zet een mens vóór elke actie die de klant raakt. Wat overblijft is een agent-stap met leestools.

> **Wat je hieruit overneemt.** Teken bij elke opzet die je krijgt aangeboden de workflow-kaart. Vraag: wat gebeurt er bij een dubbele mail, bij een systeem dat niet antwoordt, en wie leest wat er naar de klant gaat.

**Choreografie**

| start | actie | doel | duur | details |
|---:|---|---|---:|---|
| 0 | focus | `camera` | 900 | op inbox, agent, planning, mail, grens, regels, kantoor |
| 120 | travel | `inbox>agent` | 1300 | 1× request |
| 380 | travel | `agent>planning` | 1300 | 1× request |
| 640 | travel | `agent>mail` | 1300 | 1× request |
| 900 | travel | `inbox>grens` | 1300 | 1× request |
| 1160 | travel | `grens>regels` | 1300 | 1× request |
| 1420 | travel | `regels>agent` | 1300 | 1× request |
| 1680 | travel | `agent>kantoor` | 1300 | 1× request |
| 1940 | travel | `kantoor>planning` | 1300 | 1× request |
| 2200 | travel | `kantoor>mail` | 1300 | 1× request |
| 2460 | state | `inbox` | 0 | idle |
| 2460 | state | `agent` | 0 | idle |
| 2460 | state | `planning` | 0 | idle |
| 2460 | state | `mail` | 0 | idle |
| 2460 | state | `grens` | 0 | ok |
| 2460 | state | `regels` | 0 | ok |
| 2460 | state | `kantoor` | 0 | ok |

**Tekstalternatief:** Samengevat. Een vraag reist van Storingen-inbox naar Agent. Een vraag reist van Agent naar Planning. Een vraag reist van Agent naar Mail aan klant. Een vraag reist van Storingen-inbox naar Logica vooraf. Een vraag reist van Logica vooraf naar Regels + AI-stap. Een vraag reist van Regels + AI-stap naar Agent. Een vraag reist van Agent naar Kantoormedewerker. Een vraag reist van Kantoormedewerker naar Planning. Een vraag reist van Kantoormedewerker naar Mail aan klant. Storingen-inbox wordt rustig. Agent wordt rustig. Planning wordt rustig. Mail aan klant wordt rustig. Logica vooraf wordt gelukt. Regels + AI-stap wordt gelukt. Kantoormedewerker wordt gelukt.
