# B. Customer Journey Report

Audit 30 november 2026, onderzoeker 7 (prefix `cx`). Onderdelen 7 (customer experience) en 8 (visuele en interactieve UX), deels visual-first learning. Toegankelijkheid staat in [K-toegankelijkheid.md](K-toegankelijkheid.md).

Herkomstcodes: **O** geobserveerd in de browser, **C** uit code of content, **R** uit bron, **I** interpretatie, **V** te valideren met echte gebruikers. Prioriteit P0 tot P3. Soort: quick win (QW), structureel ontwerp (SO), contentrework (CR), technisch (T), strategisch (S).

## 1. Wat ik echt heb doorlopen, en wat niet

Alle observaties zijn gedaan op de productie-build op `http://localhost:3211` met Playwright (Chromium), cookiebanner vooraf ingesteld. Scripts en ruwe logs: `scratchpad/audit-scripts/cx/` (niet in de repo).

| Onderdeel | Desktop 1440x900 | Laptop 1280x800 | Mobiel 375x812 | Hoe |
|---|---|---|---|---|
| Homepage, /courses, /academy, /pricing, /membership, /stories, /teams, /tools/keuzehulp, /glossary, /blog | O | O (deel) | O (home) | tekst, CTA's en koppen uitgelezen, screenshots |
| Instap via artikel en begrip: /blog/wat-is-generatieve-ai, /glossary/ai, /blog/praktisch-ai-beleid-voor-kleine-bedrijven, /glossary/ai-geletterdheid | O | O | | idem |
| Cursuslanding /courses/ai-voor-ondernemers en /courses/ai-operating-system | O | O | | idem |
| Gratis les A: `/courses/ai-voor-ondernemers/preview/ai-zonder-jargon`, alle 7 stappen, opening, momenten, controlevraag, afronding | O | O (maten) | O | volledig doorgeklikt, elke stap gelogd |
| Gratis les B: `/courses/ai-operating-system/preview/van-tool-first-naar-probleem-first`, 9 stappen incl. drie oefeningen en de probleemkaart (eigen tekst invullen, feedback per veld) | | O | | volledig; stap 1 t/m 6 via screenshots, 7 t/m 9 gelogd |
| Les C in de demo: `/app/courses/ai-automatiseren/denk-in-workflows-niet-in-tools`, 9 stappen, werkstuk, twee controlevragen, "Rond deze les af", "Volgende les" | | O | | volledig, incl. afronden en doorgaan |
| Registratie `/register` (met `next`) | O | | | alleen bekeken, niet verstuurd |
| Demo: /demo, rondleiding (4 schermen), /app, /app/learn, /app/growth, /app/courses/ai-voor-ondernemers, cursusintro, modulequiz (ingevuld en ingeleverd), /app/achievements, /app/certificates, /app/templates | O | O (les, quiz) | O (/app, intro) | doorlopen |
| Onboarding (`/app/onboarding`) | niet te testen | | | de demo-persona is al onboard; de route stuurt door naar /app. Beoordeeld op code (**C**) |
| Echte registratie, bevestigingsmail, afrekenen, certificaat na eigen afronding | niet getest | | | geen account aangemaakt (regel). Lokaal toont /register "Een account maken werkt zodra de database is gekoppeld"; op de live site staat die melding niet |
| Live site https://human-ahead.vercel.app | alleen /register en /demo met curl gecontroleerd | | | |

Wat ik dus níet kan claimen: dat registratie, de bevestigingsmail, de overdracht van `next` naar de eerste les na registratie en het betaalmoment werken. Dat is code (`src/app/demo/route.ts`, `OnboardingForm.tsx`) en eerdere audits, geen observatie.

## 2. Samenvatting

De drie journeys hebben een sterke gemeenschappelijke kern: één heldere eerste stap ("Start de eerste les gratis", zonder account), een eerste les die echt zonder jargon begint, en een afronding met één vervolgstap. De lessen zelf zijn rijk en concreet. Waar het misgaat is niet de inhoud maar de **regie over aandacht en tijd** in de les, en de **aansluiting tussen wat de site belooft en wat de gebruiker meeneemt**:

1. In de publieke gratis les staat de bedieningsbalk (pauze, stappen, tempo, minder beweging) op desktop en laptop onder de vouw, en op mobiel onder de voorbeeldkaart. De les loopt intussen vanzelf door. (O, P1)
2. De lesvorm vraagt de leerling op vier tot zes plekken tegelijk te kijken: stapkop, vertelkaart, model, voorbeeldkaart of werkstuk, inzicht, zijpaneel. Op mobiel liggen vertelkaart en model niet meer samen in beeld. (O, P1)
3. Er zitten didactische botsingen in de eerste les: de vertelkaart verklapt het antwoord van de voorspelling in de voorbeeldkaart, en stap 6 zet twee opdrachten naast elkaar waarvan er één optioneel blijkt. (O, P1)
4. Journey B (professional/leidinggevende) heeft geen eigen ingang: de site richt zich bewust op ondernemers (copyrichtlijn), maar de inhoud voor B bestaat wel. (C/O, P1 strategisch)
5. Journey C kan vanuit een bedrijfsprobleem starten (homepage "Kies je klusje", keuzehulp, /stories), maar wat de leerling zelf invult, gaat niet mee naar volgende lessen. Werkstukken zijn voorbeeldbestanden van verzonnen bedrijven, alleen te lezen. (C/O, P1)

## 3. Journey A: AI-beginner

