# Van prompt naar werkende app

- Cursus: Bouwen met AI: Lovable, API's, MCP & moderne apps · Module: Apps bouwen in Lovable-stijl · Les-slug: van-prompt-naar-werkende-app
- Doel: laten zien hoe een interne tool van beschrijving tot werkend prototype gaat, inclusief twee bewuste afkeuringen die alleen door inspecteren zichtbaar worden.
- Vorm: schermopname met voice-over; bij de opening en de afsluiting is de spreker kort in beeld
- Doellengte: 30:00

## Hoofdstukken

| Tijd | Titel | Wat er op het scherm gebeurt |
|---|---|---|
| 00:00 | Wat we bouwen | Spreker in beeld. Daarna een leeg tekstdocument met de casus Van Dijk in vijf regels. |
| 01:30 | De opdracht schrijven | Tekstdocument. De opdracht in drie lagen plus rechten wordt regel voor regel getypt. |
| 05:00 | Genereren | Opdracht geplakt in de tool. Voortgang van de generatie, eerste schermen verschijnen. |
| 07:30 | Eerste inspectie | Drie inspectievragen getypt in het chatvenster. Antwoorden gemarkeerd. |
| 10:30 | Afkeuring 1: vaste opties | Opdracht ronde 2. Daarna formulier en lijst opnieuw doorklikken. |
| 13:30 | Inloggen en rollen | Opdracht ronde 3. Inlogscherm verschijnt. Drie testaccounts aanmaken. |
| 17:00 | Toegangsregels lezen | De getoonde regels op het scherm, met markering van de regel voor lezen. |
| 19:30 | Testen als elke rol | Twee browservensters naast elkaar: monteur A en monteur B. |
| 22:00 | Afkeuring 2: de URL-test | URL kopiëren en plakken als verkeerde rol. Pagina laadt. Opdracht ronde 4. |
| 25:30 | Opnieuw testen | Dezelfde URL geeft nu 'niet gevonden'. Als kantoor laadt hij wel. |
| 27:00 | Documentatie en sleutelcontrole | Documentatiepagina. Vraag over sleutels en het antwoord. |
| 29:00 | Wat je nu hebt en wat nog niet | Spreker in beeld. Checklist 'klaar voor nepgegevens' over het beeld. |

## Script (voice-over, letterlijk)

**00:00 – Wat we bouwen**

Dit is een halfuur waarin we een interne tool bouwen zonder code te schrijven. Niet omdat dat indrukwekkend is, maar omdat ik je wil laten zien waar het misgaat en hoe je dat ziet. Twee keer in deze video keuren we af wat de tool heeft gemaakt. Die twee momenten zijn de reden dat je kijkt.

De casus: Van Dijk Installatie, acht monteurs, één kantoormedewerker. Monteurs vragen vanuit de bus materiaal aan voor een klus. Nu gaat dat via appjes. Elke week raakt er iets kwijt. We bouwen een aanvragen-tool met twee rollen: monteur en kantoor.

**01:30 – De opdracht schrijven**

We beginnen niet in de tool. We beginnen in een leeg document. Drie lagen: wie gebruikt het, wat moeten ze kunnen, welke gegevens zitten erin. En een vierde regel die bijna iedereen vergeet: wie mag wat zien.

Let op wat ik niet vraag. Geen inloggen nog. Geen meldingen, geen export, geen dashboard. Alleen de kerntaak. Een tool die één ding doet, kun je controleren. Een tool die acht dingen half doet, niet.

Ik vraag wel om keuzelijsten met vaste opties. Daar komen we op terug.

**05:00 – Genereren**

Opdracht erin. Dit duurt een paar minuten. Dit is het moment dat in demo's het meeste aandacht krijgt en in werkelijkheid het minste van jou vraagt. Je kijkt. Dat is alles.

Er staat nu een lijst, een formulier en een detailscherm. Ik maak een aanvraag aan. Hij verschijnt. Het werkt.

En hier stopt een beginner. Wij niet.

**07:30 – Eerste inspectie**

Drie vragen, letterlijk in het chatvenster. Welke tabellen zijn er en welke kolommen. Zijn status en urgentie vaste opties in de database, of alleen in het formulier. Gebruikt de app externe diensten of sleutels, en waar staan die.

Het eerste antwoord is concreet: één tabel, de kolommen die we vroegen. Het derde ook: geen externe diensten, geen sleutels.

Het tweede antwoord is het probleem. In het formulier zie je drie opties voor urgentie. In de database is het een vrij tekstveld. Elke waarde wordt geaccepteerd. Dat had je nooit gezien door te klikken.

**10:30 – Afkeuring 1**

Eén wijziging. Niet vijf. 'Urgentie en status moeten in de database zelf beperkt zijn tot de vaste opties. Verander verder niets.'

