import type { LessonQuiz } from "./types";

/** Afrondingsquizzen voor scenes/lessons/ai-assistenten.ts. Per scène-id zeven vragen; minstens vijf goed om de les af te ronden. */
export const quizzes: Record<string, LessonQuiz> = {
  "de-zes-onderdelen-van-een-briefing": {
    questions: [
      {
        id: "q1",
        prompt: "Je herschrijft de AI-mail bij je offertes elke keer bijna helemaal. Waar zoek je de oorzaak eerst?",
        options: [
          { id: "a", label: "In het model, dat te algemeen schrijft" },
          { id: "b", label: "In de vragen die je in je briefing open liet" },
          { id: "c", label: "In de lengte van je opdracht, die te kort is" },
        ],
        answer: "b",
        why: "Bij elke vraag die je open laat, vult het model een gemiddelde in. Bij Van Dijk dichtte de kantoormedewerker daarom de gaten in de briefing in plaats van elke mail te herschrijven.",
      },
      {
        id: "q2",
        prompt: "Welke twee onderdelen laat je nooit weg bij een tekst die naar buiten gaat?",
        options: [
          { id: "a", label: "Vorm en context" },
          { id: "b", label: "Grenzen en criteria" },
          { id: "c", label: "Doel en materiaal" },
        ],
        answer: "c",
        why: "Zonder doel gaat de tekst nergens heen, en zonder materiaal schrijft het model uit zijn algemene geheugen. Vorm kan bij een korte vraag vaak wel weg.",
      },
      {
        id: "q3",
        prompt: "Waarom plak je twee echte mails van de eigenaar mee in plaats van de gewenste toon te beschrijven?",
        options: [
          { id: "a", label: "Het model neemt zinslengte, woordkeus en afsluiting over uit voorbeelden" },
          { id: "b", label: "Echte mails maken de briefing langer, en een langere briefing werkt beter" },
          { id: "c", label: "Zonder voorbeelden mag het model zelf geen toon kiezen" },
        ],
        answer: "a",
        why: "Dat heet few-shot prompting. Bij Van Dijk veranderde de toon in één keer toen de twee mails van de eigenaar erbij kwamen.",
      },
      {
        id: "q4",
        prompt: "Je assistent biedt in een offertemail uit zichzelf korting aan, terwijl bij Van Dijk de eigenaar daarover beslist. Wat doe je?",
        options: [
          { id: "a", label: "Je vraagt het model om zakelijker en korter te schrijven" },
          { id: "b", label: "Je haalt de prijzen uit de offerte die je meeplakt" },
          { id: "c", label: "Je zet 'geen korting aanbieden' als grens in de briefing" },
        ],
        answer: "c",
        why: "Een model biedt makkelijk korting aan, omdat dat in veel klantmails staat. Bij Van Dijk staat het daarom als grens in de briefing: één regel die een redactieronde scheelt.",
      },
      {
        id: "q5",
        prompt: "Je kiest voorbeeldmails om mee te plakken voor de toon. Waar let je op?",
        options: [
          { id: "a", label: "Dat je ze echt goed vindt, want het model neemt ook zwakke plekken over" },
          { id: "b", label: "Dat het er zoveel mogelijk zijn, ook matige, zodat er meer patroon is" },
          { id: "c", label: "Dat ze door een assistent zijn geschreven, die stijl kent het model al" },
        ],
        answer: "a",
        why: "Het model neemt zinslengte, woordkeus en afsluiting over uit je voorbeelden, de zwakke plekken ook. Bij Van Dijk waren het mails van de eigenaar waar klanten positief op reageerden.",
      },
      {
        id: "q6",
        prompt: "Als criterium voor de offertemail schrijf je 'professioneel'. Wat is daar het probleem mee?",
        options: [
          { id: "a", label: "Professioneel is te streng, waardoor de mail stijf en afstandelijk wordt" },
          { id: "b", label: "Het model moet zelf invullen wat je bedoelt en kan er niet op controleren" },
          { id: "c", label: "Criteria horen niet in de briefing, die controleer je zelf achteraf" },
        ],
        answer: "b",
        why: "Een vaag criterium kan alles betekenen. Bij Van Dijk werd het 'klinkt als onze monteur: kort, geen vakjargon', en daarop kan het model zelf controleren.",
      },
      {
        id: "q7",
        prompt: "Je vaste briefingblok werkt al maanden goed. Nu is er een nieuwe afspraak over korting. Wat doe je?",
        options: [
          { id: "a", label: "Je noemt de nieuwe afspraak één keer in het eerstvolgende gesprek" },
          { id: "b", label: "Je past het vaste blok aan, anders herhaalt de assistent de oude regel" },
          { id: "c", label: "Niets, het model haalt de nieuwe afspraak zelf wel uit de offerte" },
        ],
        answer: "b",
        why: "Een vast blok veroudert. Pas je het niet aan, dan herhaalt de assistent trouw een regel die niet meer klopt.",
      },
    ],
  },
  "bouw-je-eerste-briefing": {
    questions: [
      {
        id: "q1",
        prompt: "Waarom begin je de oefening met de losse prompt die je zonder deze cursus zou typen?",
        options: [
          { id: "a", label: "Om te laten zien hoe slecht een losse prompt is" },
          { id: "b", label: "Als nulmeting, zodat je het verschil kunt meten" },
          { id: "c", label: "Omdat het model eerst aan de taak moet wennen" },
        ],
        answer: "b",
        why: "Die kale versie is je meetpunt. Alleen zo zie je later wat de briefing echt veranderde.",
      },
      {
        id: "q2",
        prompt: "Je plakt je briefing in hetzelfde gesprek, direct onder het antwoord op je losse prompt. Wat is het probleem?",
        options: [
          { id: "a", label: "De tweede versie leest mee met de eerste, dus je meet niets" },
          { id: "b", label: "Het model raakt in de war van twee opdrachten tegelijk" },
          { id: "c", label: "Het gesprek wordt te lang voor het contextvenster" },
        ],
        answer: "a",
        why: "In een gesprek ziet het model alles wat er eerder stond. Daarom kreeg elke versie bij Mira een eigen, nieuw gesprek.",
      },
      {
        id: "q3",
        prompt: "Je schrijft als doel: 'de cliënt informeren over het vervolg'. Wat is daar mis mee?",
        options: [
          { id: "a", label: "Het doel is te lang voor één regel" },
          { id: "b", label: "Informeren is geen doel; zeg wat de lezer daarna doet" },
          { id: "c", label: "Het doel hoort in de context, niet als eigen onderdeel" },
        ],
        answer: "b",
        why: "Een doel zegt wat er moet gebeuren als de lezer klaar is. Bij Mira werd dat: ze laat deze week weten of ze doorgaat.",
      },
      {
        id: "q4",
        prompt: "Je assistent heeft een geheugenfunctie die dingen uit eerdere gesprekken onthoudt. Hoe test je je losse prompt en je briefing eerlijk?",
        options: [
          { id: "a", label: "In twee nieuwe gesprekken, het geheugen doet er dan niet toe" },
          { id: "b", label: "Een paar keer achter elkaar, en dan het gemiddelde nemen" },
          { id: "c", label: "In een chat die niets meeneemt, zoals een tijdelijke of incognitochat" },
        ],
        answer: "c",
        why: "Met een geheugenfunctie leest er toch iets mee uit eerdere gesprekken. De les noemde in ChatGPT een tijdelijke chat zonder personalisatie en in Claude een incognitochat.",
      },
      {
        id: "q5",
        prompt: "In het gesprek met je briefing stelt de assistent eerst een vraag in plaats van te schrijven. Wat betekent dat?",
        options: [
          { id: "a", label: "Het model vond een gat in je briefing; beantwoord de vraag" },
          { id: "b", label: "Je briefing is te lang en het model raakt het overzicht kwijt" },
          { id: "c", label: "Het model snapt de taak niet; begin opnieuw met minder tekst" },
        ],
        answer: "a",
        why: "Een vraag is een goed teken: het model vult het gat niet zelf in. Bij Mira vroeg het of de volgende drie sessies concreet genoemd moesten worden.",
      },
      {
        id: "q6",
        prompt: "Je criteria zijn 'pakkend' en 'professioneel'. Hoe kom je aan betere?",
        options: [
          { id: "a", label: "Je vraagt het model welke criteria bij een goede mail horen" },
          { id: "b", label: "Je kiest preciezere woorden, zoals 'krachtig' en 'helder'" },
          { id: "c", label: "Je kijkt wat je de vorige keer aan een AI-tekst veranderde" },
        ],
        answer: "c",
        why: "Wat je veranderde voordat je verstuurde, zoals te lang of een verkeerde opening, zijn je echte criteria. Mira kwam zo op: noemt iets uit de sessie, geen algemene troost, één vraag.",
      },
      {
        id: "q7",
        prompt: "De mails uit je twee gesprekken verschillen alleen een paar woorden in de openingszin. Wat concludeer je daaruit?",
        options: [
          { id: "a", label: "Dat de briefing vooral de openingszin heeft verbeterd" },
          { id: "b", label: "Weinig, een model geeft niet steeds exact hetzelfde" },
          { id: "c", label: "Dat het materiaal in je briefing het verschil maakte" },
        ],
        answer: "b",
        why: "Een verschil van een paar woorden zegt weinig. Een verschil in waar de mail over gaat, zoals bij Mira door haar aantekeningen, zegt veel.",
      },
    ],
    practice: {
      prompt: "Mira's losse prompt was: 'Schrijf een vriendelijke mail aan een cliënt die twijfelt over doorgaan.' Schrijf de briefing die ze daarvan maakt, met de zes onderdelen uit de les.",
      placeholder: "Begin met: Doel: ...",
      criteria: [
        "Je schrijft het doel als iets wat de cliënt daarna doet, niet als 'informeren'.",
        "Je geeft materiaal mee: de aantekeningen van sessie drie en een eerdere mail waarin Mira klinkt zoals ze wil.",
        "Je noemt grenzen, zoals een maximale lengte en wat er niet in mag.",
        "Je criteria kun je nakijken, zoals 'noemt iets uit de sessie', niet 'pakkend' of 'professioneel'.",
        "Je sluit af met: als iets ontbreekt dat je nodig hebt, stel eerst één vraag.",
      ],
      example: "Doel: ze laat deze week weten of ze doorgaat.\nContext: cliënt na drie sessies, twijfelt hardop.\nMateriaal: mijn aantekeningen van sessie drie, en een eerdere mail waar een cliënt blij op reageerde.\nGrenzen: maximaal 90 woorden, geen 'ik begrijp het'.\nVorm: mail, je-vorm, de vraag aan het eind.\nCriteria: noemt iets uit de sessie, geen algemene troost, één vraag.\nAls iets ontbreekt dat je nodig hebt, stel eerst één vraag.",
    },
  },
  "het-contextvenster-uitgelegd": {
    questions: [
      {
        id: "q1",
        prompt: "Op dag één van een lang gesprek sloot je een materiaal uit. Op dag drie stelt de assistent het toch voor. Wat is er gebeurd?",
        options: [
          { id: "a", label: "Het model heeft je afspraak bewust genegeerd" },
          { id: "b", label: "Je afspraak is uit het venster verdwenen" },
          { id: "c", label: "Het model vond het materiaal toch beter passen" },
        ],
        answer: "b",
        why: "Een lang gesprek verliest zijn begin. Zo verdween bij Sam de uitsluiting van wol uit het venster, zonder dat iemand een fout maakte.",
      },
      {
        id: "q2",
        prompt: "Je stelt een vraag over pagina 3 van een rapport van tachtig pagina's. Wat is het risico?",
        options: [
          { id: "a", label: "Het model weigert een tekst van die lengte te lezen" },
          { id: "b", label: "Het model meldt netjes dat het iets gemist heeft" },
          { id: "c", label: "Het midden krijgt minder aandacht, maar het antwoord klinkt zeker" },
        ],
        answer: "c",
        why: "Modellen gebruiken het begin en eind van een lange tekst beter dan het midden. Het model zegt niet dat het iets miste, het geeft een aannemelijk antwoord.",
      },
      {
        id: "q3",
        prompt: "Hoe begint Sam nu een nieuw gesprek over het project?",
        options: [
          { id: "a", label: "Met de vaste projectfeiten vooraan en één taak" },
          { id: "b", label: "Met een samenvatting van alle vorige gesprekken" },
          { id: "c", label: "Met de vraag of het model nog weet wat er besloten is" },
        ],
        answer: "a",
        why: "Sam zette de vaste projectfeiten op een halve pagina en plakt die vooraan elk nieuw gesprek. Zo valt de uitsluiting van dag één er niet meer uit.",
      },
      {
        id: "q4",
        prompt: "Wat neemt allemaal ruimte in het contextvenster in?",
        options: [
          { id: "a", label: "Alleen je eigen berichten en wat je plakt of uploadt" },
          { id: "b", label: "Je instructies, bijlagen, het hele gesprek en ook de antwoorden" },
          { id: "c", label: "Alleen je laatste vraag en de bijlagen van dit moment" },
        ],
        answer: "b",
        why: "Alles staat in één venster, ook wat het model schrijft. Is het vol, dan valt het oudste deel eruit, zoals Sams regel over uitroeptekens.",
      },
      {
        id: "q5",
        prompt: "Je assistent heeft zijn geheugenfunctie aan. Kun je je vaste projectafspraken daaraan overlaten?",
        options: [
          { id: "a", label: "Wat je één keer duidelijk zei, neemt hij voortaan vanzelf mee" },
          { id: "b", label: "Dat kan, zolang je in dezelfde assistent blijft werken" },
          { id: "c", label: "Beter niet: je ziet niet wat hij meeneemt, dus geef ze bewust mee" },
        ],
        answer: "c",
        why: "ChatGPT en Claude kunnen met hun geheugenfunctie iets meenemen, maar je ziet niet precies wat. Daarom zette Sam zijn vaste projectfeiten op een halve pagina die hij zelf vooraan plakt.",
      },
      {
        id: "q6",
        prompt: "Halverwege een lang gesprek moet de regel 'geen uitroeptekens' nog steeds gelden. Waar zet je hem?",
        options: [
          { id: "a", label: "Opnieuw onderaan, vlak bij je nieuwe vraag" },
          { id: "b", label: "Alleen bovenaan, want het begin weegt het zwaarst" },
          { id: "c", label: "Nergens, het model kent de regel al uit het begin" },
        ],
        answer: "a",
        why: "Een herhaalde grens staat dicht bij je vraag en krijgt daar de meeste aandacht. Bovenaan een lang gesprek raakt dezelfde regel steeds verder uit beeld.",
      },
      {
        id: "q7",
        prompt: "Voor één klant moet je een offerte, een planning en een mail maken. Hoe pak je dat aan?",
        options: [
          { id: "a", label: "Alles in één gesprek, zodat het model de samenhang ziet" },
          { id: "b", label: "Een gesprek per taak, met de vaste feiten telkens vooraan" },
          { id: "c", label: "Eén gesprek, en elke dag vragen of het model alles nog weet" },
        ],
        answer: "b",
        why: "Werkregel 1 is één taak per gesprek. Je verliest niets door opnieuw te beginnen, zolang je de context opnieuw meegeeft, zoals Sam met zijn projectfeiten doet.",
      },
    ],
  },
  "een-gestructureerde-briefing-schrijven": {
    questions: [
      {
        id: "q1",
        prompt: "Je schrijft het eerste blok van je bedrijfscontext. Welke zin helpt het model het meest?",
        options: [
          { id: "a", label: "Wij leveren integrale en duurzame energieoplossingen voor elke woning." },
          { id: "b", label: "We installeren warmtepompen in de regio Amersfoort, en geen zakelijke panden." },
          { id: "c", label: "Wij zijn een betrokken, innovatief en klantgericht installatiebedrijf." },
        ],
        answer: "b",
        why: "Een model kan weinig met een missie. Feiten in de woorden van een klant, inclusief wat je niet doet, vertellen het wat je doet, waar en voor wie.",
      },
      {
        id: "q2",
        prompt: "Welke regel op je niet-lijst kan het model zelf controleren?",
        options: [
          { id: "a", label: "Wees voorzichtig met beloftes over de planning" },
          { id: "b", label: "Klink niet te zeker over wanneer we kunnen beginnen" },
          { id: "c", label: "Noem nooit een startdatum die niet in de offerte staat" },
        ],
        answer: "c",
        why: "Een verbod kan het model bij elke zin nagaan. Bij een vage regel vult het zelf in wat je bedoelt, en dat is het gemiddelde.",
      },
      {
        id: "q3",
        prompt: "Je test je pagina met een korte opdracht, en de mail opent met een zin die de eigenaar nooit zou schrijven. Wat doe je?",
        options: [
          { id: "a", label: "Je herschrijft de openingszin zelf en gaat verder" },
          { id: "b", label: "Je past het blok aan dat te vaag was, en test opnieuw" },
          { id: "c", label: "Je maakt de testopdracht langer en preciezer" },
        ],
        answer: "b",
        why: "Elke misser in de test wijst naar een blok dat nog te vaag is. Bij Van Dijk kwam die openingszin daarom op de niet-lijst.",
      },
      {
        id: "q4",
        prompt: "Welke regel in blok 2, over je lezer, doet het meeste werk?",
        options: [
          { id: "a", label: "Zijn grootste zorg, zoals overlast voor de buren en de echte kosten" },
          { id: "b", label: "Zijn leeftijd en woonplaats, zodat het model de toon kan kiezen" },
          { id: "c", label: "Hoe vaak hij eerder klant was, zodat het model hem kan bedanken" },
        ],
        answer: "a",
        why: "Een model dat de zorg van de lezer kent, schrijft er vanzelf naartoe. Bij Van Dijk is dat overlast voor de buren en wat het echt gaat kosten.",
      },
      {
        id: "q5",
        prompt: "Je hebt weinig eigen mails en wilt drie goede AI-mails onder 'Zo klinken wij' zetten. Wat is het risico?",
        options: [
          { id: "a", label: "Het model herkent ze als AI-tekst en slaat ze over" },
          { id: "b", label: "De pagina wordt te lang voor het contextvenster" },
          { id: "c", label: "Je geeft het model zijn eigen gemiddelde als voorbeeld" },
        ],
        answer: "c",
        why: "Kies teksten die je zelf schreef. Met AI-teksten als voorbeeld leert het model alleen zijn eigen gemiddelde, en klink je over een maand als iedereen.",
      },
      {
        id: "q6",
        prompt: "Waarom zet je de datum van de laatste wijziging op je bedrijfscontext?",
        options: [
          { id: "a", label: "Een verouderde pagina geeft fouten die het model even zeker opschrijft" },
          { id: "b", label: "Het model laat nieuwere informatie zwaarder wegen dan oudere" },
          { id: "c", label: "Een assistent gebruikt een pagina zonder datum niet als kennis" },
        ],
        answer: "a",
        why: "Een ander werkgebied of een nieuwe dienst die er niet in staat, levert fouten op die je niet ziet aankomen. De datum laat zien wanneer de pagina weer bijgewerkt moet.",
      },
      {
        id: "q7",
        prompt: "Op je niet-lijst staat: 'Noem geen startdatum.' Hoe maak je die regel sterker?",
        options: [
          { id: "a", label: "Je zet er 'echt nooit' bij, zodat het model hem serieuzer neemt" },
          { id: "b", label: "Je zet erbij wat wel mag: noem alleen de startdatum uit de offerte" },
          { id: "c", label: "Je verplaatst hem naar blok 3, tussen de toonregels" },
        ],
        answer: "b",
        why: "Een kaal verbod laat het model raden wat er dan wel mag. 'Noem alleen de startdatum uit de offerte' geeft het een alternatief.",
      },
    ],
  },
  "vergelijken-genereren-en-bekritiseren": {
    questions: [
      {
        id: "q1",
        prompt: "Je vraagt om drie openingszinnen en ze lijken sterk op elkaar. Wat werkt beter?",
        options: [
          { id: "a", label: "Om twaalf varianten vragen en zeggen waarin ze moeten verschillen" },
          { id: "b", label: "Om drie nieuwe varianten vragen in een nieuw gesprek" },
          { id: "c", label: "Het model vragen om de beste van de drie te kiezen" },
        ],
        answer: "a",
        why: "Een model kiest steeds een waarschijnlijke formulering. Sam vroeg twaalf openingen, elk vanuit een ander aspect, en koos er zelf drie uit.",
      },
      {
        id: "q2",
        prompt: "Je hebt drie varianten van een voorstel en wilt kiezen. Wat lever jij zelf aan?",
        options: [
          { id: "a", label: "Alleen de vraag welke variant het beste is" },
          { id: "b", label: "De criteria en de weging, het model maakt de tabel" },
          { id: "c", label: "Niets, het model kent de lezer beter dan jij" },
        ],
        answer: "b",
        why: "Vraag je 'wat is beter?', dan kiest het model zelf waarop het oordeelt. Sam gaf twee eigen criteria en woog zelf.",
      },
      {
        id: "q3",
        prompt: "Je laat het model je voorstel nalezen en krijgt vooral complimenten. Wat helpt?",
        options: [
          { id: "a", label: "Niets, de tekst is kennelijk goed genoeg om te versturen" },
          { id: "b", label: "Het model meer tijd geven door het opnieuw te vragen" },
          { id: "c", label: "Een vaste vorm vragen: één perspectief, drie punten, citaten" },
        ],
        answer: "c",
        why: "Assistenten geven je snel gelijk. Met een perspectief, een getal en citaten werd de lezer scherp, en ging de belofte over akoestiek eruit.",
      },
      {
        id: "q4",
        prompt: "Je moet een voorstel openen en hebt nog geen enkele opening op papier. Welk patroon past?",
        options: [
          { id: "a", label: "Bekritiseren, dan hoor je meteen wat er mis is" },
          { id: "b", label: "Genereren, want er ligt nog niets op tafel" },
          { id: "c", label: "Vergelijken, dan kiest het model de beste opening" },
        ],
        answer: "b",
        why: "Wat je al op tafel hebt, bepaalt het patroon. Zonder opties genereer je eerst; vergelijken en bekritiseren komen pas als er iets ligt.",
      },
      {
        id: "q5",
        prompt: "Je vraagt in één opdracht: 'Schrijf een goede opening.' Waarom werkt dat minder goed?",
        options: [
          { id: "a", label: "De opdracht is te kort, het model heeft meer woorden nodig" },
          { id: "b", label: "Een model kan beter herschrijven dan iets nieuws bedenken" },
          { id: "c", label: "Het model genereert, kiest en beoordeelt tegelijk, op eigen criteria" },
        ],
        answer: "c",
        why: "Dan doet het model alles in één keer, op criteria die het zelf bedenkt. Je ziet niet meer waar je had kunnen bijsturen, en krijgt een alinea die over elke praktijk had kunnen gaan.",
      },
      {
        id: "q6",
        prompt: "Je kreeg drie kritiekpunten op je opening. Wat is de volgende stap?",
        options: [
          { id: "a", label: "Je kiest welke punten terecht zijn en laat alleen die verwerken" },
          { id: "b", label: "Je laat het model alle drie de punten meteen in de tekst verwerken" },
          { id: "c", label: "Je vraagt om nieuwe punten tot er geen kritiek meer overblijft" },
        ],
        answer: "a",
        why: "Kritiek en verbetering horen in aparte rondes: eerst lezen, dan kies jij, dan pas schrijven. Zo werd het bij Sam 'verwerk alleen punt 1 en 3'.",
      },
      {
        id: "q7",
        prompt: "Het model raadt na een vergelijking opening A aan. Wanneer neem je die aanbeveling serieus?",
        options: [
          { id: "a", label: "Als het model er duidelijk en stellig bij zegt dat A de beste is" },
          { id: "b", label: "Als hij na de tabel komt, met de weging die het model gebruikte" },
          { id: "c", label: "Als je de vraag twee keer stelt en het antwoord gelijk blijft" },
        ],
        answer: "b",
        why: "Het model klinkt even zeker over eigen criteria als over die van jou. Met de tabel en de weging erbij zie je waar je het oneens bent.",
      },
    ],
  },
  "extraheren-transformeren-classificeren-en-plannen": {
    questions: [
      {
        id: "q1",
        prompt: "Je laat dezelfde stapel klantreacties twee keer indelen en krijgt twee verschillende indelingen. Wat ontbrak?",
        options: [
          { id: "a", label: "Een vast schema dat je vooraf meegeeft" },
          { id: "b", label: "Een langer voorbeeld van één reactie" },
          { id: "c", label: "Een groter contextvenster voor alle reacties" },
        ],
        answer: "a",
        why: "Zonder schema bedenkt het model elke keer een eigen indeling. Bij Van Dijk heette een groep de ene keer 'prijs' en de andere keer 'kosten en facturen'.",
      },
      {
        id: "q2",
        prompt: "Je laat gegevens uit aanvraagmails halen, maar sommige mails noemen geen budget. Welke regel voeg je toe?",
        options: [
          { id: "a", label: "'Schat het budget als het ontbreekt.'" },
          { id: "b", label: "'Schrijf niet genoemd als het ontbreekt.'" },
          { id: "c", label: "'Sla mails zonder budget helemaal over.'" },
        ],
        answer: "b",
        why: "Met een regel voor wat ontbreekt hoeft het model niet te gokken. In de les kreeg het veld budget zo de waarde 'niet genoemd'.",
      },
      {
        id: "q3",
        prompt: "Je hebt 200 klantreacties en wilt weten wat de grootste thema's zijn. Hoe pak je het aan?",
        options: [
          { id: "a", label: "Direct laten samenvatten wat klanten ervan vinden" },
          { id: "b", label: "De reacties eerst laten inkorten tot één zin per klant" },
          { id: "c", label: "Eerst indelen in vaste groepen plus 'overig', dan per groep samenvatten" },
        ],
        answer: "c",
        why: "Een samenvatting geeft een gemiddelde, en kleine groepen verdwijnen daarin. Na indelen vond Van Dijk in 'overig' zelfs een factuur die nooit was ontvangen.",
      },
      {
        id: "q4",
        prompt: "Je wilt aantekeningen omzetten naar actiepunten in een vaste vorm. Wat werkt meestal het best?",
        options: [
          { id: "a", label: "Uitgebreid beschrijven hoe een actiepunt eruit moet zien" },
          { id: "b", label: "Het model zelf een vorm laten kiezen die bij de tekst past" },
          { id: "c", label: "Eén ingevuld voorbeeld geven van hoe een actiepunt eruitziet" },
        ],
        answer: "c",
        why: "Bij transformeren neemt het model de vorm van een voorbeeld over, net als bij few-shot prompting. In de les was dat: 'Sam stuurt het aangepaste voorstel voor vrijdag.'",
      },
      {
        id: "q5",
        prompt: "Het model meldt dat 64 van de ruim 150 evaluaties over planning gaan. Hoe gebruik je dat getal?",
        options: [
          { id: "a", label: "Als indicatie; je telt de indeling zelf in een spreadsheet" },
          { id: "b", label: "Als eindcijfer, want het model heeft alle reacties gelezen" },
          { id: "c", label: "Niet, want een model kan reacties niet betrouwbaar indelen" },
        ],
        answer: "a",
        why: "Het model deelt in, software rekent. Een telling van het model is een indicatie, geen eindcijfer.",
      },
      {
        id: "q6",
        prompt: "Je vraagt een plan zodat klanten weten hoe laat de monteur komt, en krijgt een plan dat bij elk bedrijf past. Wat ontbrak?",
        options: [
          { id: "a", label: "Een voorbeeldplan van een ander installatiebedrijf" },
          { id: "b", label: "Randvoorwaarden: tijd, wie het doet, wat er ligt, wat niet kan" },
          { id: "c", label: "Een strengere toon, zodat het model concreter schrijft" },
        ],
        answer: "b",
        why: "Een plan zonder randvoorwaarden geldt voor elk bedrijf. Bij Van Dijk waren dat twee uur per week, de kantoormedewerker, de agenda die er al ligt en geen nieuwe software.",
      },
      {
        id: "q7",
        prompt: "In de groep 'overig' zitten maar drie reacties. Wat doe je ermee?",
        options: [
          { id: "a", label: "Je laat ze weg, ze zijn te weinig om iets te zeggen" },
          { id: "b", label: "Je leest ze zelf, daar zit vaak wat je anders mist" },
          { id: "c", label: "Je laat ze alsnog bij de dichtstbijzijnde groep indelen" },
        ],
        answer: "b",
        why: "De restcategorie lees je altijd. Bij Van Dijk zat er een factuur in die nooit was ontvangen, en die werd apart opgevolgd.",
      },
    ],
  },
  "bouw-je-patroonbibliotheek": {
    questions: [
      {
        id: "q1",
        prompt: "Hoe bepaal je welke vijf patronen in je bibliotheek komen?",
        options: [
          { id: "a", label: "Je kiest de patronen die je het prettigst vindt" },
          { id: "b", label: "Je telt per taak van je werkweek welk patroon erbij hoort" },
          { id: "c", label: "Je neemt de vijf die in de cursus het eerst kwamen" },
        ],
        answer: "b",
        why: "Op gevoel zit je er vaak naast. Mira dacht aan genereren, maar na het tellen stond analyseren bovenaan.",
      },
      {
        id: "q2",
        prompt: "Je kaart voor kritiek levert bij de test feedback op die opent met twee complimenten. Wat doe je?",
        options: [
          { id: "a", label: "Je zet wat je in de tweede poging toevoegde op de kaart" },
          { id: "b", label: "Je gooit de kaart weg en kiest een ander patroon" },
          { id: "c", label: "Je accepteert het, want complimenten horen bij feedback" },
        ],
        answer: "a",
        why: "Wat je in de tweede poging toevoegt, wordt de nieuwe sterke versie. Bij Mira was dat 'geen complimenten'.",
      },
      {
        id: "q3",
        prompt: "Wanneer is een kaart in je bibliotheek af?",
        options: [
          { id: "a", label: "Zodra alle vijf regels zijn ingevuld" },
          { id: "b", label: "Als je hem drie keer hebt nagelezen" },
          { id: "c", label: "Als de sterke versie één keer zonder aanpassing werkte op echt werk" },
        ],
        answer: "c",
        why: "Ingevuld is nog niet getest. Pas op echt werk zie je of het stuk dat mensen meestal weglaten erin staat.",
      },
      {
        id: "q4",
        prompt: "De sterke versie op je kaart is anderhalve regel lang. Wat zegt dat?",
        options: [
          { id: "a", label: "Je mist waarschijnlijk het stuk dat mensen meestal weglaten" },
          { id: "b", label: "Hij is goed, een korte opdracht is duidelijker voor het model" },
          { id: "c", label: "Je moet het patroon over twee kaarten verdelen" },
        ],
        answer: "a",
        why: "Is de sterke versie korter dan drie regels, dan mis je waarschijnlijk het ontbrekende stuk. Kijk terug naar de les van dat patroon: daar staat wat mensen weglaten.",
      },
      {
        id: "q5",
        prompt: "Waarom test je een kaart in een nieuw gesprek, met alleen je bedrijfscontext vooraan?",
        options: [
          { id: "a", label: "Omdat een kaart in een lang gesprek te weinig ruimte krijgt" },
          { id: "b", label: "Anders weet je niet of de kaart werkt of het gesprek ervoor" },
          { id: "c", label: "Omdat je bedrijfscontext alleen in een nieuw gesprek meetelt" },
        ],
        answer: "b",
        why: "In een bestaand gesprek leest de kaart mee met alles wat er al stond. Je test hem zoals je hem later gebruikt: los, met alleen je bedrijfscontext erbij.",
      },
      {
        id: "q6",
        prompt: "Na het tellen staan twee patronen gelijk op de vijfde plek. Welke kies je?",
        options: [
          { id: "a", label: "Het patroon dat je het prettigst vindt om te gebruiken" },
          { id: "b", label: "Het patroon dat je deze week het laatst gebruikte" },
          { id: "c", label: "Het patroon waar je de laatste keer het meest mee worstelde" },
        ],
        answer: "c",
        why: "Daar levert een kaart het meeste op. Kiezen op gevoel of op wat recent was, zit er vaak naast, zoals Mira merkte.",
      },
      {
        id: "q7",
        prompt: "Een kaart in je bibliotheek heb je drie maanden niet gebruikt. Wat doe je ermee?",
        options: [
          { id: "a", label: "Je laat hem staan, een bibliotheek hoort compleet te zijn" },
          { id: "b", label: "Hij mag eraf, want je bibliotheek volgt je echte werk" },
          { id: "c", label: "Je zet hem bovenaan, zodat je hem vaker gaat gebruiken" },
        ],
        answer: "b",
        why: "Een bibliotheek is nooit af. Wat je steeds toevoegt, komt op de kaart, en een patroon dat je drie maanden niet gebruikte, mag eraf.",
      },
    ],
  },
  "doorvragen-dat-werkt": {
    questions: [
      {
        id: "q1",
        prompt: "Je bent niet tevreden over een alinea en typt 'maak het beter'. Wat gebeurt er meestal?",
        options: [
          { id: "a", label: "Het model verandert een beetje van alles, ook wat goed was" },
          { id: "b", label: "Het model vraagt eerst wat je precies anders wilt" },
          { id: "c", label: "Het model verbetert alleen de zwakste zin van de alinea" },
        ],
        answer: "a",
        why: "Zonder richting moet het model raden. Bij Sam veranderden drie zinnen, waaronder twee die goed waren.",
      },
      {
        id: "q2",
        prompt: "Wat heeft een vervolgvraag minimaal nodig?",
        options: [
          { id: "a", label: "Een voorbeeld van hoe het er wel uit moet zien" },
          { id: "b", label: "Het Wat, dus waar in de tekst het probleem zit" },
          { id: "c", label: "Het Waarom, dus welke eis niet gehaald is" },
        ],
        answer: "b",
        why: "Je hebt niet altijd alle drie nodig, maar zonder Wat weet het model niet waar het moet zijn en verandert het overal een beetje.",
      },
      {
        id: "q3",
        prompt: "Je weet dat een antwoord niet klopt, maar niet waarom. Welke vervolgvraag stel je?",
        options: [
          { id: "a", label: "'Nee, dat is het niet. Probeer nog eens.'" },
          { id: "b", label: "'Maak het persoonlijker en wat korter.'" },
          { id: "c", label: "'Wat heb je aangenomen dat ik niet heb gezegd?'" },
        ],
        answer: "c",
        why: "Laat het model eerst lezen om het probleem te vinden. Zo bleek bij Sam dat het model aannam dat de klant verhuisde.",
      },
      {
        id: "q4",
        prompt: "Je tekst is bijna goed; alleen de tweede alinea moet anders. Hoe vraag je dat?",
        options: [
          { id: "a", label: "'Verbeter de tweede alinea en kijk ook even naar de rest.'" },
          { id: "b", label: "'Maak de tekst als geheel nog wat sterker.'" },
          { id: "c", label: "'Houd alles, verander alleen de tweede alinea.'" },
        ],
        answer: "c",
        why: "'Houd alles, behalve' beschermt wat al goed was. Zo hoef je na elke ronde niet opnieuw te zoeken wat er veranderd is.",
      },
      {
        id: "q5",
        prompt: "Je typte drie keer 'Nee, probeer nog eens.' Wat heb je nu waarschijnlijk?",
        options: [
          { id: "a", label: "Vier versies die niet kloppen, zonder te weten waarom" },
          { id: "b", label: "Een steeds betere versie, omdat het model van je leert" },
          { id: "c", label: "Drie keer dezelfde tekst, omdat het model vastloopt" },
        ],
        answer: "a",
        why: "Het model weet dan alleen wat het niet moet doen, en probeert iets willekeurig anders. Daarom staat deze zin bij de twee die je vermijdt.",
      },
      {
        id: "q6",
        prompt: "In je voorstel staat 'oplevering in vier weken', maar het worden er zes. Welke vervolgvraag is het sterkst?",
        options: [
          { id: "a", label: "'Dit klopt niet helemaal. Kijk de planning in de alinea nog eens goed na.'" },
          { id: "b", label: "'Vier weken klopt niet. Het moet zes zijn, want de kasten komen later.'" },
          { id: "c", label: "'Maak de planning wat realistischer en bouw er wat meer marge in.'" },
        ],
        answer: "b",
        why: "'Deze zin klopt niet, het moet dit worden, omdat' is de sterkste vorm. Je geeft het model een Wat, een Waarom en een Voorbeeld tegelijk.",
      },
      {
        id: "q7",
        prompt: "Alleen de openingszin overtuigt niet, en je weet nog niet hoe hij wel moet. Wat vraag je?",
        options: [
          { id: "a", label: "'Herschrijf de hele alinea met een sterkere opening.'" },
          { id: "b", label: "'Geef drie varianten van alleen de openingszin.'" },
          { id: "c", label: "'Maak de openingszin wat persoonlijker.'" },
        ],
        answer: "b",
        why: "Smal en veel: je isoleert het probleem en krijgt keuze. 'Maak het persoonlijker' maakte Sams alinea juist slechter.",
      },
    ],
  },
  "een-lastig-gesprek-oefenen": {
    questions: [
      {
        id: "q1",
        prompt: "Welk doel past het best bij een oefengesprek over het beëindigen van een traject?",
        options: [
          { id: "a", label: "Dat het gesprek goed verloopt" },
          { id: "b", label: "Ze weet aan het eind dat het traject stopt, en wanneer" },
          { id: "c", label: "Dat ze begrijpt waarom ik ermee stop" },
        ],
        answer: "b",
        why: "Een doel moet je aan het eind kunnen afvinken. 'Dat het goed gaat' kun je niet controleren.",
      },
      {
        id: "q2",
        prompt: "In je rollenspel geeft de tegenspeler na twee zinnen al toe. Wat doe je?",
        options: [
          { id: "a", label: "Je stopt, want het doel is bereikt" },
          { id: "b", label: "Je speelt dezelfde rol nog eens in hetzelfde gesprek" },
          { id: "c", label: "Je scherpt de rolinstructie aan: niet snel toegeven" },
        ],
        answer: "c",
        why: "Een tegenspeler die meteen toegeeft, leert je niets. Zonder 'geef niet snel toe' oefen je het moeilijke stuk niet.",
      },
      {
        id: "q3",
        prompt: "In de nabespreking vertelt het model wat de cliënt dacht maar niet zei. Hoe gebruik je dat?",
        options: [
          { id: "a", label: "Als een mogelijke gedachte, een spiegel, geen zekerheid" },
          { id: "b", label: "Als wat je echte cliënt waarschijnlijk denkt" },
          { id: "c", label: "Als iets wat je beter kunt negeren" },
        ],
        answer: "a",
        why: "Het antwoord is geen waarheid over je echte cliënt, maar laat zien hoe je woorden kunnen overkomen. Daar leerde Mira het meest van.",
      },
      {
        id: "q4",
        prompt: "Je wilt het gesprek oefenen met een klant die een factuur al twee maanden niet betaalt. Hoe beschrijf je de tegenspeler?",
        options: [
          { id: "a", label: "Als rol: wat hij wil en waar hij zich aan ergert, zonder naam" },
          { id: "b", label: "Met zijn naam en bedrijf, zodat het model hem echt kan spelen" },
          { id: "c", label: "Met zijn laatste mails erbij, zodat de toon precies klopt" },
        ],
        answer: "a",
        why: "Een rol is genoeg voor een realistisch gesprek. Zonder naam of herleidbare details houd je persoonsgegevens buiten de tool.",
      },
      {
        id: "q5",
        prompt: "De tegenspeler schrijft het hele gesprek in één keer uit, ook jouw kant. Welke instructie ontbrak?",
        options: [
          { id: "a", label: "'Je bent vriendelijk maar ontwijkend.'" },
          { id: "b", label: "'Eén reactie per beurt, twee of drie zinnen.'" },
          { id: "c", label: "'Je speelt een cliënt die al vier maanden sessies heeft.'" },
        ],
        answer: "b",
        why: "Zonder 'één reactie per beurt' schrijft het model soms het hele gesprek uit. Mira zette er ook 'wacht op mijn eerste zin' bij.",
      },
      {
        id: "q6",
        prompt: "Hoe typ je je eigen beurten in het rollenspel?",
        options: [
          { id: "a", label: "In de nette versie die je graag zou willen zeggen" },
          { id: "b", label: "Zo kort mogelijk, zodat de tegenspeler meer ruimte krijgt" },
          { id: "c", label: "Zoals je het onder spanning echt zou zeggen" },
        ],
        answer: "c",
        why: "De nette versie zeg je onder spanning toch niet. Bij Mira kwam zo haar reflex boven: ze bood een pauze aan in plaats van een einde.",
      },
      {
        id: "q7",
        prompt: "Na de eerste ronde wil je het gesprek nog een keer oefenen. Hoe doe je dat?",
        options: [
          { id: "a", label: "In hetzelfde gesprek, zodat het model weet wat er al is gezegd" },
          { id: "b", label: "In een nieuw gesprek, met dezelfde rolinstructie en één ding anders" },
          { id: "c", label: "In een nieuw gesprek, met een tegenspeler die sneller meegaat" },
        ],
        answer: "b",
        why: "Met één verandering zie je welk verschil die maakt. Mira veranderde alleen haar opening, en het gesprek ging een andere kant op.",
      },
    ],
  },
  "we-bouwen-een-bedrijfsassistent": {
    questions: [
      {
        id: "q1",
        prompt: "Waarom doe je een nulmeting voordat je de assistent inricht?",
        options: [
          { id: "a", label: "Om te controleren of het model het wel doet" },
          { id: "b", label: "Om later te zien of je instructie iets veranderde" },
          { id: "c", label: "Om het model aan je schrijfstijl te laten wennen" },
        ],
        answer: "b",
        why: "Zonder nulmeting weet je niet of je instructie iets deed of dat het model het toch al zo schreef. Sam bewaarde daarom de standaardmail van het lege project.",
      },
      {
        id: "q2",
        prompt: "In een test belooft je assistent een klant iets wat jij nooit zou beloven. Wat doe je?",
        options: [
          { id: "a", label: "Je zet er één regel over in de kwaliteitslijst en test opnieuw" },
          { id: "b", label: "Je zet al je oude mails als archief in de kennis" },
          { id: "c", label: "Je schrijft voor de zekerheid meteen tien extra regels" },
        ],
        answer: "a",
        why: "Eén test levert hooguit één nieuwe regel op. Zo werd de garantie die Sam nooit geeft regel 7 op zijn lijst.",
      },
      {
        id: "q3",
        prompt: "Drie tests van je assistent gaan goed. Wat betekent dat?",
        options: [
          { id: "a", label: "De assistent kan voortaan zelf mails versturen" },
          { id: "b", label: "Er hoeven geen nieuwe regels meer bij" },
          { id: "c", label: "Het werkt beter, maar over geld en planning lees je zelf mee" },
        ],
        answer: "c",
        why: "Drie goede tests zijn geen garantie, want een model kan een volgende keer anders antwoorden. Wat over geld, planning en garanties gaat, leest Sam zelf.",
      },
      {
        id: "q4",
        prompt: "Je wilt je assistent zoveel mogelijk meegeven, en denkt aan je mailarchief met oude offertes. Wat is het risico?",
        options: [
          { id: "a", label: "Het project wordt te groot om nog op te slaan" },
          { id: "b", label: "De assistent wordt bij elke vraag merkbaar trager" },
          { id: "c", label: "Oude prijzen en afspraken komen weer terug" },
        ],
        answer: "c",
        why: "Meer materiaal maakt het gedrag niet beter, wel minder voorspelbaar. Sam zette daarom alleen zijn bedrijfscontext en vijf eigen mails in de kennis, zonder archief of klantlijst.",
      },
      {
        id: "q5",
        prompt: "Waarom laat Sam elk concept eindigen met een regel 'Aangenomen:'?",
        options: [
          { id: "a", label: "Zo ziet hij meteen welke gaten de assistent zelf invulde" },
          { id: "b", label: "Zo onthoudt de assistent zijn aannames voor de volgende keer" },
          { id: "c", label: "Zo weet de klant welke informatie er nog ontbreekt" },
        ],
        answer: "a",
        why: "Een model vult gaten zonder het te zeggen. In de eerste test liet 'Aangenomen: de klant wil in de winkel starten' zien waar het gat zat.",
      },
      {
        id: "q6",
        prompt: "Welke regel voor de kwaliteitslijst kun je bij elk concept nagaan?",
        options: [
          { id: "a", label: "Wees voorzichtig met beloftes over doorwerken tijdens de verbouwing" },
          { id: "b", label: "Geen uitspraken over doorwerken, tenzij de opdracht die informatie bevat" },
          { id: "c", label: "Schrijf geruststellend, maar zonder de klant te veel te beloven" },
        ],
        answer: "b",
        why: "Een toetsbare regel kun je bij elk concept controleren, 'wees voorzichtig' niet. Zo werd de foute garantie uit de eerste test regel 7.",
      },
      {
        id: "q7",
        prompt: "Je voegt regel 8 toe aan de kwaliteitslijst. Wat test je daarna?",
        options: [
          { id: "a", label: "Alleen de vraag die tot regel 8 leidde, in hetzelfde gesprek" },
          { id: "b", label: "Ook de oude testvragen, elk in een nieuw gesprek" },
          { id: "c", label: "Niets, één regel tegen één zin kan niets anders verstoren" },
        ],
        answer: "b",
        why: "Een nieuwe regel kan iets anders verstoren. Daarom loop je je vaste testset opnieuw na, elk in een nieuw gesprek; in het vak heet dat evalueren.",
      },
    ],
    practice: {
      prompt: "Schrijf het deel werkwijze van de systeeminstructie voor de assistent Klantcommunicatie van Sam van Studio Noord. Dit deel bepaalt wat de assistent doet als er iets ontbreekt, en hoe elk concept eindigt.",
      placeholder: "Begin met: Werkwijze: ...",
      criteria: [
        "Je zegt dat de assistent concepten schrijft en dat Sam beslist wat er verstuurd wordt.",
        "Je laat de assistent eerst één vraag stellen als er iets ontbreekt.",
        "Je laat elk concept eindigen met een regel 'Aangenomen:' met wat de assistent zelf heeft ingevuld.",
        "Je verwijst voor de feiten naar bedrijfscontext.md, in plaats van ze in de instructie te herhalen.",
      ],
      example: "Werkwijze:\nJe schrijft concepten voor klantmails van Studio Noord. Sam leest elk concept en beslist wat er verstuurd wordt.\nOntbreekt er iets wat je nodig hebt, stel dan eerst één vraag voordat je schrijft.\nVoor diensten, werkwijze en wat Sam nooit belooft, gebruik je bedrijfscontext.md. Voor de toon gebruik je de toonvoorbeelden.\nSluit elk concept af met een regel 'Aangenomen:' met alles wat je zelf hebt ingevuld.",
    },
  },
  "vijf-standaardworkflows": {
    questions: [
      {
        id: "q1",
        prompt: "Welke workflow schrijf en test je als eerste?",
        options: [
          { id: "a", label: "Die voor het werk dat je de meeste tijd kost" },
          { id: "b", label: "Die voor het werk dat je het leukst vindt" },
          { id: "c", label: "Die voor het werk dat het minst vaak voorkomt" },
        ],
        answer: "a",
        why: "Daar levert een vaste opdracht het meest op. Bij Van Dijk stond de offerte bovenaan, met zo'n vijftien per week.",
      },
      {
        id: "q2",
        prompt: "In de aantekeningen van de monteur staat een vraagteken, en de offerte vult dat zelf in. Welke regel zet je op de kaart?",
        options: [
          { id: "a", label: "'Schat het aantal op basis van vergelijkbare klussen.'" },
          { id: "b", label: "'Wat een vraagteken heeft, blijft open en gaat naar de monteur.'" },
          { id: "c", label: "'Maak geen offerte als er een vraagteken in staat.'" },
        ],
        answer: "b",
        why: "Een model vult gaten als niemand zegt dat het dat niet mag. Bij Van Dijk blijft een vraagteken nu open en komt het op de lijst voor de monteur.",
      },
      {
        id: "q3",
        prompt: "Bij een van je workflows kun je geen controlestap bedenken. Wat zegt dat?",
        options: [
          { id: "a", label: "Dat deze workflow veilig zonder controle kan" },
          { id: "b", label: "Dat de assistent de controle al zelf uitvoert" },
          { id: "c", label: "Dat je nog niet weet wat er mis kan gaan" },
        ],
        answer: "c",
        why: "Elke workflow heeft een plek waar het mis kan gaan, zoals de bedragen bij een offerte. Daar hoort de controle.",
      },
      {
        id: "q4",
        prompt: "Je workflow heeft zeven stappen en de assistent slaat er soms een over. Wat doe je?",
        options: [
          { id: "a", label: "Je zet de stappen in hoofdletters, dan ziet het model ze beter" },
          { id: "b", label: "Je houdt het bij twee tot vier stappen, of splitst de workflow" },
          { id: "c", label: "Je voegt een achtste stap toe die de vorige zeven controleert" },
        ],
        answer: "b",
        why: "Bij prompt chaining werkt een fout in de ene stap door in de volgende, en in een lang antwoord slaat het model makkelijk iets over. Meer dan vier stappen wordt vaak minder betrouwbaar.",
      },
      {
        id: "q5",
        prompt: "Bij de test maakt de assistent meteen een mail, zonder offerte. Waar ligt dat aan?",
        options: [
          { id: "a", label: "Aan de input: de aantekeningen waren niet volledig" },
          { id: "b", label: "Aan het model: dat kan nog geen offertes opstellen" },
          { id: "c", label: "Aan de volgorde: het model sloeg de stappen over" },
        ],
        answer: "c",
        why: "Dan zet je bovenaan de kaart: doe de stappen één voor één en laat per stap de output zien. Elke fout wijst naar één plek op de kaart.",
      },
      {
        id: "q6",
        prompt: "Waar leg je bij de workflow Offerte de controle?",
        options: [
          { id: "a", label: "Bij de bedragen, data en beloftes" },
          { id: "b", label: "Bij de toon van de begeleidende mail" },
          { id: "c", label: "Bij de opmaak en de volgorde van de offerte" },
        ],
        answer: "a",
        why: "Leg de controle waar een fout het meest kost en het minst opvalt. Bij Van Dijk is dat niet de toon van de mail, maar een bedrag dat net niet klopt.",
      },
      {
        id: "q7",
        prompt: "Je vijf workflowkaarten staan in een los document en je gebruikt ze zelden. Wat helpt?",
        options: [
          { id: "a", label: "Ze bij elke taak opnieuw volledig in het gesprek plakken" },
          { id: "b", label: "Ze als workflows.md in je assistent zetten, met één aanroepregel" },
          { id: "c", label: "Ze zo ver inkorten dat je ze alle vijf uit je hoofd kent" },
        ],
        answer: "b",
        why: "Met één regel in de systeeminstructie voert de assistent een workflow uit als je hem bij naam noemt. Dan is 'Workflow Klantmail, hier is de mail' een complete opdracht.",
      },
    ],
    practice: {
      prompt: "Bij Van Dijk typt de kantoormedewerker bij elke offerte dezelfde uitleg: aantekeningen van de monteur erbij, offerte maken, korte mail erbij. Schrijf de workflowkaart Offerte die dat vervangt.",
      placeholder: "Begin met: Naam: ...",
      criteria: [
        "Je kaart heeft vijf regels: naam, input, stappen, output en controle.",
        "De naam is kort, zodat je de workflow met één regel kunt aanroepen.",
        "Je noemt twee tot vier stappen, in de volgorde waarin het model ze uitvoert.",
        "Je output zegt precies wat eruit komt.",
        "Je controle ligt waar een fout het meest kost en het minst opvalt: bij offertes de bedragen, data en beloftes.",
      ],
      example: "Naam: Offerte\nInput: aantekeningen van de monteur en de prijslijst\nStappen: 1. velden uit de aantekeningen halen 2. omzetten naar offerte 3. nalezen als klant\nOutput: offerte plus een korte begeleidende mail\nControle: bedragen, data en beloftes\n\nAanroepen: Workflow Offerte, hier zijn de aantekeningen.",
    },
  },
  "eindproject-mijn-bedrijfs-ai-assistent": {
    questions: [
      {
        id: "q1",
        prompt: "Waarom noemt de systeeminstructie de kennisbestanden bij naam in plaats van hun inhoud te herhalen?",
        options: [
          { id: "a", label: "Een lange instructie leest het model niet helemaal" },
          { id: "b", label: "Anders pas je één plek aan en krijgt het model twee versies" },
          { id: "c", label: "Kennisbestanden mogen niet in een instructie staan" },
        ],
        answer: "b",
        why: "Staat dezelfde informatie op twee plekken, dan raakt één ervan verouderd. Mira's instructie verwijst daarom naar de bestanden.",
      },
      {
        id: "q2",
        prompt: "Op welke taken test je je assistent?",
        options: [
          { id: "a", label: "Drie echte taken van deze week, bij verschillende workflows, ook één die eerder misging" },
          { id: "b", label: "Drie oefenvoorbeelden waarvan je al weet dat ze goed gaan" },
          { id: "c", label: "Drie taken uit dezelfde workflow, zodat je ze goed kunt vergelijken" },
        ],
        answer: "a",
        why: "Een test met makkelijke voorbeelden bewijst niets. Mira testte op drie taken die die week echt af moesten.",
      },
      {
        id: "q3",
        prompt: "Bij de test moet je een nieuwsbrief nog corrigeren, omdat er een startdatum in staat die niet vaststaat. Wat doe je met die correctie?",
        options: [
          { id: "a", label: "Niets, één correctie per taak is normaal" },
          { id: "b", label: "Je maakt er een nieuwe regel van in je assistent" },
          { id: "c", label: "Je kiest voor de test voortaan een andere taak" },
        ],
        answer: "b",
        why: "Elke correctie die je zelf nog maakt, is een regel die nog niet in je assistent staat. Zo groeit hij met elke test.",
      },
      {
        id: "q4",
        prompt: "Je kwaliteitslijst vraagt: 'Is de mail korter dan 150 woorden?' De assistent vinkt ja aan. Wat doe je?",
        options: [
          { id: "a", label: "Je vertrouwt het vinkje, daar is de lijst voor bedoeld" },
          { id: "b", label: "Je haalt de vraag weg, het model let er toch niet op" },
          { id: "c", label: "Je kijkt zelf, want woorden tellen gaat een model slecht af" },
        ],
        answer: "c",
        why: "Een taalmodel werkt met tokens, niet met woorden, en kan 'ja' zeggen terwijl de mail langer is. Namen, datums en lengte blijven jouw controle.",
      },
      {
        id: "q5",
        prompt: "Welke teksten zet je in toonvoorbeelden.md?",
        options: [
          { id: "a", label: "Minstens drie eigen teksten uit verschillende situaties" },
          { id: "b", label: "Tien mails van dezelfde soort, dan is het patroon duidelijk" },
          { id: "c", label: "De beste teksten die de assistent eerder voor je schreef" },
        ],
        answer: "a",
        why: "Verschillende situaties zijn belangrijker dan veel voorbeelden van dezelfde soort. Mira koos een verzette sessie, een nieuwsbrief en een uitnodiging voor een intake.",
      },
      {
        id: "q6",
        prompt: "Een cliënt verzet voor de derde keer een sessie, en die mail schrijf je liever zelf. Wat doe je met die keuze?",
        options: [
          { id: "a", label: "Niets, een uitzondering hoort niet in je assistent" },
          { id: "b", label: "Je laat de assistent toch een concept maken, voor de volledigheid" },
          { id: "c", label: "Je zet bij Controle op de workflowkaart dat je die zelf schrijft" },
        ],
        answer: "c",
        why: "Ook een mail die je zelf schreef, is een testresultaat. Mira's kaart kreeg bij Controle: 'Als het de derde keer is, schrijf ik de mail zelf.'",
      },
      {
        id: "q7",
        prompt: "Je wilt later misschien naar een andere AI-tool overstappen. Hoe bewaar je je assistent?",
        options: [
          { id: "a", label: "In het project van je huidige tool, daar staat alles al" },
          { id: "b", label: "Als losse bestanden in een eigen map, los van de tool" },
          { id: "c", label: "Als één lang gesprek dat je exporteert en meeneemt" },
        ],
        answer: "b",
        why: "De map is de assistent, niet het abonnement. Met je bestanden in een eigen map neem je hem mee naar een andere tool.",
      },
    ],
  },
  "bronnen-onzekerheid-en-citaties": {
    questions: [
      {
        id: "q1",
        prompt: "Je assistent schrijft een subsidiebedrag even stellig op als een zin uit je productblad. Wat helpt?",
        options: [
          { id: "a", label: "Vragen of het model het echt zeker weet" },
          { id: "b", label: "Een markeerregel die onzekere beweringen in de zin markeert" },
          { id: "c", label: "Een disclaimer onderaan de hele pagina" },
        ],
        answer: "b",
        why: "Met een markering in de zin zelf zie je in één oogopslag waar je moet kijken. 'Weet je het zeker?' is geen controle.",
      },
      {
        id: "q2",
        prompt: "Wanneer telt een bron die het model noemt?",
        options: [
          { id: "a", label: "Als je hem zelf hebt geopend en hij zegt wat het model beweert" },
          { id: "b", label: "Als titel, auteur en jaar er netjes bij staan" },
          { id: "c", label: "Als het model zegt dat het de bron heeft gezocht" },
        ],
        answer: "a",
        why: "Een model kan een bron noemen zonder hem ooit te hebben gezien. Een bron telt pas als je hem zelf opent.",
      },
      {
        id: "q3",
        prompt: "Een citaat van een expert past perfect bij je pagina, maar je vindt de bron niet. Wat doe je?",
        options: [
          { id: "a", label: "Je vraagt het model of het zeker is, en gebruikt het" },
          { id: "b", label: "Je gebruikt het, maar zonder de naam van de expert" },
          { id: "c", label: "Je gebruikt het niet, hoe goed het ook past" },
        ],
        answer: "c",
        why: "Een citaat zonder vindbare bron gebruik je niet. Hoe beter het past, hoe groter de kans dat het is gemaakt in plaats van gevonden.",
      },
      {
        id: "q4",
        prompt: "Je wilt dat zoveel mogelijk zinnen op je subsidiepagina zeker zijn. Wat doe je?",
        options: [
          { id: "a", label: "Je geeft het productblad mee als materiaal" },
          { id: "b", label: "Je vraagt het model eerst wat het over warmtepompen weet" },
          { id: "c", label: "Je vraagt het model om voorzichtig te formuleren" },
        ],
        answer: "a",
        why: "Wat uit je eigen materiaal komt, is zeker en grounded: je kunt aanwijzen waar het vandaan komt. Hoe meer daarvan, hoe minder je hoeft te controleren.",
      },
      {
        id: "q5",
        prompt: "Je assistent zoekt op het web en zet een link bij de subsidieregeling. Wat doe je nog?",
        options: [
          { id: "a", label: "Niets, een zoekende assistent noemt alleen echte bronnen" },
          { id: "b", label: "Kijken of de link werkt en naar de juiste site gaat" },
          { id: "c", label: "De bron openen en kijken of de zin er staat, en van wanneer" },
        ],
        answer: "c",
        why: "Ook een zoekende assistent kan een bron noemen die iets anders zegt, of een oude versie van een regeling. Wat vorig jaar gold, kan nu anders zijn.",
      },
      {
        id: "q6",
        prompt: "Het subsidiebedrag is gemarkeerd als onzeker, omdat de regeling wijzigt. Hoe gaat de pagina online?",
        options: [
          { id: "a", label: "Met het bedrag erop en '(onzeker)' erachter" },
          { id: "b", label: "Zonder bedrag, met een link naar de actuele regeling" },
          { id: "c", label: "Met het bedrag van vorig jaar, dat was tenminste echt" },
        ],
        answer: "b",
        why: "Zo ging de pagina van Van Dijk online: minder stellig, wel te verdedigen als een klant er over een jaar op terugkomt.",
      },
      {
        id: "q7",
        prompt: "Je assistent markeert onzekere zinnen. Wat zegt een zin zonder markering?",
        options: [
          { id: "a", label: "Dat hij uit je eigen materiaal komt en dus klopt" },
          { id: "b", label: "Niet dat hij klopt: ook markeren gaat niet foutloos" },
          { id: "c", label: "Dat het model de zin zelf heeft opgezocht en nagekeken" },
        ],
        answer: "b",
        why: "Een model kan het onderscheid vaak maken als je erom vraagt, maar niet foutloos. Ongemarkeerd is nog niet gecontroleerd.",
      },
    ],
  },
  "gevoelige-gegevens": {
    questions: [
      {
        id: "q1",
        prompt: "Een klant stuurt een boze mail met naam, adres en een persoonlijke reden. Je wilt hulp bij het antwoord. Wat doe je eerst?",
        options: [
          { id: "a", label: "Je plakt de mail, want een antwoord schrijven is onschuldig" },
          { id: "b", label: "Je laat weg wat niet nodig is, zoals naam, adres en ziekte" },
          { id: "c", label: "Je gebruikt voor klachtmails nooit meer een assistent" },
        ],
        answer: "b",
        why: "De eerste vraag van de ladder is of het model dit moet weten. Bij Van Dijk was het antwoord even bruikbaar zonder die gegevens, voor dertig seconden extra werk.",
      },
      {
        id: "q2",
        prompt: "Je haalt alleen de naam uit een verhaal over een klant. Is het dan anoniem?",
        options: [
          { id: "a", label: "Ja, zonder naam is het niet meer te herleiden" },
          { id: "b", label: "Ja, als je ook het e-mailadres weghaalt" },
          { id: "c", label: "Niet altijd, want details samen kunnen nog naar iemand wijzen" },
        ],
        answer: "c",
        why: "Anonimiseren gaat over herleidbaarheid. 'De bakker op de hoek in een dorp van 800 inwoners' wijst nog steeds naar één persoon.",
      },
      {
        id: "q3",
        prompt: "Wat houd je ook in een zakelijke omgeving met verwerkersovereenkomst buiten de assistent?",
        options: [
          { id: "a", label: "De code van een sleutelkluis en medische gegevens" },
          { id: "b", label: "Adressen van klanten voor de routeplanning" },
          { id: "c", label: "Een klacht waaruit naam en adres zijn gehaald" },
        ],
        answer: "a",
        why: "Voor sommige gegevens maakt de omgeving niet uit, omdat het risico voor de betrokkene te groot is. Routeplanning met adressen kan wel in een zakelijke omgeving.",
      },
      {
        id: "q4",
        prompt: "Je gebruikt een consumentenaccount van een assistent, gratis of betaald. Wat ontbreekt daar voor werk met klantgegevens?",
        options: [
          { id: "a", label: "Niets, met training uitgeschakeld is het gelijk aan zakelijk" },
          { id: "b", label: "Een beveiligingsinstelling die je zelf nog aan moet zetten" },
          { id: "c", label: "Een verwerkersovereenkomst, die zakelijke omgevingen wel bieden" },
        ],
        answer: "c",
        why: "Consumentenaccounts bieden geen verwerkersovereenkomst, ook betaalde niet. Dat is een AVG-kwestie, geen handigheidskwestie.",
      },
      {
        id: "q5",
        prompt: "Je vervangt de naam door 'de klant', maar via je administratie kun je hem nog terugvinden. Wat is het dan volgens de AVG?",
        options: [
          { id: "a", label: "Nog steeds persoonsgegevens, want je kunt hem terugkoppelen" },
          { id: "b", label: "Anonieme gegevens, want de naam staat er niet meer in" },
          { id: "c", label: "Een bedrijfsgeheim, omdat alleen jij de koppeling kent" },
        ],
        answer: "a",
        why: "Dat heet pseudonimiseren: het verkleint het risico, maar het blijven persoonsgegevens. Laat daarom alles weg wat de taak niet nodig heeft.",
      },
      {
        id: "q6",
        prompt: "Je wilt het dossier van een lopend geschil laten samenvatten en twijfelt of dat kan. Wat doe je?",
        options: [
          { id: "a", label: "Je plakt het, maar haalt eerst de naam van de klant weg" },
          { id: "b", label: "Je doet het niet; geen AI gebruiken is ook een conclusie" },
          { id: "c", label: "Je vraagt de assistent of hij het vertrouwelijk behandelt" },
        ],
        answer: "b",
        why: "De vierde vraag van de ladder: twijfel je, dan niet. Bij Van Dijk ging het dossier van een lopend geschil daarom niet in een assistent.",
      },
      {
        id: "q7",
        prompt: "Een klant gaf je de plattegrond van zijn woning. Waarom stop je even voordat je die plakt?",
        options: [
          { id: "a", label: "Omdat het een bedrijfsgeheim van je eigen bedrijf is" },
          { id: "b", label: "Omdat een ander hem je toevertrouwde om ervoor te zorgen" },
          { id: "c", label: "Omdat een plattegrond onder de bijzondere persoonsgegevens valt" },
        ],
        answer: "b",
        why: "Bij vertrouwelijke gegevens van anderen is het risico niet van jou, maar je hebt beloofd ervoor te zorgen. Dat is een van de drie soorten die om een pauze vragen.",
      },
    ],
  },
};
