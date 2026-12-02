import type { LessonQuiz } from "./types";

/** Afrondingsquizzen voor lessons/ai-voor-ondernemers.ts. Per scène-id zeven vragen; minstens vijf goed om de les af te ronden. */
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
      {
        id: "q4",
        prompt: "Je wilt de FAQ-bot op je website vervangen door een taalmodel dat elke vraag begrijpt. Wat raak je dan kwijt dat de FAQ-bot wel had?",
        options: [
          { id: "a", label: "Dat hij nooit iets zegt wat niemand heeft goedgekeurd." },
          { id: "b", label: "Dat hij de vragen van klanten beter begrijpt dan een model." },
          { id: "c", label: "Dat hij zelf leert van elke nieuwe vraag van een klant." },
        ],
        answer: "a",
        why: "Een FAQ-bot verzint niets en geeft alleen antwoorden die iemand vooraf heeft ingetypt. Wie hem vervangt door een taalmodel, wint begrip, maar moet er een controle voor terugzetten.",
      },
      {
        id: "q5",
        prompt: "De kantoormedewerker van Van Dijk vult een projectmap met de prijslijst en klantvragen. Welke instructie voorkomt dat de assistent een verkeerde prijs noemt?",
        options: [
          { id: "a", label: "Schrijf kort en vriendelijk, in de toon van onze mails." },
          { id: "b", label: "Noem alleen prijzen die in de prijslijst staan." },
          { id: "c", label: "Geef bij elke prijs een ruime marge voor de zekerheid." },
        ],
        answer: "b",
        why: "De map van Van Dijk kreeg één zin instructie: prijzen alleen uit de prijslijst. Zonder die zin kan het model een prijs invullen die waarschijnlijk klinkt, maar niet van Van Dijk is.",
      },
      {
        id: "q6",
        prompt: "Je assistent kent nu je prijslijst en standaardoffertes en schrijft goede concepten op klantmails. Wie verstuurt het antwoord naar de klant?",
        options: [
          { id: "a", label: "De assistent, want de prijs komt nu uit je eigen map." },
          { id: "b", label: "Niemand: het concept gaat automatisch mee in de mail." },
          { id: "c", label: "De medewerker, nadat ze het concept heeft nagelezen." },
        ],
        answer: "c",
        why: "Op de vraag 'wat mag hij doen?' was het antwoord bij Van Dijk: een concept klaarzetten. Versturen doet de medewerker; mag een assistent zelf handelen, dan heet hij een agent.",
      },
      {
        id: "q7",
        prompt: "Je twijfelt of je websitechat iets beters nodig heeft. Waar kijk je als eerste naar?",
        options: [
          { id: "a", label: "Naar hoeveel klanten de chat per maand openen." },
          { id: "b", label: "Naar welke vragen in het menu blijven hangen." },
          { id: "c", label: "Naar welk taalmodel je concurrent op zijn site heeft." },
        ],
        answer: "b",
        why: "Een FAQ-bot is prima voor vaste vragen, zoals openingstijden. De vragen die in het menu vastlopen, zoals de warmtepomp in een jaren-30-woning, zijn waar je iets beters voor nodig hebt.",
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
      {
        id: "q4",
        prompt: "Je laat het standaardmodel een programma van zes weken maken met vier voorwaarden. Waar let je extra op?",
        options: [
          { id: "a", label: "Of alle voorwaarden er echt in zitten." },
          { id: "b", label: "Of de toon warm genoeg is voor deelnemers." },
          { id: "c", label: "Of het programma niet te kort is uitgevallen." },
        ],
        answer: "a",
        why: "Een standaardmodel controleert zijn antwoord niet eerst en verliest bij veel voorwaarden vaker de draad. Bij Mira stonden de zware thema's toch achter elkaar en kwam de donderdag drie keer voor.",
      },
      {
        id: "q5",
        prompt: "Mira kiest voor elke vraag het zwaarste model, voor de zekerheid. Wat gebeurt er als ze alleen een alinea warmer wil laten klinken?",
        options: [
          { id: "a", label: "De tekst wordt merkbaar beter en warmer van toon." },
          { id: "b", label: "Ze wacht een minuut op wat in twintig seconden klaar was." },
          { id: "c", label: "Het model weigert, omdat de vraag te eenvoudig is." },
        ],
        answer: "b",
        why: "Altijd het zwaarste model kiezen betekent wachten en meer rekenkracht. Voor toon en stijl is het standaardmodel sneller en even goed.",
      },
      {
        id: "q6",
        prompt: "Je twijfelt welk model je kiest om een intakegesprek samen te vatten. Welke snelle test uit de les helpt?",
        options: [
          { id: "a", label: "Kijken welk model bovenaan de lijst in de app staat." },
          { id: "b", label: "Je afvragen of je een collega 'typ dat even uit' zou zeggen." },
          { id: "c", label: "Beide modellen proberen en het langste antwoord nemen." },
        ],
        answer: "b",
        why: "Dat is de collega-test: 'typ dat even uit' past bij het standaardmodel, 'denk daar eens rustig over na' bij het reasoning-model. Een samenvatting heeft geen van de drie kenmerken.",
      },
      {
        id: "q7",
        prompt: "Je wilt een rooster laten maken waarvoor vijf eisen tegelijk gelden. Hoe geef je die eisen mee?",
        options: [
          { id: "a", label: "In één lopende zin, zodat het model het verband ziet." },
          { id: "b", label: "Alleen de belangrijkste, dan raakt het model niet in de war." },
          { id: "c", label: "Los onder elkaar, aan het model dat eerst nadenkt." },
        ],
        answer: "c",
        why: "Bij Mira's traject haalde alleen het model dat eerst nadacht alle vier de voorwaarden. De les raadt aan ze los onder elkaar te geven en het resultaat daarna per voorwaarde na te lopen.",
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
      {
        id: "q4",
        prompt: "Een verkoper zegt dat zijn product 'bijna AGI' is. Wat vraag je terug?",
        options: [
          { id: "a", label: "Welk product kan ik vandaag op mijn eigen taak testen?" },
          { id: "b", label: "Welke definitie van AGI gebruiken jullie precies?" },
          { id: "c", label: "Wanneer verwachten jullie dat het echte AGI wordt?" },
        ],
        answer: "a",
        why: "AGI is een doel zonder vaste definitie en geen product. Is er niets wat je vandaag kunt testen, dan gaat het gesprek over een verwachting en niet over iets wat je koopt.",
      },
      {
        id: "q5",
        prompt: "Er komt bijna elke week nieuws over AI. Hoe houd je je eigen keuzes bij?",
        options: [
          { id: "a", label: "Je bekijkt ze opnieuw zodra er een nieuw model uitkomt." },
          { id: "b", label: "Je bekijkt ze op een vaste datum, bijvoorbeeld elk half jaar." },
          { id: "c", label: "Je bekijkt ze pas als een tool duidelijk niet meer werkt." },
        ],
        answer: "b",
        why: "Studio Noord zette elk half jaar een uur in de agenda om opnieuw te kijken. Daartussen beslis je op wat je zelf hebt getest, en laat je de rest rusten.",
      },
      {
        id: "q6",
        prompt: "Je leest: 'Modellen zijn de afgelopen jaren snel beter geworden, dus over twee jaar maakt AI al je offertes.' Hoe sorteer je dat?",
        options: [
          { id: "a", label: "Beide delen zijn aangetoond, want de groei is gemeten." },
          { id: "b", label: "Het eerste deel is aangetoond, het tweede is een verwachting." },
          { id: "c", label: "Beide delen zijn speculatie, want niemand kent de toekomst." },
        ],
        answer: "b",
        why: "De les splitste dit uit: dat modellen snel beter werden is aangetoond, dat het in hetzelfde tempo doorgaat is een verwachting. Je plant op wat je nu kunt testen.",
      },
      {
        id: "q7",
        prompt: "Een collega stelt je gerust: 'Een computer zal nooit begrijpen wat een thuis is, dus ons vak is veilig.' Hoe weeg je dat?",
        options: [
          { id: "a", label: "Als aangetoond, want modellen begrijpen de wereld niet echt." },
          { id: "b", label: "Als een goede reden om AI voorlopig te laten liggen." },
          { id: "c", label: "Als speculatie, net als de voorspelling dat je vak verdwijnt." },
        ],
        answer: "c",
        why: "Woorden als 'nooit' en 'onvermijdelijk' wijzen op bakje drie, ook in de geruststellende tegenstem. Speculatie krijgt geen plek in je planning, in welke richting ook.",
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
      {
        id: "q4",
        prompt: "Je wilt een open model inzetten voor klantdossiers, omdat privacy voor jou de doorslag geeft. Wat doe je eerst?",
        options: [
          { id: "a", label: "De licentie lezen, want open is niet altijd vrij te gebruiken." },
          { id: "b", label: "Het model installeren, want open betekent dat het gratis mag." },
          { id: "c", label: "Een benchmark zoeken die laat zien dat het de beste is." },
        ],
        answer: "a",
        why: "De les waarschuwde dat 'open' niet altijd vrij te gebruiken betekent. Open modellen kies je voor privacy of volume, meestal via een leverancier, en je leest eerst de licentie.",
      },
      {
        id: "q5",
        prompt: "Je schrijft op welk model en product het best bij je bedrijf passen. Wat zet je erbij?",
        options: [
          { id: "a", label: "De naam van de maker, zodat je die later terugvindt." },
          { id: "b", label: "Een datum, omdat het speelveld elke paar maanden verschuift." },
          { id: "c", label: "De benchmarkscore, zodat je later kunt vergelijken." },
        ],
        answer: "b",
        why: "Het overzicht van vier groepen is een momentopname. Modellen en prijzen verschuiven elke paar maanden; daarom zet je een datum bij alles wat je opschrijft.",
      },
      {
        id: "q6",
        prompt: "Je kiest een sterk model in een losse app, en het team moet elke klantmail kopiëren en terugplakken. Wat zag je in de les na een paar weken?",
        options: [
          { id: "a", label: "Het team werkte sneller, omdat de antwoorden beter waren." },
          { id: "b", label: "Het team vroeg om een tweede app voor de andere taken." },
          { id: "c", label: "Bijna niemand opende de losse app nog, al was hij beter." },
        ],
        answer: "c",
        why: "Kopiëren en plakken kost elke keer tijd, en een app die niemand opent levert niets op. Een prima model direct onder de klantmail in Gmail werd wel elke dag gebruikt.",
      },
      {
        id: "q7",
        prompt: "Je hebt een AI-bericht op de kaart gezet als model, product of kanaal. Welke vraag stel je daarna?",
        options: [
          { id: "a", label: "Of de maker groter is dan de maker die je nu gebruikt." },
          { id: "b", label: "Wat het verandert voor je drie belangrijkste taken." },
          { id: "c", label: "Of het model ook in een eigen losse app te krijgen is." },
        ],
        answer: "b",
        why: "Na de laag vraag je wat het bericht verandert voor je drie belangrijkste taken. Verandert er niets, dan is het nieuws en geen reden om te wisselen.",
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
      {
        id: "q4",
        prompt: "Een huiseigenaar vraagt een AI-zoekmachine welke installateur in Amersfoort warmtepompen plaatst in oudere woningen. Van Dijk wordt niet genoemd. Wat helpt volgens de les het meest?",
        options: [
          { id: "a", label: "Een duidelijke pagina die precies die vraag beantwoordt." },
          { id: "b", label: "Een bureau dat belooft dat ChatGPT je bedrijf gaat noemen." },
          { id: "c", label: "Zelf vaak de vraag stellen, zodat het systeem je leert kennen." },
        ],
        answer: "a",
        why: "De twee genoemde bedrijven hadden elk een pagina die precies die vraag beantwoordde. Dat zulke pagina's makkelijker geciteerd worden is plausibel; een belofte dat ChatGPT je noemt is een hypothese.",
      },
      {
        id: "q5",
        prompt: "Een AI-zoekmachine vat de subsidieregeling samen in één nette zin. Wat kan daarbij verloren gaan?",
        options: [
          { id: "a", label: "De bronnen, die bij een samenvatting worden weggelaten." },
          { id: "b", label: "Een uitzondering of voorwaarde die in de bron stond." },
          { id: "c", label: "Niets, want het model vat alleen officiële pagina's samen." },
        ],
        answer: "b",
        why: "Samenvatten is zelf een stap waarin nuance verloren kan gaan. Een uitzondering of voorwaarde uit de bron valt makkelijk weg in één nette zin; daarom lees je bij wat ertoe doet de bron.",
      },
      {
        id: "q6",
        prompt: "Je vraagt een gewone chat zonder zoekfunctie naar de huidige voorwaarden van een subsidie. Wat is het risico?",
        options: [
          { id: "a", label: "Dat het antwoord te veel bronnen bevat om te lezen." },
          { id: "b", label: "Dat de chat weigert, omdat hij de regeling niet kent." },
          { id: "c", label: "Een antwoord zonder bronnen dat verouderd kan zijn." },
        ],
        answer: "c",
        why: "Een taalmodel zonder zoekfunctie voorspelt een antwoord uit wat het ooit las. Het geeft geen bronnen, en bij een actuele regeling kan het antwoord verouderd zijn.",
      },
      {
        id: "q7",
        prompt: "Een klant zoekt een installateur en krijgt van een AI-zoekmachine twee namen, zonder verder te klikken. Wat betekent dat voor je bedrijf?",
        options: [
          { id: "a", label: "Sta je niet tussen de bronnen, dan kom je niet in beeld." },
          { id: "b", label: "Weinig, want klanten kijken daarna toch tien links door." },
          { id: "c", label: "Je wordt vanzelf genoemd als je lang genoeg bestaat." },
        ],
        answer: "a",
        why: "Vroeger kreeg de klant tien links en koos hij zelf; nu krijgt hij een paar namen. Bij zo'n zero-click-zoekopdracht kwam Van Dijk niet in beeld, omdat het niet tussen de bronnen stond.",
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
      {
        id: "q4",
        prompt: "Je scores voor de wekelijkse klantupdate: product A 5, product B 4. Wat zegt dat?",
        options: [
          { id: "a", label: "Weinig: één punt is ruis, de proef moet beslissen." },
          { id: "b", label: "Genoeg: A wint, want het totaal is hoger." },
          { id: "c", label: "Dat je meer criteria moet toevoegen om zeker te zijn." },
        ],
        answer: "a",
        why: "Eén punt verschil in het totaal is ruis; pas bij twee punten of meer zegt een score iets. Bij de klantupdate gaf de proef daarom de doorslag.",
      },
      {
        id: "q5",
        prompt: "Je geeft elk product op elk criterium een 2. Wat doe je volgens de les?",
        options: [
          { id: "a", label: "Je kiest het goedkoopste product, want de rest is gelijk." },
          { id: "b", label: "Je dwingt jezelf per criterium tot één 1 en één 3." },
          { id: "c", label: "Je voegt de andere drie kwaliteiten toe aan de score." },
        ],
        answer: "b",
        why: "Als alles overal 2 scoort, ben je te voorzichtig. Lukt het niet om per criterium een 1 en een 3 te geven, dan weet je te weinig van het product en beslist de proef.",
      },
      {
        id: "q6",
        prompt: "Je doet de proef met twee producten op de klantupdate. Waar let je vooral op?",
        options: [
          { id: "a", label: "Welk product het langste en meest complete stuk schrijft." },
          { id: "b", label: "Welk product het snelst een eerste antwoord geeft." },
          { id: "c", label: "Hoeveel je moet aanpassen voordat je het kunt versturen." },
        ],
        answer: "c",
        why: "Bij de proef telden aanpassen, tijd tot bruikbaar en of je het zonder gêne verstuurt. Aanpassen kost je straks elke week tijd: bij A twee zinnen, bij B de halve tekst.",
      },
      {
        id: "q7",
        prompt: "Je hebt je standaardtool vastgelegd. Twee weken later lees je dat een nieuw product beter scoort. Wat doe je?",
        options: [
          { id: "a", label: "Meteen een nieuwe proef doen, want het nieuws is recent." },
          { id: "b", label: "Je afspraak aanpassen, want je koos op oude informatie." },
          { id: "c", label: "Het meenemen bij de herbeoordeling in je agenda." },
        ],
        answer: "c",
        why: "De herbeoordeling staat in je agenda, zodat je niet bij elk nieuwsbericht opnieuw gaat twijfelen. Dan toets je opnieuw met dezelfde drie taken, in plaats van op het laatste nieuws.",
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
      {
        id: "q4",
        prompt: "Je assistent labelt elke ochtend tachtig mails op onderwerp en urgentie. Hoe houd je dat betrouwbaar?",
        options: [
          { id: "a", label: "Een bakje 'onduidelijk' en elke week tien labels nakijken." },
          { id: "b", label: "Elke mail een stellig label geven, zodat niets blijft liggen." },
          { id: "c", label: "Alle labels laten narekenen door het boekhoudpakket." },
        ],
        answer: "a",
        why: "Classificeren werkt goed met steekproeven en een bakje 'weet ik niet'. Bij Van Dijk keek de medewerker elke week tien willekeurige labels na, en dat scheelde haar een half uur per dag.",
      },
      {
        id: "q5",
        prompt: "Het boekhoudpakket koppelde 46 van de 48 facturen. De assistent schrijft de mail aan de boekhouder. Waar komen de aantallen in die mail vandaan?",
        options: [
          { id: "a", label: "Uit de tekst van de assistent, die het overzicht las." },
          { id: "b", label: "Uit het boekhoudpakket, waar jij ze zelf overneemt." },
          { id: "c", label: "Uit een schatting, want de boekhouder rekent het na." },
        ],
        answer: "b",
        why: "Software levert de cijfers, AI maakt er een leesbare tekst van. Neem de aantallen altijd over uit het pakket, niet uit de tekst van de assistent.",
      },
      {
        id: "q6",
        prompt: "Je laat je assistent uitzoeken welke subsidie voor een klant geldt. Wat hoort daar nog bij?",
        options: [
          { id: "a", label: "Niets, want onderzoek is een patroon en dus geschikt." },
          { id: "b", label: "Het antwoord laten narekenen door je boekhoudpakket." },
          { id: "c", label: "De bron zelf lezen, want AI vervangt dat niet." },
        ],
        answer: "c",
        why: "Onderzoek zit in het midden: AI versnelt het vinden en het eerste begrip. In de les stond bij de subsidievraag daarom 'bron zelf lezen'.",
      },
      {
        id: "q7",
        prompt: "Je hebt een samenvatting van een lange klantmail en moet beslissen of je een monteur stuurt. Wat doe je?",
        options: [
          { id: "a", label: "Je beslist op de samenvatting, die is er om tijd te sparen." },
          { id: "b", label: "Je leest het origineel voordat je beslist." },
          { id: "c", label: "Je vraagt een tweede samenvatting ter controle." },
        ],
        answer: "b",
        why: "Een van de twee regels uit de les: ga je op een samenvatting beslissen, lees dan het origineel. Samenvatten geeft overzicht, maar een detail kan wegvallen.",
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
      {
        id: "q4",
        prompt: "Je hebt de assistent je notities en vorige nieuwsbrieven gegeven. Wat vraag je als eerste?",
        options: [
          { id: "a", label: "Een outline met drie mogelijke invalshoeken." },
          { id: "b", label: "Een complete nieuwsbrief die je meteen verstuurt." },
          { id: "c", label: "Drie volledige versies, zodat je de beste kiest." },
        ],
        answer: "a",
        why: "Vraag om trede één, niet om het eindproduct. Op een outline met drie invalshoeken reageer je makkelijker dan op een af artikel dat net niet klopt.",
      },
      {
        id: "q5",
        prompt: "Mira wil een uitspraak van een cliënt in haar nieuwsbrief zetten. Wat regelt ze eerst?",
        options: [
          { id: "a", label: "Dat AI de uitspraak herschrijft, zodat hij vloeiender leest." },
          { id: "b", label: "Toestemming van de cliënt, en de uitspraak zonder naam." },
          { id: "c", label: "Niets, want een uitspraak zonder naam mag je vrij gebruiken." },
        ],
        answer: "b",
        why: "Het citaat stond erin met toestemming van de cliënt en geanonimiseerd. Juist dat eigen voorbeeld maakt de nieuwsbrief de moeite waard, maar het blijft informatie van een cliënt.",
      },
      {
        id: "q6",
        prompt: "Je test een nieuw intakeformulier op trede twee. Wat hoort daarbij?",
        options: [
          { id: "a", label: "Het meteen op de website zetten voor echte reacties." },
          { id: "b", label: "De antwoorden van nieuwe cliënten in je mailbox laten komen." },
          { id: "c", label: "Invullen met een verzonnen cliënt, antwoorden in een testmap." },
        ],
        answer: "c",
        why: "Trede twee is intern testen met echt werk, zonder echt risico. Mira vulde het formulier drie keer in met een verzonnen cliënt, op telefoon en laptop, en de antwoorden bleven in een testmap.",
      },
      {
        id: "q7",
        prompt: "Je planningstool was 'even voor intern', maar nu gebruiken het hele team en twee klanten hem. Niemand besliste dat. Wat had je moeten doen?",
        options: [
          { id: "a", label: "Vooraf afspreken wat trede drie is, en wie dan beslist." },
          { id: "b", label: "Een betere AI-tool kiezen voor de eerste versie." },
          { id: "c", label: "Het prototype langer intern laten testen door collega's." },
        ],
        answer: "a",
        why: "Het vaakste probleem is een geslaagd prototype dat zonder beslissing in gebruik blijft. Daarom spreek je vooraf af wat trede drie is voor dit project, en wie dan beslist.",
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
      {
        id: "q4",
        prompt: "Je wilt de marge op een groot project weten en er een toelichting bij schrijven. Hoe zet je AI in?",
        options: [
          { id: "a", label: "Software rekent de marge, AI schrijft de toelichting." },
          { id: "b", label: "AI rekent de marge, jij controleert het eindbedrag." },
          { id: "c", label: "AI rekent het twee keer, en je neemt het gemiddelde." },
        ],
        answer: "a",
        why: "Cijfers die exact moeten kloppen staan op de niet-lijst, want een taalmodel voorspelt een getal. AI kan wel de toelichting schrijven nadat software heeft gerekend.",
      },
      {
        id: "q5",
        prompt: "Je teamleider stelt voor dat AI elke ochtend bepaalt welke klachten als eerste worden opgepakt. Welke vraag van de niet-lijst slaat aan?",
        options: [
          { id: "a", label: "Cijfers die exact moeten kloppen." },
          { id: "b", label: "Een beslissing over mensen." },
          { id: "c", label: "Geen van drie: een goede kandidaat." },
        ],
        answer: "b",
        why: "Wiens klacht als eerste wordt behandeld, valt in de eerste categorie. Een mens beslist; AI mag hooguit classificeren, met controle.",
      },
      {
        id: "q6",
        prompt: "Je wilt de vacaturetekst voor een servicemonteur opfrissen. Mag AI daarbij helpen?",
        options: [
          { id: "a", label: "Nee, alles rond werving hoort op de niet-lijst." },
          { id: "b", label: "Alleen als een jurist de tekst daarna controleert." },
          { id: "c", label: "Ja, het raakt geen van de drie plekken." },
        ],
        answer: "c",
        why: "In de les scoorde 'vacaturetekst opfrissen' op geen van de drie vragen. Wervingsteksten verbeteren mag; kandidaten rangschikken laat je bij mensen.",
      },
      {
        id: "q7",
        prompt: "Coach Mira wil dat haar assistent zich bij elk gesprek aan haar niet-lijst houdt. Waar zet ze die lijst?",
        options: [
          { id: "a", label: "In de systeeminstructie die bij elk gesprek meegaat." },
          { id: "b", label: "In een los document dat ze af en toe zelf naleest." },
          { id: "c", label: "Nergens: ze onthoudt de drie regels zelf wel." },
        ],
        answer: "a",
        why: "Mira zette haar niet-lijst in de systeeminstructie van haar assistent, de vaste instructie die bij elk gesprek meegaat. Zo geldt hij ook als ze er zelf even niet aan denkt.",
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
      {
        id: "q4",
        prompt: "Je weet nog niet hoe lang een taak met AI gaat duren. Wat zet je in de vaste vorm bij 'tijd met AI'?",
        options: [
          { id: "a", label: "Een getal, ook al is het een schatting." },
          { id: "b", label: "Niets: dat vul je pas in na een proef." },
          { id: "c", label: "Dezelfde tijd als nu, voor de zekerheid." },
        ],
        answer: "a",
        why: "De tijd met AI is een schatting, maar je schrijft toch een getal op. Pas met tijd nu, tijd met AI en hoe vaak kun je kansen met elkaar vergelijken.",
      },
      {
        id: "q5",
        prompt: "'Nieuwsbrief opzetten' is een patroon, maar je hebt nog geen materiaal. Wat doe je met deze kans?",
        options: [
          { id: "a", label: "Eraf halen, want zonder materiaal werkt het niet." },
          { id: "b", label: "Laten staan, met materiaal verzamelen als eerste stap." },
          { id: "c", label: "Laten staan, en het model het materiaal laten bedenken." },
        ],
        answer: "b",
        why: "Ontbrekend materiaal is een eerste stap, geen reden om te schrappen. Bij de coach bleef 'nieuwsbrief opzetten' op de lijst: eerst materiaal verzamelen.",
      },
      {
        id: "q6",
        prompt: "'Bepalen wie voorgaat op de wachtlijst' zou veel tijd schelen. Komt het op je kansenkaart?",
        options: [
          { id: "a", label: "Ja, want het scheelt veel tijd en komt vaak terug." },
          { id: "b", label: "Ja, als je de uitkomst elke week even controleert." },
          { id: "c", label: "Nee, het is een beslissing over mensen: niet-lijst." },
        ],
        answer: "c",
        why: "Na de drie filters toets je elke kans aan je niet-lijst. Bepalen wie voorgaat is een beslissing over mensen, en wat op de niet-lijst staat komt niet op de kansenkaart.",
      },
      {
        id: "q7",
        prompt: "Je assistent stelt als kans voor: 'een maandoverzicht voor de boekhouder'. Je boekhoudpakket maakt dat al. Wat doe je?",
        options: [
          { id: "a", label: "Je neemt het op, want de assistent kent goede kansen." },
          { id: "b", label: "Je laat het weg: jij beslist wat op de lijst komt." },
          { id: "c", label: "Je stopt met het pakket, zodat de assistent het doet." },
        ],
        answer: "b",
        why: "De assistent kan meedenken, maar kent je werkweek niet. De coach nam de opvolgmail op en liet het maandoverzicht weg, omdat haar boekhoudpakket dat al maakte.",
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
      {
        id: "q4",
        prompt: "Een eigen chatbot op Mira's website scoort impact 1 en inspanning 3. In welk vak van de matrix komt hij?",
        options: [
          { id: "a", label: "Vermijden." },
          { id: "b", label: "Strategisch." },
          { id: "c", label: "Experimenteel." },
        ],
        answer: "a",
        why: "Lage impact en hoge inspanning is het vak vermijden. Bij Mira stonden daar het slotbericht van een traject en de eigen chatbot op de website.",
      },
      {
        id: "q5",
        prompt: "Voor de nieuwsbrief weet je hoe het moet, maar er is geen materiaal, nalezen kost tien minuten en elk thema is anders. Welke inspanning?",
        options: [
          { id: "a", label: "1, want je weet hoe je het met je standaardtool doet." },
          { id: "b", label: "3, want hij strandt op inrichten, controle en onderhoud." },
          { id: "c", label: "2, want leren gaat goed en de rest valt wel mee." },
        ],
        answer: "b",
        why: "Vier keer ja is inspanning 1, twee of drie keer is 2, één keer of nooit is 3. Mira's nieuwsbrief had alleen leren op ja, en kreeg daarom inspanning 3.",
      },
      {
        id: "q6",
        prompt: "Je wilt één kans bewust laten liggen. Welke kies je het liefst?",
        options: [
          { id: "a", label: "Een kans die toch al weinig tijd scheelt." },
          { id: "b", label: "Een kans die technisch nog niet mogelijk is." },
          { id: "c", label: "Een kans die aantrekkelijk klinkt, met de reden erbij." },
        ],
        answer: "c",
        why: "De sterkste vorm is 'het kan wel en ik doe het niet', met de reden erbij. Mira liet het slotbericht liggen: in twee minuten gegenereerd, maar het laatste wat een cliënt van haar leest.",
      },
      {
        id: "q7",
        prompt: "Je hebt twee quick wins gekozen. Wat schrijf je er per quick win bij om er een afspraak van te maken?",
        options: [
          { id: "a", label: "Het materiaal, de controle en de dag in je agenda." },
          { id: "b", label: "Welke AI-tool het hoogst op de ranglijst staat." },
          { id: "c", label: "Hoeveel tijd je er over een jaar in totaal mee wint." },
        ],
        answer: "a",
        why: "Met een dag en een uur in de agenda wordt een goed idee een afspraak. Mira schreef bij de verslagen haar aantekeningen en format, één keer doorlezen, en dinsdag 8 december om 10:00.",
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
      {
        id: "q4",
        prompt: "Je schrijft de instructie voor je intakesamenvatting. Wat hoort er volgens de les in?",
        options: [
          { id: "a", label: "Verzin niets, laat ontbrekende velden leeg, markeer wat onzeker is." },
          { id: "b", label: "Schrijf zo volledig mogelijk en vul ontbrekende velden logisch aan." },
          { id: "c", label: "Houd het kort en laat onzekere punten weg uit de samenvatting." },
        ],
        answer: "a",
        why: "Mira's instructie luidde: verzin niets, laat ontbrekende velden leeg, markeer wat onzeker is. Zo controleer je het resultaat in een minuut naast je aantekeningen.",
      },
      {
        id: "q5",
        prompt: "Voordat je je eerste quick win met AI uitvoert, noteer je hoe lang de taak nu kost. Waarom?",
        options: [
          { id: "a", label: "Zodat je collega's zien hoeveel werk je hebt." },
          { id: "b", label: "Als nulmeting om de eerste uitvoering mee te vergelijken." },
          { id: "c", label: "Omdat de assistent die tijd nodig heeft in de instructie." },
        ],
        answer: "b",
        why: "Dat is je nulmeting. Mira's intakesamenvatting kostte 40 minuten; daarmee kon ze na de eerste uitvoering zien of AI echt tijd scheelde.",
      },
      {
        id: "q6",
        prompt: "Ruud gelooft een van je inschattingen niet, maar jij bent niet overtuigd. Wat doe je?",
        options: [
          { id: "a", label: "Je past de score toch aan, want hij kijkt van buiten." },
          { id: "b", label: "Je laat het zo, want het is jouw kaart en jouw werk." },
          { id: "c", label: "Je noteert het als verschil van inzicht op het canvas." },
        ],
        answer: "c",
        why: "In de les gold: overtuigd, pas het aan; niet overtuigd, noteer het als verschil van inzicht. Zo blijft de vraag zichtbaar en toets je hem bij de meting.",
      },
      {
        id: "q7",
        prompt: "Je canvas is klaar en je eerste quick win is gemeten. Wat doe je ermee?",
        options: [
          { id: "a", label: "Je bewaart het in je eigen map, zodat niemand het wijzigt." },
          { id: "b", label: "Je plant meteen alle tien kansen in, nu de eerste is gelukt." },
          { id: "c", label: "Je hangt het waar je team het ziet en plant een herbeoordeling." },
        ],
        answer: "c",
        why: "Zet het waar je team het ziet, in de gedeelde map of het overleg, en zet een herbeoordeling over zes maanden in de agenda. Een kansenkaart is pas af als iemand hem heeft gezien.",
      },
    ],
  },
};
