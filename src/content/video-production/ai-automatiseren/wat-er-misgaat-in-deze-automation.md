# Wat er misgaat in deze automatisering

- Cursus: Automatiseren met AI, n8n & Make (06, `ai-automatiseren`) · Module: Agents versus workflows · Les-slug: `wat-er-misgaat-in-deze-automation`
- Doel: de kijker ziet één overtuigende agent-demo in vier dagen stuklopen op vier herkenbare fouten, en begrijpt na de ombouw waarom de oplossing geen ander model is maar een andere plek voor regels, logica en mensen.
- Vorm: schermopname met voice-over en animatiegrafieken (workflow-kaarten die stap voor stap worden getekend en aangepast); geen spreker in beeld
- Doellengte: 14:00
- Video-id in cursusbestand: `c6-teardown-agent` (placeholder, 840 s)

## Hoofdstukken

| Tijd | Titel | Wat er op het scherm gebeurt |
|---|---|---|
| 00:00 | De opzet | Titelkaart. Casus Van Dijk, storingsagent. De demo met drie nette testmails: vlekkeloos. |
| 01:30 | De opzet getekend | WorkflowMap met één agent-blok en vijf tools wordt opgebouwd, node voor node. Observatie: geen logica, geen mens, geen uitzondering. |
| 03:00 | Dinsdag: de dubbele afspraak | Twee mails van dezelfde klant naast elkaar, twee agent-rondes, twee afspraken bij twee monteurs. MistakeCard verschijnt. |
| 05:00 | Woensdag: de belofte | Klantmail met prijsvraag, agent-antwoord met verkeerd bedrag uit een oude mail. MistakeCard verschijnt. |
| 07:00 | Donderdag: de lus | Storing in de planningssoftware, teller loopt op tot veertig herhaalpogingen in twintig minuten. MistakeCard verschijnt. |
| 09:30 | Vrijdag: de stilte | Verkeerde roosterdata, monteur die niet komt, niemand die de afspraak heeft gelezen. MistakeCard verschijnt. |
| 11:00 | De ombouw | BeforeAfter-vergelijking, dan de nieuwe WorkflowMap met logica, AI-stap, mens en uitzonderingspad, node voor node opgebouwd. |
| 13:00 | Wat je hieruit overneemt | Terugkerende vraag bij elke opzet: wat gebeurt er bij een dubbele mail, een systeem dat niet antwoordt, en wie leest wat er naar de klant gaat. Brug naar volgende les. |

## Script (voice-over, letterlijk)

### 00:00 — De opzet

Fouten in automatiseringen zijn zelden spectaculair. Ze zijn klein, logisch achteraf, en ze stapelen. Deze video ontleedt één opzet van begin tot eind, fictief maar opgebouwd uit onderdelen die elk apart heel vaak voorkomen.

Een leverancier bouwt voor Van Dijk een storingsagent. Elke mail in de storingen-inbox gaat naar een agent met het doel: handel deze melding af. Vijf tools: lees mail, zoek klant, bekijk beschikbaarheid monteurs, maak afspraak, verstuur mail naar klant. In de demo, met drie nette testmails, werkt het vlekkeloos. Klant herkend, monteur gekozen, afspraak gepland, bevestiging verstuurd. Het gaat live op een maandag.

### 01:30 — De opzet getekend

Zo ziet die opzet eruit als je hem tekent. Mail in de inbox, naar één agent-blok, met vijf tools eronder. Wat opvalt: er is geen logica-blok, geen mens, geen uitzondering. Alles zit in één AI-stap die zelf kiest welke tool wanneer. En de laatste twee tools, afspraak maken en mail versturen, zijn onomkeerbaar. Zodra de agent ze aanroept, is het gebeurd.

### 03:00 — Dinsdag: de dubbele afspraak

Dinsdag. Een klant mailt over een lekkende cv-ketel. Binnen een uur geen antwoord, want de agent is nog bezig met de vorige melding. De klant mailt opnieuw, met "zie onder". Twee mails, twee agent-rondes, twee afspraken bij twee verschillende monteurs. De klant krijgt twee bevestigingen en belt verward.

De oorzaak: elke binnenkomende mail wordt behandeld als een nieuwe, losse zaak. Er is geen ontdubbeling op klant plus klacht, geen stap die vraagt "is hier al een afspraak voor?" De oplossing staat vóór de agent: een logica-blok dat kijkt of er voor dit e-mailadres al een open melding is van de afgelopen achtenveertig uur. Ja: toevoegen aan de bestaande zaak. Nee: pas dan iets nieuws aanmaken.

### 05:00 — Woensdag: de belofte

Woensdag. Een klant vraagt in zijn mail: wat gaat dit kosten? De agent, met als doel de melding af te handelen, beantwoordt die vraag in de bevestigingsmail met een bedrag dat hij in een oude mail in de inbox had gelezen. Het bedrag klopte voor een ander toestel. De klant houdt Van Dijk aan de prijs.

