# De visualisatie is de les (28 november 2026)

Aanleiding: masterrework "The visual is the lesson". De les was verdeeld over vijf plekken (diagram, zwevende voorbeeldkaart, rechterpaneel, kijkwijzer linksboven, tooltips). De leerling moest zelf verbinden wat bij elkaar hoort. Beslissing: **het podium vertelt de hele les**. Het rechterpaneel is alleen nog de volledige uitleg om na te lezen, en staat standaard dicht.

Eerst in één referentieles: *Van tool-first naar probleem-first* (AI Operating System, les 1). Geen uitrol naar andere lessen vóór die les met echte deelnemers is getest (zie [Nog niet](#nog-niet)).

![Voor: stap 2 met diagram, voorbeeldkaart en rechterpaneel](img/visual-lesson/voor-stap-2.jpg)
![Na: stap 2, het citaat van verkoop naast de levertijdvragen, de les wacht op "Verder"](img/visual-lesson/na-stap-2.jpg)

*Voor (live, donker thema) en na (lokaal, licht thema), 1440 × 900.*

## 1. Het leermoment (beat)

Een stap is een reeks **leermomenten** (`step.story`). Elk moment:

| Veld | Betekenis |
|---|---|
| `say` | De uitleg, één of twee korte zinnen (B1). Ten hoogste 160 tekens (unit-test). |
| `at` | Het object waar het moment bij hoort. De vertelkaart staat ernaast en het object krijgt het nummer. |
| `lines` | Het concrete materiaal: een citaat, een meting, de onderdelen van een definitie. Ten hoogste 4 regels van 120 tekens. |
| `tag` | Soort materiaal, in woorden: Voorbeeld, Begrip, Let op, Vraag, Meting. Een meting zegt er altijd bij dat het voorbeeldcijfers zijn. |
| `show` / `flow` / `state` / `highlight` | Wat er op dat moment op het podium gebeurt. Een moment zonder eigen beweging laat zijn object oplichten (signaleren). |
| `t` | Gezet door `buildScene`: het begin van het moment op de tijdlijn. Daar wacht de speler. |

`buildScene` speelt de momenten na elkaar af (eerst wat de stap dimt of verbergt, dan elk moment, dan wat de stap verder zet), met één camerabeweging aan het begin op wat er aan het eind staat. De camera reist dus niet mee met elk moment. Lijnen naar een object dat verdwijnt, verdwijnen mee.

## 2. Tempo van de leerling

Scèneveld `pace: "user"` (standaard `"auto"`).

- De klok wacht aan het begin van elk volgend moment tot de leerling op **Verder** klikt. Verder kan pas als de beweging van het huidige moment klaar is: geen belangrijke beweging terwijl je leest, en geen leesrace.
- **Nog eens** speelt alleen dit moment opnieuw; de nummers bovenaan springen terug naar een eerder moment. Vooruit gaat alleen met Verder.
- Na het laatste moment en de laatste beweging: **Verder** opent het inzicht ("Dit neem je mee") met *Bekijk opnieuw* (secundair) en *Volgende stap* (primair).
- Minder beweging: dezelfde momenten, één tegelijk, zonder animatie (de stap staat in zijn eindtoestand).
- Het tempo-instelling (1×, 0,75×, …) blijft voor de beweging zelf; hij is geen vervanging voor opdelen.
- De leestijdschatting (`readTime`) bepaalt in deze vorm niets meer: er is geen vaste wachttijd en geen automatisch doorgaan.

Technisch: `SceneView` kreeg `pace`, `advanceKey`, `beatJump` en `onBeatWait`. Op het rustpunt tekent de speler het rustpunt zelf (niet het frame erna), zodat het volgende object niet al doorschemert.

## 3. Wat waar staat

| Wat | Waar | Wanneer |
|---|---|---|
| Stap, soort, vraag van de stap, wat je gaat zien (`lead`) | kop van het podium | altijd |
| Het leermoment, met citaat of meting | vertelkaart naast het object (laptop), onder het model (telefoon) | één tegelijk, tot Verder |
| Uitleg bij een object | inspector naast het object | als je erop klikt |
| Oefening (indelen, probleemkaart) | onderin het podium; op een lage laptop rechts | in de oefenstap |
| Controlevraag en het gevolg van je keuze | onderin het podium, het gevolg in het model | als de situatie verteld is |
| Wat je meeneemt, Volgende stap | onderin het podium | na het laatste moment |
| Afronding (Rond deze les af, volgende les) | paneel | na "Rond de les af" op het laatste inzicht |
| Volledige uitleg, leerdoel, bronnen | paneel "Lees de volledige uitleg" | als je het opent (standaard dicht) |
| Tekstalternatief | `alt` per stap (schermlezer), de vertelkaart is een live-regio, de volledige uitleg in het paneel, het artikel onder de les | altijd |

De vertelkaart kiest per moment één kant (rechts, links, onder, boven) waar ze het object, zijn label en de objecten die in de stap nog komen het minst bedekt. Wordt die kant tijdens de camerabeweging duidelijk slechter, dan wisselt ze één keer. Test: op 1280 × 720 overlapt de kaart haar object niet.

### Ook in de andere lessen (feedback 28-11-2026)

"Te ver uit elkaar": in de lessen in de oude vorm stond de zin van de kijkwijzer linksboven, ver van het object waar hij over gaat. Nu staat de zin van nu **naast zijn object**, met hetzelfde nummer, en blijft linksboven alleen de stand (1 2 3) staan. Heeft een zin geen eigen object, dan hoort hij bij het object dat hij noemt, anders bij de focus van de stap. De nummers bij de objecten stonden soms naast hun object: hun eigen verkleining werkte ook op hun positie. Dat is hersteld (positie via `translate`).

![Kijkwijzer bij het object: "Kijk naar Contextvenster" staat naast het contextvenster](img/visual-lesson/kijkwijzer-bij-object.jpg)

## 4. Knoppen: één primaire actie per plek

| Niveau | Stijl | Voorbeelden |
|---|---|---|
| Primair | inkt (`bg-bg-inverse`), één per plek | Verder, Volgende stap, Klaar, Rond de les af |
| Secundair | rustig grijs vlak (`bg-bg-muted`, ring `line`) | Bekijk opnieuw, Aanpassen, Download, Kopieer, Andere keuze |
| Tertiair | tekst of icoon | Nog eens, Vorige vraag, Opnieuw beginnen, Lees de volledige uitleg, Legenda |

- De afspeelknop is in de nieuwe lesvorm grijs: de leerhandeling (Verder) is primair.
- "Start gratis" in de lesbalk is een omlijnde knop, geen inktvlak meer. De registratie blijft bereikbaar, maar concurreert niet met de les.
- De knop "Volgende stap" onderin het paneel en in de ingeklapte paneelbalk is in walkthrough-lessen secundair.

## 5. Typografie

- **Instrument Sans**: lestekst, labels, knoppen, ondertitels, stapnummers, objectnamen op het podium (12,5 px, halfvet, gewone hoofdletters).
- **Bricolage Grotesque**: titels en grote uitspraken.
- **JetBrains Mono**: alleen code, sneltoetsen (kbd) en technische gegevens.

Doorgevoerd in de lesspeler, de oefeningen, de cursusintroductie, de producttour, de bediening van het podium, de cursuspagina's in de app, de `eyebrow`-stijl en `Badge`. De objectnamen worden nog in kapitalen gemeten voor de labelindeling: ruim genoeg voor gewone letters, dus de indeling van alle scènes blijft gelijk. Niet gewijzigd: de mono-accenten op de marketingpagina's (een kort decoratief label hier en daar); die vallen onder "beperkte decoratieve metadata".

## 6. Nieuwe leerhandeling: zelf formuleren (`practice.kind = "define"`)

De leerling schrijft een eigen probleem op, één veld tegelijk (taak, wat er misgaat, hoe vaak, impact, wat nog onbekend is). Feedback per veld kijkt alleen of het antwoord concreet en meetbaar is (eenvoudige taalregels; dat staat er ook bij), niet of het klopt. De kaart:

- staat alleen in deze browser (`ha-probleemkaart-v1`); er gaat niets naar een server en de analytics krijgen alleen of een veld bruikbaar was, nooit de tekst;
- is te downloaden als `probleemkaart.md` en te kopiëren;
- kan naast het uitgewerkte voorbeeld van de groothandel gelegd worden.

Er is geen opslag in het account, omdat het LMS daar nu geen werkproduct voor heeft. Dat staat er eerlijk bij ("Bewaard in deze browser").

Elke oefening heeft na het resultaat nu een primaire **Volgende stap** (ook in de andere walkthrough-lessen).

## 7. De referentieles: van 7 naar 9 stappen

| Nieuw | Vorm | Was | Wat er bijkomt |
|---|---|---|---|
| 1 Drie licenties, en welk probleem lossen ze op? | 3 momenten | 1 Tool-first | de mail van de directie als moment; definitie tool-first |
| 2 Waar verliest het bedrijf tijd? | 5 momenten | 2 Vraag 1 | de drie citaten staan bij hun eigen taak (offerteaanvragen, facturen, levertijdvragen) in plaats van in een losse kaart |
| 3 Hoe vaak, hoe lang, en wat gaat er mis? | 3 momenten | nieuw | meten, **nulmeting** (definitie), schatting is geen meting, niet meteen naar euro's |
| 4 Is het herhalend en voorspelbaar? | oefening indelen | 3 Vraag 2 | de tabel wordt een oefening; kiezen waar je begint |
| 5 Welke oplossing past bij welk probleem? | oefening indelen | 5 Koppel | drie routes (afspraak, gewone software, AI met controle); grenzen van AI, gegevens, controle |
| 6 Wat is het kleinste experiment? | 3 momenten | 4 Vraag 3 | succescriterium vooraf, wat je doet als het niet werkt |
| 7 Jouw probleemkaart | oefening zelf formuleren | TryIt in het artikel | de oefening staat op het podium en levert een kaart op |
| 8 Controleer jezelf | 2 momenten + vraag op het podium | 6 Check | dezelfde vraag, nu op het podium |
| 9 Tool-first of probleem-first | 4 momenten | 7 Samengevat | uitproberen mag, opschalen zonder doel is een risico |

Behoud: elke alinea uit de oude stappen staat in een moment of in de volledige uitleg (`body`) van de nieuwe stap. Het artikel onder de les blijft, met dezelfde rollen als op het podium en de nulmeting erbij. Twee onbewezen algemene uitspraken zijn genuanceerd ("vrijwel iedereen", "het enige deel dat werkt"). Bronnen en claims: [tool-first-bronnen.md](tool-first-bronnen.md). Inventaris van alle lessen: [content-inventory.md](content-inventory.md).

## 8. Onderzoek, keuzes en aannames

| Uit onderzoek (Mayer, *Multimedia Learning*) | Hoe hier toegepast |
|---|---|
| Segmenting: opdelen in stukken die de leerling zelf doorloopt | leermomenten met Verder |
| Signaling: aanwijzen waar je moet kijken | nummer bij het object, object licht op, rest gedimd |
| Spatial contiguity: uitleg naast het beeld | vertelkaart naast haar object |
| Temporal contiguity: woord en beeld tegelijk | het moment verschijnt met zijn beweging |
| Coherence: weglaten wat niet helpt | geen paneel, geen losse voorbeeldkaart, één primaire knop |
| Pretraining: begrippen vóór het proces | definitie van tool-first en nulmeting vóór de oefeningen |
| Generative learning | indelen, kiezen, zelf formuleren |

**Ontwerpkeuzes, geen onderzoeksresultaat:** de maximale lengte van een moment (160 tekens), vier regels materiaal, de plaatsingsregels van de kaart, het aantal momenten per stap (3 tot 5). **Niet aangenomen:** een vaste animatieduur of leestijd; de leerling bepaalt het tempo.

## 9. Kwaliteitscontrole (28 november 2026)

- TypeScript en ESLint schoon.
- Unit: 115 tests, waaronder: elk leermoment heeft een begintijd, begint niet vóór het vorige, en zijn object staat in beeld als het moment wacht; elke stap past op een laptoppodium van 1280 px.
- E2E (productiebuild): 99 bestaande tests slagen (8 overgeslagen zonder auth-omgeving), plus 8 nieuwe, elk op desktop, tablet en telefoon (24), waaronder de kijkwijzer bij het object in een andere les en: wachten zonder auto-doorgaan, Nog eens, inzicht na het laatste moment, primair tegenover secundair, kaart naast het object op 1280 × 720, de probleemkaart (feedback, download, bewaren na herladen), controlevraag op het podium, afronding, minder beweging, telefoon.
- Visueel: 30 referentiebeelden; 8 bijgewerkt door het nieuwe lettertype (cursuspagina en GEO-artikel).
- Handmatig in de browser: alle negen stappen op 1440 × 900, stap 2 en 3 op 1280 × 720, stap 3 op 1024 × 768 (paneel dicht, "Volledige uitleg" in de kop), stap 2 op een telefoon, en *Hoe werkt een AI-assistent?* stap 3.

Een geslaagde test is nodig, maar geen bewijs dat de les begrijpelijk is. Er is **niet** met deelnemers getest.

## Nog niet

- Gebruikerstest met 5 tot 6 ondernemers (protocol: `walkthrough-usability-test.md`, aangevuld met: begrijpt de deelnemer *nulmeting* in eigen woorden, en maakt hij een probleemkaart die een collega herkent?).
- Uitrol naar de andere lessen van AI Operating System, daarna andere cursussen. Per les: momenten schrijven, inhoud en bronnen controleren. De inventaris laat zien hoeveel er nog ligt.
- De probleemkaart in het account bewaren zodra het LMS werkproducten kan opslaan.
- De mono-accenten op de marketingpagina's nalopen.

---

# Rework 4.0: regie, rust en een rustige start (28 november 2026)

Aanleiding: brief "Learning Experience Rework 4.0". De aandachtsturing voelde nog niet consequent: een vertelkaart die over het model viel, een producttour die tegelijk met de kaart verscheen, een rechterpaneel dat het podium verkleinde (de camera sprong) en de les liet doorlopen, en een les die bij een directe link meteen begon te bewegen.

## Wat er veranderd is

| Probleem | Oplossing |
|---|---|
| Les begint meteen te bewegen | **Opening van de les** op het podium (`scene.opening`): waar het over gaat, waarom nu, wat je leert, wat je doet, wat je meeneemt. Geen beweging, geen bediening; de cursist klikt zelf op *Start de les*. Wie eerder in de les was: *Ga verder bij stap N* (in deze browser bewaard). Bij de eerste les van de cursus: link naar de cursusintroductie zolang die niet gezien is. Opnieuw bekijken: *Over deze les* in de kop. |
| Cursus begint zonder kader | **Welkomstscène** in de cursusintroductie (AI Operating System): één uitspraak, drie onderdelen (processen, medewerkers, AI-tools) die rustig binnenkomen, wat je leert, van-naar. Leerdoelen per module gecontroleerd. "Zelf doen" telt de opdrachten in de cursus. |
| Rechterpaneel verkleint het podium en laat de les doorlopen | **Verdiepingsblad** over het podium: het podium houdt zijn maat (camera staat stil, getest), de les pauzeert, bovenaan staat "Hoort bij stap 2, moment 2 van 5" met *Terug naar de les*, Esc sluit, de focus gaat terug naar de knop. Geen stapnavigatie in het blad. Opent niet vanzelf bij een volgend bezoek. |
| Kaart valt over het model | **Vaste tekstruimte rechts** in de nieuwe lesvorm: de camera houdt rechts ruimte vrij, het model staat links, de kaart ernaast. Plus een dun lijntje van de kaart naar haar object. Kleinere marges boven en onder (de kop staat buiten het podium), zodat de objecten groter in beeld komen. |
| Twee kaarten tegelijk | Geen losse producttour in de nieuwe lesvorm: de opening legt de bediening in één zin uit en de vertelkaart leert *Verder* en *Nog eens* door ze te gebruiken. |
| Objecten met alleen een icoon | **Vier nieuwe objectsoorten**: *Offerte* (formulier met velden), *Factuurcontrole* (twee documenten, één afwijking), *Herhaalde vraag* (vraag met terugkeerpijl), *Tijdmeting* (stopwatch). In stap 2 pijlen ("doet dit werk") in plaats van rondreizende pakketjes. |
| Telefoon: opening onder een leeg podium | Opening bovenaan; het model verschijnt pas na *Start de les*. |
| Inhoud | Vier correcties (zie `tool-first-bronnen.md`): doel vooraf, herhalend werk "vaak geschikt", datakwaliteit "vergroot het risico", persoonsgegevens met de AP-pagina als primaire bron. Nieuw: schatting / nulmeting / gemeten verbetering / geld naast elkaar; probleemkaart met een zesde veld *Eerste meting*. |

Storyboard per moment: [tool-first-storyboard.md](tool-first-storyboard.md). Testplan: [walkthrough-usability-test.md](walkthrough-usability-test.md), deel 2.

Schermopname (1280 × 800, introductie en de eerste drie momenten): [rondgang-introductie-en-les.webm](img/visual-lesson/rondgang-introductie-en-les.webm).

## Wat behouden is

Engine, tijdlijn, leermomenten, `pace: "user"`, oefeningen, LMS-voortgang en afronding. Geen database- of accountwijziging. De probleemkaart staat nog steeds alleen in de browser: opslag in het account vraagt een werkproduct-tabel in het LMS (nu niet aanwezig) en een migratie; dat is een aparte beslissing.

## Getest

- Unit 115, e2e 135 (8 overgeslagen zonder auth-omgeving), visueel 30. Nieuw in e2e: opening en hervatten, verdiepingsblad (camera blijft staan, zelfde moment, geen voortgang, focus terug), welkomstscène en de overgang naar les 1.
- In de browser: 1440 × 900, 1280 × 720 (met open cursusboom), 1024 × 768, telefoon 375 × 812.

## Risico's en beslissingen vóór opschalen

- **Niet met deelnemers getest.** Begrip, tempo en het aantal klikken (20 keer *Verder*) zijn aannames tot de test.
- Elke les in deze vorm vraagt een storyboard, een opening en inhoudscontrole: reken op ongeveer een dag per les. Kies na de test of dit de standaard wordt voor alle 172 lessen, of alleen voor de eerste les van elke cursus.
- De welkomstscène staat alleen bij AI Operating System; de andere acht introducties hebben nog de oude eerste scène.
- Accountopslag van de probleemkaart: besluit over een werkproduct-tabel.

### Na de screenshots van 28-11 (22:49–22:53)

- **Kaarten over elkaar:** de uitleg bij een aangeklikt object en de vertelkaart (en in andere lessen het voorbeeld en het inzicht) ontwijken elkaar nu. De plaatsing telt andere kaarten zwaarder mee dan objecten en kiest opnieuw als de gekozen kant tijdens de camerabeweging slechter wordt (met een drempel, zodat niets heen en weer springt). Een kant die eerst buiten het podium leek te vallen, wordt nu eerst langs de vrije as geschoven en pas dan beoordeeld. Daardoor staat de kaart vaker onder haar object in plaats van over een buurobject.
- **Inzicht aan het eind:** het podium maakt onderin ruimte zodra "Dit neem je mee" verschijnt; de onderste objecten blijven leesbaar.
- **Materiaal in het smalle paneel:** de lijst schakelt op de breedte van het paneel (container query) in plaats van op die van het scherm, en de downloadknoppen zijn secundair (grijs) in plaats van een rij zwarte knoppen.
- **Paneel als vaste kolom:** dat was de vorige versie, die een opgeslagen voorkeur "open" volgde. In de nieuwe lesvorm wordt die voorkeur genegeerd; het paneel is alleen nog een blad dat je zelf opent.

### Feedback 28-11 (23:24): minder klikken, één leesplek, grotere beelden, minder lijnen

Besluit van de eigenaar, vervangt "geen automatisch doorgaan" uit rework 4.0:

- **Automatisch verder.** De knop Verder vult zich in de leestijd van het moment (1,4 s + 0,28 s per woord, tussen 3,5 en 10 s, gedeeld door het tempo) en gaat dan vanzelf door. Ook "Volgende stap" na het inzicht gaat vanzelf (minimaal 4,5 s). Het doorgaan stopt zolang je de kaart of het inzicht aanwijst of erin werkt, op pauze drukt, de volledige uitleg opent of een object bekijkt. Klikken kan altijd eerder. Oefeningen wachten altijd op je eigen handeling.
- **Eén leesplek.** De kop staat niet meer linksboven maar gecentreerd boven het model, compacter. De stand van de momenten (balkjes) staat in de vertelkaart zelf; daar spring je ook terug naar een eerder moment. Oordeel: de kaart blijft naast haar object (eerdere feedback "te ver uit elkaar"), de kop staat in dezelfde verticale as, zodat het oog niet meer van linksboven naar het model hoeft.
- **Meer nadruk op tekst.** Uitleg 18 px, materiaal 16 px, inzicht 18 px in een eigen kleurvlak.
- **Kleinere knoppen.** Primair en secundair 36 px hoog (44 px op een touchscherm).
- **Grotere beelden.** Objecten in de referentieles 1,3 keer zo groot; ze dragen hun inhoud zelf (`face`: "15/dag", "≠", "3×", "7 min", "1 week") in plaats van een lijn-icoon, naar het voorbeeld van Algo Lab.
- **Minder lijnen.** Vertelkaart, inzicht, opening, controlevraag, oefening en objectuitleg zonder rand; scheiding door kleurvlakken en schaduw. Het materiaal in de kaart staat in een tint die past bij de soort (voorbeeld, begrip, let op). Secundaire knoppen zijn een grijs vlak zonder rand.

---

# Uitrol naar alle lessen en de hele site (29 november 2026)

Besluit van de eigenaar: de nieuwe lesvorm en stijl voor alle lessen en de hele site.

## Alle lessen

- **Standaard de nieuwe vorm.** `walkthrough` en `pace: "user"` zijn nu de standaard voor elke scène. Elke les heeft dus: kop gecentreerd boven het model, momenten in een vertelkaart naast hun object, automatisch verder met een vulbalk in de knop, het inzicht na de laatste beweging, de controlevraag op het podium, de volledige uitleg als blad en grotere beelden (camera dichterbij, kleinere marges).
- **Momenten uit bestaande inhoud.** Lessen zonder geschreven momenten krijgen ze uit de kijkwijzer van elke stap (de zin en het object met het nummer), plus als laatste moment de eerste twee zinnen van de volledige uitleg. Geschreven momenten (`story`) gaan altijd voor. Kwaliteit: de afgeleide zinnen zijn korter en algemener dan geschreven momenten ("Volg de lijn van Jij naar Assistent"); de echte uitleg staat in het laatste moment.
- **Opening uit de cursusdata.** Elke les begint met een opening: de samenvatting van de les, de leerdoelen van de scène, wat je doet (oefening, controlevraag) en de volgende les. Een geschreven opening (`scene.opening`) gaat voor.
- **Interactieve kaarten blijven open.** Stappen met een eigen kaart (exhibit, zoals het GEO Content Lab) of een voorspelling tonen die meteen; een gewoon voorbeeld staat op verzoek.
- **Afronding.** "Rond de les af" op het laatste inzicht opent de afronding (inline) of het afrondvenster (lessen met een venster).
- **Minder beweging.** De knop "Minder beweging" in de speler en de systeeminstelling werken nu hetzelfde: elk moment staat in zijn eindtoestand, ook na opnieuw afspelen of starten.
- **Geen losse producttour** meer; de opening legt de bediening uit.

## De hele site

- **Minder lijnen.** De gedeelde stijlen `surface`, `surface-raised`, `surface-outline`, `tile` en `field` hebben geen rand meer: kaarten onderscheiden zich door een lichter vlak en een zachte schaduw, invoervelden door een grijze vulling (rand pas bij aanwijzen, focus of fout). 162 losse randen (`border border-line…`, `ring-1 ring-inset ring-line…`) in 69 bestanden zijn vervangen door een vlak (of weggelaten waar er al een achtergrond was).
- **Kleinere knoppen.** `Button` md is 40 px (was 44), lg 44 px (was 52); op een touchscherm minimaal 44 px. Secundair is een grijs vlak zonder rand.
- **Behouden:** scheidingslijnen tussen rijen in lijsten en tabellen, accentranden die iets betekenen (het uitgelichte abonnement, fout- en succesgrenzen), focusringen.

## Nog niet

- ~~Geschreven momenten en openingen voor de andere 171 lessen~~: gedaan op 29 november, zie hieronder.
- Objecten met inhoud (`face`) staan alleen in de referentieles.
- Gebruikerstest van de nieuwe vorm.

# Momenten voor alle lessen (29 november 2026)

Opdracht van de eigenaar: "schrijf de momenten voor alle lessen zoals de referentieles". Elke les heeft nu geschreven momenten en een eigen opening; de afgeleide versie is alleen nog een vangnet.

- **Telling** (`npx tsx scripts/lesson-form-inventory.ts`, schrijft `content-inventory.md`): 170 scènes met een eigen opening, 1077 van 1077 uitlegstappen met `lead`, `takeaway` en momenten, 3300 momenten. Per les mediaan 20 (12 tot 27); boven 25 alleen de GEO-les (11 stappen) en AVG en personalisatie.
- **Hoe:** per stap 2 tot 5 momenten (`say` hooguit 160 tekens, `lines` hooguit 4 × 120), de acties van de stap (`show`, `flow`, `state`, `highlight`) verhuisd naar het moment waar ze horen, de kern van het voorbeeld en de callout in `lines`. Controlevragen krijgen een `lead` en één moment dat de situatie neerzet; de vraag zelf, ids, objecten, keuzes, `body` en `example` zijn ongewijzigd.
- **Handgeschreven scènes** (`defineScene`): `story` met een vaste begintijd `t` per moment, en `guide`/`marks` gelijk aan de momenten via een kleine hulpfunctie `moments()`.
- **Stellige uitspraken genuanceerd** in de nieuwe teksten: "altijd/nooit/de meeste" waar geen bron is werd "vaak/veel/kan"; geen nieuwe cijfers, bronnen of productclaims; voorbeeldcijfers getagd `meting` of `voorbeeld`. AI-geletterdheid volgt de tekst na de AI-omnibus (maatregelen, geen certificaat).
- **Inhoudelijke fouten hersteld:** Studio Noord telde elf stukken, niet twaalf; het testverslag van Van Dijk (klantcontact) telde 24 uitkomsten op 20 vragen (nu: achttien correct afgehandeld, waaronder vier geëscaleerd en twee buiten de kennisbank); de callout over de telefoonregels van Van Dijk (AI OS) markeert alleen de regel met persoonsgegevens; het "spamfilter van tien jaar geleden" als voorbeeld van vaste regels is vervangen (spamfilters leren al lang van voorbeelden).
- **Speler:** wie via de stappenbalk naar een andere stap springt, sluit de opening. Een stap met geschreven momenten toont geen aparte voorbeeldknop meer: het voorbeeld staat in de momenten.

## Nog niet

- Twee bronclaims uit de bestaande uitleg zijn niet herhaald in de momenten omdat ze niet te controleren waren: "sinds mei 2026 toont Google de FAQ-weergave niet meer" (vergelijkingstabellen, person/product) en een Search Console-wijziging "sinds 2026". Die verdienen een broncontrole.
- Objecten met inhoud (`face`) staan alleen in de referentieles.
- Gebruikerstest van de nieuwe vorm.

# Vertelkaart naast een open voorbeeldkaart (29 november 2026)

Feedback (screenshots GEO-les, stap 1, 2 en 5): met een voorbeeld- of voorspelkaart rechts viel de vertelkaart over andere objecten, hun namen en verbindingslabels. Oorzaak: de camera hield alleen ruimte vrij voor de kaart, en de momenten hebben nu `lines`, dus de vertelkaart is hoger dan voorheen.

- **Breed podium** (er blijft minstens 560 px model over): de camera kadert het hele zichtbare model links en houdt tussen model en kaart een strook vrij; de vertelkaart staat naast haar object, of in die strook als naast het object iets bedekt zou worden.
- **Smal podium** (gewone weergave, 1440 en 1280): de vertelkaart staat bovenaan in de kolom van de kaart, onder de kop van de stap; de kaart schuift eronder (en scrollt). Eén leeskolom rechts, het model blijft vrij.
- **Plaatsing** telt nu ook andere objecten (twee keer) en de namen van objecten en verbindingen (twee keer) mee; komt de plek naast het object vrij, dan verhuist de kaart terug uit kolom of strook.
- **Camera:** bepaalt de hoogte het kader, dan schoof het model maar half zo ver opzij als bedoeld; nu staat het midden in het vrije deel.
- **Kaartkop** dicht (geen inhoud die zichtbaar onderdoor schuift); kopjes in de voorbeeldkaarten (`src/lab`) in Instrument Sans in plaats van mono.
- Test: `visual-lesson.spec.ts`, "vertelkaart naast een open voorbeeldkaart" op 1680 × 880, 1440 × 900 en 1280 × 720.

## Rust op het podium en randen op zwevende kaarten (29 november 2026)

Gebruikersfeedback: "zo druk en rommelig", witte kaarten zonder rand vallen weg op het papier.

- Zwevende vlakken (vertelkaart, voorbeeldkaart, objectkaart, inzicht, dialogen, menu's, `surface-raised`, verdiepingsblad, oefendock) hebben weer een rand in `--line-strong`; de schaduw is lichter (`shadow-raised`).
- Eén ding tegelijk: bij een open verdiepingsblad verdwijnen vertelkaart en voorbeeldkaart van het podium; bij een open objectkaart verdwijnt de vertelkaart (de les staat dan stil).
- Geen lange lijnen meer over het model: het lijntje van de vertelkaart alleen bij minder dan 150 px afstand; de gestippelde lijn naar de voorbeeldkaart alleen zonder vertelkaart en bij korte afstand.
- Labels in gewone zinsletters: `uppercase`, `font-mono` en extra spatiëring verwijderd uit 121 labelklassen; `eyebrow`, `text-label` (13 px) en `text-micro` (12 px) zonder kapitalen.
