/**
 * Afrondingsquiz per les (feedback 01-12-2026, uitgebreid 02-12-2026): een les rond je af met zeven
 * vragen, één per keer in beeld; minstens vijf goed. Pas daarna telt de les als afgerond en volgen XP, badges en bewijzen.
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

/**
 * Zelf schrijven (feedback 01-12-2026): bij lessen over prompts, regels of teksten schrijft de leerling
 * eerst zelf iets, en vergelijkt het daarna met de criteria en een voorbeeld. Niet automatisch
 * nagekeken; de leerling vinkt zelf aan wat erin staat.
 */
export type LessonPractice = {
  /** De opdracht, één of twee zinnen, met de situatie uit de les. */
  prompt: string;
  /** Hulptekst in het lege veld. */
  placeholder?: string;
  /** Drie tot vijf dingen die een goed antwoord heeft, als korte zinnen om af te vinken. */
  criteria: string[];
  /** Een sterk voorbeeldantwoord, zoals in de les. */
  example: string;
};

export type LessonQuiz = {
  /** Zeven vragen (q1 tot en met q7): de eerste drie over de kern, de rest over toepassing en valkuilen. */
  questions: LessonQuizQuestion[];
  practice?: LessonPractice;
};

/** Aantal vragen per afrondingsquiz. */
export const LESSON_QUIZ_SIZE = 7;

/** Geslaagd bij zeventig procent goed, naar boven afgerond: vijf van de zeven. */
export function lessonQuizPass(count: number) {
  return Math.ceil(count * 0.7);
}
