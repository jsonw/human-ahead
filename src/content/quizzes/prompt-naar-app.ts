import type { LessonQuiz } from "./types";

/** Afrondingsquizzen voor scenes/prompt-naar-app.ts. Per scène-id drie vragen; minstens twee goed om de les af te ronden. */
export const quizzes: Record<string, LessonQuiz> = {
  "prompt-naar-app": {
    questions: [
      {
        id: "q1",
        prompt: "Je laat een bouwtool een klantportaal maken en beschrijft alleen de schermen en het inloggen. Wat mag je verwachten?",
        options: [{ id: "a", label: "De tool zorgt zelf dat elke klant alleen zijn eigen gegevens ziet" }, { id: "b", label: "De tool vult wie wat ziet zelf in, met wat het snelst werkt" }, { id: "c", label: "De tool stopt met bouwen tot je de rechten hebt beschreven" }],
        answer: "b",
        why: "Wat je niet noemt, vult de tool zelf in. Bij het schoonmaakbedrijf betekende dat: iedereen die inlogt, ziet alles.",
      },
      {
        id: "q2",
        prompt: "Waarom zette de ontwikkelaar de regels voor wie wat ziet in de database, en niet alleen in de schermen?",
        options: [{ id: "a", label: "Omdat een aanpassing in de schermen meer werk is dan twee uur" }, { id: "b", label: "Omdat de bouwtool de schermen later toch weer zou overschrijven" }, { id: "c", label: "Omdat de regel dan ook geldt via een andere route, zoals een export" }],
        answer: "c",
        why: "Row Level Security legt per tabel vast welke rijen iemand mag zien. De les liet zien dat zo'n regel ook geldt via een aangepaste URL, een export of een latere functie.",
      },
      {
        id: "q3",
        prompt: "Je wilt zelf een app bouwen met een bouwtool, zonder ontwikkelaar. Welk idee van het schoonmaakbedrijf is daarvoor geschikt?",
        options: [{ id: "a", label: "Een checklist per schoonmaakbeurt voor het eigen team" }, { id: "b", label: "Een urenregistratie met de tarieven van alle klanten" }, { id: "c", label: "Een pagina waar klanten hun facturen kunnen betalen" }],
        answer: "a",
        why: "Weinig gebruikers en niets gevoeligs: daar leer je de tool kennen zonder risico. Gevoelige gegevens vragen om review, en betalingen zijn werk voor een ontwikkelaar.",
      },
    ],
  },
};