### 3.1 Route zoals doorlopen

1. Google-achtige instap: `/blog/wat-is-generatieve-ai` (artikel begint met "Direct antwoord", B1, voorbeeld Van Dijk Installatie, gemarkeerd als fictief). Zijbalk-CTA: "Wil je dit toepassen? Explore is gratis; de eerste les van elke cursus ook." met knop "Begin gratis" naar `/register` (`src/components/content/ArticleView.tsx:144-146`). Inline: "Bekijk de cursus" naar `/courses/ai-voor-ondernemers`.
2. Alternatief: `/glossary/ai`: korte definitie, uitleg, voorbeeld, "Leer het toepassen: AI voor ondernemers" (naar de cursuspagina, niet naar de les).
3. Homepage: kop "Minder handwerk. Meer ondernemen." met wisselend woord, subkop "Korte lessen waarin je ziet hoe AI werkt. Daarna pas je het toe in je eigen bedrijf. Zonder jargon en zonder programmeren." Primaire CTA "Start de eerste les gratis", met "Geen account nodig · klaar in een kwartier".
4. `/courses`: "Begin je net met AI? Start dan bij AI voor ondernemers." Filters op onderwerp en niveau (2 beginner, 7 gevorderd).
5. Cursuslanding `/courses/ai-voor-ondernemers`: voorbeeldplayer, leerdoelen, programma met "2 gratis lessen", eindproject AI-kansenkaart, "Geen voorkennis nodig".
6. Gratis les, zeven stappen: probleem, regels, machine learning, generatieve AI, agents, controleer jezelf, samenvatting. Afronding: "Bewaar je voortgang en ga verder" (naar `/register?next=…les 2`) en een tekstlink naar de tweede gratis les.
7. `/register`: "Begin gratis. Een account is genoeg om te beginnen. Geen betaalgegevens nodig. Na het aanmaken van je account ga je verder met: Machine learning, generatieve AI en LLM's." Niet verstuurd.
8. Ingelogd (demo): cursusintro in vier schermen ("AI is overal, maar wat heb jij eraan?"), les, modulequiz, voortgang.

### 3.2 Journey map A

