# Van formulier naar automatische leadopvolging

- Cursus: Automatiseren met AI, n8n & Make (06, `ai-automatiseren`) · Module: Bouwen · Les-slug: `van-formulier-naar-automatische-leadflow`
- Doel: de kijker ziet alle losse onderdelen uit de cursus in dertig minuten aaneengebouwd tot één productierijpe leadopvolging voor Studio Noord, inclusief noodstop, ontdubbeling, twee AI-stappen, uitzonderingspad en de menselijke goedkeuringsstap vóór elk klantcontact.
- Vorm: schermopname met voice-over, geen spreker in beeld
- Doellengte: 32:00
- Video-id in cursusbestand: `c6-leadflow` (placeholder, 1920 s)

## Hoofdstukken

| Tijd | Titel | Wat er op het scherm gebeurt |
|---|---|---|
| 00:00 | De casus en de trigger | Korte introductie: Studio Noord, vijftien tot twintig aanvragen per week, tien minuten handwerk per lead. Webhook-trigger koppelen aan het contactformulier. |
| 02:00 | Noodstop en ontdubbeling | Twee logica-nodes: spreadsheetcel "Leadopvolging actief" raadplegen, inzending-id controleren in tabblad "gezien". Twee inzendingen binnen een seconde versturen; de tweede stopt. |
| 05:00 | Kwalificatie: één AI-stap | De AI-node met de kwalificatie-instructie opbouwen: categorieën, vaste antwoordvorm met vijf velden. Node die de vijf regels uitleest en op ONZEKER terugvalt. |
| 12:00 | Routeren op categorie | Vertakking op CATEGORIE: leverancier, particulier, onzeker, offerte/vraag. Elk pad kort getoond met zijn eigen uitkomst. |
| 12:00 | CRM bijwerken | Zoeken op e-mailadres, notitie toevoegen of nieuw contact aanmaken, time-out en drie herhaalpogingen, wachtrij-tabblad bij falen. Inzending met leeg e-mailveld als uitzonderingstest. |
| 18:00 | Het persoonlijke concept | Tweede AI-node met het stemprofiel van Studio Noord, regels voor lengte, vraag en afsluiting. Concept landt in de conceptenmap van Sam. Terugvaloptie bij storing. |
| 24:00 | Interne melding en opvolgtaak | Bericht in teamkanaal met links naar CRM en concept. Taak aangemaakt en toegewezen op basis van categorie. Test met twintig echte aanvragen uit de afgelopen maand. |
| 28:00 | Monitoring en live | Dagelijkse samenvatting bouwen, stilte-alarm instellen, noodstop testen, dan productieadres in het formulier zetten en de eerste echte lead live zien binnenkomen. |

## Script (voice-over, letterlijk)

### 00:00 — De casus en de trigger

Je hebt zes modules lang losse onderdelen geleerd: zes blokken, webhooks, AI-stappen, ontdubbeling, goedkeuring, noodstop. In de komende dertig minuten bouwen we ze aaneen tot de leadopvolging van Studio Noord.

Studio Noord krijgt vijftien tot twintig aanvragen per week via het contactformulier: kantoren, winkels, soms een particulier, en wekelijks een paar leveranciers. Sam beoordeelt nu elke aanvraag zelf, zet hem in het CRM en schrijft een eerste reactie. Tien minuten per lead. Het doel vandaag: twee minuten per lead, nul leads die kwijtraken, en geen enkel bericht naar een klant dat Sam niet heeft gelezen.

We beginnen met de trigger: een webhook. Het productieadres plak ik in de webhook-instelling van het websiteformulier, bij de gebeurtenis "inzending verstuurd". Eén testinzending, en kijk welke velden binnenkomen: naam, e-mail, bedrijf, telefoon, bericht, pagina, en een inzending-id. Dat laatste veld gebruiken we zo meteen.

### 02:00 — Noodstop en ontdubbeling

Direct na de trigger, twee logica-nodes, en de volgorde hiervan is belangrijk. De eerste haalt de cel "Leadopvolging actief" op uit de gedeelde spreadsheet van Studio Noord. Staat hij op UIT, dan stopt de uitvoering hier, met een logregel. Dat is de noodstop: één cel, geen code.

De tweede kijkt in het tabblad "gezien" of dit inzending-id al voorkomt. Komt het al voor: logregel "dubbel", stop. Komt het niet voor: schrijf het id weg, en ga pas dan door.

Kijk nu wat er gebeurt als ik twee inzendingen binnen één seconde verstuur. De tweede stopt bij de ontdubbeling. En let op waarom dat werkt: het id wordt weggeschreven vóórdat er verder iets gebeurt. Had dat aan het einde van de workflow gestaan, dan waren beide uitvoeringen al voorbij het punt waar ze elkaar konden tegenkomen, en waren ze allebei doorgegaan.

