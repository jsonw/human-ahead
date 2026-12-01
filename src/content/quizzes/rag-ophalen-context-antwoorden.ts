import type { LessonQuiz } from "./types";

/** Afrondingsquizzen voor scenes/rag-ophalen-context-antwoorden.ts. Per scène-id drie vragen; minstens twee goed om de les af te ronden. */
export const quizzes: Record<string, LessonQuiz> = {
  "rag-ophalen-context-antwoorden": {
    questions: [
      {
        id: "q1",
        prompt: "Een klant vraagt naar retourneren, en het concept noemt netjes de garantieregel uit de kennisbank. Welke fout is dit?",
        options: [{ id: "a", label: "Verkeerd opgehaald: de zoekstap vond een regel die alleen op de vraag lijkt." }, { id: "b", label: "Verkeerd gecombineerd: het model plakte twee regels onjuist aan elkaar." }, { id: "c", label: "Verouderde bron: de juiste regel is opgehaald, maar klopt niet meer." }],
        answer: "a",
        why: "Het antwoord klopt met de kennisbank, maar beantwoordt een andere vraag. Dat zie je alleen door de bron naast de klantvraag te leggen.",
      },
      {
        id: "q2",
        prompt: "Een klant stelt een vraag waar geen enkele regel in je kennisbank over gaat. Wat moet je ontwerp dan doen?",
        options: [{ id: "a", label: "Erop vertrouwen dat het model zelf zegt dat het het niet weet." }, { id: "b", label: "Het model laten aanvullen uit zijn algemene kennis, met een waarschuwing." }, { id: "c", label: "De vraag doorsturen naar een medewerker, zonder antwoord van het model." }],
        answer: "c",
        why: "'Antwoord alleen uit de context' is een instructie, geen slot. Een fallback stuurt de vraag bij nul passende regels naar een medewerker, zodat er geen gok bij de klant komt.",
      },
      {
        id: "q3",
        prompt: "Wat is het echte verschil tussen een antwoord met en een antwoord zonder kennisbank?",
        options: [{ id: "a", label: "Met kennisbank klopt het antwoord altijd, zonder kennisbank nooit." }, { id: "b", label: "Met kennisbank kun je het antwoord nakijken aan de bron eronder." }, { id: "c", label: "Met kennisbank klinkt het antwoord zekerder en vriendelijker." }],
        answer: "b",
        why: "Het verschil is niet 'klopt' tegenover 'klopt niet', maar controleerbaar tegenover niet controleerbaar. Een antwoord met bron kun je nakijken en verbeteren.",
      },
    ],
  },
};