| Fase | Doel en vragen | Wat de site biedt (bewijs) | Twijfels en drempels | Verwachte actie, logisch? | Emotie, waar motivatie wegvalt | Verbetering |
|---|---|---|---|---|---|---|
| Bewustwording | "Wat is generatieve AI eigenlijk?" Zoekt via Google. | `/blog/wat-is-generatieve-ai` met direct antwoord, kopjes, FAQ, begrippenlinks (O). | Kent "Human Ahead" niet. Ziet in de zijbalk "Explore is gratis": onbekende term, en volgens de copyrichtlijn verboden. | Klik op "Begin gratis" gaat naar registreren: te vroeg. De les zonder account is de logische stap. | Nieuwsgierig. Valt weg bij een accountformulier na één artikel. | Zijbalk: kop "Liever zien hoe het werkt?", tekst "De eerste les duurt een kwartier en werkt zonder account.", knop "Start de eerste les gratis" naar de les die bij het artikel past. P1, QW (C, `ArticleView.tsx:144-146`). |
| Eerste kennismaking | "Is dit voor mij? Is het niet te technisch?" | Home: "Voor ondernemers die met AI willen beginnen", "Zonder jargon en zonder programmeren", één primaire knop (O). | De wisselende kop ("Minder mailwerk / offertegedoe") spreekt de ondernemer aan, niet de beginner die eerst wil begrijpen. Het woord "leren" of "begrijpen" staat pas in de subkop. | "Start de eerste les gratis": logisch en direct. | Gerustgesteld door "geen account nodig". | Zie G/H van de hoofdaudit voor de propositie. Voor A volstaat: subkop eerst laten zeggen wat je leert ("Je ziet stap voor stap hoe AI werkt, …"). P2, CR (I). |
| Begrijpen wat HA biedt | "Hoe werken de lessen? Hoeveel tijd?" | Home-sectie "Eerst zien, dan zelf doen" in drie stappen; /academy "Elke les heeft dezelfde ruggengraat" (O). | Tellingen "9 cursussen, 172 lessen" zijn groot voor een beginner; "Uitgelicht" staat bij SEO + GEO (gevorderd), niet bij de beginnerscursus (O, /courses en home). | Beginner zoekt "waar begin ik": staat op /courses ("Begin je net met AI?") maar niet in de cursuslijst van de home. | Lichte overweldiging bij negen kaarten met namen als "API's, MCP", "n8n & Make", "GEO". | Op home boven de cursuslijst één regel: "Nieuw met AI? Begin bij cursus 1, AI voor ondernemers." en het label "Uitgelicht" bij cursus 1 in plaats van cursus 3. P2, QW (I). |
| Vertrouwen | "Klopt dit? Wie maakt dit?" | Artikel: "Human Ahead Redactie", publicatie- en controledatum, "Laat het ons weten" voor correcties; /stories markeert voorbeelden als verzonnen; /pricing "We garanderen geen besparingen, rankings, omzet of leads." (O) | Geen persoon achter de redactie (open punt uit `customer-journeys.md`). | Doorgaan naar les. | Vertrouwen groeit door eerlijkheid over verzonnen voorbeelden. | Auteur of eindredacteur met naam en achtergrond op /redactie. P2, S. |
| Relevante cursus ontdekken | "Welke cursus eerst?" | /courses en cursuslanding: beginner-label, "Geen voorkennis nodig", leerdoelen (O). | Leerdoel 2 op de cursuslanding: "Het verschil tussen chatbots, multimodale AI, reasoning-modellen en agents": vier vaktermen in één regel voor iemand zonder voorkennis. "Voor wie: Je gebruikt AI al, maar …" sluit de echte nieuwkomer half uit. | Klik "Start de eerste les gratis". | Licht onzeker of het niveau klopt. | Leerdoel herschrijven: "Uitleggen welke soorten AI er zijn, van chatbot tot agent, en welke jij gebruikt." Voor wie: eerste regel "Je hebt nog weinig met AI gedaan en wilt weten waar het over gaat." P2, CR (O). |
| Gratis les starten | "Wat gebeurt er nu?" | Opening met "Waarom nu", "Wat je leert", "Wat je zelf doet", "Wat je meeneemt" en een uitleg van de bediening (O, screenshot opening). | De opening legt uit "elk moment gaat na de leestijd vanzelf verder. Wijs de kaart aan om stil te staan". Dat is een instructie die je moet onthouden. Na "Start de les" verliest het toetsenbord de focus (zie K). | "Start de les": logisch. | Nieuwsgierig, licht gespannen door de klok. | Bediening niet uitleggen maar zichtbaar maken: zichtbare pauzeknop naast "Verder" in de vertelkaart (zie §6). P1, SO. |
| Leerervaring begrijpen | "Waar moet ik kijken? Wat moet ik doen?" | Stapkop bovenaan, model links, vertelkaart rechtsboven, voorbeeldkaart eronder met "Voorspel eerst", inzicht onderin, zijpaneel "Volledige uitleg" rechts (O, [screenshot](img/cx-a-voorspelling-verklapt.jpg)). | Bedieningsbalk staat in de publieke les onder de vouw: op 1440x900 begint hij op y=931, op 1280x800 op y=831 (O, meting). Stap 2: de vertelkaart zegt "'Rekening maart' mist hij", terwijl de voorbeeldkaart eronder vraagt te voorspellen of "Rekening maart" in de map komt. Het antwoord staat er al. | Leerling leest kaart, wordt gevraagd te voorspellen wat hij net las. Niet logisch. | Verwarring ("moet ik dit nog doen?"). Het voorspellen verliest zijn waarde. | Voorspelling vóór het moment dat het antwoord geeft: de les wacht tot de voorspelling gekozen is of overgeslagen. Of de zin in de vertelkaart pas na de voorspelling tonen. P1, SO/CR (O). |
| Waarde ervaren | "Snap ik het nu?" | Per stap "Dit neem je mee", controlevraag in stap 6 met directe feedback ("Klopt. Patronen uit duizenden voorbeelden …"), samenvatting met vier lagen en "Jij controleert" (O). | Stap 6 vraagt "Welke laag?" zonder te zeggen waarover: het gaat om de webshop die producten aanbeveelt, maar dat staat alleen in de vertelkaart. Daarnaast staat een tweede opdracht "Zet elke tool in een laag, 0 van 6" in de voorbeeldkaart. Na het goede antwoord op het podium kan de leerling door zonder die zes te doen ([screenshot](img/cx-a-stap6-twee-opdrachten.jpg)). | Leerling doet de korte vraag, mist de oefening met zes tools. | Kort succesgevoel, weinig verwerking. | Controlevraag voluit: "Een webshop raadt producten aan op basis van wat je eerder kocht. In welke laag hoort dat?" En de zes tools eerst, daarna de webshop als laatste vraag in dezelfde kaart. P1, CR (O). |
| Account aanmaken | "Wat kost het, wat moet ik invullen?" | Afronding: "Met een gratis account houden we bij waar je bent en ga je verder met les 2", knop "Bewaar je voortgang en ga verder", tekstlink "Eerst nog een gratis les" (O). | Op desktop opent de afronding in het zijpaneel; de knop staat onder de vouw van dat paneel. Links blijft het inzicht staan zonder knop ([screenshot](img/cx-a-afronding-cta-onder-de-vouw.jpg)). | Klik op de knop: logisch, maar hij moet eerst gevonden worden. | Hier valt de motivatie het snelst weg: de les is "af" en de volgende handeling is niet in beeld. | Na "Rond de les af" de afronding als eigen scherm in het midden van het podium, met de knop boven de vouw; het paneel alleen voor de verdieping. P1, SO (O). |
| Abonnement overwegen | "Wanneer moet ik betalen?" | /pricing: Gratis en Lidmaatschap, € 349 per jaar, "Gratis: De eerste les van elke cursus" (O). | Cursuslanding zegt "2 gratis lessen", pricing en register zeggen "De eerste les van elke cursus": tegenstrijdig (O). | Beginner wacht met beslissen: logisch. | Neutraal. | Eén formulering overal: "De eerste lessen van elke cursus (één of twee per cursus)". P2, QW (O). |
| Cursus volgen | "Waar was ik? Hoe ver ben ik?" | Demo: dashboard "Verdergaan" met voortgangsring en "Ga verder"; cursuspagina met modules en "Controleer jezelf" per module (O). | Demo-persona Sam zit al ver (cursus 1 100 %), dus de beginnerservaring is in de demo niet te zien. Dashboard toont "AI-zichtbaarheid 312 AI-verwijzingen" en raadt "Bouwen met AI: Lovable, API's, MCP" aan (O, /app). | "Ga verder": logisch. | Voor een beginner die de demo bekijkt: "dit is niet voor mij". | Tweede demo-instap "Bekijk de demo als beginner" met een persona die net les 2 doet. P2, SO (I). |
| Afronden | "Heb ik het gehaald?" | Modulequiz met uitleg per antwoord, 70 %-grens, "Opnieuw" (O, ingeleverd: "2 van 3 goed. Lees de toelichtingen nog eens …"). | Per vraag één poging; het goede antwoord blijft verborgen tot je opnieuw begint. De reflectievraag heeft geen invoerveld. | Opnieuw doen: logisch. | Licht teleurgesteld bij 67 %, maar de toelichting is goed. | Reflectievraag een invoerveld geven dat bij de afronding terugkomt. P3 (O). |
| Toepassen | "Wat doe ik hier morgen mee?" | Samenvatting "Plaats elk AI-aanbod in een laag, en vraag wie controleert als het fout gaat." (O). | Geen opdracht in het eigen werk na les 1 (les 1 is begrip). | Naar les 2. | Prima voor les 1. | Eén slotvraag "Welk AI-hulpmiddel gebruik jij al, en in welke laag hoort het?" P3, CR (I). |
| Terugkeren | "Waar ga ik verder?" | /app "Waar wil je vandaag mee verder?", weekdoel, reeks, XP (O). | Gamification (XP, level "Bouwer") staat prominent; wat je hebt geleerd minder. | "Ga verder". | Positief. | /app/growth "Wat heb ik geleerd?" ook op het dashboard. P3. |

