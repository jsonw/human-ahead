# AI-verkeer herkennen in analytics

- Cursus: SEO + GEO: gevonden worden in Google én AI · Module: AI-verkeer meten · Les-slug: ai-verkeer-herkennen-in-analytics
- Doel: de kijker bouwt in zijn eigen analytics een herbruikbaar segment voor AI-verwijzingen en een rapport met bronnen, landingspagina's en trend.
- Vorm: schermopname met voice-over; korte talking-head intro en outro (max. 45 seconden elk)
- Doellengte: 22:00

## Hoofdstukken

| Tijd | Titel | Wat er op het scherm gebeurt |
| --- | --- | --- |
| 00:00 | Intro | Talking head. Eén zin: wat we bouwen en waarom het een ondergrens is. Dan het eindresultaat: de verkenning met drie tabbladen, 5 seconden. |
| 00:45 | De definitie | Tekstdocument met de domeinenlijst van Van Dijk (demo-account). Het patroon wordt getypt en gekopieerd. |
| 02:40 | Bronnenlijst zonder filter | GA4 (demo-property), standaardrapport Verkeersacquisitie. Scrollen door de bronnenlijst; chatgpt.com verschijnt twee keer. Inzoomen. |
| 04:30 | Nieuwe verkenning | Verkennen → Vrije vorm. Dimensies en statistieken toevoegen, één voor één met uitleg. |
| 08:15 | Filter met het patroon | Filter toevoegen op Sessiebron, 'komt overeen met regex', patroon plakken. Tabel krimpt. Datumbereik naar 90 dagen. |
| 11:00 | Segment maken | Nieuw sessiesegment 'AI-verwijzingen', dezelfde voorwaarde. Filter weg, segment aan. Organisch zoeken als tweede segment. |
| 13:30 | Drie tabbladen | Tabblad Bronnen, tabblad Landingspagina's, tabblad Trend met lijngrafiek. Namen geven. |
| 16:30 | Wat we zien | Landingspagina's: warmtepomppagina bovenaan, homepage op vier. Vergelijking met Organisch. |
| 18:45 | Controleren | Gebruikersverkenning, twee sessies openen, bron controleren. |
| 20:00 | Vastleggen | Drie getallen met datum in het definitie-document. Kort AI-zichtbaarheid tonen: blok Bezoek vanuit AI-assistenten. |
| 21:15 | Outro | Talking head. Wat de volgende les met het landingspagina-tabblad doet. |

## Script (voice-over, letterlijk)

**[00:00 Intro, talking head]**
Vandaag bouwen we het rapport dat laat zien welk deel van je bezoek uit AI-assistenten komt. Eén waarschuwing vooraf: wat we straks zien is een ondergrens. Een deel van je AI-verkeer komt zonder verwijzing binnen en is niet te herkennen. Dat is geen reden om het niet te meten. Het is een reden om het goed op te schrijven. Dit is wat we aan het einde hebben: één verkenning, drie tabbladen, en een segment dat je in elk ander rapport kunt hergebruiken.

**[00:45 De definitie]**
We beginnen niet in analytics, maar in een tekstdocument. Dit is de definitie uit de vorige les: welke domeinen tellen we als AI-verkeer. Chatgpt.com, het oudere chat.openai.com, perplexity.ai, copilot.microsoft.com, gemini.google.com en claude.ai. Van Dijk vond in zijn eigen bronnenlijst niets extra's, maar als jij wel iets vindt, voeg het hier toe. We zetten de lijst om in één patroon. Punt-sterretje, haakje open, de domeinen gescheiden door een verticale streep, haakje dicht, punt-sterretje. De sterretjes zorgen dat subdomeinen ook meetellen. Kopiëren.

**[02:40 Bronnenlijst zonder filter]**
Dit is het standaardrapport Verkeersacquisitie, laatste 90 dagen, met Sessiebron als dimensie. Zo'n lijst heeft elke site. Kijk, hier staat chatgpt.com. En hier staat het nog een keer, met een ander medium. Dat tweede komt doordat ChatGPT bij sommige links een parameter meestuurt. Voor ons maakt het niet uit, want we gaan op bron filteren, niet op medium. Maar het is goed om te weten dat ze er allebei zijn, anders tel je straks de helft.

