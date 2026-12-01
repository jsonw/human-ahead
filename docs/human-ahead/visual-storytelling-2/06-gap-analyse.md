# 06 Gap-analyse: Human Ahead naast de Dilum-referenties

Stand: 1 december 2026. Onderzoeker: `ha`. Scope: de huidige lesvorm van Human Ahead (engine, schema, objectbibliotheek, oefeningen, tekstpresentatie, navigatie, onboarding, LMS-datamodel) kritisch vergeleken met twee referenties: *Backcountry 101*, les "fire" (3D) en *Algo Lab* (`byte-sized-algorithms`, SVG). Het diepe storyboard van de referenties staat in het document van de collega; hier alleen wat nodig is voor de vergelijking.

Labels: **Geverifieerd**, **Sterke aanwijzing**, **Hypothese/Afgeleid**, **Aanbevolen**, **Nog niet gevalideerd** (zie de brief).

## 1. Bronnen en meetmethode

| Bron | Wat | Hoe |
|---|---|---|
| Code | `src/engine/*`, `src/engine/types.ts`, `src/content/scenes/patterns.ts`, `src/engine/visuals/library.ts`, `src/engine/beats.ts`, `src/components/learn/CanvasStage.tsx`, `supabase/migrations/0001_schema.sql` | gelezen |
| Scènedata | alle 170 scènes uit `allScenes` | eigen telscript (vitest, alleen lezen, in `scratchpad/vse2/ha/`) |
| Productiebuild | `http://localhost:3211`, ingelogd via `/demo`, 1440 × 900 en 390 × 844 | Playwright; openingsdia's stonden aan (standaard) |
| Lessen | 1. *AI zonder jargon* (`ai-vier-lagen`), 2. *Eerst het probleem, dan de tool* (`probleem-first`), 3. *Wanneer AI moet overdragen* (`wanneer-ai-overdraagt`) | doorlopen, gemeten, 8 screenshots |
| Referenties | `backcountry-101.vercel.app/?lesson=fire`, `byte-sized-algorithms.vercel.app/` | Playwright: DOM, canvas, bundels, tijdmeting |

### Kerncijfers Human Ahead (Geverifieerd, telscript over alle scènes)

| Meting | Waarde |
|---|---|
| Scènes, objecten, soorten in de bibliotheek | 170 scènes, 1.166 objecten, 78 soorten in 8 families |
| Meest gebruikte soorten | document 108, assistant 71, output 50, browser 46, guardrail 42, eval 38, owner 37 |
| Stappen; met openingsdia (`intro`); met voorbeeldkaart (`example`) | 1.265; 911 (72 %); 1.059 (84 %) |
| Leermomenten (`story`); met concreet materiaal (`lines`) | 3.300; 1.718 (52 %) |
| Tijdlijngebeurtenissen over alle scènes | enter 1.168, draw 1.163, travel 1.827, state 2.342, **move 0** |
| Duur van de beweging per stap | mediaan 5,4 s, p90 10,4 s |
| Duur van de beweging per leermoment | p10 0,36 s, mediaan 1,5 s, p90 4,6 s |
| Tekst per stap (lead, intro, say, lines, takeaway) | mediaan 987 tekens, p90 1.263 |
| Woorden per leermoment (say + lines) | mediaan 28, p90 49 |
| Leermomenten waarvan de automatische leestijd korter is dan lezen op 200 woorden per minuut | 2.492 van 3.300 (76 %); 2.133 zitten op het plafond van 6 s |

### Gemeten in de browser (Geverifieerd, 1440 × 900)

| | Human Ahead (3 lessen) | Backcountry 101 | Algo Lab |
|---|---|---|---|
| Renderer | SVG, 1064 × 699 px podium | één WebGL-canvas, three.js r186 (`data-engine` op het canvas) | SVG, 680 × 572 px, 845 elementen |
| Podium als deel van het venster | 57 % | 96 % (canvas achter de panelen) | 30 % |
| Objecten als deel van het podium | 2,4 tot 4,0 % | n.v.t. (canvas) | n.v.t. |
| Zichtbare knoppen en links | 45 tot 51 | 27 | 121 |
| Woorden in beeld | 175 tot 221 | 149 | 291 |
| Tempo | beweging 1,5 s per moment, daarna lezen | stap 1 (4 deelstappen) speelt 38 s automatisch (circa 9,5 s per deelstap) | stap per klik |

Kanttekening: één tijdmeting op Backcountry, geen herhaling (**Sterke aanwijzing**). De objectoppervlakte is de som van de omhullende rechthoeken van zichtbare objecten; labels en lijnen tellen niet mee.