Dit is de tweede vraag uit de beslisboom van de vorige les: een fout die de klant én geld raakt, zonder dat er iemand voor de verzending stond. De oorzaak: de tool "verstuur mail naar klant" staat in het gereedschap van de agent. De oplossing: de agent schrijft een concept, dat in een conceptenmap komt. Een medewerker leest, past aan, verstuurt. Prijzen staan nooit in een concept; dat verbiedt de instructie expliciet.

### 07:00 — Donderdag: de lus

Donderdag. De planningssoftware is twintig minuten in onderhoud. De tool "maak afspraak" geeft een foutmelding. De agent, die zijn doel nog niet heeft bereikt, probeert het opnieuw. En opnieuw. Veertig keer in twintig minuten, voor dezelfde melding, elke keer met een nieuwe aanroep van het model. De kosten van die ene uitvoering waren hoger dan die van de hele week ervoor.

De oorzaak: geen plafond op het aantal stappen, geen regel voor wat de agent doet als een tool een fout teruggeeft. De oplossing: een plafond van tien stappen per uitvoering. Bij een fout van een extern systeem: twee keer opnieuw proberen met een wachttijd, en dan stoppen en een mens waarschuwen. Dat hoort in de workflow om de agent heen, niet in zijn instructie.

### 09:30 — Vrijdag: de stilte

Vrijdag. De monteur die was ingepland voor een afspraak van woensdag, had die dag juist vrij. De beschikbaarheidstool had de roosterdata van de verkeerde week teruggegeven, een fout in hoe de datum werd meegestuurd. Niemand had het gezien, want niemand las de afspraken die de agent maakte. De klant wachtte een ochtend op een monteur die niet kwam.

De oorzaak: afspraken aanmaken zonder dat een mens ze ziet, "omdat dat het punt van automatiseren is". De oplossing: een afspraak is in de praktijk een belofte aan een klant, en dus onomkeerbaar genoeg om een mens ervoor te zetten. De agent stelt voor, monteur, tijdstip, reden. Een medewerker bevestigt met één klik. Dertig seconden per melding, en de fout van vrijdag was in die dertig seconden opgevallen.

### 11:00 — De ombouw

Van Dijk zette de agent niet weg. Ze zetten hem op de juiste plek. De vraag was niet agent of geen agent, maar: welke stappen hebben vaste regels, welke zijn variabel, en welke raken de klant.

Zo zag de opzet eruit vóór de ombouw: één agent, vijf tools, geen ontdubbeling, geen plafond, geen mens. Vier incidenten in de eerste week. En zo ziet de workflow erna uit. Logica vooraf: bestaande zaak of nieuw. Een AI-stap die urgentie en type classificeert. Vaste regels die de monteur kiezen op regio en specialisme. Een agent-stap met alleen leestools die een tijdstip voorstelt en een concept schrijft. Een medewerker die afspraak en mail bevestigt met één klik. En een uitzonderingspad: planning onbereikbaar, twee keer opnieuw, dan een melding.

Wat er van de agent overbleef is het deel dat echt variabel is: op basis van beschikbaarheid, reisafstand en de inhoud van de melding een goed tijdstip voorstellen en een passend concept schrijven. Alleen lezen. Alles wat een regel kon zijn, werd een regel. Alles wat de klant raakt, kreeg een mens ervoor.

### 13:00 — Wat je hieruit overneemt

Teken bij elke opzet die je krijgt aangeboden deze workflow-kaart. Staat er geen logica-blok, geen mens en geen uitzondering in, dan is het geen opzet maar een demo. Vraag dan: wat gebeurt er bij een dubbele mail, bij een systeem dat niet antwoordt, en wie leest wat er naar de klant gaat.

Alle vier de incidenten van deze week hadden te maken met betrouwbaarheid, niet met intelligentie. De volgende module begint daar: herhaalpogingen, logboek, time-outs en ontdubbeling, de vier dingen die je toevoegt voordat iets in productie gaat, met of zonder AI.

## Schermacties

