import type { LessonQuiz } from "./types";

/** Afrondingsquizzen voor scenes/ai-assistent.ts. Per scène-id zeven vragen; minstens vijf goed om de les af te ronden. */
export const quizzes: Record<string, LessonQuiz> = {
  "ai-assistent": {
    questions: [
      {
        id: "q1",
        prompt: "De assistent noemt in een offertemail een bedrag dat nergens op gebaseerd is. Hoe kan dat?",
        options: [
          { id: "a", label: "Het model zocht een prijs op die inmiddels verouderd is" },
          { id: "b", label: "Het model voorspelt tekst, en een verzonnen bedrag klinkt net zo waarschijnlijk" },
          { id: "c", label: "Het chatvenster gaf je vraag niet volledig door aan het model" },
        ],
        answer: "b",
        why: "Een taalmodel zoekt niets op maar voorspelt welke tekst past. Dat heet een hallucinatie, en het model merkt het zelf niet.",
      },
      {
        id: "q2",
        prompt: "Je wilt dat de offertemail jouw prijzen en jouw toon gebruikt. Wat doe je?",
        options: [
          { id: "a", label: "Je zet een briefing en je prijslijst in het venster" },
          { id: "b", label: "Je kiest een groter en nieuwer taalmodel" },
          { id: "c", label: "Je vraagt het model om extra zorgvuldig te zijn" },
        ],
        answer: "a",
        why: "Het model ziet alleen wat in het contextvenster staat. In de les kwamen de toon uit de briefing en het bedrag van € 485 uit de prijslijst.",
      },
      {
        id: "q3",
        prompt: "Gisteren kreeg je een goede offertemail. Vandaag, in een nieuw gesprek, klinkt hij algemeen. Wat is de oorzaak?",
        options: [
          { id: "a", label: "Het model is sinds gisteren bijgewerkt" },
          { id: "b", label: "Je vraag was vandaag net anders geformuleerd" },
          { id: "c", label: "Het nieuwe gesprek begon zonder je briefing en documenten" },
        ],
        answer: "c",
        why: "Een nieuw gesprek begint met een nieuw venster. Geef je briefing opnieuw mee, of zet hem in een project dat hem bewaart.",
      },
      {
        id: "q4",
        prompt: "Je assistent kan op het web zoeken. Hoe komen die zoekresultaten bij het taalmodel?",
        options: [
          { id: "a", label: "Het model zoekt zelf en onthoudt wat het vindt" },
          { id: "b", label: "Ze worden tijdens de training aan het model toegevoegd" },
          { id: "c", label: "De tool eromheen zet ze in het contextvenster" },
        ],
        answer: "c",
        why: "Het model zelf zoekt niets op. Zoeken op het web of bestanden lezen doet de tool eromheen, en ook die resultaten komen pas via het venster bij het model.",
      },
      {
        id: "q5",
        prompt: "Je plakt een rapport van tachtig pagina's en vraagt wat er op pagina drie staat. Het antwoord klopt niet. Wat doe je?",
        options: [
          { id: "a", label: "Alleen pagina drie meegeven, of het rapport in delen" },
          { id: "b", label: "Dezelfde vraag nog eens, maar nauwkeuriger gesteld" },
          { id: "c", label: "Een groter model kiezen dat lange teksten beter leest" },
        ],
        answer: "a",
        why: "Een lange input wordt niet overal even goed gelezen; een deel kan wegvallen of minder aandacht krijgen. Het model vult het gat dan met iets aannemelijks, zoals de dalende omzet.",
      },
      {
        id: "q6",
        prompt: "Waarom geeft Schildersbedrijf Bos een eerdere offerte mee bij de briefing?",
        options: [
          { id: "a", label: "Zodat het model de prijzen van toen kan hergebruiken" },
          { id: "b", label: "Het model neemt de aanhef, lengte en stijl ervan over" },
          { id: "c", label: "Zonder voorbeeld schrijft het model geen offerte" },
        ],
        answer: "b",
        why: "Werken met een paar voorbeelden heet few-shot prompting. Het model neemt patronen over uit wat het ziet: de aanhef, de lengte en hoe je een prijs noemt.",
      },
      {
        id: "q7",
        prompt: "De offertemail met briefing noemt € 485 uit je prijslijst. Moet je het bedrag dan nog controleren?",
        options: [
          { id: "a", label: "Niet nodig, met de prijslijst in het venster gaat het goed" },
          { id: "b", label: "Wel, want het model kan een bedrag verkeerd overnemen" },
          { id: "c", label: "Alleen als de klant later vragen stelt over de prijs" },
        ],
        answer: "b",
        why: "Een goed venster maakt fouten veel minder waarschijnlijk, maar niet onmogelijk. Het model kan een bedrag verkeerd overnemen of een belofte toevoegen, dus je controleert bedragen en planning.",
      },
    ],
  },
};
