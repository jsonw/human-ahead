import type { LessonQuiz } from "./types";

/** Afrondingsquizzen voor scenes/lessons/ai-assistenten.ts. Per scène-id drie vragen; minstens twee goed om de les af te ronden. */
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
    ],
  },
};