### 05:00 — Kwalificatie: één AI-stap

Nu de eerste AI-node, en die doet twee dingen tegelijk: classificeren en extraheren. De instructie definieert vijf categorieën: OFFERTE, VRAAG, PARTICULIER, LEVERANCIER, ONZEKER, elk met een korte omschrijving van wanneer die van toepassing is.

De instructie vraagt om precies vijf regels terug, elk met een vast veldnaam en een dubbele punt: CATEGORIE, TYPE_RUIMTE, LOCATIE, OMVANG, URGENTIE. Een waarde blijft leeg als die niet in het bericht staat; de instructie zegt expliciet dat er niets verzonnen mag worden. De sleutel komt uit de sleutelopslag, de temperatuur staat zo laag mogelijk, en het bericht wordt afgeknipt op drieduizend tekens voordat het naar het model gaat.

Een node direct erna leest de vijf regels uit en controleert of CATEGORIE echt een van de vijf namen is. Staat er iets anders, dan wordt het ONZEKER. Dat is de vangrail voor een antwoord dat net niet in de vaste vorm past. Daarna een logregel met het label en de velden, zodat je achteraf kunt zien wat de workflow dacht.

### 12:00 — Routeren op categorie

Een vertakking op CATEGORIE. LEVERANCIER: loggen en stoppen, dat hoeft niemand te zien. PARTICULIER: een vriendelijk standaardconcept dat uitlegt dat Studio Noord alleen zakelijk werkt, in de conceptenmap, geen CRM-stap. ONZEKER: een melding in het teamkanaal met het volledige bericht en de tekst "niet ingedeeld, lees zelf", ook geen CRM, geen concept. OFFERTE en VRAAG gaan verder naar de volgende stap.

### 12:00 — CRM bijwerken

De CRM-stap zoekt eerst op e-mailadres. Bestaat het contact al, dan voeg ik een notitie toe met de aanvraag en het label. Bestaat het nog niet, dan maak ik het aan: naam, bedrijf, e-mail, telefoon, bron "website", en de geëxtraheerde velden als eigenschappen.

Op deze node staat een time-out van twintig seconden en drie herhaalpogingen met oplopende wachttijd, want een CRM dat even niet reageert mag de hele uitvoering niet laten vastlopen. Faalt het alsnog, dan gaat de inzending naar het tabblad "wachtrij" en komt er een melding in het storingskanaal.

En nu de uitzonderingstest die je in productie gegarandeerd tegenkomt: een inzending met een spatie als e-mailadres, iemand die de validatie van het formulier omzeilde. Vóór de CRM-stap staat een controle die kijkt of het adres geldig is. Is dat niet zo, dan komt er een melding "onvolledige lead" met het telefoonnummer, als dat er is, en stopt de uitvoering. Dit is het uitzonderingsblok uit de eerste module van deze cursus, zes modules later in actie.

### 18:00 — Het persoonlijke concept

De tweede AI-node schrijft de eerste reactie, in de toon van Sam. Hij krijgt het stemprofiel van Studio Noord uit de vorige cursus, de geëxtraheerde velden en het bericht. De instructie verbiedt prijzen, termijnen en beloftes, en vraagt om precies één concrete vervolgvraag plus een voorstel voor een kennismaking van een half uur, zonder datum.

Let op de regel onderaan de instructie: is iets in de aanvraag onduidelijk, dan vraagt het model ernaar in plaats van aan te nemen. Dat is dezelfde bescherming als de "Aangenomen:"-regel uit de vorige cursus, hier ingebouwd in de opdracht zelf.

Het concept gaat via de mailkoppeling naar de conceptenmap van Sam, gericht aan het e-mailadres van de lead, onderwerp "Je aanvraag bij Studio Noord". Faalt deze AI-node, door een time-out of een storing, dan komt er geen concept, wel een melding "geen concept, zelf schrijven" met de CRM-link erbij. De workflow stopt niet; hij gaat door naar de volgende stap.

### 24:00 — Interne melding en opvolgtaak

Een bericht in het teamkanaal: label, naam, bedrijf, type ruimte, locatie, en twee links, naar het CRM-contact en naar het concept. Daarna een taak in het projectsysteem: "Opvolgen: aanvraag van" en de bedrijfsnaam, toegewezen aan Sam bij OFFERTE en aan de officemanager bij VRAAG, met als deadline de volgende werkdag. Laatste logregel van deze uitvoering: concept aangemaakt, melding verstuurd, taak-id.

Daarmee is de uitvoering klaar. Sam opent 's ochtends zijn conceptenmap, leest, past een zin aan, verstuurt. Dat is de goedkeuringsstap, en het gebeurt in zijn eigen mailprogramma, niet in een apart scherm.

