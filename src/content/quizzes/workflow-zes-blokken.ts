import type { LessonQuiz } from "./types";

/** Afrondingsquizzen voor scenes/workflow-zes-blokken.ts. Per scène-id drie vragen; minstens twee goed om de les af te ronden. */
export const quizzes: Record<string, LessonQuiz> = {
  "workflow-zes-blokken": {
    questions: [
      {
        id: "q1",
        prompt: "Een klant verstuurt het formulier twee keer, en sales krijgt twee meldingen en twee concepten. In welk blok zit de fout?",
        options: [{ id: "a", label: "In de trigger, want die ging voor één klant twee keer af." }, { id: "b", label: "In de logica, want de vraag 'al behandeld?' ontbrak." }, { id: "c", label: "In de actie, want die stuurde twee meldingen naar sales." }],
        answer: "b",
        why: "De trigger en de actie deden wat ze moesten doen. Ontdubbelen is een beslissing, dus het hoort in blok drie: zelfde adres en bericht kort na elkaar, dan geen tweede melding.",
      },
      {
        id: "q2",
        prompt: "Er komt een inzending binnen zonder e-mailadres. Wat doet een goed ontworpen workflow ermee?",
        options: [{ id: "a", label: "Hij maakt toch een rij in het CRM, zodat de lead niet verloren gaat." }, { id: "b", label: "Hij gaat door en laat sales zelf uitzoeken hoe de klant te bereiken is." }, { id: "c", label: "Hij stuurt een melding 'onvolledig' naar de beheerder, die het herstelt." }],
        answer: "c",
        why: "Een rij zonder contactgegevens kan niemand opvolgen. Het uitzonderingspad uit de les leidt naar één vaste beheerder, die de inzending herstelt.",
      },
      {
        id: "q3",
        prompt: "Een collega schrijft als trigger op: 'als er een nieuwe lead is'. Wat is daar mis mee?",
        options: [{ id: "a", label: "Er staat niet in uit welk systeem de lead komt, en wanneer." }, { id: "b", label: "Een trigger moet altijd een vast tijdstip zijn, geen gebeurtenis." }, { id: "c", label: "De trigger hoort pas na de logica, niet aan het begin." }],
        answer: "a",
        why: "Een vage trigger laat open uit welk systeem de lead komt en mist alles wat via een andere weg binnenkomt. De les schreef hem daarom met het systeem erin.",
      },
    ],
  },
};
