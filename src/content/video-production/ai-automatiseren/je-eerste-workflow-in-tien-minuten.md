# Je eerste workflow in tien minuten

- Cursus: Automatiseren met AI, n8n & Make (06, `ai-automatiseren`) · Module: No-code automatisering · Les-slug: `je-eerste-workflow-in-tien-minuten`
- Doel: de kijker ziet in realtime hoe een formulierinzending via één trigger en één actie binnen een paar seconden als bericht in een chatkanaal verschijnt, en herkent daarna elke automatisering in de cursus als een variant op dit principe.
- Vorm: schermopname met voice-over, geen spreker in beeld
- Doellengte: 06:00
- Video-id in cursusbestand: `c6-quickwin-first` (placeholder, 360 s)

## Hoofdstukken

| Tijd | Titel | Wat er op het scherm gebeurt |
|---|---|---|
| 00:00 | Eén trigger, één actie | Titelkaart. Korte uitleg van het principe: A gebeurt, B doet iets. Vooruitblik op het eindresultaat (bericht in chatkanaal). |
| 00:35 | De trigger: een formulier | Lege workflow aanmaken, formulier-trigger toevoegen, drie velden definiëren. Testadres openen, invullen. |
| 02:15 | Terug in de editor | De binnengekomen inzending bekijken als velden. Veldnamen aanwijzen. |
| 02:45 | De actie: een chatbericht | Testkanaal aanmaken, chat-actie toevoegen, toestemming geven met een beperkt account, berichttekst typen met veldverwijzingen. |
| 04:15 | Testen | Workflow testen met de binnengekomen inzending, bericht controleren in het kanaal. |
| 04:50 | Activeren en productieadres | Workflow aanzetten, wisselen naar het productieadres, formulier nog eens invullen, bericht verschijnt live. |
| 05:30 | Wat je al kent zonder het te weten | Terugblik: webhook en API-aanroep. Brug naar volgende les. |

## Script (voice-over, letterlijk)

### 00:00 — Eén trigger, één actie

Alles wat je hierna in deze cursus bouwt, is een variant op wat je nu in tien minuten doet: iets gebeurt in systeem A, en systeem B doet daarop iets. Vandaag wordt een formulier ingevuld, en er verschijnt een bericht in een teamchat. Geen AI, geen logica. Eén trigger, één actie. Zo ziet dat eruit aan het einde van deze video.

### 00:35 — De trigger: een formulier

Een nieuwe, lege workflow. Als eerste blok een trigger. Ik gebruik de ingebouwde formulier-trigger van het platform; dat is de snelste weg. Heb je al een formuliertool die je liever koppelt, bewaar dat dan voor je tweede workflow, niet voor deze eerste.

Drie velden: naam, tekst. E-mail, e-mailveld. Bericht, lange tekst. Opslaan, en het testadres openen in een nieuw venster. Ik vul het in met iets herkenbaars: mijn eigen naam en het bericht "test 1".

### 02:15 — Terug in de editor

Daar is de inzending, binnengekomen als een set velden. Dit is je invoer. Let op hoe de veldnamen precies heten; dat gebruik je in de volgende stap, en een afwijkende naam is de meest gemaakte fout in deze oefening.

### 02:45 — De actie: een chatbericht

Eerst een testkanaal, "automatisering-test". Nooit een kanaal waar collega's werken; de eerste berichten van een nieuwe workflow zijn rommel.

Nu een tweede blok na de trigger: de chat-actie. Het platform vraagt toestemming voor de chatomgeving. Ik doorloop dat met een account dat alleen berichten mag plaatsen, niet met mijn beheerdersaccount.

De berichttekst: "Nieuw bericht via het formulier van" en dan sleep ik het naam-veld erin, "met e-mail" en het e-mailveld, "bericht:" en het bericht-veld. Die velden komen uit blok één en stromen naar blok twee. Dat is het hele idee van een workflow.

### 04:15 — Testen

Eén keer uitvoeren in testmodus, met de inzending die al binnen is. Terug naar het kanaal. Daar staat het bericht, met naam, e-mail en bericht op de juiste plek. Staat een veld op de verkeerde plaats, dan is het bijna altijd een veldnaam die net anders heet dan je dacht.

### 04:50 — Activeren en productieadres

De workflow aanzetten. En let op dit detail: de meeste platforms hebben een apart testadres en een apart productieadres voor het formulier. Vanaf nu gebruik ik het productieadres. Formulier nog één keer invullen. En daar, zonder dat ik in de editor iets doe, verschijnt het bericht in het kanaal.

### 05:30 — Wat je al kent zonder het te weten