Nu de test die het verschil maakt tussen een demo en productie: twintig echte aanvragen uit de afgelopen maand, achter elkaar door de workflow. Zeventien keer het juiste label. Twee keer ONZEKER, bij aanvragen waar Sam zelf ook over twijfelde. Eén keer VRAAG waar het OFFERTE had moeten zijn. Die laatste fout loste ik op met één aangepaste zin in de categorieomschrijving, niet met een ander model.

### 28:00 — Monitoring en live

Tot slot de dagelijkse samenvatting: aantal uitvoeringen, per label, hoeveel ONZEKER, hoeveel uitzonderingen, hoeveel in de wachtrij, hoeveel dubbel. Met een stilte-alarm dat afgaat bij nul uitvoeringen op een dag, want geen enkele melding is zelf ook een signaal.

Ik test de noodstop nog één keer: de cel op UIT, een inzending versturen, en de enige logregel die verschijnt is "gestopt". Niets anders gebeurt, en dat is precies de bedoeling.

Dan het laatste wat we nog niet hebben gedaan: de workflow aanzetten, het productieadres in het websiteformulier zetten, en wachten. En daar komt hij, de eerste echte lead, automatisch gelabeld, met een concept klaar in de conceptenmap van Sam.

Wat je in deze dertig minuten niet hebt gezien: het proces uittekenen, de categorieën bepalen op basis van echte aanvragen, het stemprofiel schrijven. Dat werk was al gedaan en kostte meer tijd dan deze bouw. Wie dat overslaat, bouwt in dertig minuten iets dat er goed uitziet en binnen een week stuk is. In de volgende les bouw jij dezelfde workflow, met je eigen formulier, je eigen CRM en je eigen categorieën.

## Schermacties

1. Titelkaart (5 s), dan een statisch cijfer in beeld: "15 tot 20 aanvragen per week, 10 minuten per lead" met daaronder "doel: 2 minuten".
2. WorkflowMap van de volledige workflow kort in beeld (10 s) als kaart voor de hele video, daarna inzoomen op het eerste blok.
3. Webhook-instelling van het platform openen, productieadres kopiëren, plakken in de formulierinstelling van de website (ander venster of simulatie). Testinzending versturen, binnengekomen velden tonen.
4. Logica-node toevoegen: spreadsheet openen, cel "Leadopvolging actief" aanwijzen, node configureren om deze op te halen en te vertakken op UIT.
5. Tweede logica-node: tabblad "gezien" openen, node configureren voor opzoeken en wegschrijven van het inzending-id, vóór de rest van de workflow.
6. Twee browservensters naast elkaar, allebei het formulier invullen en binnen één seconde versturen. Terug naar de editor, beide uitvoeringen tonen: de tweede stopt bij de ontdubbeling-node (rood gemarkeerd).
7. AI-node toevoegen. Instructietekst typen (versneld), met de vijf categorieën en de vaste antwoordvorm. Sleutel uit sleutelopslag kiezen, temperatuur instellen, tekenlimiet instellen.
8. Validatienode erna: de vijf uitgelezen regels tonen, CATEGORIE controleren, terugval op ONZEKER demonstreren met een afwijkend testantwoord.
9. Vertakkingsnode op CATEGORIE, vier paden kort doorlopen met een voorbeeldinzending per pad (leverancier, particulier, onzeker, offerte).
10. CRM-stap: zoekactie op e-mailadres tonen (gevonden en niet-gevonden geval), instellingen voor time-out en herhaalpogingen in het configuratiescherm, wachtrij-tabblad bij een gesimuleerde storing.
11. Testinzending met een spatie als e-mailadres versturen, de validatiecontrole ervoor tonen, melding "onvolledige lead" in het teamkanaal.
12. Tweede AI-node: stemprofiel-document kort openen, instructietekst typen met de regels over lengte, vraag en afsluiting. Concept laten verschijnen in de conceptenmap (mailprogramma-venster).
13. Storing simuleren op de AI-node (tijdelijk uitschakelen), terugvalmelding "geen concept, zelf schrijven" tonen in het teamkanaal.
14. Teamkanaal-bericht met de twee links tonen. Projectsysteem openen, taak aangemaakt en toegewezen tonen.
15. Batch van twintig eerdere aanvragen door de workflow laten lopen (versneld), resultatenlijst met labels, de ene foute labeling markeren, categorieomschrijving aanpassen (één zin).
16. Dashboard of spreadsheet met de dagelijkse samenvatting bouwen: kolommen voor uitvoeringen, per label, onzeker, uitzonderingen, wachtrij, dubbel. Stilte-alarm instellen (voorwaarde: nul uitvoeringen op een dag).
17. Noodstop testen: cel op UIT zetten, inzending versturen, enige logregel "gestopt" tonen.
18. Workflow activeren, productieadres in het echte formulier zetten, formulier invullen, live de hele workflow doorlopen tot het concept in de conceptenmap staat.
19. Eindslide met de volledige WorkflowMap, dan titel van de volgende les.

