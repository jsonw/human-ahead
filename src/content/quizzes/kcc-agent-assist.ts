import type { LessonQuiz } from "./types";

/** Afrondingsquizzen voor scenes/kcc-agent-assist.ts. Per scène-id drie vragen; minstens twee goed om de les af te ronden. */
export const quizzes: Record<string, LessonQuiz> = {
  "kcc-agent-assist": {
    questions: [
      {
        id: "q1",
        prompt: "Het voorstel op je scherm belooft de klant een termijn die niet in de vaste kern staat. Wat doe je?",
        options: [{ id: "a", label: "Je noemt de termijn toch, want de assistent heeft hem vast ergens gevonden." }, { id: "b", label: "Je schrapt de zin en vraagt de eigenaar van de regel de kern aan te vullen." }, { id: "c", label: "Je noemt de termijn, maar zegt erbij dat het om een schatting gaat." }],
        answer: "b",
        why: "De kern mag anders geformuleerd worden, maar er komen geen termijnen bij. Een toegevoegde termijn is een toezegging die niemand goedkeurde, en die repareer je in de kennisbank.",
      },
      {
        id: "q2",
        prompt: "Een klant belt boos, voor de derde keer over dezelfde storing. Wat doet de triage?",
        options: [{ id: "a", label: "Hij geeft geen voorstel, maar escaleert naar een mens met de reden erbij." }, { id: "b", label: "Hij kiest de toon voor een boze klant en zet een voorstel klaar." }, { id: "c", label: "Hij zet het gewone voorstel klaar en laat de medewerker kiezen." }],
        answer: "a",
        why: "Bij boosheid of een herhaalde klacht komt er in de les geen voorstel. Dan beslist een mens, zonder sjabloon.",
      },
      {
        id: "q3",
        prompt: "Waarom werkt één vaste kern per onderwerp beter dan tien losse standaardmails?",
        options: [{ id: "a", label: "Omdat de assistent dan zelf nieuwe antwoorden kan bedenken." }, { id: "b", label: "Omdat klanten dan exact dezelfde zinnen horen, wie er ook opneemt." }, { id: "c", label: "Omdat je na een beleidswijziging maar één plek hoeft aan te passen." }],
        answer: "c",
        why: "Bij losse standaardmails moet je na elke wijziging alle versies aanpassen, en dat gebeurt vaak niet. De kern staat op één plek, en alleen de zin eromheen beweegt mee.",
      },
    ],
  },
};