Die laatste zin is geen beleefdheid. Hij beperkt de kans dat de tool ongevraagd iets anders aanpast. Na de wijziging klikken we opnieuw door formulier en lijst. Alles werkt nog.

**13:30 – Inloggen en rollen**

Nu pas inloggen. E-mail en wachtwoord, een rol per gebruiker. En de zin die ertoe doet: dwing de rechten af in de database met Row Level Security, niet alleen in de interface. Laat me de regels zien.

Drie testaccounts: monteur A, monteur B, kantoor. Dat zijn verzonnen mensen. Er komt in deze video geen echte klus en geen echte monteur voor.

**17:00 – Toegangsregels lezen**

Dit ziet er technisch uit. Je hoeft het niet te kunnen schrijven. Je controleert één ding: staat er voor de tabel aanvragen een regel die zegt dat lezen alleen mag als de maker de ingelogde gebruiker is, of als de rol kantoor is. Die staat er. Maar een regel die er staat, is nog geen regel die werkt. Dat gaan we bewijzen.

**19:30 – Testen als elke rol**

Twee vensters. Links monteur A, rechts monteur B. A maakt een aanvraag. B ziet hem niet in de lijst. Dat lijkt goed.

**22:00 – Afkeuring 2**

Nu kopieer ik de URL van de aanvraag van A. En plak die in het venster van B.

De pagina laadt. Alle gegevens.

Dit is het belangrijkste moment van de video. De lijst filterde netjes. Maar dat deed de app, met een filter. Het detailscherm haalde de aanvraag rechtstreeks op, en de database weigerde niet. De regel bestond, maar werd niet afgedwongen op de manier die telt.

De opdracht beschrijft precies wat ik zag: als monteur kan ik via de URL andermans aanvraag openen. De beperking moet in de database zitten, zodat elk verzoek automatisch alleen toegestane rijen teruggeeft. Controleer of Row Level Security daadwerkelijk is ingeschakeld.

**25:30 – Opnieuw testen**

Dezelfde URL. Als monteur B: niet gevonden. Als kantoor: laadt. Dat is het gedrag dat we willen. Alles wat de app doet, kan een gebruiker omzeilen. Wat de database doet, niet.

**27:00 – Documentatie en sleutelcontrole**

Laatste opdracht: één pagina documentatie. Tabellen, rollen, toegangsregels, externe diensten. We lezen hem. Hij klopt met wat we zagen.

En de controle die je altijd doet: staat er iets in de code naar de browser dat lijkt op een sleutel. De tool bevestigt dat alleen de publieke databasesleutel wordt gebruikt. Die is bedoeld voor de browser en werkt alleen samen met de toegangsregels. De geheime beheersleutel staat nergens. Goed.

**29:00 – Wat je nu hebt en wat nog niet**

Je hebt een werkend prototype. Je hebt geen app die live kan. Twee weken naast het notitieblok, de eerste dagen met nepgegevens. Dan pas echte klussen.

Twee afkeuringen in een halfuur. Allebei onzichtbaar door te klikken. Allebei zichtbaar door te vragen, en door te proberen wat niet mag. Dat is de werkwijze.

## Schermacties

1. Open een leeg tekstdocument; typ de casus in vijf regels.
2. Typ de opdracht ronde 1 regel voor regel; markeer de regel 'ziet alleen zijn eigen aanvragen'.
3. Plak de opdracht in de tool; laat de generatie lopen zonder te versnellen.
4. Maak één aanvraag aan via het formulier; toon hem in de lijst.
5. Typ de drie inspectievragen; markeer in het antwoord 'vrij tekstveld'.
6. Plak opdracht ronde 2; klik daarna formulier en lijst door.
7. Plak opdracht ronde 3; toon het inlogscherm; maak drie testaccounts met duidelijk verzonnen namen.
8. Scrol door de getoonde toegangsregels; markeer de leesregel.
9. Open twee browservensters naast elkaar; log in als A en B; maak als A een aanvraag.
10. Kopieer de URL van de aanvraag van A; plak in venster B; laat de pagina laden.
11. Plak opdracht ronde 4; herhaal de URL-test als B en als kantoor.
12. Vraag om documentatie; scrol erdoor; stel de sleutelvraag en toon het antwoord.

## Tekst en markeringen in beeld

- 01:30: tekstkaart 'Drie lagen + rechten: gebruikers, taken, data, wie mag wat'.
- 07:30: de drie inspectievragen als lijst links in beeld, afgevinkt na elk antwoord.
- 08:40: rode markering om 'vrij tekstveld' in het antwoord van de tool.
- 10:30: tekstkaart 'Eén wijziging per ronde'.
- 17:20: markering om de leesregel; tekstkaart 'Een regel die er staat is nog geen regel die werkt'.
- 22:00: labels 'Monteur A' en 'Monteur B' boven de twee vensters.
- 24:05: tekstkaart 'App filtert = omzeilbaar. Database weigert = telt.'
- 29:00: checklist 'Klaar voor nepgegevens' uit de les, over het beeld.