**[04:30 Nieuwe verkenning]**
Verkennen, nieuwe verkenning, vrije vorm. Een leeg rapport. Links voeg je toe waarop je wilt indelen, dat zijn dimensies, en wat je wilt tellen, dat zijn statistieken. Dimensies: Sessiebron, Sessiebron slash medium, en Landingspagina. Statistieken: Sessies, Betrokken sessies, en de conversies. In GA4 heten die op het moment van opnemen 'belangrijke gebeurtenissen'. Die naam is al een keer veranderd en verandert misschien weer; kijk naar de betekenis, niet naar de naam. Sessiebron in de rijen, Sessies in de waarden. Daar is je volledige bronnenlijst.

**[08:15 Filter met het patroon]**
Nu het filter. Onderaan: filter toevoegen, dimensie Sessiebron, voorwaarde 'komt overeen met reguliere expressie', en hier plakken we het patroon. Toepassen. Kijk wat er gebeurt: de tabel krimpt tot vier regels. Chatgpt.com twee keer, perplexity.ai, copilot.microsoft.com. Bij jou kunnen het nul regels zijn. Dat is ook een meting, en een eerlijke. Nog iets: het datumbereik staat standaard op 28 dagen. Zet dat op 90. AI-verkeer is bij de meeste bedrijven klein, en een maand is te kort om iets te zien behalve ruis.

**[11:00 Segment maken]**
Een filter geldt alleen voor dit tabblad. Een segment kun je overal gebruiken. Dus: segmenten, nieuw segment, sessiesegment. Dezelfde voorwaarde: Sessiebron komt overeen met het patroon. Naam: AI-verwijzingen. Opslaan en toepassen. Nu halen we het losse filter weg. Zelfde tabel, maar nu herbruikbaar. En we zetten er een tweede segment naast dat GA4 al heeft: Organisch zoeken. Vanaf nu zie je alles in vergelijking.

**[13:30 Drie tabbladen]**
Tabblad één noemen we Bronnen. Rijen: Sessiebron slash medium. Waarden: Sessies en Betrokken sessies. Tabblad twee: Landingspagina's. Rijen: Landingspagina. Waarden: Sessies en de conversies. Tabblad drie: Trend. Visualisatie lijngrafiek, Sessies per week, beide segmenten. En de verkenning krijgt een naam met de datum erin. Je gaat dit vaker doen, en dan wil je weten welke versie je bekijkt.

**[16:30 Wat we zien]**
Kijk naar het tabblad Landingspagina's. Bij Van Dijk staat de warmtepomppagina bovenaan met bijna twee derde van alle AI-sessies. De homepage staat op vier. Zet nu Organisch zoeken ernaast: daar staat de homepage bovenaan. Dit is het eerste echte inzicht uit dit rapport. AI-assistenten linken naar de pagina waar het antwoord stond, en bij Van Dijk is dat de pagina met de tabel uit veertig projecten. Daar gaat de volgende les over.

**[18:45 Controleren]**
Nog één stap die iedereen overslaat: controleren. Gebruikersverkenning, segment aan, een willekeurige sessie openen. Bron: chatgpt.com, landingspagina: de warmtepomppagina. Klopt. Nog een. Als je hier bronnen ziet die niet kloppen, is je patroon te breed. Twee of drie sessies is genoeg.

**[20:00 Vastleggen]**
Terug naar het definitie-document. Drie getallen met de datum van vandaag: totaal AI-sessies in 90 dagen, aandeel van alle sessies, en de top drie landingspagina's. Dat is je eerste meting. In AI-zichtbaarheid op het platform zie je het blok Bezoek vanuit AI-assistenten zodra je analytics gekoppeld is; tot die tijd is dit document je logboek.

**[21:15 Outro, talking head]**
Je hebt nu een segment, een rapport en een eerste meting. Het interessantste tabblad is Landingspagina's. In de volgende les lezen we wat die lijst zegt over je content, en wat de pagina's die er níet op staan betekenen.

## Schermacties