## Overlays en visuals

- Hoofdstuktitel linksonder bij elk nieuw hoofdstuk (5 s).
- Vaste miniatuur van de volledige WorkflowMap rechtsboven, met de actieve node gemarkeerd bij elk hoofdstuk.
- Tekstoverlay bij 04:30: "Het id wordt weggeschreven vóórdat er iets gebeurt. Andersom, en de ontdubbeling werkt niet."
- Gesplitst scherm bij 03:40: twee inzendingen naast elkaar, met de tweede in rood zodra hij stopt.
- Tekstoverlay bij 09:00: "Verzin niets" uitgelicht uit de instructietekst, met een pijl naar het lege-velden-gedrag.
- Rood kader op het spatie-e-mailadres bij 15:40.
- Tekstoverlay bij 22:30: "Nooit automatisch verzenden" naast het concept in de conceptenmap.
- Resultatenbalk bij 26:30: "17 goed · 2 onzeker · 1 fout" die oploopt terwijl de batch van twintig aanvragen doorloopt.
- Tellerbalk "Minuten per lead: 10 → 2" op de eindslide.

## Aanvullend beeld

- Geen stockbeelden. Alleen scherm: automatiseringsplatform, chatomgeving, mailprogramma, spreadsheet, projectsysteem.
- Korte stille pauzes (2 s) na elke test (ontdubbeling, uitzondering, batch van twintig), zodat de kijker het resultaat kan lezen.
- Geen muziek onder de voice-over; een zachte overgangsklank (geen deuntje) bij elk hoofdstukwissel.

## Downloads bij deze video

- `leadflow-studio-noord-volledig.md` (alle instructieteksten, veldnamen en instellingen uit de video in één document)
- `kwalificatie-instructie-leadflow.md` (het PromptBlock uit stap 2, los kopieerbaar)
- `concept-eerste-reactie-instructie.md` (het PromptBlock uit stap 4, los kopieerbaar)
- `testlog-twintig-aanvragen.md` (het testresultaat uit de video: zeventien goed, twee onzeker, één fout, met de aanpassing)
- `architectuurcanvas-workflow.md` (zelfde bestand als cursusresource, hier ingevuld voor Studio Noord als voorbeeld)

## Transcriptconcept

Je hebt zes modules lang losse onderdelen geleerd: zes blokken, webhooks, AI-stappen, ontdubbeling, goedkeuring, noodstop. In deze video bouwen we ze aaneen tot de leadopvolging van Studio Noord, een interieurontwerpstudio die vijftien tot twintig aanvragen per week krijgt en nu tien minuten per lead kost. Doel: twee minuten per lead, nul leads die kwijtraken, geen bericht naar een klant dat Sam niet heeft gelezen.

We beginnen met een webhook-trigger op het contactformulier, direct gevolgd door twee logica-nodes: een noodstop die de cel "Leadopvolging actief" controleert, en ontdubbeling op het inzending-id, geschreven vóórdat er iets anders gebeurt. Twee inzendingen binnen een seconde laten zien waarom die volgorde telt.

Eén AI-node classificeert en extraheert tegelijk, in een vaste vorm van vijf regels, met een vangrail die alles buiten de vijf categorieën naar ONZEKER stuurt. Een vertakking routeert leveranciers en particulieren naar een eigen, korte afhandeling, onzekere gevallen naar een mens, en offertes en vragen naar de CRM-stap, met time-out, herhaalpogingen en een wachtrij bij een falende koppeling, plus een apart pad voor een ontbrekend e-mailadres.

Een tweede AI-node schrijft een persoonlijk concept in de toon van Sam, zonder prijzen of beloftes, met precies één vervolgvraag, en landt in zijn conceptenmap. Nooit automatisch verzonden. Daarna een interne melding met links naar CRM en concept, en een opvolgtaak toegewezen op basis van het label.

De test met twintig echte aanvragen uit de afgelopen maand: zeventien keer het juiste label, twee keer terecht onzeker, één fout die is opgelost met een aangepaste zin in de categorieomschrijving, niet met een ander model. Tot slot de dagelijkse samenvatting met een stilte-alarm, een werkende noodstop, en dan het productieadres in het echte formulier, waarna de eerste echte lead automatisch gelabeld binnenkomt met een concept klaar voor Sam.

Wat niet in beeld kwam: het proces uittekenen, de categorieën bepalen op echte aanvragen, het stemprofiel schrijven. Dat werk kostte meer tijd dan deze bouw, en wie het overslaat, bouwt iets dat goed oogt en binnen een week stuk is. In de volgende les bouw jij dezelfde workflow met je eigen formulier, je eigen CRM en je eigen categorieën.
