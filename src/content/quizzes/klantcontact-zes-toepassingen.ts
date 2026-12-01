import type { LessonQuiz } from "./types";

/** Afrondingsquizzen voor scenes/klantcontact-zes-toepassingen.ts. Per scène-id drie vragen; minstens twee goed om de les af te ronden. */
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
    ],
  },
};
