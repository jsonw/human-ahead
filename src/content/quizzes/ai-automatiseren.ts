import type { LessonQuiz } from "./types";

/** Afrondingsquizzen voor scenes/ai-automatiseren.ts. Per scène-id drie vragen; minstens twee goed om de les af te ronden. */
export const quizzes: Record<string, LessonQuiz> = {
  "deterministisch-versus-agentisch": {
    questions: [
      {
        id: "q1",
        prompt: "Elke nieuwe lead moet op basis van drie vaste regels naar de juiste collega. Wat bouw je?",
        options: [{ id: "a", label: "Een agent, want die kan elke lead zelf beoordelen en verdelen." }, { id: "b", label: "Een agent met een plafond, zodat de kosten binnen de perken blijven." }, { id: "c", label: "Een workflow, want de regels staan vast en je wilt voorspelbaarheid." }],
        answer: "c",
        why: "Staan de stappen vast voordat het draait, dan is het een workflow. Een agent voegt hier volgens de les alleen onvoorspelbaarheid en kosten toe.",
      },
      {
        id: "q2",
        prompt: "Wat is het belangrijkste verschil tussen een workflow en een agent?",
        options: [{ id: "a", label: "Wie de volgorde van de stappen bepaalt: jij vooraf of het model onderweg." }, { id: "b", label: "Of er een taalmodel in zit: een agent gebruikt er een, een workflow nooit." }, { id: "c", label: "Hoe snel het werkt: een agent is sneller omdat hij geen vaste stappen volgt." }],
        answer: "a",
        why: "Beide kunnen een model gebruiken. De les liet zien dat het verschil zit in wie de route bepaalt: jij vooraf, of het model tijdens het draaien.",
      },
      {
        id: "q3",
        prompt: "Je geeft een agent drie tools: zoeken in het CRM, mails lezen en mails versturen. Welke tool vraagt de strengste regel?",
        options: [{ id: "a", label: "Zoeken in het CRM, omdat de agent daar veel klantgegevens ziet." }, { id: "b", label: "Mails versturen, omdat je een verstuurde mail niet terugkrijgt." }, { id: "c", label: "Mails lezen, omdat de agent daar ook oude bedragen kan vinden." }],
        answer: "b",
        why: "Een verkeerde samenvatting gooi je weg, een verstuurde mail krijg je niet terug. Hoe meer een tool kan, hoe strenger de regel: schrijven alleen met bevestiging.",
      },
    ],
  },
  "formulier-naar-leadflow": {
    questions: [
      {
        id: "q1",
        prompt: "Je test de leadopvolging met twintig echte aanvragen, en twee krijgen het verkeerde label. Wat pas je aan?",
        options: [{ id: "a", label: "Je kiest een ander, groter model voor de eerste AI-stap." }, { id: "b", label: "Je past één zin aan in de omschrijving van de categorie." }, { id: "c", label: "Je haalt ONZEKER weg, zodat elke aanvraag een label krijgt." }],
        answer: "b",
        why: "Fouten los je op in de omschrijving, niet in het model. ONZEKER is juist bedoeld als plan B: dan leest Sam de aanvraag zelf.",
      },
      {
        id: "q2",
        prompt: "Waarom staan de noodstop en de controle op dubbele inzendingen helemaal vooraan in de workflow?",
        options: [{ id: "a", label: "Zodat er niets gebeurt, en niets kost, voordat vaststaat dat de run door mag." }, { id: "b", label: "Zodat de AI-stap eerst de aanvraag kan lezen en daarna zelf kan beslissen." }, { id: "c", label: "Zodat Sam elke aanvraag eerst in het teamkanaal te zien krijgt." }],
        answer: "a",
        why: "De eerste stappen beslissen of er überhaupt iets gebeurt. In de les stopte een dubbele inzending daarom al vóór de AI-stappen en het CRM.",
      },
      {
        id: "q3",
        prompt: "Er komt een aanvraag binnen met alleen een spatie als e-mailadres. Wat doet de workflow?",
        options: [{ id: "a", label: "Hij zet het contact in het CRM en vult het adres later aan." }, { id: "b", label: "Hij laat de AI-stap een passend e-mailadres voorstellen." }, { id: "c", label: "Hij zet het niet in het CRM, maar meldt een onvolledige lead." }],
        answer: "c",
        why: "Zo'n aanvraag lijkt ingevuld, maar is het niet. In de les ging hij via het uitzonderingspad naar een melding, zodat Sam hem toch ziet en er niets kwijtraakt.",
      },
    ],
  },
  "retries-logging-timeouts-ontdubbeling": {
    questions: [
      {
        id: "q1",
        prompt: "De aanroep naar het CRM geeft als fout dat de sleutel ongeldig is. Probeer je het opnieuw?",
        options: [{ id: "a", label: "Ja, drie keer met vijf seconden ertussen, zoals bij elke fout." }, { id: "b", label: "Nee, de inzending gaat direct naar het uitzonderingspad." }, { id: "c", label: "Ja, net zo lang tot het CRM de sleutel wel accepteert." }],
        answer: "b",
        why: "Een verkeerde sleutel verdwijnt niet vanzelf, dus wachten helpt niet. Retries zijn volgens de les alleen voor tijdelijke fouten.",
      },
      {
        id: "q2",
        prompt: "Je workflow controleert of een inzending al eerder binnenkwam, maar schrijft het kenmerk pas aan het eind van de run weg. Wat kan er misgaan?",
        options: [{ id: "a", label: "Twee runs vlak na elkaar zien het kenmerk allebei nog niet, en gaan allebei door." }, { id: "b", label: "De log wordt te lang, omdat elk kenmerk aan het eind nog eens wordt vastgelegd." }, { id: "c", label: "De noodstop werkt niet meer, omdat die het kenmerk nodig heeft om te stoppen." }],
        answer: "a",
        why: "Daarom schrijf je het kenmerk weg vóór de acties. Anders kijken twee snelle runs allebei in een lijst waar het nog niet in staat.",
      },
      {
        id: "q3",
        prompt: "Wat zet je in de logregel van een run, zodat je een mislukte inzending later terugvindt?",
        options: [{ id: "a", label: "De volledige inzending, met naam, adres en telefoonnummer." }, { id: "b", label: "Alleen of de run gelukt is, zonder verdere gegevens." }, { id: "c", label: "Het kenmerk van de inzending, met de stap en de fout." }],
        answer: "c",
        why: "Het kenmerk is genoeg om de inzending terug te vinden. De les waarschuwde om niet meer persoonsgegevens te loggen dan nodig.",
      },
    ],
  },
  "trigger-stappen-acties": {
    questions: [
      {
        id: "q1",
        prompt: "Je wilt storingsmeldingen met klantadres en telefoonnummer automatisch verwerken. Wat ga je bij een platform als eerste na?",
        options: [{ id: "a", label: "Hoeveel kant-en-klare koppelingen het platform in totaal heeft." }, { id: "b", label: "Waar de gegevens verwerkt worden en of er een verwerkersovereenkomst is." }, { id: "c", label: "Welk prijsmodel het goedkoopst is voor jouw aantal workflows." }],
        answer: "b",
        why: "Waar persoonsgegevens staan en wie erbij kan, is een eis die vóór prijs en gemak komt. Van Dijk begon daarom bij de hosting.",
      },
      {
        id: "q2",
        prompt: "Je workflow heeft twaalf stappen en draait elke dag vaak. Waarom weegt een prijs per stap hier zwaar?",
        options: [{ id: "a", label: "Omdat elke run twaalf keer telt, dus de rekening groeit met elke stap." }, { id: "b", label: "Omdat een prijs per stap alleen geldt voor workflows op een eigen server." }, { id: "c", label: "Omdat een prijs per stap altijd duurder is dan een vast bedrag per maand." }],
        answer: "a",
        why: "De les liet zien dat dezelfde workflow per prijsmodel heel anders telt. Hoe meer stappen erin zitten, hoe zwaarder een prijs per stap weegt.",
      },
      {
        id: "q3",
        prompt: "Je planningssoftware staat niet in de lijst met koppelingen van het platform. Wat ga je na?",
        options: [{ id: "a", label: "Of er een ander platform is met nog meer kant-en-klare koppelingen." }, { id: "b", label: "Of je de planning voortaan met de hand in een spreadsheet zet." }, { id: "c", label: "Of de planning een API heeft en het platform een HTTP-stap." }],
        answer: "c",
        why: "Zonder koppeling praat een HTTP-stap rechtstreeks met de API van het systeem. Zo ging het ook bij de planningssoftware van Van Dijk.",
      },
    ],
  },
  "vijf-ai-stappen-in-een-flow": {
    questions: [
      {
        id: "q1",
        prompt: "Je laat een AI-stap het factuurbedrag uit mails halen en direct in je boekhouding zetten. Wat ontbreekt er?",
        options: [{ id: "a", label: "Een tweede AI-stap die het bedrag nog een keer uit de mail haalt." }, { id: "b", label: "Een bevestiging door een mens of een harde controle vóór het boeken." }, { id: "c", label: "Een samenvatting van de mail, zodat je weet waar de factuur over gaat." }],
        answer: "b",
        why: "Een model leest, maar weet niet of het goed las, en een fout bedrag ziet er even stellig uit. Bij geld laat je daarom eerst een mens of een harde controle bevestigen.",
      },
      {
        id: "q2",
        prompt: "Je wilt voor het eerst een AI-stap in je workflow zetten. Met welke plek begin je?",
        options: [{ id: "a", label: "Met concepten schrijven, want daar win je de meeste tijd." }, { id: "b", label: "Met extraheren, want dat scheelt het meeste overtypwerk." }, { id: "c", label: "Met classificeren, want een kleine vraag met een vaste lijst gaat zelden mis." }],
        answer: "c",
        why: "Classificeren is de eenvoudigste en veiligste plek: één label uit een vaste lijst. Gaat het mis, dan zie je dat meteen.",
      },
      {
        id: "q3",
        prompt: "Mira's workflow kan een bericht niet indelen in een van haar drie soorten. Wat gebeurt er met dat bericht?",
        options: [{ id: "a", label: "Het krijgt het label ONZEKER en gaat ongewijzigd naar haar inbox." }, { id: "b", label: "Het krijgt het label dat het meest lijkt, zodat elke route gevuld blijft." }, { id: "c", label: "Het wordt weggegooid, omdat het niet in de lijst van de workflow past." }],
        answer: "a",
        why: "ONZEKER is het plan B voor alles wat het model niet zeker weet. Zo heeft elk bericht een ontvanger, en leest Mira het zelf.",
      },
    ],
  },
  "webhook-de-deurbel": {
    questions: [
      {
        id: "q1",
        prompt: "Bij de eerste test komt het bericht van de afsprakentool twee keer binnen, met hetzelfde id. Wat is er aan de hand?",
        options: [{ id: "a", label: "De tool is kapot en stuurt elk bericht dubbel, dus je meldt het bij de leverancier." }, { id: "b", label: "Dit is bedoeld gedrag, en je workflow moet de tweede herkennen aan het afspraak-id." }, { id: "c", label: "Iemand anders kent je adres en stuurt nepberichten, dus je maakt een nieuw adres." }],
        answer: "b",
        why: "Kwam de bevestiging te laat, dan belt het systeem opnieuw aan met hetzelfde bericht. Dat is een retry, en daarom ontdubbel je op een uniek kenmerk.",
      },
      {
        id: "q2",
        prompt: "Je webbouwer wil het webhook-adres van je workflow in een gedeeld projectdocument zetten. Wat doe je?",
        options: [{ id: "a", label: "Je behandelt het als een wachtwoord en deelt het alleen waar het nodig is." }, { id: "b", label: "Je deelt het gewoon, want het is een link en daar kan niemand iets mee." }, { id: "c", label: "Je deelt het, en verandert het adres daarna elke week voor de zekerheid." }],
        answer: "a",
        why: "Wie het adres kent, kan aanbellen en nepgegevens in je workflow duwen. De les zei daarom: bewaak het als een wachtwoord en controleer de handtekening.",
      },
      {
        id: "q3",
        prompt: "Waarom bekijk je eerst één echt bericht van de webshop voordat je je workflow bouwt?",
        options: [{ id: "a", label: "Omdat de webshop pas berichten stuurt nadat je er één hebt bekeken." }, { id: "b", label: "Omdat je zo test of de geheime handtekening goed is ingesteld." }, { id: "c", label: "Omdat veldnamen en eenheden vaak afwijken van de documentatie." }],
        answer: "c",
        why: "Een echt bericht ziet er vaak anders uit dan de documentatie belooft, met een andere veldnaam of een bedrag in centen. Daar moet je workflow op kloppen.",
      },
    ],
  },
};
