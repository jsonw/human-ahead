import type { LessonQuiz } from "./types";

/** Afrondingsquizzen voor scenes/rag-ophalen-context-antwoorden.ts. Per scène-id zeven vragen; minstens vijf goed om de les af te ronden. */
export const quizzes: Record<string, LessonQuiz> = {
  "rag-ophalen-context-antwoorden": {
    questions: [
      {
        id: "q1",
        prompt: "Een klant vraagt naar retourneren, en het concept noemt netjes de garantieregel uit de kennisbank. Welke fout is dit?",
        options: [{ id: "a", label: "Verkeerd opgehaald: de zoekstap vond een regel die alleen op de vraag lijkt." }, { id: "b", label: "Verkeerd gecombineerd: het model plakte twee regels onjuist aan elkaar." }, { id: "c", label: "Verouderde bron: de juiste regel is opgehaald, maar klopt niet meer." }],
        answer: "a",
        why: "Het antwoord klopt met de kennisbank, maar beantwoordt een andere vraag. Dat zie je alleen door de bron naast de klantvraag te leggen.",
      },
      {
        id: "q2",
        prompt: "Een klant stelt een vraag waar geen enkele regel in je kennisbank over gaat. Wat moet je ontwerp dan doen?",
        options: [{ id: "a", label: "Erop vertrouwen dat het model zelf zegt dat het het niet weet." }, { id: "b", label: "Het model laten aanvullen uit zijn algemene kennis, met een waarschuwing." }, { id: "c", label: "De vraag doorsturen naar een medewerker, zonder antwoord van het model." }],
        answer: "c",
        why: "'Antwoord alleen uit de context' is een instructie, geen slot. Een fallback stuurt de vraag bij nul passende regels naar een medewerker, zodat er geen gok bij de klant komt.",
      },
      {
        id: "q3",
        prompt: "Wat is het echte verschil tussen een antwoord met en een antwoord zonder kennisbank?",
        options: [{ id: "a", label: "Met kennisbank klopt het antwoord altijd, zonder kennisbank nooit." }, { id: "b", label: "Met kennisbank kun je het antwoord nakijken aan de bron eronder." }, { id: "c", label: "Met kennisbank klinkt het antwoord zekerder en vriendelijker." }],
        answer: "b",
        why: "Het verschil is niet 'klopt' tegenover 'klopt niet', maar controleerbaar tegenover niet controleerbaar. Een antwoord met bron kun je nakijken en verbeteren.",
      },
      {
        id: "q4",
        prompt: "Een klant van de warmtepompinstallateur verwijst naar wat hij vorige week met de assistent besprak. Wat weet het model daarvan?",
        options: [{ id: "a", label: "Alles, want het model bewaart elk gesprek in de kennisbank." }, { id: "b", label: "Niets, tenzij het in het pakket zit dat het model nu krijgt." }, { id: "c", label: "De hoofdlijnen, want het model vat elk gesprek zelf samen." }],
        answer: "b",
        why: "Het model ziet in de les alleen het pakket van gevonden regels, klantvraag en instructie: niet je hele kennisbank en niet het vorige gesprek.",
      },
      {
        id: "q5",
        prompt: "Je schrijft de instructie voor je assistent. Welke afspraken horen erin om te voorkomen dat hij uit zijn hoofd gaat antwoorden?",
        options: [{ id: "a", label: "Antwoord vriendelijk en kort, en noem de klant bij zijn naam." }, { id: "b", label: "Gebruik de regels als basis en vul aan met wat je zelf weet." }, { id: "c", label: "Antwoord alleen uit de regels, noem de regel, meld als hij ontbreekt." }],
        answer: "c",
        why: "Zonder die drie afspraken valt het model terug op zijn eigen kennis. De les legt vast: alleen uit de regels, met het regelnummer, en zeggen als het antwoord er niet in staat.",
      },
      {
        id: "q6",
        prompt: "Het concept over subsidie noemt netjes regel 12, maar die regel is elf maanden niet gecontroleerd. Waar let de medewerker op?",
        options: [{ id: "a", label: "Op de controledatum naast de bron, want de regel kan veranderd zijn." }, { id: "b", label: "Op de toon, want als de bron klopt is de inhoud dus ook in orde." }, { id: "c", label: "Op de zoekstap, want die heeft vast een verkeerde regel opgehaald." }],
        answer: "a",
        why: "Bij een verouderde regel doet het model precies wat het moet, en toch is het antwoord fout. De medewerker ziet het aan de controledatum; daarom krijgt elke regel een eigenaar en een controledatum.",
      },
      {
        id: "q7",
        prompt: "Klanten vragen 'krijg ik geld terug voor een warmtepomp?', maar je kennisbankregel staat in ambtelijke taal. Wat is het risico?",
        options: [{ id: "a", label: "Geen, want de zoekstap begrijpt vaktaal net zo goed als klanttaal." }, { id: "b", label: "De regel wordt soms niet gevonden en het model pakt een verkeerde." }, { id: "c", label: "Het model weigert te antwoorden omdat het woord subsidie ontbreekt." }],
        answer: "b",
        why: "De zoekstap zoekt op betekenis, maar wat in heel andere woorden staat wordt soms niet gevonden, en dan antwoordt het model met de verkeerde regel. Schrijf je regels zoals klanten de vraag stellen.",
      },
    ],
  },
};