## Sfeerbeelden

- Bedrijfsbus met open achterdeur en materiaalrekken (sfeerbeeld voor de casus).
- Kantoortafel met notitieblok en telefoon met appberichten (het oude proces).
- Close-up van twee browservensters naast elkaar (herbruikbaar voor module 6 over RLS).

## Downloads bij deze video

- De vier opdrachten (ronde 1 tot 4) als tekstbestand.
- De drie inspectievragen als kaart.
- Checklist 'Klaar voor nepgegevens'.

## Transcriptconcept

Dit is een halfuur waarin we een interne tool bouwen zonder code te schrijven. Niet omdat dat indrukwekkend is, maar omdat ik je wil laten zien waar het misgaat en hoe je dat ziet. Twee keer in deze video keuren we af wat de tool heeft gemaakt. Die twee momenten zijn de reden dat je kijkt. De casus is Van Dijk Installatie: acht monteurs, één kantoormedewerker. Monteurs vragen vanuit de bus materiaal aan voor een klus. Nu gaat dat via appjes en elke week raakt er iets kwijt. We bouwen een aanvragen-tool met twee rollen, monteur en kantoor.

We beginnen niet in de tool maar in een leeg document, met drie lagen: wie gebruikt het, wat moeten ze kunnen, welke gegevens zitten erin, en de vierde regel die bijna iedereen vergeet: wie mag wat zien. Let op wat ik niet vraag: geen inloggen nog, geen meldingen, geen export, geen dashboard. Alleen de kerntaak, want een tool die één ding doet kun je controleren. Ik vraag wel om keuzelijsten met vaste opties, en daar komen we op terug.

De opdracht gaat erin en de generatie duurt een paar minuten. Dit is het moment dat in demo's de meeste aandacht krijgt en in werkelijkheid het minste van jou vraagt. Er staat nu een lijst, een formulier en een detailscherm. Ik maak een aanvraag aan, hij verschijnt, het werkt. Hier stopt een beginner. Wij stellen drie vragen in het chatvenster: welke tabellen en kolommen zijn er, zijn status en urgentie vaste opties in de database of alleen in het formulier, en gebruikt de app externe diensten of sleutels. Het eerste en derde antwoord zijn concreet en goed. Het tweede is het probleem: in het formulier drie opties, in de database een vrij tekstveld dat alles accepteert. Dat had je nooit gezien door te klikken.

Eén wijziging, niet vijf: urgentie en status moeten in de database zelf beperkt zijn tot de vaste opties, verander verder niets. Die laatste zin beperkt de kans dat de tool ongevraagd iets anders aanpast. Daarna klikken we opnieuw door formulier en lijst; alles werkt nog.

Nu pas inloggen, met e-mail en wachtwoord en een rol per gebruiker, en de zin die ertoe doet: dwing de rechten af in de database met Row Level Security, niet alleen in de interface, en laat me de regels zien. Drie verzonnen testaccounts: monteur A, monteur B, kantoor. De getoonde regels zien er technisch uit, maar je controleert één ding: staat er voor de tabel aanvragen een regel die zegt dat lezen alleen mag als de maker de ingelogde gebruiker is of als de rol kantoor is. Die staat er. Maar een regel die er staat is nog geen regel die werkt.

Twee vensters naast elkaar. A maakt een aanvraag, B ziet hem niet in de lijst. Dat lijkt goed. Dan kopieer ik de URL van de aanvraag van A en plak die in het venster van B. De pagina laadt, met alle gegevens. Dit is het belangrijkste moment van de video. De lijst filterde netjes, maar dat deed de app met een filter; het detailscherm haalde de aanvraag rechtstreeks op en de database weigerde niet. De opdracht beschrijft precies wat ik zag en vraagt de beperking in de database te leggen, zodat elk verzoek automatisch alleen toegestane rijen teruggeeft. Dezelfde URL geeft daarna als monteur B 'niet gevonden' en laadt als kantoor wel. Alles wat de app doet kan een gebruiker omzeilen; wat de database doet niet.

Tot slot één pagina documentatie, die we lezen en die klopt met wat we zagen, en de controle die je altijd doet: staat er iets in de code naar de browser dat lijkt op een sleutel. Alleen de publieke databasesleutel, bedoeld voor de browser en alleen werkend samen met de toegangsregels; de geheime beheersleutel staat nergens. Je hebt nu een werkend prototype en nog geen app die live kan. Twee weken naast het notitieblok, de eerste dagen met nepgegevens, dan pas echte klussen. Twee afkeuringen in een halfuur, allebei onzichtbaar door te klikken en zichtbaar door te vragen en te proberen wat niet mag. Dat is de werkwijze.
