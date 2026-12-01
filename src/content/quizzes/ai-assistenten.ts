import type { LessonQuiz } from "./types";

/** Afrondingsquizzen voor scenes/ai-assistenten.ts. Per scène-id drie vragen; minstens twee goed om de les af te ronden. */
export const quizzes: Record<string, LessonQuiz> = {
  "drie-manieren-context": {
    questions: [
      {
        id: "q1",
        prompt: "Je beantwoordt vandaag de klachtmail van één klant met hulp van de assistent. Hoe geef je die mail mee?",
        options: [
          { id: "a", label: "Als projectkennis, dan staat hij altijd klaar" },
          { id: "b", label: "Als bijlage in het gesprek van vandaag" },
          { id: "c", label: "Als gespreksstatus voor een nieuw gesprek" },
        ],
        answer: "b",
        why: "De klachtmail hoort bij deze ene taak. In de les ging de mail van mevrouw De Boer daarom als bijlage mee, zodat hij bij een andere klant niet opduikt.",
      },
      {
        id: "q2",
        prompt: "Waarom zet je geen archief met oude klantmails in je projectkennis?",
        options: [
          { id: "a", label: "Het geeft ruis en oude afspraken, en klantgegevens staan dan in elk gesprek klaar" },
          { id: "b", label: "Het project kan maar een paar bestanden aan, dus er past geen archief in" },
          { id: "c", label: "Het model leest projectkennis alleen in het eerste gesprek van het project" },
        ],
        answer: "a",
        why: "Projectkennis staat in elk gesprek klaar. De les liet zien dat je er alleen bewust gekozen stukken in zet, zoals een toonprofiel, en geen archief of klantgegevens.",
      },
      {
        id: "q3",
        prompt: "Een lang gesprek over je nieuwsbrief wordt vaag. Je laat een gespreksstatus maken voor een nieuw gesprek. Welk kopje voorkomt dat een afgewezen idee terugkomt?",
        options: [
          { id: "a", label: "Besloten" },
          { id: "b", label: "Volgende stap" },
          { id: "c", label: "Afgekeurd" },
        ],
        answer: "c",
        why: "Zonder het kopje Afgekeurd weet het nieuwe gesprek niet dat de winactie al was afgewezen, en stelt het hem opnieuw voor.",
      },
    ],
  },
  "drie-patronen-dagelijks": {
    questions: [
      {
        id: "q1",
        prompt: "Je vraagt de assistent een mail aan een klant korter te maken. Wat moet er zeker in je opdracht staan?",
        options: [
          { id: "a", label: "Welke rol de assistent aanneemt, zoals ervaren tekstschrijver" },
          { id: "b", label: "Welke toon je wilt, zoals vriendelijk en zakelijk" },
          { id: "c", label: "Wat letterlijk moet blijven staan, zoals prijs en datum" },
        ],
        answer: "c",
        why: "Bij herschrijven weet het model niet wat voor jou vaststaat. In de les kortte het anders ook in op de prijs van € 1.250 en de datum.",
      },
      {
        id: "q2",
        prompt: "Je laat een gespreksverslag samenvatten. Wat geeft de samenvatting de meeste richting?",
        options: [
          { id: "a", label: "Zeggen wie het leest en welke beslissing eruit volgt" },
          { id: "b", label: "Vragen om een zo volledig mogelijke samenvatting" },
          { id: "c", label: "Het verslag eerst zelf in stukken knippen" },
        ],
        answer: "a",
        why: "Alleen 'vat samen' middelt uit. In de les wist het model pas wat erin moest toen de prompt zei dat de eigenaar morgen over het project beslist.",
      },
      {
        id: "q3",
        prompt: "Je vraagt 'Wat vind je van dit contract?' en krijgt een algemene mening terug. Wat werkt beter?",
        options: [
          { id: "a", label: "Vragen om een kortere mening in vijf regels" },
          { id: "b", label: "Een kader meegeven met vaste punten en per punt een citaat" },
          { id: "c", label: "Het contract opnieuw plakken in een nieuw gesprek" },
        ],
        answer: "b",
        why: "Met een kader kijkt het model naar vaste punten die je kunt nakijken. Zo liet het huurcontract in de les ook zien wat ontbrak.",
      },
    ],
  },
  "vier-rondes": {
    questions: [
      {
        id: "q1",
        prompt: "Het eerste concept van je mail is netjes maar vaag. Wat doe je volgens de vier rondes?",
        options: [
          { id: "a", label: "Opnieuw beginnen met een nieuwe briefing" },
          { id: "b", label: "Het concept zelf helemaal herschrijven" },
          { id: "c", label: "Het concept kritisch laten lezen, eerst door jou" },
        ],
        answer: "c",
        why: "Een eerste concept is grondstof en een zeven is normaal. Daarna volgt de kritiekronde, waarin eerst jij leest en dan het model.",
      },
      {
        id: "q2",
        prompt: "Waarom lees jij het concept kritisch voordat het model dat doet?",
        options: [
          { id: "a", label: "Zodat de lijst van het model jouw eigen blik niet kleurt" },
          { id: "b", label: "Omdat het model pas kritiek kan geven na jouw punten" },
          { id: "c", label: "Omdat jouw kritiek altijd zwaarder weegt dan die van het model" },
        ],
        answer: "a",
        why: "Lees je eerst de lijst van het model, dan verdwijnen je eigen bezwaren erachter. Daarom komt jouw lezing in de les eerst.",
      },
      {
        id: "q3",
        prompt: "Na twee lussen van kritiek en verbeteren gaat de kritiek alleen nog over stijl. Wat doe je?",
        options: [
          { id: "a", label: "Nog een lus, tot de kritiek helemaal leeg is" },
          { id: "b", label: "Controleren met de vaste lijst en dan stoppen" },
          { id: "c", label: "Een ander model om nieuwe kritiek vragen" },
        ],
        answer: "b",
        why: "Na twee lussen wordt een tekst meestal niet beter, alleen anders. De les sloot af met een vaste lijst en dan stoppen.",
      },
    ],
  },
  "drie-lagen-assistent": {
    questions: [
      {
        id: "q1",
        prompt: "Je wilt dat je offerte-assistent altijd met u schrijft. Waar zet je die regel?",
        options: [
          { id: "a", label: "In de systeeminstructie" },
          { id: "b", label: "In elk gesprek opnieuw" },
          { id: "c", label: "In een apart kennisbestand" },
        ],
        answer: "a",
        why: "De systeeminstructie staat bij elk gesprek vooraan. Daar hoort in wat altijd geldt, zoals de toon van Schildersbedrijf Mulder.",
      },
      {
        id: "q2",
        prompt: "Je overweegt een map met tien jaar oude offertes in de kennislaag te zetten. Waarom is dat geen goed idee?",
        options: [
          { id: "a", label: "Oude offertes maken de systeeminstructie te lang" },
          { id: "b", label: "De tool kan daarin net zo makkelijk een oude prijs vinden" },
          { id: "c", label: "De assistent leest alleen bestanden van dit jaar" },
        ],
        answer: "b",
        why: "De tool zoekt per vraag stukken op die lijken te passen. In de les werkten korte bestanden met een duidelijke naam beter dan een groot archief.",
      },
      {
        id: "q3",
        prompt: "Je assistent noemt voor de derde keer een prijs die niet in het prijsblad staat. Wat doe je?",
        options: [
          { id: "a", label: "Je corrigeert de prijs opnieuw in het gesprek" },
          { id: "b", label: "Je zet alle oude prijzen ook in de kennislaag" },
          { id: "c", label: "Je zet er een regel over in de kwaliteitslijst" },
        ],
        answer: "c",
        why: "Een correctie in het gesprek is morgen weg. Een regel in de instructie geldt voor elk gesprek, al blijf je de bedragen wel controleren.",
      },
    ],
  },
  "controle-drie-plekken": {
    questions: [
      {
        id: "q1",
        prompt: "Je assistent maakt offertes met het prijsblad van vorig jaar. Waar vang je die fout het goedkoopst?",
        options: [
          { id: "a", label: "Vooraf, bij het materiaal dat naar het model gaat" },
          { id: "b", label: "Tussen, bij het lezen van het concept" },
          { id: "c", label: "Achteraf, bij de laatste blik voor verzending" },
        ],
        answer: "a",
        why: "Een fout in de input vermenigvuldigt zich. Achteraf ziet een verkeerd bedrag er net zo geloofwaardig uit, dus vang je hem vooraf.",
      },
      {
        id: "q2",
        prompt: "Na twintig goede mails keur je de volgende goed zonder echt te lezen. Hoe heet dat, en wat helpt?",
        options: [
          { id: "a", label: "Hallucinatie; vaker opnieuw laten schrijven helpt" },
          { id: "b", label: "Automation bias; een vaste lijst en een steekproef helpen" },
          { id: "c", label: "Contextverlies; een nieuw gesprek beginnen helpt" },
        ],
        answer: "b",
        why: "Automation bias is de output vertrouwen zonder echt te kijken. De les gaf je blik iets om op te letten: een lijst, een steekproef en afstand.",
      },
      {
        id: "q3",
        prompt: "Hoe bepaal je hoeveel controle een taak nodig heeft?",
        options: [
          { id: "a", label: "Hoe lang de tekst is en hoeveel tijd je hebt" },
          { id: "b", label: "Welk model je gebruikt en hoe nieuw het is" },
          { id: "c", label: "Hoe groot het gevolg is en hoe makkelijk het herstel" },
        ],
        answer: "c",
        why: "Die twee vragen kwamen terug in de check: een samenvatting voor jezelf vraagt minder controle dan een offerte aan een klant.",
      },
    ],
  },
};
