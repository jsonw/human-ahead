/**
 * Afrondingsquiz per les (feedback 01-12-2026): een les rond je af door drie vragen goed te
 * beantwoorden. Pas daarna telt de les als afgerond en volgen XP, badges en bewijzen.
 *
 * De antwoorden blijven op de server: de speler krijgt alleen vragen en opties, het nakijken en de
 * uitleg per vraag komen van de server terug.
 */
export type LessonQuizQuestion = {
  /** Kort en uniek binnen de quiz, bijvoorbeeld "q1". */
  id: string;
  /** De vraag, één of twee zinnen, in de je-vorm. Mag een kleine situatie schetsen. */
  prompt: string;
  /** Drie opties; de ids zijn "a", "b", "c". Precies één is juist. */
  options: Array<{ id: "a" | "b" | "c"; label: string }>;
  /** Het id van de juiste optie. */
  answer: "a" | "b" | "c";
  /** Waarom dit het juiste antwoord is, één of twee zinnen; verwijst naar wat de les liet zien. */
  why: string;
};

export type LessonQuiz = {
  questions: [LessonQuizQuestion, LessonQuizQuestion, LessonQuizQuestion];
};

/** Geslaagd bij minstens twee van de drie goed. */
export const LESSON_QUIZ_PASS = 2;
