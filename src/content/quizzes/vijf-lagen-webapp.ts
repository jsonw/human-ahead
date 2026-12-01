import type { LessonQuiz } from "./types";

/** Afrondingsquizzen voor scenes/vijf-lagen-webapp.ts. Per scène-id drie vragen; minstens twee goed om de les af te ronden. */
export const quizzes: Record<string, LessonQuiz> = {
  "vijf-lagen-webapp": {
    questions: [
      {
        id: "q1",
        prompt: "Je bouwtool verbergt de knop 'Alle projecten' voor ontwerpers. Is die informatie daarmee afgeschermd?",
        options: [{ id: "a", label: "Ja, wat een ontwerper niet op zijn scherm ziet, kan hij ook niet openen" }, { id: "b", label: "Nee, de knop staat in de frontend en is via de browser weer zichtbaar te maken" }, { id: "c", label: "Ja, want een ontwerper moet eerst inloggen voordat hij de pagina ziet" }],
        answer: "b",
        why: "De frontend staat op de computer van de gebruiker, die alles kan lezen en veranderen. De les liet zien dat een verborgen knop daarom geen beveiliging is.",
      },
      {
        id: "q2",
        prompt: "Sam logt in met zijn e-mailadres en wachtwoord. Wat regelt die stap wel, en wat niet?",
        options: [{ id: "a", label: "Hij bepaalt welke projecten Sam mag zien, maar niet wie Sam is" }, { id: "b", label: "Hij bewaart de sleutels van de app, maar controleert Sam zelf niet" }, { id: "c", label: "Hij controleert wie Sam is, maar beslist niet wat Sam mag zien" }],
        answer: "c",
        why: "Authenticatie levert een token op dat zegt wie je bent. Wat je daarna mag zien, de autorisatie, regelen de backend en de database.",
      },
      {
        id: "q3",
        prompt: "Een collega zet de geheime sleutel van Supabase in een variabele die met NEXT_PUBLIC_ begint, zodat de pagina hem kan gebruiken. Wat zeg je?",
        options: [{ id: "a", label: "Haal hem weg: deze sleutel omzeilt alle policies en hoort alleen op de server" }, { id: "b", label: "Prima: de policies in de database beperken wat deze sleutel kan doen" }, { id: "c", label: "Prima: alleen ingelogde gebruikers kunnen de pagina met de sleutel openen" }],
        answer: "a",
        why: "De secret key omzeilt alle policies. Met het voorvoegsel NEXT_PUBLIC_ komt hij in de browser terecht, en daar kan iedereen hem lezen.",
      },
    ],
  },
};
