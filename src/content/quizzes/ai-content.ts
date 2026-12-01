import type { LessonQuiz } from "./types";

/** Afrondingsquizzen voor scenes/ai-content.ts. Per scène-id drie vragen; minstens twee goed om de les af te ronden. */
export const quizzes: Record<string, LessonQuiz> = {
  "zes-vragen-voor-generatie": {
    questions: [
      {
        id: "q1",
        prompt: "Je wilt een post maken met 'tips voor ondernemers', maar je kunt geen volgende stap voor de lezer bedenken. Wat doe je?",
        options: [{ id: "a", label: "Je maakt de post toch, want tips worden altijd wel gelezen" }, { id: "b", label: "Je maakt hem niet, want zonder volgende stap heeft hij geen reden" }, { id: "c", label: "Je laat de assistent een passende volgende stap verzinnen" }],
        answer: "b",
        why: "Kun je één van de zes vragen niet beantwoorden, dan maak je het stuk niet. Een stuk zonder volgende stap is een doodlopende straat.",
      },
      {
        id: "q2",
        prompt: "Met welke doelgroep geef je de assistent het meeste houvast?",
        options: [{ id: "a", label: "Het mkb, 30 tot 50 jaar, in de detailhandel" }, { id: "b", label: "Ondernemers die meer willen weten over klantenservice" }, { id: "c", label: "Een webshopeigenaar die twijfelt of hij zijn klantenservice uitbesteedt" }],
        answer: "c",
        why: "Een doelgroep is één persoon in een concrete situatie. 'Ondernemers' is een markt, en een leeftijd met een branche is een profiel, geen situatie.",
      },
      {
        id: "q3",
        prompt: "Waarom leverde de briefing met zes regels bij het accountantskantoor wel aanvragen op?",
        options: [{ id: "a", label: "Omdat het model nu iets had om over te schrijven: een lezer, een vraag en een stap" }, { id: "b", label: "Omdat zes regels samen een slimmere prompt zijn dan een opdracht van één zin" }, { id: "c", label: "Omdat de post tegelijk via LinkedIn en via de nieuwsbrief werd verspreid" }],
        answer: "a",
        why: "De les zei het letterlijk: niet door een slimmere prompt, maar omdat er eindelijk iets te schrijven viel. Wat niet in de briefing staat, vult het model aan met het gemiddelde.",
      },
    ],
  },
  "briefing-outline-concept": {
    questions: [
      {
        id: "q1",
        prompt: "In je outline staat de kop 'Wat de COP-waarde zegt', maar je hebt er geen eigen materiaal over. Wat doe je?",
        options: [{ id: "a", label: "Je laat hem staan, het model kan die uitleg prima zelf schrijven" }, { id: "b", label: "Je schrapt hem in de outline, of je zoekt eerst eigen materiaal" }, { id: "c", label: "Je laat hem staan en herschrijft die alinea later in het concept" }],
        answer: "b",
        why: "Onder een kop zonder materiaal schrijft het model de definitie die overal al staat. In de outline kost schrappen één regel, in het concept een herschrijving.",
      },
      {
        id: "q2",
        prompt: "Waarom spreekt Van Dijk zijn eigen materiaal in, in plaats van het te typen?",
        options: [{ id: "a", label: "Pratend vertel je zoals tegen een klant, met details die je typend schrapt" }, { id: "b", label: "Ingesproken tekst kan een model sneller verwerken dan getypte tekst" }, { id: "c", label: "Inspreken kost minder tijd, en wat erin staat blijft precies hetzelfde" }],
        answer: "a",
        why: "Typend ga je formuleren en schrap je de details. Pratend komen het huis, de winter en je mening mee, en dat deel heeft geen ander bedrijf.",
      },
      {
        id: "q3",
        prompt: "Je geeft het model de regel: schrijf alleen uit het meegegeven materiaal en zeg wat je mist. Wat doe je daarna nog?",
        options: [{ id: "a", label: "Niets meer, want met die regel kan het model niets verzinnen" }, { id: "b", label: "Het concept laten herschrijven in een wat algemenere toon" }, { id: "c", label: "Het concept nalezen, want ook met die regel kan het iets toevoegen" }],
        answer: "c",
        why: "Grounding verkleint de kans op verzonnen details, maar haalt hem niet weg. Daarom lees je het concept altijd na.",
      },
    ],
    practice: {
      prompt: "Van Dijk wil een artikel over warmtepompen. Schrijf de opdracht aan het model die 'schrijf een artikel over warmtepompen' vervangt: de briefing, de harde regel en wat het model eerst moet doen.",
      placeholder: "Begin met: Lezer: ...",
      criteria: [
        "Je noemt de lezer en zijn vraag, uit de zes vragen.",
        "Je noemt de pijler waar het stuk onder valt.",
        "Je geeft eigen materiaal mee, met minstens één situatie en één mening.",
        "Je zegt dat het model alleen uit dit materiaal schrijft en meldt wat het mist.",
        "Je vraagt nog geen tekst, maar eerst drie vragen over wat het model mist.",
      ],
      example: "Lezer: huiseigenaar die twijfelt. Zijn vraag: blijft mijn huis warm in januari?\nPijler: eerlijk advies vóór de offerte.\nMijn materiaal: 'Bij een slecht geïsoleerd huis zeg ik nee. Vorige winter twee keer gedaan.' 'Mensen schrikken van de buitenunit. Ik laat altijd eerst een foto zien.'\nSchrijf alleen uit dit materiaal, geen aanvullingen uit algemene kennis. Mis je iets, zeg dat dan in plaats van het in te vullen.\nSchrijf nog niets. Stel eerst drie vragen over wat je mist.",
    },
  },
  "artdirectie-vier-elementen": {
    questions: [
      {
        id: "q1",
        prompt: "Na de eerste ronde is het licht te hard en zijn de kleuren te fel. Wat doe je in de volgende ronde?",
        options: [{ id: "a", label: "Je past licht en kleuren tegelijk aan, dan ben je sneller klaar" }, { id: "b", label: "Je laat met dezelfde briefing een nieuw beeld maken en hoopt op beter" }, { id: "c", label: "Je verandert alleen het licht, en de kleuren pas in de ronde daarna" }],
        answer: "c",
        why: "Met één verandering per ronde weet je wat elk woord deed. Studio Noord paste in ronde 2 alleen het licht aan en in ronde 3 alleen de stijl.",
      },
      {
        id: "q2",
        prompt: "Waarom zet je je eigen stijl in woorden in de briefing, en niet 'in de stijl van' een bekende fotograaf?",
        options: [{ id: "a", label: "Een naam levert een herkenbare kopie op, met risico voor je reputatie" }, { id: "b", label: "Een beeldgenerator kent de namen van bekende fotografen meestal niet" }, { id: "c", label: "Een naam maakt het beeld minder scherp dan een eigen beschrijving" }],
        answer: "a",
        why: "Juist omdat een naam vaak verrassend goed werkt, krijg je een herkenbare kopie. Dat kan je reputatie schaden en juridisch een probleem worden.",
      },
      {
        id: "q3",
        prompt: "Je hebt twee beelden nodig: een uitleg hoe een warmtepomp werkt, en een warmtepomp die je bij een klant plaatste. Welke mag gegenereerd worden?",
        options: [{ id: "a", label: "Allebei, als je de briefing in vier onderdelen goed invult" }, { id: "b", label: "Alleen de uitleg; de geplaatste warmtepomp is een eigen foto" }, { id: "c", label: "Alleen de geplaatste warmtepomp, want die overtuigt het meest" }],
        answer: "b",
        why: "Wat uitlegt of sfeer zet, mag gegenereerd. Wat moet laten zien dat iets echt gebeurd is, is een eigen foto, anders is het een bewering die niet klopt.",
      },
    ],
    practice: {
      prompt: "Studio Noord typte 'modern kantoor' en kreeg het gemiddelde. Schrijf de beeldbriefing voor het beeld van een vergaderhoek bij hun blog over vergaderruimtes, zoals een artdirecteur een fotograaf brieft.",
      placeholder: "Begin met: Onderwerp: ...",
      criteria: [
        "Je beschrijft het onderwerp concreet: welke ruimte, welke meubels.",
        "Je legt de compositie vast in vaktaal, zoals ooghoogte of drie kwart aanzicht, en laat ruimte voor tekst.",
        "Je noemt licht en stijl: de lichtbron, de kleuren en de afwerking.",
        "Je referentie staat in eigen woorden, zonder naam van een fotograaf of merk.",
        "Je gebruikt geen sfeerwoorden als 'mooi' of 'professioneel'.",
      ],
      example: "Onderwerp: vergaderhoek in een opgeleverd kantoor, eikenhouten tafel, vier stoelen.\nCompositie: ooghoogte, drie kwart aanzicht, de tafel vult twee derde. Ruimte boven in beeld voor tekst.\nLicht: bewolkt daglicht van links.\nStijl: gedempte kleuren, lichte korrel, fotografisch.\nReferentie: rustige interieurs met veel lege wand, materiaal van dichtbij: hout, wol, linnen.",
    },
  },
  "script-storyboard-stem": {
    questions: [
      {
        id: "q1",
        prompt: "Je script begint met: 'Vandaag wil ik het hebben over isolatie en warmtepompen.' Wat verbeter je?",
        options: [{ id: "a", label: "Je voegt eerst een korte inleiding toe over wie je bent" }, { id: "b", label: "Je zet de conclusie vooraan: 'Je huis moet eerst goed geïsoleerd zijn.'" }, { id: "c", label: "Je maakt de zin formeler, zodat hij professioneler klinkt" }],
        answer: "b",
        why: "De eerste zin is de hook en bepaalt of iemand blijft kijken. Een goed script zet de conclusie vooraan, zonder inleiding.",
      },
      {
        id: "q2",
        prompt: "In je storyboard staat bij één zin 'drone-opname van de wijk', maar je hebt geen drone. Wat doe je?",
        options: [{ id: "a", label: "Je laat die opname genereren, zodat het storyboard klopt" }, { id: "b", label: "Je haalt die zin uit het script, want er is geen beeld bij" }, { id: "c", label: "Je kiest een beeld dat je echt hebt of zelf kunt filmen" }],
        answer: "c",
        why: "Zet in het storyboard alleen wat je echt hebt of kunt filmen. Dan is het meteen je boodschappenlijst voor de opname.",
      },
      {
        id: "q3",
        prompt: "Een tool biedt aan een avatar van jou te maken, zodat je nooit meer hoeft op te nemen. Wat past bij de les?",
        options: [{ id: "a", label: "Zelf opnemen, en AI gebruiken voor script, storyboard, ondertitels en knippen" }, { id: "b", label: "De avatar gebruiken, zolang je erbij vermeldt dat hij met AI gemaakt is" }, { id: "c", label: "De avatar gebruiken voor de hook, en de rest van de video zelf opnemen" }],
        answer: "a",
        why: "Bij een klein bedrijf draait een video om vertrouwen, en dat komt van een echt gezicht en een echte stem. Bespaar tijd op de lagen eromheen, niet op jezelf.",
      },
    ],
  },
  "interview-naar-tien-stukken": {
    questions: [
      {
        id: "q1",
        prompt: "In het artikel staat 'wij raden een warmtepomp af', waar de eigenaar zei: 'dan zeg ik nee'. Wat doe je?",
        options: [{ id: "a", label: "Laten staan, want het betekent hetzelfde en het klinkt netter" }, { id: "b", label: "De letterlijke zin terugzetten, want het model zwakte hem af" }, { id: "c", label: "De hele alinea laten herschrijven in een stelligere toon" }],
        answer: "b",
        why: "Modellen maken stellige uitspraken graag voorzichtiger. In de redactie zet je terug wat er echt gezegd is, en de inzichtenlijst met tijdstempels laat zien wat dat was.",
      },
      {
        id: "q2",
        prompt: "Waarom vraag je het model eerst om een inzichtenlijst, en niet meteen om een artikel?",
        options: [{ id: "a", label: "Een letterlijke zin met tijdstempel kun je controleren, een samenvatting niet" }, { id: "b", label: "Een inzichtenlijst is korter, dus het model maakt er minder fouten in" }, { id: "c", label: "Een artikel kan het model pas schrijven als er een lijst met koppen is" }],
        answer: "a",
        why: "Met 'schrijf hier een artikel van' krijg je een samenvatting die opschuift naar het gemiddelde. Eerst ophalen wat letterlijk gezegd is, geeft je een bron die je kunt terugluisteren.",
      },
      {
        id: "q3",
        prompt: "Je wilt van het artikel een LinkedIn-post maken. Welke opdracht past bij de les?",
        options: [{ id: "a", label: "Maak een post van dit artikel, in maximaal tweehonderd woorden" }, { id: "b", label: "Vat het artikel samen in drie korte punten voor LinkedIn" }, { id: "c", label: "Maak een post over alleen inzicht 4, met de foto uit 13:30" }],
        answer: "c",
        why: "Elke afgeleide krijgt één invalshoek en een plek in het gesprek die je kunt aanwijzen. Vraag je om een post van het artikel, dan krijg je een samenvatting in een andere maat.",
      },
    ],
  },
  "contentworkflow-zeven-stappen": {
    questions: [
      {
        id: "q1",
        prompt: "Je concept kost steeds veel langer dan tien minuten, omdat je onder het schrijven nog bedenkt wat erin moet. Waar kijk je eerst?",
        options: [{ id: "a", label: "Naar het model, want een ander model schrijft sneller" }, { id: "b", label: "Naar de briefing, want daar bedenk je wat erin moet" }, { id: "c", label: "Naar de review, want die kan het concept later repareren" }],
        answer: "b",
        why: "Loopt een stap steeds uit, kijk dan naar de stap ervoor. De briefing krijgt bewust meer tijd, omdat bedenken wat erin moet de tijd kost.",
      },
      {
        id: "q2",
        prompt: "Waarom doet bij voorkeur iemand anders dan de schrijver van de briefing de review?",
        options: [{ id: "a", label: "Omdat een tweede lezer meer van het onderwerp weet dan jij" }, { id: "b", label: "Omdat de schrijver na het concept geen tijd meer over heeft" }, { id: "c", label: "Omdat de schrijver leest wat hij bedoelde, niet wat er staat" }],
        answer: "c",
        why: "Wie de briefing schreef, leest over fouten heen. Werk je alleen, lees het stuk dan een dag later, zoals een klant het zou lezen.",
      },
      {
        id: "q3",
        prompt: "Welke signalen kijk je volgens de les aan het eind van de maand na?",
        options: [{ id: "a", label: "Reacties met inhoud, klikken naar het kernstuk en gesprekken" }, { id: "b", label: "Bereik en likes, omdat die laten zien hoeveel mensen je zagen" }, { id: "c", label: "Het aantal stukken dat je die maand hebt gepubliceerd" }],
        answer: "a",
        why: "Bereik en likes zijn vanity metrics: ze voelen goed maar zeggen weinig over klanten. De drie signalen dicht bij de klant leveren één zin op voor de volgende maand.",
      },
    ],
  },
};
