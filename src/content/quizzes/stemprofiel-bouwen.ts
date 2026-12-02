import type { LessonQuiz } from "./types";

/** Afrondingsquizzen voor scenes/stemprofiel-bouwen.ts. Per scène-id zeven vragen; minstens vijf goed om de les af te ronden. */
export const quizzes: Record<string, LessonQuiz> = {
  "stemprofiel-bouwen": {
    questions: [
      {
        id: "q1",
        prompt: "Je kiest teksten voor je stemprofiel. Een bureau schreef ooit een goed persbericht voor je bedrijf. Neem je het mee?",
        options: [
          { id: "a", label: "Ja, want het is je best geschreven tekst" },
          { id: "b", label: "Ja, want een persbericht is weer een andere vorm" },
          { id: "c", label: "Nee, want het klinkt niet zoals jij zelf schrijft" },
        ],
        answer: "c",
        why: "Het criterium is niet de beste tekst, maar 'zo klink ik'. Daarom viel het persbericht van het bureau bij Sam af.",
      },
      {
        id: "q2",
        prompt: "De analyse zegt: 'De toon is warm en professioneel.' Wat doe je met die observatie?",
        options: [
          { id: "a", label: "Schrappen, want hij past op elk bedrijf en sluit niets uit" },
          { id: "b", label: "Bewaren, want hij vat je stijl in één zin samen" },
          { id: "c", label: "Omzetten in een do, want warmte is belangrijk voor klanten" },
        ],
        answer: "a",
        why: "Sam schrapte alles wat ook over een ander bedrijf gezegd kon worden. Een regel is pas bruikbaar als hij iets uitsluit.",
      },
      {
        id: "q3",
        prompt: "Je testpost volgt de meeste regels, maar één zin is nog te bloemrijk. Wat doe je?",
        options: [
          { id: "a", label: "Je herschrijft de zin zelf en publiceert de post" },
          { id: "b", label: "Je maakt de regel in het profiel duidelijker" },
          { id: "c", label: "Je voegt nog vijf teksten aan het profiel toe" },
        ],
        answer: "b",
        why: "Eén test laat zien welke regel nog niet scherp is. De les zei: verbeter dan het profiel, niet de tekst.",
      },
      {
        id: "q4",
        prompt: "Waarom vraag je het model ook naar wat er opvallend níet in je teksten staat?",
        options: [
          { id: "a", label: "Dat schrijft het model uit zichzelf wel, zoals uitroeptekens" },
          { id: "b", label: "Dan wordt het profiel langer en daardoor vollediger" },
          { id: "c", label: "Dan zie je welke van je vijf teksten je kunt schrappen" },
        ],
        answer: "a",
        why: "Sam gebruikt nooit uitroeptekens en begint nooit met een inleiding. Dat zie je zelf niet, maar juist dat schrijft een model uit zichzelf wel.",
      },
      {
        id: "q5",
        prompt: "Je hebt twaalf goede teksten die je zelf schreef. Hoeveel neem je mee voor de analyse?",
        options: [
          { id: "a", label: "Alle twaalf, hoe meer voorbeelden hoe beter" },
          { id: "b", label: "Vijf, elk uit een andere vorm" },
          { id: "c", label: "Drie, allemaal uit dezelfde vorm" },
        ],
        answer: "b",
        why: "Meer dan vijf geeft vaak ruis, en bij minder dan vier zie je eerder toeval dan een patroon. Verschillende vormen laten zien wat je stem is en wat bij de vorm hoort.",
      },
      {
        id: "q6",
        prompt: "De analyse zegt: 'Gebruikt af en toe humor.' Wat doe je met die observatie?",
        options: [
          { id: "a", label: "Bewaren, het is een echte eigenschap van je stijl" },
          { id: "b", label: "Schrappen, humor hoort niet in zakelijke teksten" },
          { id: "c", label: "Doorvragen waar dan, en er een concrete regel van maken" },
        ],
        answer: "c",
        why: "Zo is hij te vaag om te volgen. Sam vroeg door en vond één droge opmerking over een directiestoel; de regel werd: hooguit één droge opmerking per tekst, nooit als opening.",
      },
      {
        id: "q7",
        prompt: "Waarom gaan de vijf teksten als bijlage mee in het profiel, naast de do's en don'ts?",
        options: [
          { id: "a", label: "Zodat het model ze leert en voortaan onthoudt" },
          { id: "b", label: "Een model volgt voorbeelden vaak beter dan regels" },
          { id: "c", label: "Zodat je later weet waar elke regel vandaan komt" },
        ],
        answer: "b",
        why: "Dat heet few-shot prompting: het model past zijn antwoord aan op de voorbeelden, het leert er niet van. De regels sturen bij waar de voorbeelden niet duidelijk genoeg zijn.",
      },
    ],
  },
};