## 2. Voor-beelden

| Bestand | Wat je ziet |
|---|---|
| ![](img/ha-01-opening-les.jpg) `ha-01-opening-les.jpg` | Lesopening van les 1: een tekstkaart van zes blokken, en erachter half zichtbaar de voorspelkaart van stap 1. |
| ![](img/ha-02-stapdia.jpg) `ha-02-stapdia.jpg` | Openingsdia van stap 1: drie alinea's lopende tekst vóór er iets op het podium staat. |
| ![](img/ha-03-leeg-podium-voorspel.jpg) `ha-03-leeg-podium-voorspel.jpg` | Na "Bekijk het in het model": leeg podium, voorspelkaart die de ondertitel van de stap afsnijdt. |
| ![](img/ha-04-laag3-afgesneden-overlap.jpg) `ha-04-laag3-afgesneden-overlap.jpg` | Stap 4 van les 1: het object links valt buiten het podium, titel en lead verdwijnen achter de kaart, twee pictogramkaarten met een pijl. |
| ![](img/ha-05-overdracht-proces.jpg) `ha-05-overdracht-proces.jpg` | Les 3, stap 4: het echte proces (klant, controle, bot, wachtrij, medewerker); de samenvatting staat in de kaart, niet in de wachtrij. |
| ![](img/ha-06-toolfirst-moment.jpg) `ha-06-toolfirst-moment.jpg` | Les 2, stap 2: "Drie collega's" → "15/dag Offerteaanvragen"; het citaat staat in de kaart. |
| ![](img/ha-07-oefening-indelen.jpg) `ha-07-oefening-indelen.jpg` | Les 2, oefening indelen: de oefenkaart bedekt het derde object; label en ondertitel van "Herhalend?" vallen over elkaar. |
| ![](img/ha-08-mobiel-afgesneden.jpg) `ha-08-mobiel-afgesneden.jpg` | Les 3 op 390 px: objecten aan beide kanten afgesneden, zoomknoppen over de assistent. |

## 3. De tien vragen

### 3.1 Zijn de objecten te abstract?

**Ja, voor wat ze moeten dragen.** (**Geverifieerd** voor de vorm, **Hypothese/Afgeleid** voor het leereffect.)

- De bibliotheek bouwt elk object uit dezelfde drie primitieven (box, cilinder, bol) en tekent het in de vlakke weergave als een kaart met familiesilhouet en pictogram (`library.ts`, `visual-object-language.md`). Een "Offerteaanvraag", een "Factuurcontrole" en een "Document" zijn dus dezelfde soort kaart met een ander pictogram of een korte `face` ("15/dag").
- De top drie soorten zijn `document`, `assistant` en `output`: generieke containers. Wat een document in deze les is (de mail van Sanne, offerte 2026-118) staat in de kaart ernaast, niet in het object.
- Begrippen worden objecten. In `toon-vier-elementen` is *Empathie* een `prompt`-kaart, *Helderheid* een `output`-kaart en *Transparantie* een `assistant`. In `ai-vier-lagen` zijn de vier lagen vier modules in een keten met "richting"-pijlen, terwijl lagen geen volgorde van overdracht zijn (shot 04).
- Backcountry doet het omgekeerde: een stapel blokken hout, een bosje tondel, een emmer water, een lucifersdoosje. Het object ís het materiaal; het label ("BARE SOIL") benoemt alleen (**Geverifieerd**, screenshots).
- Algo Lab is ook abstract (blokjes per stap), maar daar is de abstractie het begrip zelf: het aantal blokjes ís het aantal stappen. De vorm draagt de maat (**Hypothese/Afgeleid**).

**Kern:** abstract is niet het probleem; abstract zonder dat de vorm de betekenis draagt wel. Bij Human Ahead zegt de vorm "soort ding", de kaart zegt "wat er gebeurt".

### 3.2 Demonstreren de animaties echte bedrijfsprocessen?

**Ze tonen de topologie van een proces, niet het werk zelf.** (**Geverifieerd**)

