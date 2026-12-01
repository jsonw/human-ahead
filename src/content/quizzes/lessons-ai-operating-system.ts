import type { LessonQuiz } from "./types";

/** Afrondingsquizzen voor scenes/lessons/ai-operating-system.ts. Per scène-id drie vragen; minstens twee goed om de les af te ronden. */
export const quizzes: Record<string, LessonQuiz> = {
  "inventariseer-wat-er-al-gebruikt-wordt": {
    questions: [
      {
        id: "q1",
        prompt: "Je wilt weten welke AI-tools je team voor werk gebruikt. Waarom beloof je eerst dat niemand er gedoe over krijgt?",
        options: [{ id: "a", label: "Omdat je dan sneller klaar bent met de lijst" }, { id: "b", label: "Omdat mensen anders alleen de toegestane tools noemen" }, { id: "c", label: "Omdat de wet zo'n belofte bij elk register eist" }],
        answer: "b",
        why: "Wie verwacht op de vingers getikt te worden, noemt alleen wat mag. Dan mis je precies de risico's die je zoekt, zoals de gratis app op de telefoons van de monteurs bij Van Dijk.",
      },
      {
        id: "q2",
        prompt: "Een collega gebruikt dezelfde gratis app om storingscodes op te zoeken en om klantberichten met naam en adres te schrijven. Hoe zet je dat in het register?",
        options: [{ id: "a", label: "Als één regel, want het is dezelfde app" }, { id: "b", label: "Als twee regels, en allebei met een markering" }, { id: "c", label: "Als twee regels, en alleen de klantberichten gemarkeerd" }],
        answer: "c",
        why: "Je schrijft één regel per tool en taak. Alleen waar persoonsgegevens in een gratis of onbekend account gaan, komt een markering; storingscodes opzoeken zonder gegevens niet.",
      },
      {
        id: "q3",
        prompt: "Hoe kom je aan het bedrag dat AI je bedrijf nu per maand kost?",
        options: [{ id: "a", label: "Optellen uit afschriften, creditcard en declaraties" }, { id: "b", label: "Het team vragen wat ze denken dat het kost" }, { id: "c", label: "De prijzen op de websites van de tools optellen" }],
        answer: "a",
        why: "Kleine abonnementen komen op verschillende plekken binnen. Bij Van Dijk kwamen twee posten pas boven tafel toen iemand de afschriften doorliep.",
      },
    ],
  },
  "doe-de-volwassenheidsmeting": {
    questions: [
      {
        id: "q1",
        prompt: "Bij de vraag of een collega het AI-beleid kan navertellen, denk je: 'ze weten het wel'. Welke score geef je?",
        options: [{ id: "a", label: "Een 2, want iedereen kent de afspraken" }, { id: "b", label: "Een 0, want je hebt het niet nagevraagd" }, { id: "c", label: "Een 1, want je kunt het niet laten zien" }],
        answer: "c",
        why: "Een 2 geef je alleen als je het kunt laten zien, met een A4 of een collega die het navertelt. 'Ze weten het wel' is een 1, geen 2.",
      },
      {
        id: "q2",
        prompt: "Een bedrijf scoort 26 van de 40 punten, maar maar 2 op Gegevens. Wat is de volgende stap?",
        options: [{ id: "a", label: "Eerst Gegevens op orde, want daar breekt het" }, { id: "b", label: "Door naar integreren, want 26 is genoeg" }, { id: "c", label: "Opnieuw meten, want dit verschil klopt niet" }],
        answer: "a",
        why: "Het zwakste domein is belangrijker dan het totaal. De les noemde zo'n bedrijf geen integreer-bedrijf, maar een bedrijf met een privacyprobleem dat toevallig goed meet.",
      },
      {
        id: "q3",
        prompt: "Mira's zwakste domein is Meten. Welke eerste stap hoort in haar conclusiezin?",
        options: [{ id: "a", label: "Een overzicht maken van alle tijd die AI haar oplevert" }, { id: "b", label: "Twee weken bijhouden hoeveel tijd intakeverslagen kosten" }, { id: "c", label: "Een jaar lang alles meten wat ze met AI doet" }],
        answer: "b",
        why: "Een eerste stap moet binnen een week kunnen starten. Het overzicht van alle tijd heeft geen begin; het bijhouden van intakeverslagen kon Mira maandag doen.",
      },
    ],
  },
  "schrijf-je-ai-beleid": {
    questions: [
      {
        id: "q1",
        prompt: "Een collega leest je A4 en kan niet zeggen of een klantmail met naam in de goedgekeurde tool mag. Wat doe je?",
        options: [{ id: "a", label: "Je legt het hem mondeling nog even uit" }, { id: "b", label: "Je herschrijft de zin en laat hem opnieuw lezen" }, { id: "c", label: "Je stuurt hem het A4 nog een keer toe" }],
        answer: "b",
        why: "Als een lezer een vraag niet kan beantwoorden, is dat een tekstprobleem en geen leesprobleem. Het A4 moet werken zonder jouw uitleg.",
      },
      {
        id: "q2",
        prompt: "Welke zin past het best in het AI-beleid van een klein bedrijf?",
        options: [{ id: "a", label: "Alles wat naar een klant gaat, leest een mens." }, { id: "b", label: "Uitvoer voor klanten wordt menselijk geverifieerd." }, { id: "c", label: "Gebruik AI bij klantcontact altijd verantwoord." }],
        answer: "a",
        why: "Schrijf zoals je praat. Een zin die collega's zelf zouden zeggen, onthouden ze; 'verantwoord gebruiken' zegt niet wat je moet doen.",
      },
      {
        id: "q3",
        prompt: "Bij het indelen van je top vijf blijkt dat iemand AI gebruikt om klanten te sorteren op betaalgedrag. Wat betekent dat?",
        options: [{ id: "a", label: "Laag risico, want het blijft binnen het bedrijf" }, { id: "b", label: "Midden risico, want er staan klantnamen in" }, { id: "c", label: "Hoog risico, en het wordt de eerste actie" }],
        answer: "c",
        why: "Een besluit over mensen is hoog. Een regel die hoog scoort en al gebeurt, noteer je als eerste actie onder het beleid, zoals bij Van Dijk.",
      },
    ],
    practice: {
      prompt: "In het AI-register van Van Dijk staan een zakelijke assistent, AI in de planningssoftware, gratis assistenten op de telefoon en een transcriptie-app. Schrijf het onderdeel Tools en Controle van hun A4-beleid.",
      placeholder: "Begin met: Goedgekeurd: ...",
      criteria: [
        "Elke tool uit het register krijgt een status: goedgekeurd, uitfaseren of beoordelen.",
        "Bij uitfaseren en beoordelen staat een datum, en bij uitfaseren ook een alternatief.",
        "Je noemt de kernregel: alles wat naar een klant gaat, leest een mens.",
        "Je schrijft zoals je praat, zodat een collega het zonder jou kan navertellen.",
      ],
      example: "Tools\nGoedgekeurd: zakelijke assistent, AI in de planningssoftware.\nUitfaseren: gratis assistenten op de telefoon, uiterlijk 1 februari. Gebruik daarvoor in de plaats de zakelijke assistent.\nBeoordelen: transcriptie-app, besluit in januari.\n\nControle\nAlles wat naar een klant gaat, leest een mens.",
    },
  },
  "bewaartermijnen-en-rechten": {
    questions: [
      {
        id: "q1",
        prompt: "Je verwijdert een gesprek met klantgegevens uit je chatgeschiedenis. Wat geldt dan?",
        options: [{ id: "a", label: "De gegevens kunnen nog in logs, projecten of geheugen staan" }, { id: "b", label: "De gegevens zijn weg, want de geschiedenis is de enige plek" }, { id: "c", label: "De gegevens staan alleen nog in je eigen prullenbak" }],
        answer: "a",
        why: "Input blijft op vier plekken staan. De chatgeschiedenis is er één van; de leverancier kan logs nog een tijd bewaren, en projecten of geheugen kunnen de gegevens ook bevatten.",
      },
      {
        id: "q2",
        prompt: "Een oud-klant vraagt welke gegevens je nog van hem hebt. Wat moet je dan kunnen?",
        options: [{ id: "a", label: "Alleen de mails en offertes in je klantsysteem tonen" }, { id: "b", label: "Hem doorverwijzen naar de leverancier van de AI-tool" }, { id: "c", label: "Zijn gegevens vinden, ook in projecten in je AI-tool" }],
        answer: "c",
        why: "Het recht op inzage geldt ook voor gegevens in een AI-tool. Studio Noord vond het project in de assistent pas na een dag, omdat niemand eraan had gedacht.",
      },
      {
        id: "q3",
        prompt: "Wanneer stel je een AI-leverancier de twaalf vragen, zoals hoe snel hij een datalek meldt?",
        options: [{ id: "a", label: "Na de eerste maand werken met de tool" }, { id: "b", label: "Voordat je tekent, en opnieuw bij overstappen" }, { id: "c", label: "Pas als er een datalek is geweest" }],
        answer: "b",
        why: "Na het tekenen heb je minder te zeggen en staat je klantmateriaal er al in. Het antwoord op de datalekvraag bepaalt of jij je eigen meldtermijn van 72 uur kunt halen.",
      },
    ],
  },
  "een-leerplan-voor-je-team": {
    questions: [
      {
        id: "q1",
        prompt: "Een monteur zoekt twee keer per week een storingscode op met AI. Welk niveau zet je in het leerplan?",
        options: [{ id: "a", label: "Gebruiker, dan is hij overal op voorbereid" }, { id: "b", label: "Basis, dat past bij hoe hij AI gebruikt" }, { id: "c", label: "Bouwer, zodat hij collega's kan helpen" }],
        answer: "b",
        why: "Het niveau past bij de rol. Te veel vragen is de snelste manier om een leerplan te laten mislukken; de monteur heeft aan Basis genoeg.",
      },
      {
        id: "q2",
        prompt: "Welke omschrijving van wat iemand moet kunnen, kun je toetsen?",
        options: [{ id: "a", label: "Kan goed met AI omgaan bij offertes" }, { id: "b", label: "Weet veel over wat AI-assistenten kunnen" }, { id: "c", label: "Controleert elke offerte op prijs, datum en naam" }],
        answer: "c",
        why: "Toetsbaar betekent dat je het kunt laten zien of navragen. 'Kan goed met AI omgaan' kun je niet toetsen; een offerte controleren op prijs, datum en naam wel.",
      },
      {
        id: "q3",
        prompt: "Je team zegt: 'We leren het wel als het uitkomt.' Wat zet je in het leerplan?",
        options: [{ id: "a", label: "Een vast uur op een vaste dag, in werktijd" }, { id: "b", label: "Een abonnement op een grote cursusbibliotheek" }, { id: "c", label: "Een deadline aan het einde van het jaar" }],
        answer: "a",
        why: "'Als het uitkomt' komt in een druk bedrijf zelden. Leertijd is werktijd, zoals de vaste donderdagochtend van kantoor bij Van Dijk.",
      },
    ],
  },
  "reken-je-eerste-use-case-door": {
    questions: [
      {
        id: "q1",
        prompt: "De eigenaar zegt: 'Sneller reageren levert vast meer klanten op.' Waar zet je dat in je berekening?",
        options: [{ id: "a", label: "In beide kolommen, want het is logisch" }, { id: "b", label: "Nergens, want je kunt het niet meten" }, { id: "c", label: "Realistisch als aanname, voorzichtig op nul" }],
        answer: "c",
        why: "Het is een verwachting, geen gemeten opbrengst. Je zet het als aanname in de realistische kolom en meet het over een kwartaal, zoals Van Dijk met het nabellen deed.",
      },
      {
        id: "q2",
        prompt: "Welke kosten ontbreken vaak in een berekening, terwijl ze blijven zolang de taak bestaat?",
        options: [{ id: "a", label: "De tijd om de tool één keer op te zetten" }, { id: "b", label: "De tijd voor controleren en fouten herstellen" }, { id: "c", label: "De prijs van de licentie per maand" }],
        answer: "b",
        why: "Controleren en fouten staan niet op een factuur, dus ze ontbreken snel. Toch komen ze terug zolang de taak bestaat, zoals de vijf minuten per offerte bij Van Dijk.",
      },
      {
        id: "q3",
        prompt: "Wanneer kun je je berekening met vertrouwen aan je directie laten zien?",
        options: [{ id: "a", label: "Als de voorzichtige kolom positief is na de eenmalige kosten" }, { id: "b", label: "Als de realistische kolom een mooi getal laat zien" }, { id: "c", label: "Als de berekening al in de eerste maand positief is" }],
        answer: "a",
        why: "Een berekening die ook voorzichtig gerekend positief is, hoef je niet te verdedigen. Negatief in maand één is normaal; Van Dijk was positief vanaf de derde maand.",
      },
    ],
  },
  "eindproject-human-ahead-ai-roadmap": {
    questions: [
      {
        id: "q1",
        prompt: "Na het koppelen van alle onderdelen staan er vijf items in de kolom Nu. Wat doe je?",
        options: [{ id: "a", label: "In het leerplan of de berekening iets naar later schuiven" }, { id: "b", label: "Nu ruimer maken, want alle vijf zijn belangrijk" }, { id: "c", label: "De twee kleinste items samenvoegen tot één item" }],
        answer: "a",
        why: "Nu heeft hooguit drie items. Staan er meer, dan heb je in de onderdelen te veel beloofd; de roadmap wint en de onderdelen passen zich aan.",
      },
      {
        id: "q2",
        prompt: "Op de roadmap staat 'eigen chatbot op de website', maar het komt uit geen enkel onderdeel. Wat doe je ermee?",
        options: [{ id: "a", label: "Je zet het in Nu, het is een snelle winst" }, { id: "b", label: "Je zet het in Volgende, met een datum erbij" }, { id: "c", label: "Je zet het in Later, of je haalt het eraf" }],
        answer: "c",
        why: "Elk item moet terug te leiden zijn naar de meting, het beleid, het leerplan of de berekening. Bij Studio Noord kwam de chatbot nergens vandaan, dus was het een wens.",
      },
      {
        id: "q3",
        prompt: "Je laat een nieuwe collega de samenvatting lezen. Wat moet die daarna kunnen vertellen?",
        options: [{ id: "a", label: "Hoe de ROI-berekening precies is opgebouwd" }, { id: "b", label: "Wat er de komende dertig dagen gebeurt, en wie het doet" }, { id: "c", label: "In welke fase het bedrijf over een jaar zit" }],
        answer: "b",
        why: "Dat is de nieuwe-collega-test. Staat niet in de samenvatting wat er de komende dertig dagen gebeurt en wie het doet, dan is het een verslag en geen plan; bij Studio Noord vertelde de stagiair het na.",
      },
    ],
  },
};