**Komt de beginner te vroeg bij API's, MCP, GEO of automatisering?** In de lessen niet: les 1 noemt agents en human-in-the-loop, met uitleg in gewone woorden (O). Op de marketingoppervlakken wel: "Uitgelicht" staat bij SEO + GEO (gevorderd) op home en /courses, de cursustitel "Bouwen met AI: Lovable, API's, MCP & moderne apps" staat in de eerste cursuslijst, het blogoverzicht zet de "SEO + GEO-benchmark" op plaats twee, en het demo-dashboard toont "AI-verwijzingen" en beveelt de bouwcursus aan (O). Dat is geen fout in de leerroute, wel een signaal dat de site "dit is voor gevorderden" uitstraalt naar wie net begint. P2.

### 3.3 Conclusie A

De beginner komt snel en zonder drempel in een goede eerste les. De les is inhoudelijk het sterkste deel van de journey. De journey verliest de beginner op drie momenten: (1) een instap via een artikel stuurt naar registreren in plaats van naar de les, (2) de les vraagt veel aandacht tegelijk en verklapt een voorspelling, (3) de afronding laat de belangrijkste knop buiten beeld. Score voor deze journey: **6,5 van 10** (I).

## 4. Journey B: professional of leidinggevende

### 4.1 Route zoals doorlopen

Er is geen pagina voor deze doelgroep. Ik heb de meest waarschijnlijke route gevolgd: zoekvraag over AI-beleid of AI-geletterdheid, naar `/blog/praktisch-ai-beleid-voor-kleine-bedrijven` en `/glossary/ai-geletterdheid` (die de AI-verordening noemen), via "Bekijk de cursus" naar `/courses/ai-operating-system` ("AI organiseren in je bedrijf", gevorderd), en daar de gratis les "Eerst het probleem, dan de tool". Daarnaast: /academy (leerroutes), /teams, onboarding (code).

### 4.2 Journey map B

