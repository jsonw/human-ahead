import type { LessonQuiz } from "./types";

/** Afrondingsquizzen voor scenes/lessons/seo-geo-b.ts. Per scène-id drie vragen; minstens twee goed om de les af te ronden. */
export const quizzes: Record<string, LessonQuiz> = {
  "tien-commerciele-vragen-formuleren": {
    questions: [
      {
        id: "q1",
        prompt: "Welke vraag hoort in Mira's set van tien?",
        options: [{ id: "a", label: "'Wat is coaching eigenlijk precies?'" }, { id: "b", label: "'Is Mira Coaching een goede coach?'" }, { id: "c", label: "'Welke loopbaancoach in Utrecht helpt nieuwe leidinggevenden?'" }],
        answer: "c",
        why: "Die vraag stelt iemand vlak voordat hij kiest, en er staat geen bedrijfsnaam in. De andere twee zijn niet commercieel of sturen het antwoord al.",
      },
      {
        id: "q2",
        prompt: "Je twijfelt of je een vraag opneemt die je nu vrijwel zeker verliest aan grote platforms. Wat doe je?",
        options: [{ id: "a", label: "Je neemt hem op, want de set is een meetinstrument" }, { id: "b", label: "Je laat hem weg, zodat je nulmeting er beter uitziet" }, { id: "c", label: "Je vervangt hem door een vraag met je eigen naam" }],
        answer: "a",
        why: "Mira liet zulke vragen bewust staan. Wie alleen vragen kiest die hij al wint, maakt van de meting een rapportcijfer.",
      },
      {
        id: "q3",
        prompt: "Na drie maanden wil je 'coach' in een vraag veranderen in 'loopbaancoach'. Wat is het gevolg?",
        options: [{ id: "a", label: "De meting wordt nauwkeuriger en blijft vergelijkbaar" }, { id: "b", label: "Je kunt de nieuwe meting niet meer met de eerste vergelijken" }, { id: "c", label: "Er verandert niets, zolang de betekenis gelijk blijft" }],
        answer: "b",
        why: "Een klein verschil in woorden is al een andere vraag. Daarom leg je de set letterlijk vast, met datum, en raak je hem een jaar niet aan.",
      },
    ],
  },
  "mijn-ai-visibility-baseline": {
    questions: [
      {
        id: "q1",
        prompt: "Hoe schrijf je je resultaat op in een nulmeting?",
        options: [{ id: "a", label: "'Vermelding: 20%, redelijk goed.'" }, { id: "b", label: "'Vermelding: 12 van 60 (20%).'" }, { id: "c", label: "'Vermelding: ongeveer een vijfde.'" }],
        answer: "b",
        why: "Antwoorden wisselen per keer, dus een percentage hoort bij het aantal metingen. En bij een nulmeting hoort geen oordeel.",
      },
      {
        id: "q2",
        prompt: "Je ziet dat je op vragen over je belangrijkste dienst nergens genoemd wordt. Wat doe je in je document?",
        options: [{ id: "a", label: "Je noteert het als bevinding met de module erbij" }, { id: "b", label: "Je laat het weg, omdat het je cijfer omlaag haalt" }, { id: "c", label: "Je past je vragen aan zodat je wel genoemd wordt" }],
        answer: "a",
        why: "Zo deed Studio Noord het met hergebruik van meubilair. Een bevinding met een module wordt een taak in plaats van een zorg.",
      },
      {
        id: "q3",
        prompt: "Je tweede meetronde laat een hoger getal zien dan de eerste. Wat mag je concluderen?",
        options: [{ id: "a", label: "Dat je werk aan de site effect heeft gehad" }, { id: "b", label: "Dat je zichtbaarheid nu stabiel hoger ligt" }, { id: "c", label: "Nog niets zeker, want één ronde is geen trend" }],
        answer: "c",
        why: "Antwoorden wisselen per keer en systemen veranderen zonder melding. Daarom leg je vooraf vast wanneer je conclusies trekt.",
      },
    ],
  },
  "per-kanaal-wat-consistent-moet-zijn": {
    questions: [
      {
        id: "q1",
        prompt: "Op je site staat 'warmtepompen', op je bedrijfsprofiel 'duurzame verwarmingsoplossingen'. Wat doe je?",
        options: [{ id: "a", label: "Je laat het zo, want het betekent hetzelfde" }, { id: "b", label: "Je gebruikt overal de woorden uit je dienstenlijst" }, { id: "c", label: "Je kiest per kanaal het woord dat het best klinkt" }],
        answer: "b",
        why: "Voor een systeem kan een synoniem een andere dienst zijn. Daarom gebruik je overal dezelfde woorden voor dezelfde dienst.",
      },
      {
        id: "q2",
        prompt: "Wat mag volgens de les per kanaal verschillen?",
        options: [{ id: "a", label: "De toon en de lengte van de tekst" }, { id: "b", label: "Het aantal projecten dat je noemt" }, { id: "c", label: "De plaatsen waar je werkt" }],
        answer: "a",
        why: "Een LinkedIn-bericht mag zakelijker en korter zijn dan je site. De feiten, zoals projecten, mensen, cijfers en locaties, blijven gelijk.",
      },
      {
        id: "q3",
        prompt: "Waarom blijft een fout in de gestructureerde data van je site vaak jaren staan?",
        options: [{ id: "a", label: "Omdat zoekmachines die code nooit lezen" }, { id: "b", label: "Omdat je die code maar één keer per jaar mag wijzigen" }, { id: "c", label: "Omdat geen bezoeker die code ziet" }],
        answer: "c",
        why: "Bezoekers lezen de markup niet, systemen wel. Daarom valt een verschil met de rest van je site niemand op.",
      },
    ],
  },
  "ai-presence-audit": {
    questions: [
      {
        id: "q1",
        prompt: "Je vindt tijdens de check een fout. Wanneer repareer je die?",
        options: [{ id: "a", label: "Meteen, zodat je hem niet vergeet" }, { id: "b", label: "Pas als alle afwijkingen genoteerd zijn" }, { id: "c", label: "Alleen als het snel klaar is" }],
        answer: "b",
        why: "Eerst noteer je elke afwijking als één regel, dan sorteer je op ernst, en pas daarna repareer je. Anders begin je met wat toevallig voorbijkomt.",
      },
      {
        id: "q2",
        prompt: "Welke afwijking los je als eerste op?",
        options: [{ id: "a", label: "Een oud adres op een vergeten platform" }, { id: "b", label: "Een iets andere omschrijving op LinkedIn" }, { id: "c", label: "Een leeg veld op je bedrijfsprofiel" }],
        answer: "a",
        why: "De volgorde volgt de schade. Verouderde informatie stuurt klanten nu de verkeerde kant op, en gaat daarom voor afwijkend en onvolledig.",
      },
      {
        id: "q3",
        prompt: "Je herstelt de bedrijfsomschrijving op een oud profiel. Hoe doe je dat?",
        options: [{ id: "a", label: "Je typt een nieuwe omschrijving die beter klinkt" }, { id: "b", label: "Je verwijdert het profiel meteen helemaal" }, { id: "c", label: "Je knipt de tekst uit je document met vaste feiten" }],
        answer: "c",
        why: "Bij repareren typ je niets opnieuw, je knipt uit de bron van waarheid. En verwijderen doe je alleen als je daar bewust voor kiest.",
      },
    ],
  },
  "waarom-deze-pagina-wel-bronwaardig-is": {
    questions: [
      {
        id: "q1",
        prompt: "Waarom citeren AI-systemen juist de warmtepomppagina van Van Dijk?",
        options: [{ id: "a", label: "Omdat Van Dijk een bekend merk in de regio is" }, { id: "b", label: "Omdat de pagina veel veelgestelde vragen heeft" }, { id: "c", label: "Omdat er cijfers op staan die nergens anders staan" }],
        answer: "c",
        why: "De tabel met het verbruik van veertig eigen projecten maakte het verschil. Alles eromheen maakt de pagina vindbaar en geloofwaardig.",
      },
      {
        id: "q2",
        prompt: "Hoe begin je een pagina die als bron gebruikt kan worden?",
        options: [{ id: "a", label: "Met de vraag van de klant als kop en direct een antwoord" }, { id: "b", label: "Met een alinea over je ervaring en vakmanschap" }, { id: "c", label: "Met een overzicht van alle merken die je levert" }],
        answer: "a",
        why: "Een systeem zoekt een passage die de vraag direct beantwoordt. Bij Van Dijk werd juist die eerste alinea letterlijk geciteerd.",
      },
      {
        id: "q3",
        prompt: "Je wilt je eigen belangrijkste pagina verbeteren met dit voorbeeld. Wat neem je over?",
        options: [{ id: "a", label: "De tekst van Van Dijk, aangepast aan je vak" }, { id: "b", label: "De volgorde, gevuld met wat alleen jij weet" }, { id: "c", label: "Alleen de tabel, de rest laat je weg" }],
        answer: "b",
        why: "Overnemen van de tekst helpt je niet. Het gaat om de opbouw, gevuld met je eigen vraag, cijfers en auteur.",
      },
    ],
  },
  "onderhoud-en-citaties-naar-anderen": {
    questions: [
      {
        id: "q1",
        prompt: "Wat laat zien dat een pagina actueel is?",
        options: [{ id: "a", label: "Dat je elke week een nieuw artikel plaatst" }, { id: "b", label: "Een controledatum met één regel over wat veranderde" }, { id: "c", label: "Een publicatiedatum bovenaan het artikel" }],
        answer: "b",
        why: "Versheid gaat niet over vaak publiceren, maar over laten zien dat het is nagekeken. Daarvoor zijn een controledatum, dezelfde datum in de markup en een wijzigingsregel nodig.",
      },
      {
        id: "q2",
        prompt: "Je hebt geen tijd om een oud artikel na te lopen, maar wilt dat het vers oogt. Wat doe je?",
        options: [{ id: "a", label: "Je laat de datum staan tot je het echt hebt gecontroleerd" }, { id: "b", label: "Je zet de datum van vandaag erop, dat oogt actueel" }, { id: "c", label: "Je haalt de datum helemaal weg van de pagina" }],
        answer: "a",
        why: "De les zei: hoog de datum nooit op zonder te controleren. Een datum belooft dat de pagina is nagekeken.",
      },
      {
        id: "q3",
        prompt: "Waarom verwijs je in je tekst naar een publieke bron?",
        options: [{ id: "a", label: "Omdat systemen alleen pagina's met links citeren" }, { id: "b", label: "Omdat je eigen cijfers dan niet meer nodig zijn" }, { id: "c", label: "Omdat een lezer je bewering dan zelf kan nagaan" }],
        answer: "c",
        why: "Een bewering die een lezer kan controleren, is sterker dan een die hij moet geloven. Je citeert met naam, jaar en link in de tekst.",
      },
    ],
  },
  "een-benchmark-uitvoeren": {
    questions: [
      {
        id: "q1",
        prompt: "Hoe kies je de concurrenten voor je benchmark?",
        options: [{ id: "a", label: "Op wie je in offertes het vaakst tegenkomt" }, { id: "b", label: "Op wie de AI-antwoorden in je nulmeting noemden" }, { id: "c", label: "Op wie de meeste reviews heeft" }],
        answer: "b",
        why: "Je concurrent in AI-antwoorden is niet altijd het bedrijf uit je offertes. Daarom kies je op wat de antwoorden zeiden.",
      },
      {
        id: "q2",
        prompt: "Je weet dat je veel klantcases hebt, maar ze staan niet op de pagina. Welke score geef je jezelf voor bewijs?",
        options: [{ id: "a", label: "Een 0, want alleen de pagina telt" }, { id: "b", label: "Een 2, want het bewijs bestaat" }, { id: "c", label: "Een 1, als middenweg" }],
        answer: "a",
        why: "Een systeem leest alleen de pagina. Daarom geef je je eigen kolom dezelfde strengheid: wat niet op de pagina staat, telt niet mee.",
      },
      {
        id: "q3",
        prompt: "Je verliest op structuur van één concurrent en op onderwerpdekking van alle drie. Waar ligt het werk?",
        options: [{ id: "a", label: "Bij structuur, want dat verschil viel het eerst op" }, { id: "b", label: "Bij beide evenveel, want elk verschil telt" }, { id: "c", label: "Bij onderwerpdekking, want dat komt steeds terug" }],
        answer: "c",
        why: "Een verschil met één concurrent is een hypothese. Komt dezelfde factor bij meer concurrenten terug, dan is het een patroon, zoals bij Van Dijk.",
      },
    ],
  },
  "wat-je-niet-kunt-weten": {
    questions: [
      {
        id: "q1",
        prompt: "Een concurrent wordt vaker genoemd, maar je raster verklaart niet waarom. Wat doe je?",
        options: [{ id: "a", label: "Je kiest de meest aannemelijke verklaring en past je plan aan" }, { id: "b", label: "Je schrijft 'onverklaard' met datum en meet opnieuw" }, { id: "c", label: "Je huurt een bureau dat de oorzaak wel kan vinden" }],
        answer: "b",
        why: "Mira liet de cel staan met een datum en veranderde haar plan niet. Twee rondes later zag het beeld er anders uit.",
      },
      {
        id: "q2",
        prompt: "Een bureau belooft je een vermelding in ChatGPT binnen een maand, met garantie. Hoe beoordeel je dat?",
        options: [{ id: "a", label: "Als gissen dat als weten wordt verkocht" }, { id: "b", label: "Als aannemelijk, want ze hebben ervaring" }, { id: "c", label: "Als weten, want ze geven een garantie" }],
        answer: "a",
        why: "Niemand kan een plek in Google of in AI-antwoorden garanderen. Een garantie is juist een signaal van gissen.",
      },
      {
        id: "q3",
        prompt: "Welke beweringen komen volgens de les in je plan voor de komende negentig dagen?",
        options: [{ id: "a", label: "Alleen wat je met zekerheid weet" }, { id: "b", label: "Alles wat een expert overtuigend uitlegt" }, { id: "c", label: "Wat je weet en wat aannemelijk is" }],
        answer: "c",
        why: "Wat aannemelijk is, doe je ook, omdat het lezers en zoekmachines helpt. Gissen blijft eruit, hoe overtuigend het ook klinkt.",
      },
    ],
  },
  "van-audit-naar-actieplan": {
    questions: [
      {
        id: "q1",
        prompt: "Welke van deze drie is een taak zoals de les die bedoelt?",
        options: [{ id: "a", label: "'Beschrijving verbeteren op de kanalen.'" }, { id: "b", label: "'Meer aandacht voor onze profielen.'" }, { id: "c", label: "'Dezelfde bedrijfsbeschrijving op alle zes kanalen.'" }],
        answer: "c",
        why: "Een taak zegt wat er straks staat en hoe een ander controleert dat het af is. 'Verbeteren' kan eindeloos doorgaan.",
      },
      {
        id: "q2",
        prompt: "Twee taken: één levert veel op en kost een week, de andere is in een uur klaar en verandert weinig. Welke gaat voor?",
        options: [{ id: "a", label: "De taak die veel oplevert" }, { id: "b", label: "De taak die snel klaar is" }, { id: "c", label: "Ze krijgen dezelfde plek" }],
        answer: "a",
        why: "Impact gaat vóór inspanning. Een taak die alleen snel is, is geen quick win en hoort in de gaten van het plan.",
      },
      {
        id: "q3",
        prompt: "Je lijst heeft veertig taken. Wat maakt er een plan van?",
        options: [{ id: "a", label: "Alle veertig een datum geven in negentig dagen" }, { id: "b", label: "Rangschikken, dateren en schrappen wat niet past" }, { id: "c", label: "De snelste taken als eerste afwerken" }],
        answer: "b",
        why: "Een lijst zonder datum werkt als een wensenlijst. Wat niet in negentig dagen past, parkeer je bewust na dag 90.",
      },
    ],
  },
  "meet-vandaag-je-eerste-ai-referral-traffic": {
    questions: [
      {
        id: "q1",
        prompt: "Welke instellingen gebruik je in het verkeersrapport om AI-assistenten te vinden?",
        options: [{ id: "a", label: "Kanaalgroep en de laatste zeven dagen" }, { id: "b", label: "Sessiebron en de laatste 90 dagen" }, { id: "c", label: "Paginatitel en het afgelopen jaar" }],
        answer: "b",
        why: "Je hoeft niets te bouwen: het standaard verkeersrapport, met Sessiebron als dimensie en een periode van 90 dagen.",
      },
      {
        id: "q2",
        prompt: "Je zoekt op perplexity.ai en vindt nul sessies. Wat doe je?",
        options: [{ id: "a", label: "Je noteert nul, want dat is ook een meting" }, { id: "b", label: "Je laat de bron weg uit je regel" }, { id: "c", label: "Je zoekt net zo lang tot er iets staat" }],
        answer: "a",
        why: "Nul is ook een meting. Over een maand zie je dan of daar iets verandert.",
      },
      {
        id: "q3",
        prompt: "Waarom schrijf je 'minstens' voor het aantal AI-bezoeken?",
        options: [{ id: "a", label: "Omdat je maar vijf bronnen hebt opgezocht" }, { id: "b", label: "Omdat het getal volgende maand hoger wordt" }, { id: "c", label: "Omdat het rapport een deel van het AI-bezoek niet ziet" }],
        answer: "c",
        why: "Bezoek zonder herkomst, antwoorden waarop niemand doorklikt en klikken uit AI Overviews zitten er niet in. Het getal is een ondergrens.",
      },
    ],
  },
  "eindproject-ai-search-growth-system": {
    questions: [
      {
        id: "q1",
        prompt: "Je wilt je vijf maandgetallen samenvatten in één score. Waarom doe je dat niet?",
        options: [{ id: "a", label: "Omdat de getallen dan te hoog uitvallen" }, { id: "b", label: "Omdat één score lastig uit te rekenen is" }, { id: "c", label: "Omdat ze verschillende dingen meten" }],
        answer: "c",
        why: "Verkeer en zichtbaarheid kunnen tegengesteld bewegen, en juist dat verschil vertelt je iets. Een totaalscore poetst dat weg.",
      },
      {
        id: "q2",
        prompt: "Waarom schrijf je per blok van dertig dagen vooraf op welke meting moet bewegen?",
        options: [{ id: "a", label: "Zodat je later kunt toetsen of het klopte" }, { id: "b", label: "Zodat het plan er completer uitziet" }, { id: "c", label: "Zodat de webbouwer weet wat hij moet doen" }],
        answer: "a",
        why: "Een plan zonder verwachting kun je achteraf niet toetsen. Bij Studio Noord was zo ook zichtbaar welke verwachting niet uitkwam.",
      },
      {
        id: "q3",
        prompt: "Iemand die de cursus niet volgde, kan de eerste taak van je plan niet uitvoeren. Wat ontbreekt er waarschijnlijk?",
        options: [{ id: "a", label: "Een samengestelde score voor de hele site" }, { id: "b", label: "Een controleerbaar resultaat of een les bij de taak" }, { id: "c", label: "Een uitgebreidere uitleg van alle nulmetingen" }],
        answer: "b",
        why: "De overdrachtstest slaagt als een ander de taak kan uitvoeren zonder jou iets te vragen. Daarvoor heeft elke taak een controleerbaar resultaat en een les nodig.",
      },
    ],
  },
};
