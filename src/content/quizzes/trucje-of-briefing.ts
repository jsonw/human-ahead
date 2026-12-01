import type { LessonQuiz } from "./types";

/** Afrondingsquizzen voor scenes/trucje-of-briefing.ts. Per scène-id drie vragen; minstens twee goed om de les af te ronden. */
export const quizzes: Record<string, LessonQuiz> = {
  "trucje-of-briefing": {
    questions: [
      {
        id: "q1",
        prompt: "Je vraagt: 'Je bent een wereldklasse copywriter. Schrijf een pakkende nieuwsbrief.' Waarom blijft het resultaat algemeen?",
        options: [
          { id: "a", label: "De rol is niet specifiek genoeg gekozen" },
          { id: "b", label: "De opdracht zegt niets over je klanten, product of toon" },
          { id: "c", label: "Het model kan geen nieuwsbrieven schrijven" },
        ],
        answer: "b",
        why: "Een rol zet één regel in het venster, en die zegt niets over jouw werk. Het model vulde de gaten met wat in veel nieuwsbrieven staat.",
      },
      {
        id: "q2",
        prompt: "Je beschrijft je toon als 'kort en eerlijk', maar de posts klinken nog als een folder. Wat helpt het meest?",
        options: [
          { id: "a", label: "Een paar van je eigen beste posts als voorbeeld meeplakken" },
          { id: "b", label: "De beschrijving van je toon langer en preciezer maken" },
          { id: "c", label: "Een andere lijst met de beste prompts proberen" },
        ],
        answer: "a",
        why: "Voorbeelden meegeven heet few-shot prompting. De fysiotherapeut plakte vijf eigen posts erbij, en de volgende post was in één keer bruikbaar.",
      },
      {
        id: "q3",
        prompt: "Hoe zie je snel of een opdracht aan de assistent gaat werken?",
        options: [
          { id: "a", label: "Je controleert of de opdracht lang genoeg is" },
          { id: "b", label: "Je kijkt of je het model een rol hebt gegeven" },
          { id: "c", label: "Je vraagt je af of een nieuwe collega hem zou begrijpen" },
        ],
        answer: "c",
        why: "Dat is de snelle test uit de les. Begrijpt een nieuwe collega niet wat je bedoelt, dan weet het model het ook niet.",
      },
    ],
  },
};
