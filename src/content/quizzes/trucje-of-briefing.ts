import type { LessonQuiz } from "./types";

/** Afrondingsquizzen voor scenes/trucje-of-briefing.ts. Per scène-id zeven vragen; minstens vijf goed om de les af te ronden. */
export const quizzes: Record<string, LessonQuiz> = {
  "trucje-of-briefing": {
    questions: [
      {
        id: "q1",
        prompt: "Je vraagt: 'Je bent een wereldklasse copywriter. Schrijf een pakkende nieuwsbrief.' Waarom blijft het resultaat algemeen?",
        options: [
          { id: "a", label: "De rol is niet specifiek genoeg gekozen" },
          { id: "b", label: "De opdracht zegt niets over je klanten, product of toon" },
          { id: "c", label: "Het model kan geen nieuwsbrieven schrijven" },
        ],
        answer: "b",
        why: "Een rol zet één regel in het venster, en die zegt niets over jouw werk. Het model vulde de gaten met wat in veel nieuwsbrieven staat.",
      },
      {
        id: "q2",
        prompt: "Je beschrijft je toon als 'kort en eerlijk', maar de posts klinken nog als een folder. Wat helpt het meest?",
        options: [
          { id: "a", label: "Een paar van je eigen beste posts als voorbeeld meeplakken" },
          { id: "b", label: "De beschrijving van je toon langer en preciezer maken" },
          { id: "c", label: "Een andere lijst met de beste prompts proberen" },
        ],
        answer: "a",
        why: "Voorbeelden meegeven heet few-shot prompting. De fysiotherapeut plakte vijf eigen posts erbij, en de volgende post was in één keer bruikbaar.",
      },
      {
        id: "q3",
        prompt: "Hoe zie je snel of een opdracht aan de assistent gaat werken?",
        options: [
          { id: "a", label: "Je controleert of de opdracht lang genoeg is" },
          { id: "b", label: "Je kijkt of je het model een rol hebt gegeven" },
          { id: "c", label: "Je vraagt je af of een nieuwe collega hem zou begrijpen" },
        ],
        answer: "c",
        why: "Dat is de snelle test uit de les. Begrijpt een nieuwe collega niet wat je bedoelt, dan weet het model het ook niet.",
      },
      {
        id: "q4",
        prompt: "Je vraagt de assistent om een nieuwsbrief en hij levert meteen een complete tekst, zonder iets te vragen. Wat zegt dat?",
        options: [
          { id: "a", label: "Dat je opdracht kennelijk volledig genoeg was" },
          { id: "b", label: "Dat het model je bedrijf uit eerdere gesprekken kent" },
          { id: "c", label: "Weinig, want een model vult de gaten meestal zelf in" },
        ],
        answer: "c",
        why: "Een goede collega zou eerst vragen stellen. Een AI-assistent levert meestal meteen iets op, waardoor het lijkt alsof het werk af is, terwijl hij vooral heeft gegokt.",
      },
      {
        id: "q5",
        prompt: "Mag je een rol, zoals 'lees dit als een kritische klant', nog gebruiken?",
        options: [
          { id: "a", label: "Liever niet, een rol is een trucje en werkt tegen je" },
          { id: "b", label: "Naast een goede briefing wel, maar niet in plaats ervan" },
          { id: "c", label: "Zeker, een goede rol maakt de rest van de briefing overbodig" },
        ],
        answer: "b",
        why: "Een rol vertelt het model hoe het moet klinken, niet waarover. Naast een briefing kan 'lees dit als een kritische klant' juist helpen, maar hij vervangt de briefing niet.",
      },
      {
        id: "q6",
        prompt: "Je opdracht is: 'Schrijf een pakkende, enthousiaste en professionele nieuwsbrief.' Waarom werkt die slecht?",
        options: [
          { id: "a", label: "Ze zeggen niets over voor wie, waarover of waarom" },
          { id: "b", label: "Drie bijvoeglijke naamwoorden tegelijk verwarren het model" },
          { id: "c", label: "Pakkend en professioneel gaan voor een model niet samen" },
        ],
        answer: "a",
        why: "Woorden als 'pakkend', 'enthousiast' en 'professioneel' beschrijven een gevoel. Wat een nieuwe collega zou vragen, staat er niet in, dus het model vult het in met een gemiddelde.",
      },
      {
        id: "q7",
        prompt: "Voor de nieuwsbrief over de urenregistratie-app is het criterium: 'een zzp'er weet na het lezen hoe hij overstapt.' Waarom werkt dat beter dan 'pakkend'?",
        options: [
          { id: "a", label: "Het is langer en legt het model dus meer uit" },
          { id: "b", label: "Je kunt nagaan of de tekst eraan voldoet" },
          { id: "c", label: "Het model kent zzp'ers in de bouw al goed" },
        ],
        answer: "b",
        why: "Een criterium zegt wanneer de tekst goed is. 'Weet hoe hij overstapt' kun je toetsen; bij 'pakkend' moet het model raden wat je bedoelt.",
      },
    ],
  },
};