- Over 170 scènes staat er nul keer een `move` op de tijdlijn. Objecten verschijnen, verbindingen tekenen, pakketjes reizen, ringen kleuren. Niets verplaatst zich, niets verandert van vorm, niets wordt gevuld of geschreven.
- Wat reist is een kubusje in de kleur van de herkomst (`motion-semantics.md`). In les 3 reist er een "data"-kubusje van Assistent naar Wachtrij; de drie regels van de samenvatting (bestelling 10482, trigger, toezegging 17:00) staan in de vertelkaart (shot 05).
- Les 3 is wel een echt proces met een juiste volgorde en een expliciete regel (trigger → bot stopt → twee zinnen → wachtrij met context → medewerker). De inhoud is goed; de beweging voegt weinig toe aan wat de pijlen al zeggen.
- Backcountry: de stap "Prepare a fire ring" ruimt de grond op en legt er stenen omheen. De handeling is de animatie (**Hypothese/Afgeleid** uit screenshots; het storyboard van de collega meet dit preciezer).

**Aanbevolen:** een werkstuk-object dat zichtbaar verandert (een mail die in de wachtrij schuift, een samenvatting die regel voor regel op het ticket verschijnt, een factuur die naast een bestelling komt te liggen en een rode markering krijgt). Het schema heeft `move` al; er ontbreekt een actie die inhoud in een object zet.

### 3.3 Is de ruimte coherent?

**Nee, de plek is een uitkomst van de lay-outcontrole, geen betekenis.** (**Geverifieerd** voor het mechanisme, **Hypothese/Afgeleid** voor het effect.)

- `buildScene` probeert eerst de opstelling van de auteur, daarna een samengedrukte versie, daarna een automatisch slangraster; `toDiagram` draait, spiegelt en klikt op een raster. De criteria zijn botsingen, labelafstand en passen op een laptop. "Klant buiten, backoffice binnen" of "voor en na" bestaat niet als regel.
- In les 3 staat de Medewerker linksonder, direct onder het Klantbericht; de lijn van Bericht aan klant terug naar de klant loopt in een lange route onder het diagram door, en de lijn van Klantbericht naar Assistent gaat over de bovenrand (shot 05).
- De opstelling blijft wel stabiel binnen een les (objecten verschijnen op hun vaste plek). Dat is een sterk punt: wat ergens verscheen, staat er de volgende stap nog.
- Backcountry heeft één wereld met een grond, een vaste plek per materiaalsoort en de vuurplaats in het midden; Algo Lab zet de groei als trap van links naar rechts. In beide is links/rechts of hoog/laag informatie (**Hypothese/Afgeleid**).

### 3.4 Moet de leerling op meerdere plekken lezen?

**Ja.** (**Geverifieerd**)

Op één moment in les 1, stap 4 (shot 04) staat er tekst in: de stapkop (soort, titel, lead), de voorbeeldkaart met voorspelvraag, de labels en ondertitels onder de objecten, de legenda linksonder, de stappenbalk, en achter de rechterknop de volledige uitleg. Daarvóór kwamen de lesopening en de openingsdia (shots 01, 02).

- Per stap staat er in de mediaan 987 tekens tekst; de beweging duurt 5,4 s. Lezen op 200 woorden per minuut kost bij de mediaan circa 50 s. De les is dus vooral lezen, met een korte beweging ertussen.
- De vertelkaart staat op een vaste plek rechtsboven; het object waar ze over gaat staat waar de lay-out het zette (shot 05: kaart rechts, wachtrij in het midden, verbonden door het nummer 1). De engine claimt ruimtelijke nabijheid (Mayer), maar de nabijheid is een nummer, geen nabijheid.
- Het objectoppervlak is 2,4 tot 4 % van het podium; de vertelkaart beslaat er ruwweg een vijfde van. De tekst is visueel het zwaarste element op het podium.
- Algo Lab heeft ook een tekstpaneel naast de SVG, maar zet de getallen ("1 step", "4 steps", "n = 2") óp het diagram (**Geverifieerd**, screenshot).

### 3.5 Concurreert de interface met de les?

**Gedeeltelijk; het probleem is overlap meer dan aantal.** (**Geverifieerd**)

- Aantal: 45 tot 51 zichtbare knoppen en links tegen 27 bij Backcountry en 121 bij Algo Lab. Human Ahead zit in het midden; het aantal is niet het hoofdprobleem.
- Overlap: de voorspel- en voorbeeldkaart bedekt de titel en de lead van de stap (shots 03, 04); de oefenkaart bedekt een object (shot 07); op mobiel liggen zoomknoppen over een object en vallen objecten buiten beeld (shot 08); het linkerobject van les 1, stap 4 valt buiten het podium (shot 04).
- Bij de lesopening staat de voorspelkaart van stap 1 al half zichtbaar achter de openingskaart (shot 01).
- In een les staat "Begin gratis" in de bovenbalk (demo-account); met "Focus" verdwijnt de app-balk. Dat is consistent met de beslissing dat registratie niet met de les mag concurreren, maar staat standaard nog in beeld.
- Backcountry legt de bediening rond een vrijwel schermvullende wereld; de panelen overlappen de wereld, maar de objecten staan in het vrije deel (**Hypothese/Afgeleid**).