Dat webadres waar het formulier naar verstuurt: dat is een webhook. Die actie die met toestemming een bericht plaatst in een ander systeem: dat is een API-aanroep. Je hebt ze nu al gebruikt, voordat je wist hoe ze heetten. In de volgende les krijgen ze een naam en een uitleg, en zie je waarom bijna elke workflow op deze twee bouwstenen draait.

## Schermacties

1. Titelkaart (5 s). Vooruitblik op het eindresultaat: chatkanaal met één binnenkomend bericht (statische afbeelding, 5 s).
2. Nieuwe workflow aanmaken. Trigger toevoegen, formulier-trigger kiezen. Drie velden typen: naam, e-mail, bericht. Opslaan.
3. Testadres kopiëren, nieuw browservenster, formulier invullen met testgegevens, versturen.
4. Terug naar de editor, de binnengekomen inzending als velden tonen, veldnamen aanwijzen (cursor onderstreept elke naam kort).
5. Naar de chatomgeving, nieuw kanaal "automatisering-test" aanmaken.
6. Terug naar de editor, chat-actie toevoegen, toestemmingsscherm doorlopen (versneld), testkanaal kiezen.
7. Berichttekst typen, bij elke veldverwijzing de sleep-actie tonen (velden verschijnen als gekleurde chips in de tekst).
8. Workflow testen (knop "testen"), overschakelen naar het chatkanaal, bericht tonen.
9. Workflow activeren (schakelaar aan). Instellingenscherm met test- en productieadres, productieadres kopiëren naar het formulier.
10. Formulier nog eens invullen en versturen, direct overschakelen naar het chatkanaal, bericht live zien verschijnen.
11. Statische eindslide: webhook-icoon en API-icoon naast elkaar, dan titel van de volgende les.

## Overlays en visuals

- Hoofdstuktitel linksonder bij elk nieuw hoofdstuk (4 s).
- Veldnamen als gekleurde chips wanneer ze in de berichttekst worden gesleept, zodat de koppeling tussen trigger en actie visueel is.
- Tekstoverlay bij 02:30: "Negen van de tien fouten hier: een veldnaam die net anders heet."
- Rood kader kort om "testadres" en "productieadres" bij 04:55, zodat het verschil niet wordt gemist.
- Eindoverlay: twee labels, "webhook" op de trigger en "API-aanroep" op de actie, die oplichten op het schema uit hoofdstuk 1.

## Aanvullend beeld

- Geen stockbeelden. Alleen scherm.
- Korte stille pauze (2 s) na het testbericht in het kanaal, zodat de kijker kan lezen.
- Korte stille pauze (2 s) na het live bericht aan het einde, voor het natuurlijke "het werkt"-moment.

## Downloads bij deze video

- `checklist-eerste-workflow.md` (de vijf punten uit "Klaar als", als afvinklijst)
- `voorbeeld-berichttekst-chatactie.md` (de tekst met veldverwijzingen uit de video, als kopieersjabloon)

## Transcriptconcept

Alles wat je hierna in deze cursus bouwt, is een variant op wat je nu in tien minuten doet: iets gebeurt in systeem A, en systeem B doet daarop iets. Vandaag wordt een formulier ingevuld, en er verschijnt een bericht in een teamchat. Geen AI, geen logica. Eén trigger, één actie.

We beginnen met de trigger: een nieuwe, lege workflow met een formulier-trigger. Drie velden, naam, e-mail en bericht, en een testadres waar het formulier op draait. Een testinzending laat zien hoe de velden binnenkomen; de veldnamen zijn belangrijk, die gebruiken we zo.

Dan de actie: een testkanaal in de chatomgeving, nooit een kanaal waar collega's werken. De chat-actie krijgt toestemming via een account dat alleen berichten mag plaatsen. De berichttekst verwijst naar de velden uit de trigger: naam, e-mail en bericht stromen van blok één naar blok twee. Dat is het hele idee van een workflow.

We testen de workflow met de inzending die al binnen is en controleren het bericht in het kanaal. Daarna zetten we de workflow aan en wisselen we van het testadres naar het productieadres. Het formulier nog eens invullen, en het bericht verschijnt zonder dat we in de editor iets doen.

Wat we zonder het te merken hebben gebruikt: een webhook, het webadres waar het formulier naar verstuurt, en een API-aanroep, de actie die met toestemming een bericht plaatst in een ander systeem. In de volgende les, Webhooks: de deurbel, krijgen die twee een naam en een uitleg, en zie je waarom bijna elke workflow die op een gebeurtenis reageert hiermee begint.