| Fase | Doel en vragen | Wat de site biedt (bewijs) | Twijfels en drempels | Verwachte actie, logisch? | Emotie, waar motivatie wegvalt | Verbetering |
|---|---|---|---|---|---|---|
| Bewustwording | "Mijn organisatie praat over AI. Moeten wij iets met AI-geletterdheid?" | `/glossary/ai-geletterdheid` en het beleidsartikel noemen de AI-verordening en een wijziging van juli 2026 (O). De inhoudelijke juistheid daarvan valt onder onderzoeker factchecking. | Alles is gericht op "kleine bedrijven" en "ondernemers". | Klik "Bekijk de cursus" of "AI organiseren in je bedrijf". | Herkenning van het onderwerp, niet van zichzelf. | Zie §4.3. |
| Eerste kennismaking | "Is dit voor iemand die geen eigen bedrijf heeft?" | Home: "Voor ondernemers die met AI willen beginnen" (O). Copyrichtlijn: één doelgroep, ondernemers (C, `docs/human-ahead/copy-richtlijn.md`). | Expliciet niet aangesproken. | Weggaan of toch doorklikken. | Afstand: "dit is voor de eigenaar". | Strategische keuze: zie §4.3. |
| Begrijpen wat HA biedt | "Kan ik meepraten zonder te bouwen?" | /academy-routes: "Start hier", "Groei & marketing", "Automatiseren", "Klantcontact", "Zelf bouwen" (O). Geen route "AI begrijpen en beoordelen". | De route "Start hier" (cursus 1, 2, 9) past het best, maar heet zo niet. | Kiest "Start hier" of cursus 9. | Zoekend. | Een zesde route "AI beoordelen in je organisatie": cursus 1 (modules 1 tot en met 3), cursus 9 (governance, privacy, ROI), en uit cursus 2 de module "Betrouwbaarheid". P1, S. |
| Vertrouwen | "Is dit serieus genoeg voor mijn werkgever?" | Certificaten met verificatielink, "Dit toetst kennis, geen praktijkvaardigheid" (O, /app/achievements). /teams met voorstel en reactietijd (O). | Geen naam van auteurs; geen verwijzing naar een kader (bijvoorbeeld welke competenties de cursussen dekken). | Doorgaan of /teams bekijken. | Gematigd. | Op cursus 1 en 9 een blok "Wat je hiermee aantoont" met de competenties (zie F-matrix van de hoofdaudit). P2, CR. |
| Relevante cursus ontdekken | "Leveranciersvoorstel beoordelen, risico's, privacy" | Cursus 1 module 3 "Acht criteria om een model te kiezen" en "Gebruik hier geen AI voor"; cursus 9 "AI-governance", "Privacy en beveiliging", "ROI" (C, `src/content/courses/01-…ts`, `09-…ts`). | Cursus 9 is "Gevorderd" met voorkennis "Cursus 1 en minstens één praktijkcursus (2–8)". Voor B is cursus 9 juist de kern, en een praktijkcursus is geen voorwaarde om governance te begrijpen. | Begint alsnog bij cursus 1. | Lange weg naar wat hij zoekt. | Voorkennis cursus 9: "Cursus 1, of je kent het verschil tussen een taalmodel, een assistent en een agent." P2, CR (C). |
| Gratis les starten en leerervaring | "Hoe denk ik hierover na?" | Les "Eerst het probleem, dan de tool": drie licenties, vier problemen indelen, per probleem de route kiezen, eigen probleemkaart met feedback per veld, controlevraag met de directeur die "nóg een tool" wil (O). | Op 1280x800 overlappen labels en objecten: "Offerteaanvragen" (label) valt over "Offerteaanvragen overtypen" en de oefenkaart dekt het document af ([screenshot](img/cx-b-labels-overlappen.jpg)). | De oefeningen doen: logisch en sterk. | Hoogste waarde van alle drie de lessen: de situatie met de directeur is herkenbaar voor B. | Lay-out: oefenkop niet over objecten (zie §6). P2, SO. |
| Waarde ervaren | "Kan ik dit morgen in een overleg gebruiken?" | Probleemkaart (taak, wat misgaat, hoe vaak, impact, nog onbekend, eerste meting), te downloaden als `probleemkaart.md` (C, `PracticeDefine.tsx`), feedback "Kan concreter" bij "vaak" (O). | De probleemkaart is de enige oefening in het hele curriculum met eigen vrije tekst (C: één `kind: "define"` in `src/content/scenes`). | Downloaden. | Gevoel iets bruikbaars te hebben. | Meer van dit oefentype in cursus 1 en 9. P1, CR. |
| Account en abonnement | "Betaalt mijn werkgever? Kan ik factureren?" | /pricing: Lidmaatschap, "Leren met je hele team? Vraag een voorstel aan." (O) | Geen tekst voor een individuele medewerker die het via de werkgever wil laten betalen (factuur op bedrijfsnaam is in de registratie wel "Bedrijf (optioneel)"). | Twijfelt. | Drempel. | FAQ op /pricing: "Kan mijn werkgever het lidmaatschap betalen?" met het antwoord dat er een factuur op bedrijfsnaam komt (als dat klopt; te valideren). P2, CR (V). |
| Onboarding | "Waar begin ik?" | Vier vragen; personas: "Ik begin een bedrijf", "Ik werk voor mezelf", "Ik heb een bedrijf met personeel", "Ik doe de marketing", "Ik regel de bedrijfsvoering", "Ik bouw zelf software", "Iets anders" (C, `OnboardingForm.tsx:8-16`). | Geen keuze voor "Ik werk in een organisatie en wil AI kunnen beoordelen". B kiest "Iets anders". | Niet getest in de browser. | Voelt zich een uitzondering. | Persona toevoegen: "Ik werk in een organisatie en wil meepraten over AI", met cursus 1 en de nieuwe route als startpunt. P2, QW (C). |
| Cursus volgen, afronden, toepassen, terugkeren | idem A | idem A; in cursus 9 eindproject "AI-roadmap voor 90 dagen" met beleid, leerplan per rol en ROI (C). | Het eindproject veronderstelt beslisruimte over het hele bedrijf. | | | Variant van het eindproject "Advies aan je leidinggevende of directie". P2, CR (I). |

### 4.3 Is B onderbelicht?

Ja. De inhoud voor B is er (cursus 1 modules 1 tot en met 4, cursus 9, de artikelen over beleid en tools kiezen, het begrip AI-geletterdheid), maar er is geen ingang, geen route, geen onboarding-keuze en geen taal die B aanspreekt. Dat is een bewuste keuze in de copyrichtlijn ("Ondernemers die met AI willen beginnen"). Mijn advies (I, S): houd de ondernemer als hoofddoelgroep, maar maak B vindbaar zonder een derde propositie: één leerroute op /academy, één onboarding-keuze, één FAQ-regel op /pricing, en op cursus 1 en 9 in "Voor wie" een regel "Je werkt in een organisatie waar AI op tafel ligt en je wilt de juiste vragen stellen." Dit raakt de afspraak "één doelgroep" niet, want het is een route, geen doelgroeplijst. Te valideren met echte gebruikers (V).

### 4.4 Conclusie B

Wie toevallig in cursus 9 terechtkomt, krijgt de inhoudelijk sterkste gratis les van de drie. Maar B moet zichzelf de weg wijzen: de site zegt overal "ondernemers". Score voor deze journey: **5 van 10** (I).

## 5. Journey C: ondernemer of mkb-eigenaar

