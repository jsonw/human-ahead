import type { LessonQuiz } from "./types";

/** Afrondingsquizzen voor scenes/stemprofiel-bouwen.ts. Per scène-id drie vragen; minstens twee goed om de les af te ronden. */
export const quizzes: Record<string, LessonQuiz> = {
  "stemprofiel-bouwen": {
    questions: [
      {
        id: "q1",
        prompt: "Je kiest teksten voor je stemprofiel. Een bureau schreef ooit een goed persbericht voor je bedrijf. Neem je het mee?",
        options: [
          { id: "a", label: "Ja, want het is je best geschreven tekst" },
          { id: "b", label: "Ja, want een persbericht is weer een andere vorm" },
          { id: "c", label: "Nee, want het klinkt niet zoals jij zelf schrijft" },
        ],
        answer: "c",
        why: "Het criterium is niet de beste tekst, maar 'zo klink ik'. Daarom viel het persbericht van het bureau bij Sam af.",
      },
      {
        id: "q2",
        prompt: "De analyse zegt: 'De toon is warm en professioneel.' Wat doe je met die observatie?",
        options: [
          { id: "a", label: "Schrappen, want hij past op elk bedrijf en sluit niets uit" },
          { id: "b", label: "Bewaren, want hij vat je stijl in één zin samen" },
          { id: "c", label: "Omzetten in een do, want warmte is belangrijk voor klanten" },
        ],
        answer: "a",
        why: "Sam schrapte alles wat ook over een ander bedrijf gezegd kon worden. Een regel is pas bruikbaar als hij iets uitsluit.",
      },
      {
        id: "q3",
        prompt: "Je testpost volgt de meeste regels, maar één zin is nog te bloemrijk. Wat doe je?",
        options: [
          { id: "a", label: "Je herschrijft de zin zelf en publiceert de post" },
          { id: "b", label: "Je maakt de regel in het profiel duidelijker" },
          { id: "c", label: "Je voegt nog vijf teksten aan het profiel toe" },
        ],
        answer: "b",
        why: "Eén test laat zien welke regel nog niet scherp is. De les zei: verbeter dan het profiel, niet de tekst.",
      },
    ],
  },
};
