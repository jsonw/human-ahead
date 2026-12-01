import type { LessonQuiz } from "./types";

/** Afrondingsquizzen voor scenes/ai-assistent.ts. Per scène-id drie vragen; minstens twee goed om de les af te ronden. */
export const quizzes: Record<string, LessonQuiz> = {
  "ai-assistent": {
    questions: [
      {
        id: "q1",
        prompt: "De assistent noemt in een offertemail een bedrag dat nergens op gebaseerd is. Hoe kan dat?",
        options: [
          { id: "a", label: "Het model zocht een prijs op die inmiddels verouderd is" },
          { id: "b", label: "Het model voorspelt tekst, en een verzonnen bedrag klinkt net zo waarschijnlijk" },
          { id: "c", label: "Het chatvenster gaf je vraag niet volledig door aan het model" },
        ],
        answer: "b",
        why: "Een taalmodel zoekt niets op maar voorspelt welke tekst past. Dat heet een hallucinatie, en het model merkt het zelf niet.",
      },
      {
        id: "q2",
        prompt: "Je wilt dat de offertemail jouw prijzen en jouw toon gebruikt. Wat doe je?",
        options: [
          { id: "a", label: "Je zet een briefing en je prijslijst in het venster" },
          { id: "b", label: "Je kiest een groter en nieuwer taalmodel" },
          { id: "c", label: "Je vraagt het model om extra zorgvuldig te zijn" },
        ],
        answer: "a",
        why: "Het model ziet alleen wat in het contextvenster staat. In de les kwamen de toon uit de briefing en het bedrag van € 485 uit de prijslijst.",
      },
      {
        id: "q3",
        prompt: "Gisteren kreeg je een goede offertemail. Vandaag, in een nieuw gesprek, klinkt hij algemeen. Wat is de oorzaak?",
        options: [
          { id: "a", label: "Het model is sinds gisteren bijgewerkt" },
          { id: "b", label: "Je vraag was vandaag net anders geformuleerd" },
          { id: "c", label: "Het nieuwe gesprek begon zonder je briefing en documenten" },
        ],
        answer: "c",
        why: "Een nieuw gesprek begint met een nieuw venster. Geef je briefing opnieuw mee, of zet hem in een project dat hem bewaart.",
      },
    ],
  },
};
