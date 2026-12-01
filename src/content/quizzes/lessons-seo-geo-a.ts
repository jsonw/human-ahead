import type { LessonQuiz } from "./types";

/** Afrondingsquizzen voor scenes/lessons/seo-geo-a.ts. Per scène-id drie vragen; minstens twee goed om de les af te ronden. */
export const quizzes: Record<string, LessonQuiz> = {
  "wat-is-geo-en-wat-verandert-er-werkelijk": {
    questions: [
      {
        id: "q1",
        prompt: "Je belangrijkste dienstpagina staat per ongeluk op noindex. Wat betekent dat voor AI-antwoorden?",
        options: [{ id: "a", label: "Niets, want een AI-zoekfunctie leest je hele website rechtstreeks" }, { id: "b", label: "De pagina komt niet in de index, dus hij kan ook geen bron worden" }, { id: "c", label: "Alleen de gewone zoekresultaten missen hem, de AI-antwoorden niet" }],
        answer: "b",
        why: "Een AI-zoekfunctie haalt passages uit een zoekindex. De les liet zien dat een pagina met noindex of achter een inlog daar niet in komt, en dan valt hij stil af.",
      },
      {
        id: "q2",
        prompt: "Welke zin op een installateurssite is het bruikbaarst als passage voor een AI-antwoord?",
        options: [{ id: "a", label: "Zoals hierboven gezegd, zijn wij daar al jaren de specialist in." }, { id: "b", label: "Wij leveren al jaren uitstekende service in de hele regio." }, { id: "c", label: "In woningen van 1975 tot 1990 is een hybride warmtepomp vaak een goede eerste stap." }],
        answer: "c",
        why: "Die zin beantwoordt de vraag van de klant en klopt ook los gelezen. In de les kwam juist zo'n zin van website B in het antwoord terecht, en niet de vage claims van website A.",
      },
      {
        id: "q3",
        prompt: "Een collega wil alleen nog naar websitebezoek kijken om te zien of jullie werk aan AI-zoeken iets oplevert. Wat zeg je?",
        options: [{ id: "a", label: "Meet ook zichtbaarheid, vermeldingen en aanvragen, want niet elke klant klikt door" }, { id: "b", label: "Prima, want bezoek is de enige uitkomst die echt telt voor het bedrijf" }, { id: "c", label: "Meten heeft geen zin, want AI-antwoorden zijn toch niet te voorspellen" }],
        answer: "a",
        why: "De les liet zien dat zichtbaar zijn, genoemd worden, bezoek en een aanvraag verschillende uitkomsten zijn. Een klant kan je naam lezen zonder door te klikken, dus je meet ze apart.",
      },
    ],
  },
  "zero-click-en-citatiegedrag": {
    questions: [
      {
        id: "q1",
        prompt: "Je analytics toont deze maand twaalf bezoeken met chatgpt.com als verwijzer. Wat zegt dat getal?",
        options: [{ id: "a", label: "Het is het volledige effect van AI op je bedrijf" }, { id: "b", label: "Het is een ondergrens, want wie niet doorklikt telt niet mee" }, { id: "c", label: "Het zegt niets, want AI-verkeer is helemaal niet te meten" }],
        answer: "b",
        why: "AI-verkeer is echt en meetbaar, maar het mist alles wat zonder klik gebeurt of als direct bezoek binnenkomt. De les noemde het daarom altijd een ondergrens.",
      },
      {
        id: "q2",
        prompt: "Een AI-antwoord noemt je bedrijfsnaam, maar zonder link of bronverwijzing naar je site. Wat is dat?",
        options: [{ id: "a", label: "Een vermelding, een zwakker signaal dan een citatie" }, { id: "b", label: "Een citatie, het sterkste signaal dat je inhoud is gebruikt" }, { id: "c", label: "Niets, want zonder link telt het helemaal niet mee" }],
        answer: "a",
        why: "Een vermelding is je naam in het antwoord, een citatie is een expliciete verwijzing naar je pagina als bron. De les liet zien dat een naam zonder bron minder zegt, maar wel iets.",
      },
      {
        id: "q3",
        prompt: "Een nieuwe klant belt en zegt dat hij je naam in ChatGPT las. In je analytics zie je geen enkel AI-bezoek. Wat doe je?",
        options: [{ id: "a", label: "Je gaat ervan uit dat de klant zich vergist" }, { id: "b", label: "Je laat het weg, want het staat niet in je rapport" }, { id: "c", label: "Je noteert hoe hij je vond, naast de cijfers uit analytics" }],
        answer: "c",
        why: "Bij Van Dijk noemden zes bellers ChatGPT, terwijl geen van hen als AI-verwijzing in analytics stond. Vragen hoe klanten je vonden, zegt nu meer dan het verwijzingsrapport.",
      },
    ],
  },
  "zoekintentie-en-informatiearchitectuur": {
    questions: [
      {
        id: "q1",
        prompt: "Iemand zoekt op wat een warmtepomp kost. Welke pagina past het best bij die vraag?",
        options: [{ id: "a", label: "Een uitleg over hoe een warmtepomp werkt" }, { id: "b", label: "Een prijsindicatie, met wat het bedrag bepaalt" }, { id: "c", label: "De pagina Over ons met de bedrijfsgeschiedenis" }],
        answer: "b",
        why: "De les liet zien dat achter één woord vier doelen zitten. Wie naar de kosten vraagt, wil een prijsindicatie en weten wat het bedrag bepaalt, geen algemene uitleg.",
      },
      {
        id: "q2",
        prompt: "Je hebt een blogartikel en een dienstpagina die allebei uitleggen wat een warmtepomp kost. Wat doe je?",
        options: [{ id: "a", label: "Je voegt ze samen tot één pagina over die vraag" }, { id: "b", label: "Je laat ze allebei staan, want dat geeft dubbele kans" }, { id: "c", label: "Je schrijft er een derde pagina bij die ze samenvat" }],
        answer: "a",
        why: "Twee pagina's met dezelfde vraag verdelen hun signalen, en vaak doet dan geen van beide het goed. De regel uit de les is één onderwerp per pagina, één pagina per onderwerp.",
      },
      {
        id: "q3",
        prompt: "Een klant vraagt een AI-zoekdienst wie er in Amersfoort een warmtepomp installeert. Welk soort pagina komt dan het eerst in beeld?",
        options: [{ id: "a", label: "Een algemene uitleg over hoe warmtepompen werken" }, { id: "b", label: "Een pagina Diensten die alles kort noemt" }, { id: "c", label: "De dienstpagina van een aanbieder met werkgebied" }],
        answer: "c",
        why: "Ook een AI-zoekdienst zoekt bronnen die bij het doel van de vraag passen. In de les kwamen bij een vraag naar een aanbieder de dienstpagina's van bedrijven in beeld.",
      },
    ],
  },
  "autoriteit-en-prestaties": {
    questions: [
      {
        id: "q1",
        prompt: "Een bureau biedt je honderd links aan uit een directory, voor een vast bedrag. Wat doe je?",
        options: [{ id: "a", label: "Je koopt ze, want meer links betekent meer vertrouwen" }, { id: "b", label: "Je neemt er de helft, zodat het minder opvalt" }, { id: "c", label: "Je doet het niet, want gekochte links gelden als linkspam" }],
        answer: "c",
        why: "Google noemt gekochte links linkspam, en een site die dat beleid overtreedt kan lager of niet meer in de resultaten staan. De les liet zien dat één link van een bekende organisatie meer zegt.",
      },
      {
        id: "q2",
        prompt: "Wat weten we zeker over autoriteit bij AI-zoeken?",
        options: [{ id: "a", label: "Dat AI Overviews bouwen op de Google-index en zijn kwaliteitssignalen" }, { id: "b", label: "Dat ChatGPT vermeldingen zonder link apart laat meewegen" }, { id: "c", label: "Dat elke AI-zoekdienst dezelfde signalen weegt als Google" }],
        answer: "a",
        why: "Alleen voor AI Overviews is het bekend. De les noemde het voor andere diensten plausibel, en vermeldingen zonder link bij AI-assistenten een hypothese.",
      },
      {
        id: "q3",
        prompt: "Je kostenpagina haalt groen op alle drie de Core Web Vitals, maar beantwoordt de klantvraag maar half. Waar steek je je tijd in?",
        options: [{ id: "a", label: "In nog sneller laden, want snelheid is een rankingfactor" }, { id: "b", label: "In de inhoud, want het relevantste antwoord gaat voor" }, { id: "c", label: "In een nieuwe server, zodat Google vaker langskomt" }],
        answer: "b",
        why: "Core Web Vitals zijn een drempel om te halen, geen wedstrijd. Google zegt zelf dat de meest relevante inhoud voorgaat, ook als een pagina minder soepel werkt.",
      },
    ],
  },
  "bronkwaliteit-bewijs-en-originele-data": {
    questions: [
      {
        id: "q1",
        prompt: "Je schrijft een artikel dat vijf bekende artikelen over warmtepompen netjes samenvat. Wat voegt het toe voor een AI-zoekdienst?",
        options: [{ id: "a", label: "Weinig, want de dienst kan die vijf artikelen zelf lezen" }, { id: "b", label: "Veel, omdat het alles overzichtelijk op één plek zet" }, { id: "c", label: "Veel, zolang jouw zinnen mooier zijn geschreven" }],
        answer: "a",
        why: "Een samenvatting zonder eigen bijdrage maakt je een tussenstap. De les liet zien dat een pagina opvalt door informatie die nergens anders staat, niet door mooiere zinnen.",
      },
      {
        id: "q2",
        prompt: "Van je laatste 40 projecten waren er 38 geschikt voor een hybride warmtepomp. Hoe zet je dat op je pagina?",
        options: [{ id: "a", label: "In 95% van de gevallen is een hybride warmtepomp geschikt" }, { id: "b", label: "Onderzoek toont aan dat bijna elke woning geschikt is" }, { id: "c", label: "38 van onze laatste 40 projecten, met periode en woningtype erbij" }],
        answer: "c",
        why: "Bij een eigen cijfer horen omvang, periode, context en wat het niet zegt. De les liet zien dat een telling die als onderzoek wordt gebracht groter klinkt en minder betrouwbaar is.",
      },
      {
        id: "q3",
        prompt: "Mira schrijft bij haar telling dat die niets zegt over ervaren managers. Waarom maakt dat haar artikel sterker?",
        options: [{ id: "a", label: "Omdat een langer artikel beter gevonden wordt" }, { id: "b", label: "Omdat een afgebakend cijfer geloofwaardiger is" }, { id: "c", label: "Omdat ze zo meer zoekwoorden kan gebruiken" }],
        answer: "b",
        why: "Juist die zin maakt het artikel betrouwbaarder. Een afgebakend cijfer is voor een lezer geloofwaardiger en voor een systeem makkelijker correct over te nemen.",
      },
    ],
  },
  "citeerbare-uitspraken-merkconsistentie-en-versheid": {
    questions: [
      {
        id: "q1",
        prompt: "Welke zin kan een AI-zoekdienst los overnemen zonder dat hij zijn betekenis verliest?",
        options: [{ id: "a", label: "Zoals hierboven uitgelegd, geldt dit ook voor de kosten." }, { id: "b", label: "Dit is in veel gevallen een goede keuze voor uw woning." }, { id: "c", label: "Bij label E of slechter is eerst isoleren bijna altijd goedkoper." }],
        answer: "c",
        why: "Die zin staat op zichzelf, geeft een oordeel en noemt de voorwaarde waaronder het geldt. De andere twee verwijzen naar eerdere tekst of blijven vaag, zoals de les liet zien.",
      },
      {
        id: "q2",
        prompt: "Je noemt dezelfde dienst op je site een warmteverliesberekening en op LinkedIn een scan. Wat doe je?",
        options: [{ id: "a", label: "Je kiest één naam en gebruikt die op elk kanaal" }, { id: "b", label: "Je laat het zo, want afwisseling leest prettiger" }, { id: "c", label: "Je zet op je site een derde naam erbij als uitleg" }],
        answer: "a",
        why: "Met verschillende namen krijgen klant en systeem een onscherp beeld, alsof het drie diensten zijn. De les raadde aan dezelfde woorden te gebruiken, vastgelegd in drie kernuitspraken.",
      },
      {
        id: "q3",
        prompt: "Je wilt dat je subsidiepagina actueel oogt, maar inhoudelijk is er niets veranderd. Wat doe je?",
        options: [{ id: "a", label: "Je zet de datum op vandaag, zodat de pagina vers lijkt" }, { id: "b", label: "Je laat de datum staan tot er echt iets verandert" }, { id: "c", label: "Je haalt de datum weg, zodat niemand de leeftijd ziet" }],
        answer: "b",
        why: "Versheid is zichtbaar onderhoud, geen nieuwe datum op oude tekst. Google noemt een nieuwe datum zonder wezenlijke wijziging zelf als waarschuwingssignaal.",
      },
    ],
    practice: {
      prompt: "Op de warmtepomppagina van Van Dijk staat: 'Dit is in veel gevallen een goede keuze. Zoals gezegd hangt het af van uw woning.' Herschrijf dit tot zinnen die een systeem los kan overnemen.",
      placeholder: "Begin met: Een warmtepomp is ...",
      criteria: [
        "Je zin staat op zichzelf, zonder 'zoals gezegd', 'hierboven' of een 'dit' dat terugverwijst.",
        "Je geeft een oordeel of een feit, geen vaagheid als 'in veel gevallen'.",
        "Je noemt de voorwaarde waaronder het geldt, zoals het energielabel van de woning.",
        "Elke zin bevat één gedachte en is kort genoeg om over te nemen.",
        "Je maakt de zin niet stelliger dan de werkelijkheid, zoals 'altijd de beste keuze'.",
      ],
      example: "Een warmtepomp is in een woning met een energielabel C of beter meestal rendabel zonder extra isolatie. Bij label E of slechter is eerst isoleren bijna altijd goedkoper dan een grotere pomp.",
    },
  },
  "topic-authority-opbouwen": {
    questions: [
      {
        id: "q1",
        prompt: "Wat laat een zoeksysteem het best zien dat je site een onderwerp beheerst?",
        options: [{ id: "a", label: "Zoveel mogelijk losse artikelen over veel onderwerpen" }, { id: "b", label: "Eén lange pagina die alles over het onderwerp noemt" }, { id: "c", label: "Een kernpagina met deelpagina's die naar elkaar linken" }],
        answer: "c",
        why: "Topical authority gaat om diepte en samenhang, niet om het aantal pagina's. De les liet een cluster zien van één kernpagina en deelpagina's met links in beide richtingen.",
      },
      {
        id: "q2",
        prompt: "Je wilt deelvragen verzamelen voor een cluster over warmtepompen in oudere woningen. Waar haal je ze vandaan?",
        options: [{ id: "a", label: "Alleen uit een zoekwoordentool, want daar staan de volumes" }, { id: "b", label: "Uit je inbox, offertegesprekken en telefoongesprekken" }, { id: "c", label: "Je bedenkt ze zelf, want jij kent het vak het best" }],
        answer: "b",
        why: "De les zei dat je de deelvragen niet achter je bureau verzint, maar haalt waar klanten ze echt stellen: in je inbox, offertegesprekken en aan de telefoon.",
      },
      {
        id: "q3",
        prompt: "Je deelpagina over isolatie-eisen is af. Waar zet je de link naar de kernpagina?",
        options: [{ id: "a", label: "In de eerste alinea, met tekst die zegt waar hij heen gaat" }, { id: "b", label: "Onderaan de pagina, met de tekst klik hier" }, { id: "c", label: "Nergens, want het menu verwijst al naar de kernpagina" }],
        answer: "a",
        why: "Elke deelpagina linkt in de eerste alinea terug naar de kernpagina. De les liet zien dat beschrijvende linktekst mensen en zoekmachines helpt je site te begrijpen.",
      },
    ],
  },
  "vergelijkingstabellen-faqs-en-semantische-structuur": {
    questions: [
      {
        id: "q1",
        prompt: "Op je pagina staan vetgedrukte regels die eruitzien als tussenkoppen. Wat doe je om de opbouw ook voor een crawler duidelijk te maken?",
        options: [{ id: "a", label: "Je maakt de vette regels groter, zodat ze nog meer opvallen als kop" }, { id: "b", label: "Je maakt er echte tussenkoppen van, zoals een h2 voor elk nieuw onderdeel" }, { id: "c", label: "Je zet de regels in een kader, zodat ze los van de lopende tekst staan" }],
        answer: "b",
        why: "Een crawler ziet de elementen, niet de opmaak. Voor hem is vette tekst gewoon tekst, en pas een echte kop zoals een h2 het begin van een nieuw onderdeel.",
      },
      {
        id: "q2",
        prompt: "Je wilt op je dienstenpagina laten zien wat je doet: installatie, onderhoud en advies. Past daar een tabel bij?",
        options: [{ id: "a", label: "Nee, er valt niets te vergelijken, dus een gewone lijst past beter" }, { id: "b", label: "Ja, een tabel maakt elke opsomming overzichtelijker voor de lezer" }, { id: "c", label: "Ja, zolang elke dienst een eigen rij krijgt met een korte uitleg" }],
        answer: "a",
        why: "Een tabel past als je opties vergelijkt op dezelfde kenmerken. Zonder vergelijking is het een opsomming in een kader, zoals de les bij 'Onze diensten' liet zien.",
      },
      {
        id: "q3",
        prompt: "Een bureau wil twaalf vragen aan je FAQ toevoegen, bedacht rond zoekwoorden. Wat is de beste reactie?",
        options: [{ id: "a", label: "Je neemt ze over, want meer vragen dekken meer zoekopdrachten af" }, { id: "b", label: "Je neemt de helft over en schrijft er zelf korte antwoorden bij" }, { id: "c", label: "Je houdt alleen vragen over die klanten je echt stellen, drie tot zes" }],
        answer: "c",
        why: "Het enige criterium is of klanten de vraag echt stellen. Van Dijk haalde zijn vier vragen uit de aanvraagmails en schrapte de elf vragen van het bureau.",
      },
    ],
  },
  "van-gemiddelde-dienstenpagina-naar-sterke-bronpagina": {
    questions: [
      {
        id: "q1",
        prompt: "Je wilt een dienstenpagina herschrijven. Waar begin je volgens de les?",
        options: [{ id: "a", label: "Met een nieuwe visie-alinea die beter laat zien wie je bent" }, { id: "b", label: "Met een taalmodel dat een eerste versie van de hele pagina schrijft" }, { id: "c", label: "Met de vraag van klanten uit je mails en een voor-meting van de oude pagina" }],
        answer: "c",
        why: "Herschrijven begint met een diagnose. Sam haalde de vraag uit zijn aanvraagmails en deed de tweeminutentest op de oude pagina, zodat hij de nieuwe versie straks kon vergelijken.",
      },
      {
        id: "q2",
        prompt: "Je laat een taalmodel het antwoordblok schrijven uit je kernpunten. Het voegt toe dat je bedrijf 'de beste service in de regio' biedt. Wat doe je?",
        options: [{ id: "a", label: "Je laat hem staan, want klanten zijn meestal tevreden over je service" }, { id: "b", label: "Je haalt de zin weg, want hij stond niet in je eigen kernpunten" }, { id: "c", label: "Je zwakt hem af tot 'goede service', zodat hij minder stellig klinkt" }],
        answer: "b",
        why: "Een model vult aan met wat plausibel klinkt. Alles wat het buiten jouw kernpunten toevoegt, gaat eruit, zoals Sam deed met 'al meer dan tien jaar ervaring'.",
      },
      {
        id: "q3",
        prompt: "Sam twijfelt of hij bij zijn eigen telling ook de projecten noemt waar het anders liep. Wat liet de les daarover zien?",
        options: [{ id: "a", label: "Noemen, want bewijs met uitzonderingen is geloofwaardiger dan alleen successen" }, { id: "b", label: "Alleen noemen als een klant er in een mail uitdrukkelijk naar vraagt" }, { id: "c", label: "Weglaten, want uitzonderingen maken een cijfer minder overtuigend" }],
        answer: "a",
        why: "Sam schreef het cijfer zelf en noemde de uitzonderingen erbij. Juist daardoor werd de pagina geloofwaardiger dan een pagina met alleen successen.",
      },
    ],
  },
  "person-product-en-wanneer-je-het-laat": {
    questions: [
      {
        id: "q1",
        prompt: "Je wilt de reviews van je Google-profiel als score op je eigen site markeren. Waarom laat je dat volgens de les?",
        options: [{ id: "a", label: "Omdat reviews nooit waar of controleerbaar zijn" }, { id: "b", label: "Omdat het type voor reviews niet bij een bedrijf past" }, { id: "c", label: "Omdat de reviews niet zichtbaar op je eigen pagina staan" }],
        answer: "c",
        why: "De reviews staan op het Google-profiel, niet op je pagina. De eerste vraag is dan al nee, en dan laat je het, zoals Sam deed bij Studio Noord.",
      },
      {
        id: "q2",
        prompt: "Je biedt interieuradvies op maat aan, zonder prijs op je pagina. Hoe markeer je die dienst?",
        options: [{ id: "a", label: "Als Service, met wat je aanbiedt en voor wie, zonder prijs" }, { id: "b", label: "Als Product, met een vanafprijs zodat Google een prijs kan tonen" }, { id: "c", label: "Als Product zonder prijs, want ook een dienst mag Product heten" }],
        answer: "a",
        why: "Voor maatwerk zonder vaste prijs past Service beter dan Product. Een prijs markeren die niet op de pagina staat, is misleidende markup.",
      },
      {
        id: "q3",
        prompt: "Een collega wil een blog markeren met hem als auteur (Person), maar de tekst is eigenlijk door een bureau geschreven. Wat doe je?",
        options: [{ id: "a", label: "Je markeert de collega toch, want dan oogt de pagina persoonlijker" }, { id: "b", label: "Je laat Person weg, want de auteur moet een echte, zichtbare schrijver zijn" }, { id: "c", label: "Je markeert het bureau als Person, want dat heeft de tekst geschreven" }],
        answer: "b",
        why: "De les noemde dit als reden om Person te laten: 'de auteur' is eigenlijk een bureau of een model. Person hoort bij een echt mens die zichtbaar op de site staat en instemt.",
      },
    ],
  },
  "ai-verkeer-herkennen-in-analytics": {
    questions: [
      {
        id: "q1",
        prompt: "Je bouwt het patroon voor je segment, maar een AI-dienst uit je bronnenlijst vergeet je erin te zetten. Wat gebeurt er met bezoek uit die dienst?",
        options: [{ id: "a", label: "Het telt niet mee in je segment, want alleen domeinen in het patroon tellen" }, { id: "b", label: "Google Analytics herkent het toch, omdat het een bekende AI-dienst is" }, { id: "c", label: "Het telt mee zolang je het datumbereik op 90 dagen hebt gezet" }],
        answer: "a",
        why: "Elk domein op je lijst moet in het patroon staan. Wat er niet in staat, telt niet mee in het segment.",
      },
      {
        id: "q2",
        prompt: "Waarom bewaar je de voorwaarde als segment, in plaats van alleen een filter te gebruiken?",
        options: [{ id: "a", label: "Een segment maakt de cijfers nauwkeuriger dan een filter dat kan" }, { id: "b", label: "Een segment telt ook bezoekers mee die geen link hebben aangeklikt" }, { id: "c", label: "Een segment zet je aan op elk tabblad, een filter geldt voor één tabblad" }],
        answer: "c",
        why: "Een filter geldt maar voor één tabblad. Het segment zet je aan op alle drie de tabbladen, zodat je steeds naar dezelfde groep bezoekers kijkt.",
      },
      {
        id: "q3",
        prompt: "In je segment zie je sessies van een bron die niets met AI te maken heeft. Wat doe je?",
        options: [{ id: "a", label: "Niets, want het laat zien dat AI-verkeer groter is dan je dacht" }, { id: "b", label: "Je maakt je patroon nauwer, en controleert opnieuw een paar losse sessies" }, { id: "c", label: "Je zet het datumbereik op 90 dagen, dan valt die bron vanzelf weg" }],
        answer: "b",
        why: "Daarom bekijk je losse sessies uit het segment. Een te breed patroon telt sessies mee die niets met AI te maken hebben, en dat zie je zo.",
      },
    ],
  },
  "landingspaginas-uit-ai-assistenten": {
    questions: [
      {
        id: "q1",
        prompt: "Een klant klikt in een AI-antwoord op de bronlink naar jouw bedrijf. Waar komt hij meestal binnen?",
        options: [{ id: "a", label: "Op je homepage, omdat de assistent naar je site als geheel linkt" }, { id: "b", label: "Op de pagina waar de zin stond die de assistent gebruikte" }, { id: "c", label: "Op de pagina die in Google het hoogst staat voor je bedrijfsnaam" }],
        answer: "b",
        why: "De assistent linkt naar het precieze adres waar het antwoord vandaan kwam. Daarom landde de klant van Studio Noord op de kostenpagina, niet op de homepage.",
      },
      {
        id: "q2",
        prompt: "Je AI-landingslijst toont bovenaan een pagina met eigen cijfers. Op je takenlijst staat als eerste 'Over ons' herschrijven. Wat doe je?",
        options: [{ id: "a", label: "Je herschrijft eerst 'Over ons', zodat die pagina ook in de lijst komt" }, { id: "b", label: "Je laat de cijferpagina zoals hij is, want hij doet het al goed genoeg" }, { id: "c", label: "Je houdt de cijferpagina actueel en maakt eerst pagina's die een vraag beantwoorden" }],
        answer: "c",
        why: "Wat in de lijst staat, onderhoud je. Sam schoof 'Over ons' naar beneden en maakte eerst een tweede kostenpagina, omdat pagina's die een vraag beantwoorden het werk doen.",
      },
      {
        id: "q3",
        prompt: "Wat betekent het als je belangrijkste commerciële pagina ontbreekt in de lijst?",
        options: [{ id: "a", label: "Dat er weinig citeerbaars op staat en je hem als eerste aanpakt" }, { id: "b", label: "Dat assistenten nooit naar commerciële pagina's van bedrijven linken" }, { id: "c", label: "Dat je segment de pagina niet meet en je het patroon moet aanpassen" }],
        answer: "a",
        why: "Een pagina die het bedrijf beschrijft maar geen herkenbare vraag beantwoordt, wordt zelden bron. De ontbrekende commerciële pagina is daarom je eerste herschrijftaak.",
      },
    ],
  },
  "van-ai-bezoek-naar-conversie": {
    questions: [
      {
        id: "q1",
        prompt: "Welke van deze acties meet je als conversie op je site?",
        options: [{ id: "a", label: "Hoe lang een bezoeker op je dienstenpagina blijft" }, { id: "b", label: "Hoe ver een bezoeker op je pagina naar beneden scrolt" }, { id: "c", label: "Een verzonden offerteaanvraag via je formulier" }],
        answer: "c",
        why: "Een conversie is een actie die direct met omzet te maken heeft. Tijd op de pagina en scrolldiepte zijn gedrag, geen conversie.",
      },
      {
        id: "q2",
        prompt: "Je hebt een gebeurtenis voor je offerteformulier ingesteld, maar nog nooit gezien dat hij binnenkomt. Wat doe je?",
        options: [{ id: "a", label: "Je verstuurt zelf één keer het formulier en kijkt of de gebeurtenis binnenkomt" }, { id: "b", label: "Je wacht een maand en kijkt dan of er aanvragen in je rapport staan" }, { id: "c", label: "Je vertrouwt op de instelling, want het formulier is goed gebouwd" }],
        answer: "a",
        why: "Pas als je de gebeurtenis zelf hebt zien binnenkomen, kun je op de meting vertrouwen. Sommige formulieren tellen zelfs al bij een klik die daarna mislukt.",
      },
      {
        id: "q3",
        prompt: "Een klant belt en zegt dat hij je naam in een AI-antwoord las, maar in je segment staat geen bezoek van hem. Wat doe je met dit telefoontje?",
        options: [{ id: "a", label: "Je past je segment aan, want het patroon heeft dit bezoek gemist" }, { id: "b", label: "Je turft het, want de klant weet zelf het best hoe hij je vond" }, { id: "c", label: "Je telt het niet mee, omdat analytics het niet kan bevestigen" }],
        answer: "b",
        why: "Analytics ziet alleen een klik met een verwijzing. De goedkoopste attributie is het de klant vragen, en zo turfde Van Dijk vijf bellers die een AI-assistent noemden.",
      },
    ],
  },
  "waarom-je-niet-alles-kunt-meten": {
    questions: [
      {
        id: "q1",
        prompt: "Je rapport toont deze maand 31 bezoeken uit AI-diensten. Hoe lees je dat getal?",
        options: [{ id: "a", label: "Als het werkelijke aantal bezoekers dat via AI binnenkwam" }, { id: "b", label: "Als een ondergrens, want een deel van het AI-effect zie je niet" }, { id: "c", label: "Als een bovengrens, want er zitten ook gewone bezoekers tussen" }],
        answer: "b",
        why: "Het getal is niet compleet. Wie niet klikt of zonder verwijzing binnenkomt, ontbreekt, dus het werkelijke aantal is minstens zo hoog.",
      },
      {
        id: "q2",
        prompt: "Een klant leest je naam in een AI-antwoord en typt drie dagen later zelf je adres in. Hoe komt dat bezoek in je analytics?",
        options: [{ id: "a", label: "Als direct bezoek, want er kwam geen verwijzing mee" }, { id: "b", label: "Als AI-bezoek, want het antwoord noemde je bedrijf" }, { id: "c", label: "Als bezoek uit Google, want dat is de standaardbron" }],
        answer: "a",
        why: "Dit is het lek zonder klik. Analytics telt het bezoek terecht als direct, en ziet niet dat het uit een AI-antwoord kwam.",
      },
      {
        id: "q3",
        prompt: "Je directeur vraagt hoeveel klanten AI dit kwartaal opleverde. Je hebt een segment en formulierantwoorden. Wat rapporteer je?",
        options: [{ id: "a", label: "Het segment en de formulierantwoorden opgeteld, als totaal AI-effect" }, { id: "b", label: "Alleen het segment, want formulierantwoorden zijn niet betrouwbaar" }, { id: "c", label: "Beide naast elkaar, met 'minstens' erbij en de trend over maanden" }],
        answer: "c",
        why: "Segment en formulier overlappen deels, dus optellen telt mensen dubbel. De les gaf drie regels: zeg minstens, zet bronnen ernaast en kijk naar de trend.",
      },
    ],
  },
  "maak-je-eigen-ai-traffic-dashboard": {
    questions: [
      {
        id: "q1",
        prompt: "Je gebruikt nog geen rapportagetool en wilt AI-verkeer elke maand volgen. Welke vorm kies je?",
        options: [{ id: "a", label: "Een spreadsheet die je zelf vult, met je formulierantwoorden erin" }, { id: "b", label: "Een gekoppelde tool, want die is altijd actueel en scheelt werk" }, { id: "c", label: "Geen vaste vorm, je kijkt in analytics als je er tijd voor hebt" }],
        answer: "a",
        why: "De les raadde handmatig aan, tenzij je al een rapportagetool gebruikt. In een spreadsheet passen ook je formulierantwoorden, en die passen niet in een gekoppelde tool.",
      },
      {
        id: "q2",
        prompt: "Waarom staat je definitie van AI-verkeer met datum bovenaan het dashboard?",
        options: [{ id: "a", label: "Zodat je je cijfers kunt vergelijken met die van andere bedrijven" }, { id: "b", label: "Zodat Google Analytics weet welke domeinen het moet meetellen" }, { id: "c", label: "Zodat iedereen die het opent ziet wat er precies geteld wordt" }],
        answer: "c",
        why: "Wie het dashboard opent, moet binnen tien seconden weten wat er geteld wordt. Zonder definitie weet jij dat over een jaar zelf ook niet meer.",
      },
      {
        id: "q3",
        prompt: "Na vier maanden stijgt de lijn van AI-sessies, maar je weet niet meer waardoor. Wat had dat voorkomen?",
        options: [{ id: "a", label: "Het datumbereik vanaf het begin op twaalf maanden zetten" }, { id: "b", label: "Elke maand drie zinnen onder de nieuwe rij schrijven" }, { id: "c", label: "Een taartdiagram naast de lijn zetten voor de verhouding" }],
        answer: "b",
        why: "De drie zinnen per maand leggen vast waarom een lijn bewoog. Bij Studio Noord zeiden de notities onder de rijen waarom de cijfers veranderden.",
      },
    ],
  },
};
