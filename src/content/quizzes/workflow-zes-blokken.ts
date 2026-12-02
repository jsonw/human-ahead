import type { LessonQuiz } from "./types";

/** Afrondingsquizzen voor scenes/workflow-zes-blokken.ts. Per scène-id zeven vragen; minstens vijf goed om de les af te ronden. */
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
      {
        id: "q4",
        prompt: "In je logica staat de vraag: 'Staat er een concrete vraag in het bericht?' Wat moet je daar nog bij opschrijven?",
        options: [{ id: "a", label: "Wat telt als concreet, bijvoorbeeld een dienst of een datum in het bericht." }, { id: "b", label: "Niets, want de tool herkent zelf wel wat een concrete vraag is." }, { id: "c", label: "Dat sales elk bericht leest, zodat de vraag niet nodig is." }],
        answer: "a",
        why: "Zakelijk is een vaste regel, maar concreet is een oordeel. De les liet zien dat je dan vastlegt wat telt, anders kan de workflow niet beslissen.",
      },
      {
        id: "q5",
        prompt: "Sales moet een bericht krijgen met een link naar de nieuwe rij in het CRM. In welke volgorde zet je de acties?",
        options: [{ id: "a", label: "Eerst het bericht aan sales, want dan weet sales het zo snel mogelijk." }, { id: "b", label: "Beide tegelijk, want het zijn twee aparte systemen die elkaar niet raken." }, { id: "c", label: "Eerst de rij in het CRM, want de link verwijst naar iets wat dan bestaat." }],
        answer: "c",
        why: "Een stap die verwijst naar iets uit een eerdere stap, kan pas draaien als die klaar is. In de les kwam daarom eerst de rij in het CRM, en daarna het bericht met de link.",
      },
      {
        id: "q6",
        prompt: "Wat er met elke lead gebeurde, staat alleen in het overzicht van runs in je automatiseringstool. Waarom is dat een probleem?",
        options: [{ id: "a", label: "De tool bewaart dat overzicht maar kort, dus na een week is alles weg." }, { id: "b", label: "Alleen de bouwer kan dan zien wat er gebeurde, en een collega niet." }, { id: "c", label: "Het overzicht laat geen labels zien, dus je weet niet wie zakelijk is." }],
        answer: "b",
        why: "Wie later vraagt wat er met een lead gebeurde, moet het antwoord zien zonder de automatisering te openen. Daarom zette de les de lead met label, bron en link in het CRM en het kanaal.",
      },
      {
        id: "q7",
        prompt: "Op papier is het e-mailadres verplicht, maar het formulier op de website dwingt dat niet af. Wat gebeurt er?",
        options: [{ id: "a", label: "Er komt toch een inzending zonder e-mailadres binnen." }, { id: "b", label: "De workflow vult het veld zelf aan met het adres van de beheerder." }, { id: "c", label: "Het formulier weigert de inzending, omdat het veld op papier verplicht is." }],
        answer: "a",
        why: "Verplicht op papier is nog niet verplicht in het formulier. De les waarschuwde dat een lege inzending dan toch binnenkomt, en verderop iets laat vastlopen.",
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