### 5.1 Route zoals doorlopen

Home "Kies je klusje: mailwerk, offertegedoe, zoekwerk, overtypen" (wisselt het voorbeeld in de hero), `/tools/keuzehulp` (vijf vragen: doel, grootte, techniek, gevoeligheid van gegevens, budget), `/stories` (drie verzonnen voorbeeldtrajecten), `/membership` (klantvragen als ingang: "Ik wil automatiseren, maar waar begin ik?"), daarna in de demo de eerste les van cursus 6 "Denk in workflows, niet in tools" met werkstuk, afgerond, en door naar de volgende les.

### 5.2 Journey map C

| Fase | Doel en vragen | Wat de site biedt (bewijs) | Twijfels en drempels | Verwachte actie, logisch? | Emotie, waar motivatie wegvalt | Verbetering |
|---|---|---|---|---|---|---|
| Bewustwording | "Ik ben elke dag uren kwijt aan mail en offertes." | Home: "Minder handwerk. Meer ondernemen.", voorbeeld klantmail cv-ketel met "AI schrijft een opzet, jij leest mee en verstuurt" (O). | Geen. Dit is precies de taal van C. | Doorlezen. | Herkenning. | Behouden. |
| Eerste kennismaking | "Kan het voor mijn klus?" | "Kies je klusje" met vier knoppen; elk wisselt de kop en het voorbeeld (O). | De knoppen wisselen alleen de hero; ze leiden niet naar een les of cursus voor dat klusje. | Klikt een klusje en verwacht een vervolg. Niet logisch dat er geen vervolg is. | Kort enthousiasme, dan "en nu?". | Onder het gekozen klusje een link "Zo pak je mailwerk aan: les 'Hoe werkt een AI-assistent?'" (passende gratis les per klusje). P1, QW (O). |
| Begrijpen wat HA biedt | "Wat lever ik op?" | Cursuskaarten met "Je bouwt: …" en uren; /membership met zes klantvragen en antwoorden; /stories met probleem, route, wat ze meten (O). | Uren (6 tot 13 per cursus) en "Gevorderd" bij zeven van de negen cursussen. | Klik op een cursus of de keuzehulp. | Concreet en geloofwaardig; de eerlijkheid ("verzonnen") helpt. | Op /stories per voorbeeld een knop naar de eerste les van de gevolgde route. P2, QW. |
| Vertrouwen | "Wat kost het, wat levert het op?" | /pricing zonder beloftes over besparing; kostencalculator bestaat (`/tools/kostencalculator`, niet bekeken) (O/C). | Geen echte klantverhalen (bewust). | Doorgaan. | Rustig vertrouwen. | Geen wijziging. |
| Relevante cursus ontdekken vanuit een bedrijfsprobleem | "Welke cursus voor mijn probleem?" | Keuzehulp geeft soorten tools plus de bijbehorende cursus (O). /academy-routes per doel ("Je doet elke week hetzelfde werk met de hand: Automatiseren") (O). | Drie ingangen (klusjes op home, keuzehulp, routes op /academy) die elk anders indelen. In de keuzehulp staat nog een gedachtestreepje ("geen merken — welke tool"). | Kiest een route. Logisch, maar hij moet zelf de ingang vinden. | Licht verdwaald tussen drie keuzemenu's. | Eén ingang "Begin bij je probleem" op home met dezelfde vijf probleemrichtingen als /academy, die elk naar een gratis les en een route leiden. P1, SO (I). |
| Gratis les starten en waarde ervaren | "Snap ik hoe ik dit aanpak?" | Les "Denk in workflows, niet in tools": één lead door zes blokken, werkstuk `workflow-contactformulier.md` groeit per stap (versie 1 t/m 7, nieuwe regels gemarkeerd), twee controlevragen met goede feedback (O). | Op laptop 1280x800 met de lessenboom open: de nieuwe regels van het werkstuk vallen onder de vouw van de kaart (versie 3 toont alleen blok 1 en 2), het inzicht dekt het model af, en de stapkop staat er twee keer ("Blok 3 · Logica: wat moet er beslist worden?" en "Blok 3: wat moet er beslist worden?") ([screenshot](img/cx-c-werkstuk-laptop.jpg)). | Leest werkstuk, mist het nieuwe deel. | Gevoel van voortgang, maar het belangrijkste (wat er nieuw is) moet hij zoeken. | Werkstuk bij openen naar de eerste nieuwe regel scrollen; ondertitel van de stap weglaten als die de titel herhaalt. P2, QW (O). |
| Eigen informatie gebruiken | "Kan ik mijn eigen proces invullen?" | In deze les niet: het werkstuk is een voorbeeld van een verzonnen bedrijf, alleen te lezen (C, `WorkCard.tsx` in HEAD 27ea256 heeft geen invoer, download of kopieerknop; het bestand wordt op dit moment in de werkmap aangepast). Alleen cursus 9 les 1 laat eigen tekst invullen (probleemkaart). | De belofte "met je eigen bedrijf als voorbeeld" (home, stap 2) komt in de les niet terug. | Wil kopiëren of aanpassen: kan niet. | Hier valt de motivatie van C het meest weg: hij kijkt naar het bedrijf van een ander. | Werkstuk "Maak er jouw versie van": dezelfde regels als invulbaar sjabloon, te downloaden als .md of .docx. P1, SO (C/O). |
| Werkstukken meenemen | "Gaat mijn werk mee naar de volgende les?" | Elke les heeft een eigen werkstuk met een ander voorbeeldbedrijf: Van Dijk, Studio Noord, Mira, Sam, een groothandel (C, `src/content/work/ai-automatiseren.ts`: 18 verschillende titels). Pas aan het eind: "Jouw eigen leadopvolging, blok voor blok". De afronding van cursus 9 les 1 belooft "Een eigen probleemkaart die je meeneemt naar de volgende les", maar de opslag `ha-probleemkaart-v1` wordt nergens anders gelezen (C, `src/content/scenes/ai-operating-system.ts:270`). | Wisselende voorbeeldbedrijven per les; de eigen kaart verdwijnt. | Verwacht dat les 2 zijn kaart toont: gebeurt niet. | Teleurstelling, belofte niet waargemaakt. | Ofwel de belofte aanpassen ("Download je kaart; in les 2 heb je hem nodig."), ofwel les 2 de opgeslagen kaart laten tonen. Op korte termijn de tekst, daarna de functie. P1, QW+T (C). |
| Account aanmaken en abonnement | "Is het de prijs waard?" | Na afronden in de demo: "Les afgerond +70 XP. Weekdoel gehaald. Nieuwe badge: Stevige basis, Founding Member. In de demo wordt dit na de sessie gewist. Begin gratis om je voortgang te bewaren." (O) | De badge "Founding Member" verschijnt na het afronden van een les, terwijl Founding Member niet meer in het aanbod is (copyrichtlijn). | Klik "Volgende les": werkt (naar `het-proces-uittekenen`) (O). | Positief, op de badge na. | De demo-persona geen Founding-status geven. P3, QW (O). |
| Cursus volgen, afronden | "Hoeveel nog?" | Lessenboom met "0/3", "Je voortgang 0/18", modulequiz, eindproject met implementatietaken (/app/execute, niet geopend) (O). | | Doorgaan. | | |
| Toepassen en waarde meten | "Werkt het in mijn bedrijf?" | /app/growth: "Wat heb ik gebouwd? 8 van 22 taken", "Wat is er veranderd? 96 metingen" (AI-zichtbaarheid) (O). | "Wat is er veranderd" meet alleen AI-zichtbaarheid, niet tijd of kwaliteit van het eigen proces dat de cursus belooft. | | | Bij elk eindproject een nulmeting en een tweede meting (de probleemkaart doet dit al: "Eerste meting"). P2, SO (I). |
| Terugkeren | idem A | | | | | |

