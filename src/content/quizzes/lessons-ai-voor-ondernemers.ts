import type { LessonQuiz } from "./types";

/** Afrondingsquizzen voor lessons/ai-voor-ondernemers.ts. Per scène-id drie vragen; minstens twee goed om de les af te ronden. */
export const quizzes: Record<string, LessonQuiz> = {
  "chatbots-en-ai-assistants": {
    questions: [
      {
        id: "q1",
        prompt: "Een klant typt in de websitechat 'Doen jullie warmtepompen?' en krijgt 'Ik heb u niet begrepen. Kies een onderwerp.' Wat voor venster is dit?",
        options: [
          { id: "a", label: "Een FAQ-bot met vooraf ingetypte antwoorden." },
          { id: "b", label: "Een chat-assistent zonder je eigen documenten." },
          { id: "c", label: "Een assistent met context die nog moet leren." },
        ],
        answer: "a",
        why: "Een FAQ-bot is een beslisboom die trefwoorden herkent. Hij verzint niets, maar begrijpt ook niets, net als de websitechatbot van Van Dijk in de les.",
      },
      {
        id: "q2",
        prompt: "Je assistent geeft een algemeen antwoord op een vraag over je eigen diensten. Wat probeer je eerst?",
        options: [
          { id: "a", label: "Een duurder abonnement met een zwaarder model." },
          { id: "b", label: "Dezelfde vraag nog een keer anders stellen." },
          { id: "c", label: "Je prijslijst en standaardantwoorden meegeven." },
        ],
        answer: "c",
        why: "Het verschil zit niet in het model, maar in wat het te lezen krijgt. Met een projectmap vol eigen materiaal schreef de assistent van Van Dijk opeens als het bedrijf zelf.",
      },
      {
        id: "q3",
        prompt: "Waarom kijk je bij je eigen assistent wat hij onthoudt?",
        options: [
          { id: "a", label: "Omdat een assistent met geheugen altijd beter antwoordt." },
          { id: "b", label: "Omdat een geheugen ook bewaart wat je over klanten zegt." },
          { id: "c", label: "Omdat je zonder geheugen geen projectmap kunt maken." },
        ],
        answer: "b",
        why: "Wat een assistent onthoudt, bepaalt ook wat er over je bedrijf en je klanten wordt bewaard. Daarom controleer je de instellingen voor geheugen en gegevens.",
      },
    ],
  },
  "reasoning-modellen": {
    questions: [
      {
        id: "q1",
        prompt: "Je wilt een mail aan een klant wat vriendelijker laten klinken. Welk model kies je?",
        options: [
          { id: "a", label: "Het reasoning-model, want dat denkt eerst na." },
          { id: "b", label: "Het standaardmodel, want dat is snel en sterk in toon." },
          { id: "c", label: "Maakt niet uit, ze zijn hier allebei even snel." },
        ],
        answer: "b",
        why: "Toon, stijl, herschrijven en samenvatten zijn het werk van het standaardmodel. Mira kreeg zo meteen een warmere alinea, zonder een minuut te wachten.",
      },
      {
        id: "q2",
        prompt: "Je plant tien afspraken in je vrije middagen, met klanten die op vaste dagen niet kunnen. Welk model past?",
        options: [
          { id: "a", label: "Het reasoning-model, want er gelden voorwaarden tegelijk." },
          { id: "b", label: "Het standaardmodel, want het is maar een planning." },
          { id: "c", label: "Geen van beide, want een planning kan AI niet maken." },
        ],
        answer: "a",
        why: "Deze taak heeft afhankelijke stappen en voorwaarden die tegelijk gelden. Bij twee of meer van de drie kenmerken loont het om het model eerst te laten nadenken.",
      },
      {
        id: "q3",
        prompt: "Je vraagt een model om rustig na te denken over het uurtarief van een concurrent. Wat levert dat op?",
        options: [
          { id: "a", label: "Een betrouwbaarder tarief, omdat het langer heeft nagedacht." },
          { id: "b", label: "Hetzelfde antwoord als zonder nadenken, alleen sneller." },
          { id: "c", label: "Een beredeneerd antwoord dat toch verzonnen kan zijn." },
        ],
        answer: "c",
        why: "Tussenstappen zijn ook voorspelde tekst en geven geen nieuwe kennis. Bij een feit dat het model niet heeft, helpt zoeken of vragen, en nadenken niet.",
      },
    ],
  },
  "ai-agi-en-superintelligence": {
    questions: [
      {
        id: "q1",
        prompt: "Een collega laat zien hoe ze met een assistent een verslag uit een rommelig klantgesprek haalt. In welk bakje hoort dat?",
        options: [
          { id: "a", label: "Aangetoond: je kunt het vandaag zelf testen." },
          { id: "b", label: "In ontwikkeling: het is maar één voorbeeld." },
          { id: "c", label: "Speculatie: je weet niet of het zo blijft." },
        ],
        answer: "a",
        why: "Kun je het vandaag op een eigen taak uitproberen, dan is het aangetoond. Sam probeerde het dezelfde middag zelf, en wist na een uur of het voor haar werk goed genoeg was.",
      },
      {
        id: "q2",
        prompt: "Een leverancier toont een strakke demo van een functie die interieurs ontwerpt uit een plattegrond. Wat doe je?",
        options: [
          { id: "a", label: "Je koopt het, want de demo laat zien dat het werkt." },
          { id: "b", label: "Je negeert het, want een demo is altijd speculatie." },
          { id: "c", label: "Je vraagt een proef op je eigen plattegronden." },
        ],
        answer: "c",
        why: "Een demo laat het beste geval zien, uitgekozen door de maker. Sam oordeelde pas na een proef op haar eigen plattegronden, ook een scheve jaren-30-woning.",
      },
      {
        id: "q3",
        prompt: "In een podcast hoor je dat jouw vak 'onvermijdelijk' verdwijnt. Wat doe je ermee?",
        options: [
          { id: "a", label: "Je past je plannen voor volgend jaar meteen aan." },
          { id: "b", label: "Je ziet het als speculatie en beslist op eigen tests." },
          { id: "c", label: "Je zoekt een tweede expert die het bevestigt." },
        ],
        answer: "b",
        why: "Woorden als 'onvermijdelijk' wijzen bijna altijd op speculatie, ook van een bekende stem. Je beslist op bakje één: wat je zelf kunt testen.",
      },
    ],
  },
  "het-speelveld-openai-anthropic-google-en-open-modellen": {
    questions: [
      {
        id: "q1",
        prompt: "Je team werkt in Google Workspace. Een ander model scoort iets hoger op een test, maar zit in een losse app. Wat ligt het meest voor de hand?",
        options: [
          { id: "a", label: "Iedereen overzetten naar het model met de hoogste score." },
          { id: "b", label: "Gemini als standaard houden en het andere per taak testen." },
          { id: "c", label: "Beide naast elkaar gebruiken voor alle taken." },
        ],
        answer: "b",
        why: "Een prima model in software die je team al gebruikt, levert vaak meer op dan een beter model in een losse app. Zo besliste Sam ook bij Studio Noord: per taak.",
      },
      {
        id: "q2",
        prompt: "Wat is Microsoft Copilot in de indeling van deze les?",
        options: [
          { id: "a", label: "Een kanaal: het brengt modellen naar Word, Outlook en Teams." },
          { id: "b", label: "Een modelmaker, net als OpenAI en Anthropic." },
          { id: "c", label: "Een open model dat je zelf kunt laten draaien." },
        ],
        answer: "a",
        why: "Copilot is de plek in je dagelijkse software waar AI verschijnt. Het draait onder meer op modellen van OpenAI, en is daarom een kanaal en geen modelmaker.",
      },
      {
        id: "q3",
        prompt: "Je leest: 'Je assistent krijgt gedeelde projectmappen.' Over welke laag gaat dit bericht?",
        options: [
          { id: "a", label: "Over het model, de motor eronder." },
          { id: "b", label: "Over het kanaal waar AI verschijnt." },
          { id: "c", label: "Over het product, de app eromheen." },
        ],
        answer: "c",
        why: "Projecten, geheugen, bijlagen en delen zitten in het product. Op de kaart van Studio Noord was dit zo'n bericht dat iets verandert aan het werk van morgen.",
      },
    ],
  },
  "search-first-ai-producten": {
    questions: [
      {
        id: "q1",
        prompt: "Wat bepaalt vooral wat er in het antwoord van een AI-zoekmachine staat?",
        options: [
          { id: "a", label: "Hoe slim het taalmodel achter de zoekmachine is." },
          { id: "b", label: "Welke pagina's het product kiest om te lezen." },
          { id: "c", label: "Hoe precies je de vraag hebt opgeschreven." },
        ],
        answer: "b",
        why: "De derde stap bepaalt alles: het model antwoordt op basis van de handvol pagina's die het product koos, en weegt een oude blog niet vanzelf lager dan een officiële pagina.",
      },
      {
        id: "q2",
        prompt: "Je AI-zoekmachine noemt een subsidiebedrag met vier bronnen eronder. Eén ervan is een blog van twee jaar oud. Wat doe je?",
        options: [
          { id: "a", label: "Je neemt het bedrag over, want er staan vier bronnen bij." },
          { id: "b", label: "Je stelt de vraag nog eens aan een gewone assistent." },
          { id: "c", label: "Je opent de officiële bron en vergelijkt het bedrag." },
        ],
        answer: "c",
        why: "Een antwoord is een goed startpunt en een slecht eindpunt. De eigenaar van Van Dijk ontdekte zo in vijf minuten dat het tweede bedrag uit de oude blog kwam.",
      },
      {
        id: "q3",
        prompt: "Je wilt je aantekeningen omzetten in een nette werkbon. Kies je een AI-zoekmachine?",
        options: [
          { id: "a", label: "Nee, dit is een vormvraag en zoeken voegt ruis toe." },
          { id: "b", label: "Ja, met bronnen erbij wordt elke tekst beter." },
          { id: "c", label: "Ja, want dan worden de vaktermen nagekeken." },
        ],
        answer: "a",
        why: "Herschrijven en ordenen zijn vormvragen zonder bronnen. Daar kies je een gewone assistent; een AI-zoekmachine is er voor feitvragen.",
      },
    ],
  },
  "kies-je-eigen-standaardtool": {
    questions: [
      {
        id: "q1",
        prompt: "Welke taak is geschikt om je standaardtool mee te kiezen?",
        options: [
          { id: "a", label: "Marketing en social media in het algemeen." },
          { id: "b", label: "Uitzoeken wat de concurrent deze maand doet." },
          { id: "c", label: "Wekelijkse klantupdate uit de projectnotities." },
        ],
        answer: "c",
        why: "Een goede taak komt elke week terug, is concreet en je kunt zelf beoordelen of het resultaat goed is. 'Marketing' is geen taak, en wat een concurrent doet kun je niet beoordelen zonder bron.",
      },
      {
        id: "q2",
        prompt: "Product B gebruikt je input voor training, behalve bij het zakelijke abonnement, en dat heb je niet. Wat betekent dat?",
        options: [
          { id: "a", label: "B valt af voor alle drie de taken." },
          { id: "b", label: "B valt af voor taken met klantgegevens." },
          { id: "c", label: "B mag blijven als je voorzichtig typt." },
        ],
        answer: "b",
        why: "Een product dat een poort niet haalt, valt af voor die taak en niet voor alle taken. In de les viel B af voor het gespreksverslag, maar bleef het in de race voor de rest.",
      },
      {
        id: "q3",
        prompt: "Na de proef komen twee producten even goed uit. Hoe kies je?",
        options: [
          { id: "a", label: "Het product dat in je dagelijkse software zit." },
          { id: "b", label: "Het product dat bovenaan een ranglijst staat." },
          { id: "c", label: "Het product met de laagste prijs per account." },
        ],
        answer: "a",
        why: "Bij een gelijke uitslag kies je het product in de software waar je team al werkt. Twijfel je nog, dan herbeoordeel je na drie maanden.",
      },
    ],
  },
  "operations-administratie-en-research": {
    questions: [
      {
        id: "q1",
        prompt: "Welke van deze kantoortaken geef je aan een assistent?",
        options: [
          { id: "a", label: "De btw over een offerte uitrekenen." },
          { id: "b", label: "Inkomende mail labelen op onderwerp." },
          { id: "c", label: "Facturen aan betalingen koppelen." },
        ],
        answer: "b",
        why: "Labelen controleer je door te lezen, en daar is een taalmodel sterk in. Btw en afletteren moet je narekenen; dat werk hoort bij software die rekent.",
      },
      {
        id: "q2",
        prompt: "Een monteur noemt in zijn spraakbericht geen typenummer. Wat moet de assistent op de werkbon zetten?",
        options: [
          { id: "a", label: "Niets: het veld blijft leeg en gemarkeerd." },
          { id: "b", label: "Het typenummer dat het meest voorkomt." },
          { id: "c", label: "Het typenummer van de vorige klus." },
        ],
        answer: "a",
        why: "Wat ontbreekt, blijft leeg. Anders vult een taalmodel een veld met iets wat waarschijnlijk klinkt, zoals een typenummer dat de monteur nooit noemde.",
      },
      {
        id: "q3",
        prompt: "Je assistent koppelde facturen aan betalingen, en het ging bijna altijd goed. Waarom stop je daar toch mee?",
        options: [
          { id: "a", label: "Omdat de assistent te traag is met lange lijsten." },
          { id: "b", label: "Omdat een boekhoudpakket betere mails schrijft." },
          { id: "c", label: "Omdat een fout bedrag er even netjes uitziet." },
        ],
        answer: "c",
        why: "Bij Van Dijk zag een foute koppeling er net zo netjes uit als een goede, en dat bleek pas bij de kwartaalafsluiting. 'Meestal goed' is in een boekhouding niet genoeg.",
      },
    ],
  },
  "content-software-en-kenniswerk": {
    questions: [
      {
        id: "q1",
        prompt: "Je vraagt een assistent zonder verder materiaal om een nieuwsbrief over je vak. Wat krijg je waarschijnlijk?",
        options: [
          { id: "a", label: "Een tekst die precies klinkt zoals jij schrijft." },
          { id: "b", label: "Een correct maar algemeen verhaal, het gemiddelde." },
          { id: "c", label: "Een tekst vol fouten die je niet kunt gebruiken." },
        ],
        answer: "b",
        why: "Zonder materiaal heeft het model niets om op te bouwen. Daarom begon Mira met haar vorige nieuwsbrieven en notities, en vroeg ze eerst om een outline.",
      },
      {
        id: "q2",
        prompt: "Je intakeformulier werkt intern. Volgende week wil je het op je website zetten, met antwoorden in een gratis dienst op je persoonlijke account. Wat eerst?",
        options: [
          { id: "a", label: "Regelen waar de gegevens staan, wie erbij kan en wie het bijhoudt." },
          { id: "b", label: "Het nog twee keer testen met een verzonnen cliënt." },
          { id: "c", label: "Niets, want het werkt en is al met cliënten getest." },
        ],
        answer: "a",
        why: "Op trede drie verschuift de vraag van 'werkt het?' naar 'wie is verantwoordelijk?'. Kun je die vragen niet beantwoorden, dan blijft het formulier op trede twee.",
      },
      {
        id: "q3",
        prompt: "Wat maakt een nieuwsbrief die AI voor je opzette de moeite van het lezen waard?",
        options: [
          { id: "a", label: "Een langere tekst met meer feiten over het onderwerp." },
          { id: "b", label: "Een tweede AI-tool die de tekst nog eens herschrijft." },
          { id: "c", label: "Je eigen standpunt en een voorbeeld uit je praktijk." },
        ],
        answer: "c",
        why: "Algemene, correcte informatie bestaat al. Mira voegde een uitspraak van een cliënt, met toestemming, en haar eigen standpunt toe; zonder die regels kon iedere coach de nieuwsbrief versturen.",
      },
    ],
  },
  "gebruik-hier-geen-ai-voor": {
    questions: [
      {
        id: "q1",
        prompt: "Je hebt dertig sollicitaties en wilt sneller bepalen wie op gesprek mag. Wat is de beste aanpak?",
        options: [
          { id: "a", label: "AI rangschikt ze, en jij kijkt alleen naar de top vijf." },
          { id: "b", label: "AI vat elke sollicitatie samen, en jij beslist zelf." },
          { id: "c", label: "AI beslist, maar jij legt de criteria vooraf vast." },
        ],
        answer: "b",
        why: "Kandidaten rangschikken is een beslissing over mensen. AI mag ondersteunen met samenvattingen zonder score of rangorde, maar de recruiter beslist.",
      },
      {
        id: "q2",
        prompt: "Een monteur van je bedrijf sloot een leiding verkeerd aan en er is lekkage. Hoe schrijf je de excuusmail?",
        options: [
          { id: "a", label: "Zelf, met wat er misging en wat je eraan doet." },
          { id: "b", label: "Met AI, want dan klinkt het netjes en zakelijk." },
          { id: "c", label: "Met een standaardtekst die je vaker gebruikt." },
        ],
        answer: "a",
        why: "Hier gaat de relatie voor. De klant merkt of iemand echt de moeite nam, zoals in de les: zeggen wat de monteur fout deed en morgen zelf langskomen.",
      },
      {
        id: "q3",
        prompt: "Waarom zet je bij elke taak op je niet-lijst de reden erbij?",
        options: [
          { id: "a", label: "Omdat de AI-verordening dat voor elke lijst verplicht." },
          { id: "b", label: "Zodat je de lijst later makkelijker kunt inkorten." },
          { id: "c", label: "Zodat je team het ook op nieuwe situaties toepast." },
        ],
        answer: "c",
        why: "Wie weet waarom iets op de lijst staat, kan dat ook toepassen op een situatie die er niet op staat. Daarom staat bij elke regel persoon, cijfers of vertrouwen.",
      },
    ],
  },
  "tien-kansen-voor-je-bedrijf": {
    questions: [
      {
        id: "q1",
        prompt: "Welke regel op je lijst is een kans die je kunt inschatten, plannen en meten?",
        options: [
          { id: "a", label: "Iets met AI doen voor de klantenservice, zodra daar tijd voor is." },
          { id: "b", label: "Intakesamenvatting in 10 in plaats van 40 minuten, twee keer per week." },
          { id: "c", label: "Eén AI-tool kiezen voor de hele administratie van het bedrijf." },
        ],
        answer: "b",
        why: "Een kans is een taak met een tijdwinst en een frequentie. Een afdeling, een wens of een tool kun je niet inschatten en later ook niet meten.",
      },
      {
        id: "q2",
        prompt: "Waar vind je de grootste tijdvreters vaak?",
        options: [
          { id: "a", label: "In het werk tussen de afspraken, zonder agendablok." },
          { id: "b", label: "In de lange vergaderingen die als blok in je agenda staan." },
          { id: "c", label: "In de taken waar je team het meest over klaagt." },
        ],
        answer: "a",
        why: "Het verslag na een gesprek, de mails en de intakesamenvatting staan meestal niet in de agenda. Bij de coach in de les zaten juist daar de grootste tijdvreters.",
      },
      {
        id: "q3",
        prompt: "Een collega zet 'facturen optellen aan het eind van de maand' op de lijst. Wat doe je ermee?",
        options: [
          { id: "a", label: "Erop laten, want het kost elke maand veel tijd." },
          { id: "b", label: "Erop laten, als je eerst materiaal verzamelt." },
          { id: "c", label: "Eraf halen, want het is rekenen en geen patroon." },
        ],
        answer: "c",
        why: "Het eerste filter vraagt of iets een patroon is. Opzoeken, berekenen of beslissen gaat eruit; in de les viel 'facturen optellen' om die reden af.",
      },
    ],
    practice: {
      prompt: "In de ruwe takenlijst van de coach staan nog losse woorden als 'verslagen' en 'mails'. Herschrijf die twee notities als kansen in de vaste vorm uit de les.",
      placeholder: "[taak] in [tijd met AI] in plaats van [tijd nu], [hoe vaak]",
      criteria: [
        "Je beschrijft een taak, geen afdeling of wens zoals 'AI voor marketing'.",
        "Je noemt de tijd met AI en de tijd nu, allebei als getal, ook als het een schatting is.",
        "Je zegt hoe vaak de taak voorkomt, bijvoorbeeld per week.",
        "Je kiest werk dat een patroon is en dat je in een minuut kunt controleren.",
        "Je kans staat niet op je niet-lijst, zoals beslissen wie voorgaat op de wachtlijst.",
      ],
      example: "1. Het gespreksverslag na een klantafspraak in tien minuten in plaats van een half uur, drie keer per week.\n2. Afspraak-verzetmails in vijf minuten in plaats van vijftien, vier keer per week.",
    },
  },
  "rangschikken-en-kiezen": {
    questions: [
      {
        id: "q1",
        prompt: "Een opvolgmail na een kennismaking scheelt je maar een uur per maand, maar de klant merkt het meteen. Welke impactscore geef je?",
        options: [
          { id: "a", label: "1, want het scheelt maar weinig tijd." },
          { id: "b", label: "3, want je neemt de hoogste van de twee." },
          { id: "c", label: "2, het gemiddelde van tijd en klant." },
        ],
        answer: "b",
        why: "Impact scoor je op uren per maand en op wie het merkt, en je neemt de hoogste score. Bij Mira kreeg de opvolgmail daarom een 3.",
      },
      {
        id: "q2",
        prompt: "Je doet een taak elke werkdag, met vijf minuten controle per keer. Wat betekent dat voor de inspanning?",
        options: [
          { id: "a", label: "Het telt op tot bijna twee uur per maand." },
          { id: "b", label: "Weinig, vijf minuten is te verwaarlozen." },
          { id: "c", label: "Niets, want controle telt bij impact." },
        ],
        answer: "a",
        why: "Controle telt op. Controleren en onderhouden worden het vaakst te licht ingeschat, en juist dat zie je terug als een kaart vol quick wins staat.",
      },
      {
        id: "q3",
        prompt: "Je hebt drie quick wins en tijd voor twee. Welke kies je?",
        options: [
          { id: "a", label: "De twee die het indrukwekkendst klinken." },
          { id: "b", label: "De twee met de laagste inspanningsscore." },
          { id: "c", label: "De twee taken die je het vaakst doet." },
        ],
        answer: "c",
        why: "Je kiest op frequentie: wat je het vaakst doet, levert het snelst ervaring en zichtbare winst op. Mira koos zo de verslagen en de intakesamenvatting.",
      },
    ],
  },
  "eindproject-mijn-ai-opportunity-map": {
    questions: [
      {
        id: "q1",
        prompt: "Mira's niet-doen luidt: 'Geen AI in het slotbericht.' Wat maakt er een afspraak van waar het team mee kan werken?",
        options: [
          { id: "a", label: "Een strengere formulering die niemand kan omzeilen." },
          { id: "b", label: "De reden erbij, en wat er wel mag." },
          { id: "c", label: "De handtekening van het hele team eronder." },
        ],
        answer: "b",
        why: "Een verbod wordt omzeild als niemand meer weet waarom het er staat. Met de reden en 'wat wél mag', zoals de hoogtepunten op een rij zetten, wordt het een afspraak.",
      },
      {
        id: "q2",
        prompt: "Je laat je canvas aan een collega zien. Welke vraag levert vaak het meest op?",
        options: [
          { id: "a", label: "Welke inschatting klopt volgens jou niet?" },
          { id: "b", label: "Vind je de opmaak van het canvas duidelijk?" },
          { id: "c", label: "Welke AI-tool zou jij hiervoor gebruiken?" },
        ],
        answer: "a",
        why: "Over je eigen werk ben je zelden een goede beoordelaar. Ruud zag dat Mira alles twee keer naleest, en dus dat haar inspanning van 1 te mooi was.",
      },
      {
        id: "q3",
        prompt: "Je eerste intakesamenvatting met AI kost 25 minuten in plaats van de geschatte 10. Zonder AI was het 40. Wat doe je?",
        options: [
          { id: "a", label: "Je stopt ermee, want de quick win is mislukt." },
          { id: "b", label: "Je zet alleen de geschatte tijd op het canvas." },
          { id: "c", label: "Je past de scores van vergelijkbare kansen aan." },
        ],
        answer: "c",
        why: "Trager dan geschat is geen mislukking: je weet nu dat controle of inrichting te licht was ingeschat. De gemeten tijd komt op het canvas, naast je nulmeting.",
      },
    ],
  },
};
