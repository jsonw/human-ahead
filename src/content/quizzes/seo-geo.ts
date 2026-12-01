import type { LessonQuiz } from "./types";

/** Afrondingsquizzen voor scenes/seo-geo.ts. Per scène-id drie vragen; minstens twee goed om de les af te ronden. */
export const quizzes: Record<string, LessonQuiz> = {
  "drie-soorten-ai-zoeken": {
    questions: [
      {
        id: "q1",
        prompt: "Een AI-assistent geeft een antwoord zonder bronnen erbij. Wat zegt dat over je website?",
        options: [{ id: "a", label: "Veel, want je pagina staat blijkbaar niet in de webindex" }, { id: "b", label: "Weinig, want het antwoord kwam waarschijnlijk uit het geheugen" }, { id: "c", label: "Veel, want je website is niet goed genoeg om genoemd te worden" }],
        answer: "b",
        why: "Zonder bronnen kwam het antwoord meestal uit wat het model ooit las. Dat zegt weinig over je site, zoals de les liet zien bij de route 'weten'.",
      },
      {
        id: "q2",
        prompt: "Een bureau biedt je een aparte aanpak voor ChatGPT, een voor Perplexity en een voor Google. Wat doe je?",
        options: [{ id: "a", label: "Je neemt het pakket, want elk systeem kiest zijn bronnen anders" }, { id: "b", label: "Je richt je alleen op ChatGPT, want daar stellen klanten hun vragen" }, { id: "c", label: "Je werkt aan een pagina die crawlbaar, duidelijk en consistent is" }],
        answer: "c",
        why: "De drie soorten AI-zoeken verschillen, maar vragen hetzelfde van je pagina. Daarmee help je ze alle drie tegelijk.",
      },
      {
        id: "q3",
        prompt: "Waarom heeft een klein installatiebedrijf de meeste kans als het systeem eerst gaat zoeken?",
        options: [{ id: "a", label: "Omdat het systeem dan kiest op wat bij de vraag past" }, { id: "b", label: "Omdat het systeem dan bekende merken bewust overslaat" }, { id: "c", label: "Omdat nieuwe bedrijven dan voorrang krijgen in de index" }],
        answer: "a",
        why: "Bij ophalen telt niet naamsbekendheid, maar of de pagina bij deze ene vraag past. Een pagina over warmtepompen in Amersfoort past beter dan een algemene landelijke pagina.",
      },
    ],
  },
  "crawlen-lezen-indexeren": {
    questions: [
      {
        id: "q1",
        prompt: "Je nieuwe dienstpagina staat in de sitemap, maar de tekst verschijnt pas als JavaScript de pagina opbouwt. Wat is het risico?",
        options: [{ id: "a", label: "Een crawler vindt de pagina niet, want de sitemap is niet genoeg" }, { id: "b", label: "Een crawler vindt de pagina wel, maar leest mogelijk een lege pagina" }, { id: "c", label: "Een crawler leest de pagina wel, maar zet hem lager in de resultaten" }],
        answer: "b",
        why: "De sitemap helpt bij vinden, niet bij lezen. Een crawler die geen JavaScript uitvoert, ziet alleen de HTML van de server, en daar stond de tekst niet in.",
      },
      {
        id: "q2",
        prompt: "Wat doet een noindex-regel op een pagina?",
        options: [{ id: "a", label: "Hij zet de pagina lager, zodat andere pagina's voorgaan" }, { id: "b", label: "Hij vertelt de crawler dat de pagina bestaat en opgehaald mag worden" }, { id: "c", label: "Hij houdt de pagina uit de index, zodat ze geen bron kan worden" }],
        answer: "c",
        why: "De vier instrumenten regelen vinden, ophalen en opslaan, en geen ervan zet je hoger. Een vergeten noindex kan een belangrijke pagina wel uit de index houden.",
      },
      {
        id: "q3",
        prompt: "Een nieuwe pagina wordt nauwelijks gevonden. Wat is volgens de les een van de goedkoopste verbeteringen?",
        options: [{ id: "a", label: "Een link vanaf een veelbezochte pagina, met tekst die zegt waar hij over gaat" }, { id: "b", label: "Een tweede vermelding van de pagina in de sitemap, zodat de crawler hem ziet" }, { id: "c", label: "Een canonical op de pagina, zodat hij hoger in de index terechtkomt" }],
        answer: "a",
        why: "Een beschrijvende interne link vanaf een pagina die al gevonden wordt, brengt de crawler naar de volgende. Je past daarvoor alleen tekst aan op pagina's die je al hebt.",
      },
    ],
  },
  "entiteit-vijf-plekken": {
    questions: [
      {
        id: "q1",
        prompt: "Je bedrijf heeft een nieuwe naam. Op je website staat die al, op LinkedIn en in een branchegids nog niet. Wat doe je?",
        options: [{ id: "a", label: "Je wacht tot de andere plekken vanzelf worden bijgewerkt" }, { id: "b", label: "Je zet op je website ook de oude naam, zodat beide gevonden worden" }, { id: "c", label: "Je werkt LinkedIn, de branchegids en de andere plekken in één keer bij" }],
        answer: "c",
        why: "Een afwijking ontstaat bijna altijd na een verandering. De les liet zien dat je dan alle vijf plekken in één keer bijwerkt, zodat het systeem één bedrijf ziet.",
      },
      {
        id: "q2",
        prompt: "Waarom kan één afwijkende naam op LinkedIn een probleem zijn voor een zoeksysteem?",
        options: [{ id: "a", label: "Het kan denken dat het om twee bedrijven gaat en je minder zeker noemen" }, { id: "b", label: "Het telt alleen LinkedIn mee en negeert daarna je eigen website" }, { id: "c", label: "Het straft verschillen af door je pagina's uit de index te halen" }],
        answer: "a",
        why: "Het systeem legt de bronnen naast elkaar. Bij een andere naam ziet het misschien twee bedrijven, en twijfel maakt je een minder veilige bron.",
      },
      {
        id: "q3",
        prompt: "Je laat AI helpen met je bedrijfsteksten op verschillende plekken. Wat laat je het niet doen?",
        options: [{ id: "a", label: "De dienstenlijsten van drie plekken naast elkaar leggen" }, { id: "b", label: "Bepalen wat je bedrijf is, met je naam, je zin en je diensten" }, { id: "c", label: "De verschillen tussen je profielen voor je op een rij zetten" }],
        answer: "b",
        why: "De vaste kern komt van jou. AI mag ordenen en vergelijken, maar een model dat je kern herschrijft, maakt per kanaal een variant.",
      },
    ],
  },
  "direct-antwoordblok": {
    questions: [
      {
        id: "q1",
        prompt: "Je dienstpagina begint met drie alinea's over duurzaamheid en over je bedrijf. Wat verander je eerst?",
        options: [{ id: "a", label: "Je haalt de inleiding weg, zodat de pagina korter wordt" }, { id: "b", label: "Je zet twee tot vier zinnen met het antwoord direct onder de kop" }, { id: "c", label: "Je herhaalt de vraag een paar keer, zodat systemen hem herkennen" }],
        answer: "b",
        why: "Alle drie de lezers hebben het meest aan wat bovenaan staat. De inleiding hoeft niet weg, ze schuift naar beneden achter het antwoordblok.",
      },
      {
        id: "q2",
        prompt: "Waarom is 'het hangt ervan af' geen goed begin van een antwoordblok?",
        options: [{ id: "a", label: "Omdat het te stellig is voor een lezer die nog twijfelt" }, { id: "b", label: "Omdat het te lang is om als uitgelicht fragment te tonen" }, { id: "c", label: "Omdat het niets beantwoordt, terwijl je een oordeel nodig hebt" }],
        answer: "c",
        why: "Een antwoordblok geeft een oordeel met de belangrijkste voorwaarde. 'Ja, altijd' is te stellig, en 'het hangt ervan af' beantwoordt niets.",
      },
      {
        id: "q3",
        prompt: "AI maakt je antwoordblok korter en voegt toe dat je binnen een week installeert. Dat had jij niet gezegd. Wat doe je?",
        options: [{ id: "a", label: "Je haalt die belofte eruit, want de inhoud moet van jou komen" }, { id: "b", label: "Je laat het staan, want een extra belofte maakt het blok sterker" }, { id: "c", label: "Je laat het hele blok opnieuw door AI herschrijven tot het past" }],
        answer: "a",
        why: "Korter maken is wat AI goed doet. De grens ligt bij inhoud die jij niet hebt gezegd, zoals een levertijd die niet in je kernpunten stond.",
      },
    ],
    practice: {
      prompt: "Op de pagina van De Vries Duurzaam staat het antwoord op 'Kan een warmtepomp in mijn oude huis?' pas in de zesde alinea. Schrijf het antwoordblok dat direct onder de hoofdkop komt, voor een huis uit 1970.",
      placeholder: "Begin met je oordeel: Ja, ... / Nee, ... / Meestal ...",
      criteria: [
        "Je begint met een oordeel: ja, nee of meestal.",
        "Je noemt de belangrijkste voorwaarde, zodat het oordeel niet te stellig is.",
        "Je zegt wat de lezer hieronder nog vindt.",
        "Je blijft binnen twee tot vier zinnen, zonder inleiding over duurzaamheid of over het bedrijf.",
        "Je voegt niets toe wat niet in je kernpunten staat, zoals een levertijd.",
      ],
      example: "Ja, een warmtepomp kan in een huis uit 1970. Voorwaarde: dak, vloer en spouwmuur zijn eerst geïsoleerd. Hieronder lees je hoe je dat controleert, wat het kost en hoe lang het duurt.",
    },
  },
  "gestructureerde-data": {
    questions: [
      {
        id: "q1",
        prompt: "Wat doet gestructureerde data voor je pagina?",
        options: [{ id: "a", label: "Ze zet je pagina hoger in de zoekresultaten" }, { id: "b", label: "Ze zorgt dat de zoekmachine altijd sterren toont" }, { id: "c", label: "Ze vertelt machines precies wat er op je pagina staat" }],
        answer: "c",
        why: "Gestructureerde data is een vaste beschrijving die machines lezen zonder te raden. Of er een rich result komt, beslist de zoekmachine, en hoger zetten doet het niet.",
      },
      {
        id: "q2",
        prompt: "Je plugin zet 4,8 sterren in de markup van elke pagina, maar op de pagina's zelf staan geen reviews. Wat doe je?",
        options: [{ id: "a", label: "Je zet die markup uit, want hij beschrijft iets wat er niet staat" }, { id: "b", label: "Je laat hem staan, want sterren maken je resultaat aantrekkelijker" }, { id: "c", label: "Je laat hem staan, want de validator keurt de vorm gewoon goed" }],
        answer: "a",
        why: "Markeer alleen wat zichtbaar en waar is. Onware markup levert niets op en kan je rich results kosten.",
      },
      {
        id: "q3",
        prompt: "De Rich Results Test geeft geen fouten op je pagina. Wat weet je dan?",
        options: [{ id: "a", label: "Dat je markup klopt en dat je een rich result krijgt" }, { id: "b", label: "Dat de vorm klopt, maar niet of de inhoud waar is" }, { id: "c", label: "Dat de inhoud waar is, want de test leest je pagina mee" }],
        answer: "b",
        why: "De tests kijken of de vorm klopt. Of het ook waar is, controleer je zelf, en een rich result blijft een verzoek, geen garantie.",
      },
    ],
  },
  "ai-verkeer-vier-routes": {
    questions: [
      {
        id: "q1",
        prompt: "Iemand leest je naam in een AI-antwoord en zoekt je een week later op in Google. Hoe zie je dat bezoek in je statistieken?",
        options: [{ id: "a", label: "Als AI-verkeer, want het begon bij een AI-antwoord" }, { id: "b", label: "Als organisch verkeer, want het kwam via de zoekmachine" }, { id: "c", label: "Als verwijzing, want de assistent wordt als bron getoond" }],
        answer: "b",
        why: "Wie je naam onthoudt en later googelt, telt als organisch. Analytics weet niet wat er vóór het bezoek gebeurde.",
      },
      {
        id: "q2",
        prompt: "Je rapport toont dat 2% van je bezoek uit AI-assistenten komt. Hoe vertel je dat aan je compagnon?",
        options: [{ id: "a", label: "Als precies 2%, omdat analytics alle AI-bezoeken herkent" }, { id: "b", label: "Als ongeveer 2%, omdat analytics sommige bezoeken dubbel telt" }, { id: "c", label: "Als minstens 2%, omdat een deel van de routes niet zichtbaar is" }],
        answer: "c",
        why: "Drie van de vier routes komen binnen onder een ander kanaal. Het getal is een ondergrens, en dat zeg je er eerlijk bij.",
      },
      {
        id: "q3",
        prompt: "Waarom leg je vooraf vast welke domeinen en vanaf welke datum je AI-verkeer telt?",
        options: [{ id: "a", label: "Zodat je volgend kwartaal op dezelfde manier meet en eerlijk vergelijkt" }, { id: "b", label: "Zodat analytics de andere drie routes ook als AI-verkeer herkent" }, { id: "c", label: "Zodat het getal in je rapport hoger uitvalt dan het nu doet" }],
        answer: "a",
        why: "Met een vaste meetdefinitie, en de datum erbij als je iets toevoegt, kun je elk kwartaal op dezelfde manier meten en eerlijk vergelijken.",
      },
    ],
  },
  "vermelding-citatie-zichtbaarheid": {
    questions: [
      {
        id: "q1",
        prompt: "Een AI-antwoord noemt je bedrijfsnaam, maar zonder link of bron. Wat is dat?",
        options: [{ id: "a", label: "Een citatie, omdat je pagina daarvoor is opgehaald" }, { id: "b", label: "Een vermelding, die ook uit het geheugen kan komen" }, { id: "c", label: "Verkeer, omdat de lezer je naam nu kent" }],
        answer: "b",
        why: "Een vermelding is je naam in het antwoord, en die kan uit het geheugen van het model komen. Bij een citatie wordt je pagina als bron aangewezen.",
      },
      {
        id: "q2",
        prompt: "Je wilt je zichtbaarheid volgend kwartaal vergelijken met nu. Wat doe je?",
        options: [{ id: "a", label: "Je past de vragen aan op wat klanten nu het meest vragen" }, { id: "b", label: "Je telt je zichtbaarheid en je verkeer bij elkaar op" }, { id: "c", label: "Je stelt dezelfde vaste vragen opnieuw en telt het aandeel" }],
        answer: "c",
        why: "Zichtbaarheid is een aandeel over je prompt set. Verander je de vragen tussendoor, dan vergelijk je twee verschillende metingen.",
      },
      {
        id: "q3",
        prompt: "Je zichtbaarheid stijgt, maar je verkeer blijft gelijk. Wat concludeer je?",
        options: [{ id: "a", label: "Dat kan, want ze meten verschillende momenten en bewegen los" }, { id: "b", label: "Dat kan niet, dus er zit een fout in een van je metingen" }, { id: "c", label: "Dat betekent dat je zichtbaarheid niet echt is gestegen" }],
        answer: "a",
        why: "Zichtbaarheid meet het antwoord en verkeer meet je site. Ze kunnen los van elkaar stijgen of dalen, daarom rapporteer je twee getallen.",
      },
    ],
  },
  "kanalen-ai-ready": {
    questions: [
      {
        id: "q1",
        prompt: "In een oude bedrijvengids staat nog je vorige adres, en je hebt geen tijd om hem bij te houden. Wat doe je?",
        options: [{ id: "a", label: "Je laat hem staan, want elke vermelding helpt je" }, { id: "b", label: "Je schoont hem op of laat hem verwijderen" }, { id: "c", label: "Je zet er het nieuwe adres naast het oude bij" }],
        answer: "b",
        why: "Een verouderd kanaal doet vaak meer schade dan een kanaal dat er niet is. Een tegenstrijdige vermelding maakt het beeld van je bedrijf vager.",
      },
      {
        id: "q2",
        prompt: "Je hebt vandaag je diensten op je website aangepast. Welk deel van wat een AI-systeem over je weet, kan daardoor veranderen?",
        options: [{ id: "a", label: "Wat het ooit leerde, zodra het je site opnieuw leest" }, { id: "b", label: "Allebei, want het model leert van elke nieuwe pagina" }, { id: "c", label: "Wat het live opzoekt, al bepaal je niet hoe snel" }],
        answer: "c",
        why: "Wat ooit geleerd is, zit vast tot er een nieuwe versie van het model komt. Wat live wordt opgezocht, kun je wel aanpassen.",
      },
      {
        id: "q3",
        prompt: "Waarom maakt één afwijkende bron het AI-antwoord over je bedrijf vager?",
        options: [{ id: "a", label: "Omdat het systeem niet weet welke bron gelijk heeft" }, { id: "b", label: "Omdat het systeem alleen de nieuwste bron gelooft" }, { id: "c", label: "Omdat het systeem de afwijking als een straf telt" }],
        answer: "a",
        why: "In de les spraken de directory en de website elkaar tegen. Het systeem wist niet wie gelijk had en gaf een vaag antwoord.",
      },
    ],
  },
  "bronwaardig-vier-eigenschappen": {
    questions: [
      {
        id: "q1",
        prompt: "AI schreef uit algemene kennis een nette pagina over warmtepompen. Wat voeg je toe voordat je hem publiceert?",
        options: [{ id: "a", label: "Meer uitleg over hoe een warmtepomp in het algemeen werkt" }, { id: "b", label: "Een samenvatting van wat andere sites over het onderwerp zeggen" }, { id: "c", label: "Cijfers en ervaringen uit je eigen projecten, met je naam erbij" }],
        answer: "c",
        why: "Bewijs en originele bijdrage komen uit jouw praktijk, niet uit een model. Zonder die laag is je pagina een van de honderden.",
      },
      {
        id: "q2",
        prompt: "Welke zin maakt een pagina het meest bronwaardig?",
        options: [{ id: "a", label: "Een zin met een eigen cijfer, die zegt om welke woningen het gaat" }, { id: "b", label: "Een zin die belooft dat een warmtepomp meestal rendabel is" }, { id: "c", label: "Een zin die uitlegt wat een warmtepomp is, zoals op veel sites" }],
        answer: "a",
        why: "Een eigen cijfer met omvang en type woning kun je navragen. 'Meestal rendabel' kan iedereen opschrijven, en in het voorbeeld nam de answer engine juist de zin met het eigen cijfer over.",
      },
      {
        id: "q3",
        prompt: "Waarom weegt de originele bijdrage in deze les het zwaarst?",
        options: [{ id: "a", label: "Omdat Google het in zijn richtlijnen een rankingfactor noemt" }, { id: "b", label: "Omdat een concurrent je opbouw kan nadoen, maar niet je projecten" }, { id: "c", label: "Omdat een answer engine alleen nieuwe pagina's als bron kiest" }],
        answer: "b",
        why: "Een zin uit je eigen praktijk kan niemand anders schrijven. Samenvatten wat anderen al schreven, vindt een answer engine ook ergens anders.",
      },
    ],
  },
  "waarom-concurrent-wel": {
    questions: [
      {
        id: "q1",
        prompt: "Een collega zegt dat Warmte Oost wordt genoemd omdat ze groter zijn. Wat doe je met die uitleg?",
        options: [{ id: "a", label: "Je neemt hem over, want grote bedrijven worden vaker genoemd" }, { id: "b", label: "Je vervangt hem door wat je per factor bij hen en bij jezelf ziet" }, { id: "c", label: "Je probeert uit te zoeken hoe het systeem van binnen bedrijven kiest" }],
        answer: "b",
        why: "'Ze zijn groter' is geen factor, want daar kun je niets mee repareren. Waarnemingen per factor, bij de ander en bij jezelf, kun je wel gebruiken.",
      },
      {
        id: "q2",
        prompt: "Jij gebruikt drie varianten van je bedrijfsnaam, Warmte Oost overal één. Bij welke factor hoort dat verschil?",
        options: [{ id: "a", label: "Bij autoriteit, omdat anderen je dan minder vaak noemen" }, { id: "b", label: "Bij structuur, omdat je pagina's dan anders zijn opgebouwd" }, { id: "c", label: "Bij je entiteit, omdat het systeem je dan minder zeker herkent" }],
        answer: "c",
        why: "Naamvarianten zijn een entiteitsprobleem. Autoriteit gaat over wie naar je linkt en je noemt.",
      },
      {
        id: "q3",
        prompt: "Wat zegt je lijst met waarnemingen over Warmte Oost?",
        options: [{ id: "a", label: "Niet waarom zij genoemd worden, wel wat jij ook kunt doen" }, { id: "b", label: "Precies welke factor bij het systeem de doorslag gaf" }, { id: "c", label: "Dat jouw site op elke factor zwakker scoort dan de hunne" }],
        answer: "a",
        why: "Je kunt niet in het systeem kijken. Waarnemingen zijn geen bewijs van de doorslag, maar wel dingen die je zelf kunt verbeteren.",
      },
    ],
  },
  "geo-audit-zeven-dimensies": {
    questions: [
      {
        id: "q1",
        prompt: "De automatische check geeft een groen vinkje bij je eerste alinea. Wat weet je dan?",
        options: [{ id: "a", label: "Dat de alinea de vraag van je klant beantwoordt" }, { id: "b", label: "Dat de lengte klopt, maar niet of de vraag beantwoord is" }, { id: "c", label: "Dat zoekmachines de alinea als antwoord gaan gebruiken" }],
        answer: "b",
        why: "Een machine telt tekens zonder te begrijpen wat er staat. Of de alinea de vraag beantwoordt, beoordeel je zelf.",
      },
      {
        id: "q2",
        prompt: "Je audit toont een hoge score voor structuur en een lage voor bewijs. Waar begin je?",
        options: [{ id: "a", label: "Bij bewijs, met eigen cijfers en projecten" }, { id: "b", label: "Bij structuur, tot die dimensie op 100 staat" }, { id: "c", label: "Bij allebei tegelijk, zodat het totaal stijgt" }],
        answer: "a",
        why: "De laagste dimensie is de grootste kans. De audit is een meetlat om te kiezen, geen wedstrijd per dimensie.",
      },
      {
        id: "q3",
        prompt: "Je wilt na deze les al je pagina's tegelijk auditen. Wat raadt de les aan?",
        options: [{ id: "a", label: "Alles in één keer doen, zodat je een volledig beeld hebt" }, { id: "b", label: "Alleen de pagina's met de laagste totaalscore doen" }, { id: "c", label: "Beginnen met je homepage, je belangrijkste dienst en je best gelezen artikel" }],
        answer: "c",
        why: "Wie alles tegelijk wil auditen, komt niet aan verbeteren toe. Begin met drie pagina's en werk per pagina de laagste dimensie weg.",
      },
    ],
  },
};