1. Tekstdocument openen met domeinenlijst; patroon typen en kopiëren.
2. GA4 demo-property openen (Van Dijk); Rapporten → Acquisitie → Verkeersacquisitie; dimensie wisselen naar Sessiebron; datumbereik 90 dagen; scrollen naar chatgpt.com (twee regels); inzoomen met cursor.
3. Verkennen → Nieuwe verkenning → Vrije vorm.
4. Dimensies importeren: Sessiebron, Sessiebron/medium, Landingspagina. Statistieken: Sessies, Betrokken sessies, Belangrijke gebeurtenissen.
5. Sessiebron naar Rijen, Sessies naar Waarden.
6. Filter toevoegen: Sessiebron, komt overeen met regex, patroon plakken, Toepassen.
7. Datumbereik naar 90 dagen.
8. Segmenten → nieuw sessiesegment → voorwaarde Sessiebron regex → naam 'AI-verwijzingen' → Opslaan en toepassen. Filter verwijderen. Segment 'Organisch zoeken' toevoegen.
9. Tabblad hernoemen naar Bronnen; nieuw tabblad Landingspagina's; nieuw tabblad Trend met lijngrafiek per week.
10. Verkenning hernoemen: 'AI-verwijzingen – [jaar-maand]'.
11. Tabblad Landingspagina's tonen, segmenten vergelijken.
12. Gebruikersverkenning openen, twee sessies aanklikken.
13. Terug naar tekstdocument, drie getallen met datum typen.
14. Kort /app/visibility tonen, blok Bezoek vanuit AI-assistenten.

## Overlays en visuals

- 00:10 Onderbalk: 'Wat je meet is een ondergrens'.
- 01:30 Het patroon groot in beeld als tekstoverlay, 6 seconden, zodat het overgetypt kan worden.
- 03:10 Cirkel om de twee chatgpt.com-regels; tekst: 'zelfde bron, ander medium'.
- 06:00 Kleine overlay: 'Dimensie = waarop je indeelt · Statistiek = wat je telt'.
- 09:40 Overlay: '28 dagen → 90 dagen'.
- 12:10 Overlay: 'Filter = één tabblad · Segment = overal'.
- 17:00 Twee kolommen naast elkaar: top 3 landingspagina's AI vs Organisch.
- 20:30 Overlay met de drie getallen van Van Dijk en de datum.

## B-roll

- Talking head intro/outro in de studio-setting van de cursus.
- Geen stock. Eventueel 3 seconden van de warmtepomppagina van Van Dijk (demo) bij 17:00.

## Downloads bij deze video

- Definitie-sjabloon AI-verkeer (tekstbestand met domeinenlijst, patroon en drie meetvelden).
- Stappenkaart (één A4) met de zes stappen en het patroon.

## Transcriptconcept

Vandaag bouwen we het rapport dat laat zien welk deel van je bezoek uit AI-assistenten komt. Eén waarschuwing vooraf: wat we straks zien is een ondergrens. Een deel van je AI-verkeer komt zonder verwijzing binnen en is niet te herkennen. Dat is geen reden om het niet te meten; het is een reden om het goed op te schrijven. We beginnen in een tekstdocument met de definitie uit de vorige les: chatgpt.com, chat.openai.com, perplexity.ai, copilot.microsoft.com, gemini.google.com en claude.ai, omgezet in één patroon met punt-sterretje aan beide kanten zodat subdomeinen meetellen. In het standaardrapport Verkeersacquisitie zien we chatgpt.com twee keer staan, met verschillende media, door een parameter die ChatGPT soms meestuurt; wij filteren op bron, dus we vangen beide. Dan een nieuwe verkenning in vrije vorm met de dimensies Sessiebron, Sessiebron/medium en Landingspagina, en de statistieken Sessies, Betrokken sessies en conversies. Een filter op Sessiebron met het patroon laat vier regels over; bij jou mogen dat er nul zijn. Datumbereik naar 90 dagen. Vervolgens maken we van het filter een segment, AI-verwijzingen, zodat het overal herbruikbaar is, en zetten Organisch zoeken ernaast. Drie tabbladen: Bronnen, Landingspagina's en Trend. Bij Van Dijk staat de warmtepomppagina bovenaan de AI-lijst en de homepage op vier, bij Google precies andersom, omdat assistenten linken naar de pagina waar het antwoord stond. We controleren twee sessies in de gebruikersverkenning, leggen drie getallen met datum vast in het definitie-document en kijken kort naar het blok Bezoek vanuit AI-assistenten in AI-zichtbaarheid. In de volgende les lezen we wat de landingspagina-lijst over je content zegt.