### 3.6 Communiceren de scènes zelfstandig?

**Meestal niet.** (**Sterke aanwijzing**)

- Test: verberg de tekst. In shot 06 blijft "Drie collega's" → "15/dag Offerteaanvragen" over. Dat er wordt overgetypt uit de mail, dat het elke dag gebeurt en dat het fouten oplevert, staat alleen in de kaart.
- De eerste stap van de eerste les begint met een leermoment zonder object (`ai-vier-lagen`, stap 1, moment 1 heeft geen `at` en geen `show`): na de lesopening, de openingsdia en de voorspelvraag staat er een tekstkaart op een leeg podium (shots 02, 03). De eerste visual verschijnt pas bij moment 2.
- Het tekstalternatief wordt uit de tijdlijn afgeleid ("Verschijnt: Regels."). Dat is goed voor schermlezers en laat tegelijk zien wat de beweging zegt: verschijnen en verbinden.
- Backcountry zonder tekst toont nog steeds dat je eerst materiaal verzamelt, dan een kale plek maakt (**Hypothese/Afgeleid**).

### 3.7 Voelen de voorbeelden tastbaar?

**In de tekst wel, in het beeld niet.** (**Geverifieerd** voor de inhoud, **Hypothese/Afgeleid** voor de beleving.)

De voorbeelden zijn concreet en goed geschreven: ordernummer 10482, "vóór 17:00", "'Ik typ elke dag aanvragen uit de mail over in ons systeem.'", 15 per dag, een groothandel met drie licenties. Ze staan in kaarten en citaten. Het object op het podium is een pictogram. Bij Backcountry is het voorbeeld het object. **Aanbevolen:** het concrete materiaal (`lines`) verhuist van de kaart naar een object dat het draagt (een ticket met drie regels, een inbox met vijftien mails die zich opstapelen). Dat is de grootste winst met de bestaande SVG-renderer.

### 3.8 Zijn de animaties te snel of te kort?

**Niet te snel, wel te kort ten opzichte van wat ze moeten uitleggen, en de leesklok is te kort.** (**Geverifieerd** voor de cijfers.)

- Sinds 30 november staat alles na elkaar met rust ertussen (`ENTER 720`, `SETTLE 320`, `DRAW 620`, reizen 2 eenheden per seconde). Het tempo per beweging is rustig.
- Maar een leermoment heeft in de mediaan 1,5 s beweging en 28 woorden tekst. De beweging is klaar voordat de eerste zin gelezen is, en daarna staat het beeld stil.
- De automatische doorgang (`readTime`) rekent alleen met `say`, niet met `lines`, en heeft een plafond van 6 s. Bij 76 % van de momenten is die tijd korter dan lezen op 200 woorden per minuut. Wijzen of pauzeren houdt de klok tegen, maar de standaard is te krap. Op mobiel meldt de knop "Verder (gaat zo vanzelf verder)".
- Backcountry gebruikt circa 9,5 s per deelstap, met minder tekst (**Sterke aanwijzing**, één meting).

**Aanbevolen:** niet vertragen, maar meer laten zien per moment (zie 3.2), en de leestijd uit alle tekst van het moment berekenen.

### 3.9 Generieke diagrammen waar echte situaties beter leren?

**Ja, in een deel van de lessen.** (**Hypothese/Afgeleid**, te testen.)

| Les of scène | Nu | Wat beter zou leren (Aanbevolen, Nog niet gevalideerd) |
|---|---|---|
| `ai-vier-lagen` | vier modules in een keten met pijlen | één binnenkomende mail die langs de vier lagen gaat: mailregel sorteert, spamfilter scoort, ChatGPT schrijft een concept, een agent verstuurt; per laag een andere fout |
| `toon-vier-elementen` | vier begrippen als prompt-, output-, assistant- en summary-kaart | één klantantwoord waarin de vier zinnen een voor een verschijnen en gemarkeerd worden |
| `probleem-first` | "Drie collega's" → kaart "15/dag" | een bureau met een inbox die volloopt, een scherm waarin wordt overgetypt, een teller die oploopt |
| `wanneer-ai-overdraagt` | goed proces, generieke pakketjes | het bericht zelf schuift door de controle, de trigger-woorden lichten op in de tekst, het ticket met samenvatting landt bij de medewerker |