**Kan de ondernemer vanuit een bedrijfsprobleem starten?** Ja, op drie plekken, maar die leiden niet naar dezelfde volgende stap en twee ervan (klusjes op home, keuzehulp) eindigen niet in een les. **Werkstukken meenemen?** Nee: werkstukken zijn per les, van verzonnen bedrijven, en niet te bewerken of te downloaden; de enige eigen invoer (probleemkaart) gaat niet mee naar de volgende les, terwijl de les dat wel belooft.

### 5.3 Conclusie C

C wordt het best bediend door de propositie en de taal, en de lessen zijn concreet en praktijkgericht. De journey breekt op het punt waar C zijn eigen bedrijf wil invullen: de lessen laten een ander bedrijf zien en bewaren wat hij zelf doet niet over lessen heen. Score voor deze journey: **6 van 10** (I).

## 6. Visual-first vanuit gebruikersperspectief

Norm uit de opdracht: de primaire uitleg moet te volgen zijn zonder heen en weer te kijken tussen podium, uitlegpaneel, voorbeeldkaart, tooltips en balk.

| Plek op het scherm (desktop) | Wat er staat | Wanneer de leerling er moet kijken |
|---|---|---|
| Stapkop, bovenaan midden | soort stap, titel, ondertitel | begin van elke stap |
| Model, links of midden | objecten die verschijnen, verbindingen, status-iconen | bij elk moment |
| Vertelkaart, rechtsboven (vaste plek) | moment "1 van 3", tekst, Nog eens, Verder met leesring | bij elk moment |
| Voorbeeldkaart of werkstuk, rechts onder de vertelkaart | voorspelling, oefening of bestand | soms tijdens, soms na de momenten |
| Inzicht, onderin midden | "Dit neem je mee", Volgende stap met leesring | einde van elke stap |
| Bedieningsbalk, onderin (verdwijnt in rust) | vorige, pauze, volgende, stappen, tempo, minder beweging, overzicht, legenda, zoom | als de leerling iets wil regelen |
| Zijpaneel, rechterrand | "Volledige uitleg", afronding | op verzoek, en bij de afronding |

Bevindingen:

