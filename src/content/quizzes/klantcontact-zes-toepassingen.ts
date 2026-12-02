import type { LessonQuiz } from "./types";

/** Afrondingsquizzen voor scenes/klantcontact-zes-toepassingen.ts. Per scène-id zeven vragen; minstens vijf goed om de les af te ronden. */
export const quizzes: Record<string, LessonQuiz> = {
  "klantcontact-zes-toepassingen": {
    questions: [
      {
        id: "q1",
        prompt: "Om 22:47 komt een boze mail van zes alinea's binnen bij de webshop. Wat doet de flow ermee?",
        options: [{ id: "a", label: "AI beantwoordt hem direct, net als de andere mails van die avond." }, { id: "b", label: "AI vat hem samen en stuurt hem meteen door naar een mens." }, { id: "c", label: "AI wacht tot de ochtend en stuurt dan een vast standaardantwoord." }],
        answer: "b",
        why: "Een samenvatting haalt de toon eruit, en bij een boze klant is de toon juist de boodschap. Een mens leest het origineel en antwoordt zelf.",
      },
      {
        id: "q2",
        prompt: "Wanneer zet de webshop zelfservice aan, waarbij klanten direct antwoord van een assistent krijgen?",
        options: [{ id: "a", label: "Meteen voor alle vragen, zodat klanten ook 's avonds antwoord krijgen." }, { id: "b", label: "Zodra de kennisbank twintig antwoorden heeft, wat de concepten ook doen." }, { id: "c", label: "Als concepten drie maanden bijna zonder correctie gaan, voor twee onderwerpen." }],
        answer: "c",
        why: "Bij zelfservice komt een fout direct bij de klant. Daarom eerst de kennis en de concepten, en dan pas een bot voor de grootste onderwerpen, met een mens bereikbaar.",
      },
      {
        id: "q3",
        prompt: "AI deelt een retourvraag bij triage verkeerd in, en geeft bij zelfservice een fout antwoord op dezelfde vraag. Waar komt elke fout terecht?",
        options: [{ id: "a", label: "Bij triage bij de verkeerde collega, bij zelfservice bij de klant." }, { id: "b", label: "In beide gevallen direct bij de klant, want AI maakte de fout." }, { id: "c", label: "In beide gevallen bij een collega, want die controleert alles." }],
        answer: "a",
        why: "Bij triage vangt een collega de fout op, bij zelfservice zit er geen mens tussen. Daarom staan de toepassingen van veilig naar gevoelig en begin je aan de veilige kant.",
      },
      {
        id: "q4",
        prompt: "Een collega van de fietsonderdelenwebshop wil als eerste AI-project een chatbot voor de avonduren. Welke vraag stel je eerst?",
        options: [{ id: "a", label: "Wie ziet een fout als eerste: de klant of een collega?" }, { id: "b", label: "Hoeveel mails per avond kan de chatbot afhandelen?" }, { id: "c", label: "Welke chatbot heeft de vriendelijkste toon voor klanten?" }],
        answer: "a",
        why: "De les toetst elk AI-idee aan de vraag wie de fout als eerste ziet. Is dat de klant, zoals bij een chatbot, dan begin je daar niet.",
      },
      {
        id: "q5",
        prompt: "Je start met triage: AI deelt de binnenkomende mails in. Wat kijk je de eerste weken vooral zelf na?",
        options: [{ id: "a", label: "Of vragen over levertijd bij de juiste collega terechtkomen." }, { id: "b", label: "De klachten en elke mail die een hoge urgentie kreeg." }, { id: "c", label: "Of de toon van de AI-antwoorden bij de webshop past." }],
        answer: "b",
        why: "Een vraag bij de verkeerde collega is vervelend, maar een klacht die als 'normaal' blijft liggen kost een klant. Daarom kijk je in de les elke hoge urgentie zelf na.",
      },
      {
        id: "q6",
        prompt: "Je laat AI zoeken in je handleidingen en voorwaarden, zodat medewerkers sneller het juiste stuk vinden. Wat doe je voordat je dat aanzet?",
        options: [{ id: "a", label: "Je voegt ook alle oude versies toe, zodat AI meer heeft om in te zoeken." }, { id: "b", label: "Je spreekt af dat medewerkers alleen nog op exacte woorden zoeken." }, { id: "c", label: "Je haalt verouderde regels weg of markeert ze duidelijk als oud." }],
        answer: "c",
        why: "AI vindt de passages, maar geeft een oude regeling even graag als de nieuwe. Hoe goed zoeken werkt, hangt in de les af van je kennisbank.",
      },
      {
        id: "q7",
        prompt: "Je team werkt een paar weken met AI-concepten voor retourvragen. Wat vertelt je het meest over wat er nog ontbreekt?",
        options: [{ id: "a", label: "Hoeveel concepten de AI per dag voor het team maakt." }, { id: "b", label: "Wat je team in de concepten aanpast voordat ze weggaan." }, { id: "c", label: "Hoe vaak klanten met een bedankje op een antwoord reageren." }],
        answer: "b",
        why: "De les laat zien dat de aanpassingen van je team precies vertellen wat er in je kennisbank of je toon ontbreekt. Daarom houd je die bij.",
      },
    ],
  },
};