Diagrammen blijven de juiste vorm voor architectuur (RAG, integraties, governance), waar de structuur het onderwerp is.

### 3.10 Wat moet onveranderd blijven?

| Onderdeel | Waarom (Geverifieerd in code of tests) |
|---|---|
| De tijdlijn als zuivere functie (scène, stap, tijd) → toestand | deterministisch springen, herhalen, pauzeren; unit-testbaar zonder browser; basis voor elke tweede renderer |
| Scène als data met zod en `superRefine` | elke verwijzing (object, verbinding, oefening, voorbeeld) wordt bij het bouwen gecontroleerd |
| Bewegingssemantiek (`flow`, `arrow`, `exchange`, `dependency`, `possible`; tonen per herkomst) | beweging betekent iets; afgedwongen in bouwer en tijdlijn |
| Lay-outcontroles (botsingen, labelafstand, past op laptop) | voorkomt de ergste leesfouten; uitbreiden met betekenisregels, niet vervangen |
| Toegankelijkheid: `alt` per stap, live-regio, objecten als knoppen in een selecteerbaar podium, minder beweging = eindtoestand | renderer-onafhankelijk; geldt ook voor 3D |
| Leermomenten met Verder, Nog eens, één primaire knop per plek | segmenteren en signaleren werken; alleen de leesklok bijstellen |
| Voorspel eerst, oefeningen die aan objecten hangen, werkstuk per les | generatief leren dat Backcountry niet heeft; dit is een voorsprong |
| Bronnen en `reviewedAt` per scène, eerlijke "voorbeeldcijfers" | betrouwbaarheid |
| Tokens in plaats van losse kleuren; lazy laden van labs | ontwerpsysteem en bundelgrootte |

## 4. Navigatie, onboarding, LMS (kort)

- **Navigatie (Geverifieerd):** drie niveaus tegelijk zichtbaar: cursusboom links, stappenbalk op het podium, paneel "Volledige uitleg" rechts als rail. Backcountry heeft lessen in een inklapbare zijbalk en stappen als kaarten onderaan; Algo Lab heeft een cursusboom én een stappenbalk. Geen grote achterstand.
- **Onboarding (Geverifieerd):** een producttour (`ProductTour.tsx`, één handeling: een object aanklikken), een demotour van vier stappen, en de regel "Zo werkt het" op de lesopening. De lesopening zelf telt zes tekstblokken (shot 01). Backcountry begint direct in de wereld.
- **LMS-datamodel (Geverifieerd):** `lesson_progress` bewaart alleen dat een les af is (`completed_at`, `video_seconds`); `exercise_submissions` één tekstveld per les. Stappositie, tempo, oefenkeuzes en werkstuk staan in `localStorage`. Er is geen server-side interactiestatus per stap of moment; daardoor valt niet te meten waar leerlingen afhaken of welke keuzes ze maken. Zie `09-renderer-architectuur.md` voor het voorstel.

## 5. Samenvatting van de gaten

| Gat | Ernst | Label | Richting |
|---|---|---|---|
| Het werk zelf beweegt niet (0 `move`, inhoud in kaarten) | hoog | Geverifieerd | werkstuk-objecten die inhoud dragen en veranderen |
| Plek heeft geen betekenis | hoog | Geverifieerd / Hypothese | zones en vaste plaatsen per rol (klant, kanaal, backoffice) als lay-outregel |
| Tekst domineert het podium (2 tot 4 % object, kaart circa 20 %) | hoog | Geverifieerd | getallen en citaten óp het object, kaart korter |
| Eerste visual van les 1 pas na vier tekstschermen | hoog | Geverifieerd | eerste moment altijd met object; openingsdia korter of na de eerste beweging |
| Overlap van kaarten met titel, lead en objecten; afsnijden op mobiel | middel | Geverifieerd | kaartplaatsing meenemen in de lay-outcontrole, ook in oefenstappen |
| Leesklok korter dan de tekst bij 76 % van de momenten | middel | Geverifieerd | `readTime` over `say` en `lines`, zonder plafond van 6 s |
| Begrippen als generieke modules | middel | Hypothese | situatiescènes voor lessen over gedrag en toon |
| Geen interactiestatus in het LMS | middel | Geverifieerd | event- of stapvoortgang server-side |

Alle effecten op leren zijn **Nog niet gevalideerd**; het voorstel is om twee lessen (les 1 en les 3 hierboven) in de nieuwe vorm te bouwen en met vijf tot acht ondernemers te vergelijken met de huidige vorm.