- **Ruimtelijke nabijheid (spatial contiguity).** Op desktop staat de vertelkaart op een vaste plek rechtsboven, het object waar hij over gaat links (in stap 2 ruim 300 pixels verderop). Een genummerde markering op het object helpt, maar de blik moet steeds oversteken (O, [screenshot](img/cx-a-voorspelling-verklapt.jpg)). Op mobiel staat de vertelkaart onder het model en valt hij bij het begin van een stap onder de voorbeeldkaart, die vanaf y=487 de onderste 40 % van het scherm vult; het model en de uitleg zijn dan niet samen te zien (O, meting en [screenshot](img/cx-a-mobiel-vertelkaart-onder-sheet.jpg)). P1, SO.
- **Signaling en coherence.** Twee opdrachten tegelijk (stap 6) en een voorspelling naast de uitleg die het antwoord al geeft (stap 2) maken de aandacht diffuus (O). P1.
- **Segmenting en tempo.** De les loopt zonder invoer door: moment 1 naar 2 na ongeveer 16 seconden, stap 2 naar stap 3 na ongeveer 28 seconden (O, meting zonder muis of toetsenbord). Stilstaan kan door de kaart aan te wijzen of te focussen (O: met toetsenbordfocus op "Verder" bleef het moment 21 seconden staan), of met de pauzeknop in de balk, die in rust onzichtbaar is en in de publieke les onder de vouw staat. Voor een leerling die naar het model kijkt terwijl de klok loopt, betekent dit: wie kijkt, verliest de tekst; wie leest, mist de beweging. Voorstel: een zichtbare knop "Pauze" in de vertelkaart naast "Verder", en een instelling "Automatisch verder: aan/uit" die onthouden wordt. P1, SO.
- **Botsingen in het beeld.** Op 1280x800 in cursus 9: labels over objecten en de oefenkop over een object (O, [screenshot](img/cx-b-labels-overlappen.jpg)). In cursus 6 met de lessenboom open: het inzicht dekt het model gedeeltelijk af en het nieuwste deel van het werkstuk valt onder de vouw (O). P2.
- **Wat goed werkt.** Eén lead die door zes blokken gaat (cursus 6) en vier lagen die naast elkaar komen te staan (cursus 1) zijn echte visuele verklaringen, geen decoratie. De opening per les met "Wat je leert / Wat je zelf doet / Wat je meeneemt" is helder. Feedback op keuzes is inhoudelijk en vriendelijk ("Niet helemaal. Dan staat er een lead zonder contactgegevens tussen de echte leads …"). De samenvatting bouwt het hele model nog één keer op (O).

Tijdsinschatting (I, uit de klokformule in `CanvasStage.tsx:391-394`: 5 tot 16 seconden per moment, 6 tot 26 seconden per inzicht): les 1 heeft 17 momenten en 6 inzichten, wat bij het standaardtempo zonder voorspellingen en verdieping neerkomt op ongeveer 5 tot 7 minuten. Met de voorspellingen en de zes tools is "12 minuten" realistisch. "Klaar in een kwartier" op de homepage klopt dus.

## 7. Toprij bevindingen voor de roadmap (J)

| # | Bevinding | Bewijs | Prio | Soort |
|---|---|---|---|---|
| 1 | Bedieningsbalk in de publieke les onder de vouw (desktop, laptop) en onder de voorbeeldkaart (mobiel); les loopt intussen vanzelf | meting `fit.mjs`, O | P1 | SO |
| 2 | Afronding gratis les: knop "Bewaar je voortgang en ga verder" buiten beeld in het zijpaneel | [screenshot](img/cx-a-afronding-cta-onder-de-vouw.jpg), O | P1 | SO |
| 3 | Vertelkaart verklapt de voorspelling (les 1 stap 2, en waarschijnlijk vaker: patroon te controleren in alle lessen met "Voorspel eerst") | [screenshot](img/cx-a-voorspelling-verklapt.jpg), O | P1 | CR |
| 4 | Eigen probleemkaart belooft mee te gaan naar de volgende les, wordt nergens gelezen | `ai-operating-system.ts:270`, O (afrondingstekst) | P1 | QW + T |
| 5 | Werkstuk alleen lezen, van een verzonnen bedrijf, niet te downloaden | `WorkCard.tsx` (HEAD), O | P1 | SO |
| 6 | Artikel-CTA naar /register in plaats van de les, met het verboden woord "Explore" | `ArticleView.tsx:144-146`, O | P1 | QW |
| 7 | B heeft geen route, onboarding-keuze of "voor wie"-regel | /academy, `OnboardingForm.tsx:8-16`, O/C | P1 | S |
| 8 | "Kies je klusje" en keuzehulp eindigen niet in een les | home, /tools/keuzehulp, O | P1 | QW |
| 9 | Stap 6 les 1: vraag "Welke laag?" zonder onderwerp, oefening met zes tools blijft liggen | [screenshot](img/cx-a-stap6-twee-opdrachten.jpg), O | P1 | CR |
| 10 | "2 gratis lessen" (cursuspagina) tegenover "De eerste les van elke cursus" (pricing, register) | O | P2 | QW |
| 11 | "Uitgelicht" bij de gevorderde GEO-cursus; demo-dashboard beveelt API/MCP aan | O | P2 | QW |
| 12 | Overlappende labels en oefenkop op 1280x800 | [screenshot](img/cx-b-labels-overlappen.jpg), O | P2 | SO |
| 13 | Demo op mobiel: de demobalk neemt 190 pixels, "Ga verder" staat onder de vouw | [screenshot](img/cx-demo-mobiel-dashboard.jpg), O | P2 | QW |
| 14 | Badge "Founding Member" bij lesafronding in de demo | O | P3 | QW |

## 8. Scores (voorstel)

| Onderdeel | Score | Onderbouwing |
|---|---|---|
| 7 Customer experience | 6,5 | Heldere eerste stap en eerlijke toon; journeys breken bij de afronding van de gratis les, bij eigen invoer (C) en door het ontbreken van een ingang voor B. |
| 8 Visuele en interactieve UX | 6 | Sterke visuele verklaringen en goede feedback, maar te veel aandachtsplekken, een klok die doorloopt met een verborgen balk, en op mobiel en 1280x800 botsende of verborgen elementen. |

Per journey: A 6,5, B 5, C 6 (zie conclusies hierboven).
