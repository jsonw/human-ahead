import type { LessonQuiz } from "./types";

/** Afrondingsquizzen voor scenes/prompt-naar-app.ts. Per scène-id zeven vragen; minstens vijf goed om de les af te ronden. */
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
      {
        id: "q4",
        prompt: "In de urenregistratie logt elke medewerker in met e-mail. Wat regelt dat inloggen?",
        options: [{ id: "a", label: "Wie je bent, maar niet wat je daarna mag zien" }, { id: "b", label: "Wat je mag zien, maar niet wie je bent" }, { id: "c", label: "Allebei, want elke gebruiker heeft een eigen account" }],
        answer: "a",
        why: "Inloggen is authenticatie: de app weet wie je bent. Wat je daarna mag zien, is autorisatie, en dat ontbrak bij het schoonmaakbedrijf.",
      },
      {
        id: "q5",
        prompt: "Het schoonmaakbedrijf wil een statuspagina waar veel klanten hun afspraken zien, zonder gevoelige gegevens. Wat is het besluit?",
        options: [{ id: "a", label: "Zelf bouwen zonder verdere zorgen, er staat niets gevoeligs in" }, { id: "b", label: "Bouwen met zorg: eerst regelen wie wat ziet, dan live" }, { id: "c", label: "Niet zelf bouwen, klantpagina's zijn werk voor een ontwikkelaar" }],
        answer: "b",
        why: "Veel gebruikers, maar niets dat pijn doet als het uitlekt. Dan bouw je met zorg, en beantwoord je vóór de livegang wie wat ziet.",
      },
      {
        id: "q6",
        prompt: "Je hebt geen technische achtergrond en wilt een eerste interne tool laten maken. Welke soort tool past?",
        options: [{ id: "a", label: "Een AI-codeerassistent, die werkt in bestaande code" }, { id: "b", label: "Geen van beide, eerst moet je leren programmeren" }, { id: "c", label: "Een bouwtool, die de hele app uit je beschrijving maakt" }],
        answer: "c",
        why: "Zonder technische achtergrond is een bouwtool zoals Lovable, Bolt of v0 de ingang. Een codeerassistent vraagt dat je durft te lezen wat hij in de code verandert.",
      },
      {
        id: "q7",
        prompt: "De eigenaar checkte voor de livegang: werkt het invoeren, klopt het overzicht, kan iedereen inloggen. Wat ontbrak aan die lijst?",
        options: [{ id: "a", label: "Een test met alle twaalf medewerkers tegelijk" }, { id: "b", label: "Wie wat ziet, waar de sleutels staan, wie het later snapt" }, { id: "c", label: "Een controle of de app ook goed werkt op telefoons" }],
        answer: "b",
        why: "Zijn checklist toetste alleen of de app werkt. De drie vragen toetsen wat er gebeurt als iemand iets doet wat niet de bedoeling is, of als de maker er niet meer is.",
      },
    ],
  },
};