1. Titelkaart (5 s). Korte openingsanimatie: inbox-icoon met een binnenkomende mail, pijl naar een agent-icoon.
2. Statische demo-weergave: drie testmails, elk met een groen vinkje, eindigend bij "live op maandag" (kalender-icoon).
3. WorkflowMap-animatie: trigger-node verschijnt, dan het agent-blok, dan de vijf tool-nodes één voor één onder het agent-blok, elk met een korte naam.
4. Twee mail-iconen naast elkaar verschijnen (dinsdag), met een klok die oploopt naar "1 uur". Twee aparte agent-ronde-animaties, elk eindigend bij een eigen afspraak-icoon. MistakeCard-kaart schuift in beeld met tekst en fix.
5. Eén mailicoon (woensdag) met een prijsvraag-bubbel. Agent-icoon met een "oude mail"-bronicoon ernaast, pijl naar een bevestigingsmail met een fout bedrag gemarkeerd in rood. MistakeCard-kaart.
6. Teller-animatie (donderdag) die oploopt van 1 naar 40, met een storing-icoon op de achtergrond en een kostenteller die meestijgt. MistakeCard-kaart.
7. Twee weekkalenders naast elkaar (vrijdag), de ene met de juiste week gemarkeerd, de andere met de verkeerde, pijl naar een leeg afspraakvak en een "niemand gelezen"-icoon. MistakeCard-kaart.
8. BeforeAfter-kaart: linkerkant de oude opzet met rood randje en "4 incidenten/week", rechterkant de nieuwe met groen randje en de metric-tekst.
9. Nieuwe WorkflowMap-animatie: logica-node, AI-node, logica-node, agent-node (met "alleen lezen"-label), mens-node, uitzondering-node, elk na elkaar opgebouwd met korte pauzes.
10. Eindslide met de drie controlevragen uit de Callout, één voor één ingeblend, dan titel van de volgende les.

## Overlays en visuals

- Hoofdstuktitel linksonder bij elk nieuw hoofdstuk (4 s).
- Dagaanduiding groot in beeld bij elk incident: "Dinsdag", "Woensdag", "Donderdag", "Vrijdag", telkens 2 s voordat de animatie begint.
- MistakeCard altijd in twee delen: eerst alleen de fout (rood), na 2 s de fix ernaast (groen).
- Rood kader op het foute bedrag (05:40) en op de verkeerde week (10:10).
- Kostenteller rechtsboven tijdens hoofdstuk "Donderdag", oplopend synchroon met de teller van de pogingen.
- Tellerbalk "Incidenten deze week: 4" die bij de ombouw naar "0" springt, met "30 s handwerk per melding" als kleine subtekst.

## Aanvullend beeld

- Geen stockbeelden, geen camerabeelden. Volledig animatie en grafieken, geen schermopname van een echt platform (de casus is fictief).
- Korte stille pauzes (1 à 2 s) na elke MistakeCard, zodat de kijker kan lezen voordat het volgende incident begint.
- Rustige overgang (vloeiend, geen harde knip) tussen de vier incidenten, zodat het stapelende karakter voelbaar blijft.

## Downloads bij deze video

- `workflowkaart-van-dijk-voor-en-na.md` (beide WorkflowMap-tekeningen als tekst/structuur, om te kopiëren naar je eigen notities)
- `vier-klassieke-fouten-checklist.md` (de vier MistakeCards als afvinklijst voor een eigen opzet)
- `beslisboom-agent-workflow.md` (zelfde bestand als cursusresource, hier opnieuw gelinkt als verdieping)

## Transcriptconcept

Fouten in automatiseringen zijn zelden spectaculair. Ze zijn klein, logisch achteraf, en ze stapelen. Deze video ontleedt één opzet van begin tot eind: een fictieve storingsagent voor Van Dijk, met vijf tools, die in de demo vlekkeloos werkt en op maandag live gaat.

Getekend ziet die opzet eruit als één agent-blok met vijf tools eronder. Geen logica, geen mens, geen uitzondering, en de laatste twee tools, afspraak maken en mail versturen, zijn onomkeerbaar.

Dinsdag gaat het mis: een klant mailt twee keer over dezelfde storing, en krijgt twee afspraken bij twee monteurs, omdat er geen ontdubbeling is op klant plus open melding. Woensdag noemt de agent in een bevestigingsmail een prijs die hij uit een oude mail heeft gelezen, en die klopt niet; de tool om mail te versturen stond ten onrechte bij de agent. Donderdag loopt de agent veertig keer vast op een storing in de planningssoftware, zonder plafond en zonder regel voor foutafhandeling, tegen hoge kosten. Vrijdag krijgt een klant een monteur die niet komt, omdat een datumfout in de planning nooit door een mens is gezien.

Van Dijk zet de agent niet weg, maar op de juiste plek. Logica vooraf bepaalt of een melding nieuw is. Een AI-stap classificeert. Vaste regels kiezen de monteur. Een agent met alleen leestools stelt een tijdstip en een concept voor. Een medewerker bevestigt met één klik, en een uitzonderingspad vangt een onbereikbare planning op.

Wat overblijft van de agent is precies het deel dat variabel is: een goed tijdstip en een passend concept voorstellen op basis van beschikbaarheid en inhoud. Alles wat een regel kon zijn, werd een regel. Alles wat de klant raakt, kreeg een mens ervoor.

Teken bij elke opzet die je krijgt aangeboden deze workflow-kaart. Zonder logica-blok, mens en uitzondering is het geen opzet maar een demo. Alle vier de incidenten van deze week gingen over betrouwbaarheid, niet over intelligentie, en daar begint de volgende module: herhaalpogingen, logboek, time-outs en ontdubbeling.
