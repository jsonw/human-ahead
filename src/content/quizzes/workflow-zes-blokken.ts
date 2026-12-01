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
    practice: {
      prompt: "Schrijf de workflow uit de les op papier, in de zes blokken: een lead verstuurt het contactformulier op de website, komt in het CRM en sales krijgt bericht.",
      placeholder: "Begin met: Trigger: zodra ...",
      criteria: [
        "Je trigger is één zin met het systeem erin, niet 'als er een nieuwe lead is'.",
        "Bij de input noem je per veld het formaat en of het verplicht is.",
        "Je logica bestaat uit ja/nee-vragen, met een actie aan elke uitgang.",
        "Elke actie is één handeling in één systeem, in een volgorde die klopt.",
        "Je uitzondering zegt wat er gebeurt met een inzending zonder e-mailadres, en wie het herstelt.",
      ],
      example: "Trigger: zodra iemand het contactformulier op de website verstuurt.\nInput: naam (tekst, verplicht), e-mail (geldig adres, verplicht), bedrijf (niet verplicht), bericht (hooguit 1000 tekens, verplicht), pagina (automatisch).\nLogica: zakelijk adres? Ja: label 'zakelijk', nee: 'particulier'. Concrete vraag? Ja: melding sales, nee: alleen CRM. Adres al bekend? Ja: rij bijwerken, nee: nieuwe rij.\nActie: rij in het CRM, label, bericht naar sales, conceptmail klaarzetten.\nOutput: de lead zichtbaar in het CRM, met de pagina als bron.\nUitzondering: geen e-mailadres? Melding 'onvolledig' naar de beheerder.",
    },
  },
};
