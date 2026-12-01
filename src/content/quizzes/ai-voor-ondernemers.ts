import type { LessonQuiz } from "./types";

/** Afrondingsquizzen voor ai-voor-ondernemers.ts. Per scène-id drie vragen; minstens twee goed om de les af te ronden. */
export const quizzes: Record<string, LessonQuiz> = {
  "ai-vier-lagen": {
    questions: [
      {
        id: "q1",
        prompt: "Je mailregel zet mails met het woord 'factuur' in de map Administratie. Een leverancier stuurt een mail met als onderwerp 'Rekening maart'. Wat gebeurt er?",
        options: [
          { id: "a", label: "De regel herkent het als factuur en zet de mail in de map." },
          { id: "b", label: "De regel mist de mail, omdat het woord er niet in staat." },
          { id: "c", label: "De regel vraagt je eerst of de mail in de map moet." },
        ],
        answer: "b",
        why: "Een regel doet precies wat er staat en begrijpt niets. In de les miste de mailregel 'Rekening maart', omdat het woord 'factuur' ontbrak.",
      },
      {
        id: "q2",
        prompt: "Je bank blokkeert je betaling in een restaurant in Spanje, terwijl er niets aan de hand is. Bij welke laag past dat?",
        options: [
          { id: "a", label: "Machine learning: het herkent patronen uit voorbeelden." },
          { id: "b", label: "Regels: iemand schreef op dat Spanje verdacht is." },
          { id: "c", label: "Een agent: hij handelt zelf in je bankrekening." },
        ],
        answer: "a",
        why: "Het fraudefilter leerde uit gewone betalingen en fraudegevallen. Iets wat het niet kende, ziet er verdacht uit: machine learning geeft een kans, geen zekerheid.",
      },
      {
        id: "q3",
        prompt: "Een leverancier biedt een tool die na het lezen van je mail zelf afspraken in je agenda zet. Welke vraag stel je als eerste?",
        options: [
          { id: "a", label: "Welk taalmodel er precies achter de tool zit." },
          { id: "b", label: "Of de tool ook goed in het Nederlands schrijft." },
          { id: "c", label: "Wie een fout ziet voordat de afspraak er staat." },
        ],
        answer: "c",
        why: "Dit is een agent. Hoe hoger de laag, hoe belangrijker wie controleert; met een goedkeuringsstap zie jij een verkeerde datum als eerste, en niet de klant.",
      },
    ],
  },
  "assistent-of-agent": {
    questions: [
      {
        id: "q1",
        prompt: "Wat is het belangrijkste verschil tussen een assistent en een agent?",
        options: [
          { id: "a", label: "Een agent gebruikt een slimmer taalmodel." },
          { id: "b", label: "Een agent handelt zelf in je systemen." },
          { id: "c", label: "Een agent schrijft betere en langere teksten." },
        ],
        answer: "b",
        why: "Het is hetzelfde soort model met andere rechten. De assistent gaf alleen tekst; de agent zocht Linda Smit op, verstuurde de mail en maakte zelf een taak aan.",
      },
      {
        id: "q2",
        prompt: "Een agent mailt een klant een verkeerd bedrag dat hij uit de verkeerde regel in je CRM haalde. Waar zat het risico vooral?",
        options: [
          { id: "a", label: "In de rechten om zonder controle te mailen." },
          { id: "b", label: "In het model, dat niet slim genoeg was." },
          { id: "c", label: "In het CRM, waar het bedrag niet in stond." },
        ],
        answer: "a",
        why: "Het bedrag stond echt in het CRM. Een agent die zelf mag versturen, heeft al gehandeld voordat jij de fout ziet; daarom geef je alleen de rechten die de taak nodig heeft.",
      },
      {
        id: "q3",
        prompt: "Elke vrijdag wil je een overzicht van de open facturen uit je boekhouding, altijd in dezelfde vorm. Wat past daarbij?",
        options: [
          { id: "a", label: "Een agent die zelf bepaalt welke gegevens erin komen." },
          { id: "b", label: "Een assistent die je er elke week opnieuw om vraagt." },
          { id: "c", label: "Een vaste workflow die elke week hetzelfde doet." },
        ],
        answer: "c",
        why: "Vaste stappen en hetzelfde formaat vragen om een workflow, zoals bij het maandagrapport in de les: goedkoper, voorspelbaar en zonder verrassingen.",
      },
    ],
  },
  "acht-criteria-model": {
    questions: [
      {
        id: "q1",
        prompt: "Een collega zegt: 'Neem gewoon het model dat deze maand bovenaan de ranglijst staat.' Welke vraag is beter?",
        options: [
          { id: "a", label: "Welk model schrijft onze offertes het best uit ons sjabloon?" },
          { id: "b", label: "Welk model staat al het langst bovenaan de ranglijst?" },
          { id: "c", label: "Welk model scoort gemiddeld het hoogst op alle tests?" },
        ],
        answer: "a",
        why: "Een keuze begint bij de taak. Een vraag met een taak erin heeft een antwoord dat je kunt testen; een ranglijst meet iets anders dan jouw werk.",
      },
      {
        id: "q2",
        prompt: "Een tool schrijft prachtig, maar mag je ingevoerde tekst gebruiken voor training. Jouw offertes bevatten klantnamen en bedragen. Wat doe je?",
        options: [
          { id: "a", label: "Je weegt het af tegen de goede schrijfkwaliteit." },
          { id: "b", label: "Je laat de tool voor deze taak afvallen." },
          { id: "c", label: "Je gebruikt hem alleen voor korte offertes." },
        ],
        answer: "b",
        why: "Privacy is een poortwachter: een eis waar je ja of nee op zegt. Een nee is een nee, hoe mooi de tool ook schrijft.",
      },
      {
        id: "q3",
        prompt: "Waarom weeg je per taak maar twee van de vijf kwaliteiten?",
        options: [
          { id: "a", label: "Omdat de andere drie bij elk model ongeveer gelijk zijn." },
          { id: "b", label: "Omdat de proef daarna dan sneller klaar is." },
          { id: "c", label: "Omdat het verschil anders in een gemiddelde verdwijnt." },
        ],
        answer: "c",
        why: "Met vijf scores verdwijnt het verschil in het gemiddelde. Twee scores dwingen je te zeggen wat er voor deze taak echt toe doet, zoals schrijven en context bij offertes.",
      },
    ],
  },
  "drie-fasen-klantmoment": {
    questions: [
      {
        id: "q1",
        prompt: "Je hebt morgen een verkoopgesprek bij een klant thuis. Hoe zet je AI het beste in?",
        options: [
          { id: "a", label: "Het stelt tijdens het gesprek antwoorden voor die je voorleest." },
          { id: "b", label: "Het zet vooraf de bezwaren en een offerteconcept voor je klaar." },
          { id: "c", label: "Het neemt het gesprek op en mailt de klant daarna zelf." },
        ],
        answer: "b",
        why: "AI hoort in de fase ervoor en erna. In het gesprek zelf beslist de klant of hij je vertrouwt, dus daar kom jij beter voorbereid binnen.",
      },
      {
        id: "q2",
        prompt: "AI heeft na het gesprek een samenvatting voor het CRM gemaakt. Wat controleer je vooral?",
        options: [
          { id: "a", label: "Datums en bedragen die exact moeten kloppen." },
          { id: "b", label: "Of de toon van de samenvatting vriendelijk is." },
          { id: "c", label: "Of de samenvatting niet te lang is geworden." },
        ],
        answer: "a",
        why: "Een samenvatting kan een detail verkeerd overnemen. In de les controleerde je onder meer de datum van de afspraak voordat het concept het CRM in ging.",
      },
      {
        id: "q3",
        prompt: "Een klant mailt boos over de derde factuur met verkeerde uren. Wat doet AI?",
        options: [
          { id: "a", label: "Het beantwoordt de mail meteen, want het is een standaardvraag." },
          { id: "b", label: "Niets, want bij een klacht hoort AI helemaal niet te helpen." },
          { id: "c", label: "Het zet een concept klaar dat een medewerker leest en verstuurt." },
        ],
        answer: "c",
        why: "AI werkt vóór het moment en erna, en de boze klant krijgt een mens. In de klantenservice heet die rolverdeling agent assist.",
      },
    ],
  },
  "impact-inspanning-matrix": {
    questions: [
      {
        id: "q1",
        prompt: "Je wilt AI sollicitanten laten rangschikken. Op papier scoort dat hoog. Wat doe je eerst?",
        options: [
          { id: "a", label: "Je zet het in het vak strategisch en plant het in." },
          { id: "b", label: "Je toetst het aan je niet-lijst, en daar valt het af." },
          { id: "c", label: "Je probeert het eerst een maand als experiment." },
        ],
        answer: "b",
        why: "De niet-lijst komt vóór de matrix. Een beslissing over mensen komt de matrix niet in, hoe aantrekkelijk hij op papier ook scoort.",
      },
      {
        id: "q2",
        prompt: "Je schat dat AI je tien minuten per offerte scheelt. Wat vergeet je makkelijk in die schatting?",
        options: [
          { id: "a", label: "De tijd die je kwijt bent aan nalezen." },
          { id: "b", label: "Wat het model per maand aan geld kost." },
          { id: "c", label: "Of je klanten de offerte mooier vinden." },
        ],
        answer: "a",
        why: "Tijdwinst schat je vaak te hoog, omdat je het nalezen vergeet. In de les telden de tien minuten pas mee nadat de tijd voor nalezen eraf was gehaald.",
      },
      {
        id: "q3",
        prompt: "Een klantchatbot kost een middag leren en een dag inrichten. Wat hoort er nog meer bij de inspanning?",
        options: [
          { id: "a", label: "Niets, daarna loopt hij vanzelf." },
          { id: "b", label: "Alleen een extra dag voor de lancering." },
          { id: "c", label: "Antwoorden nalezen en prijzen bijwerken." },
        ],
        answer: "c",
        why: "Inspanning bestaat uit leren, inrichten, controleren en onderhouden. Een chatbot die niemand bijwerkt, noemt na een paar maanden oude prijzen.",
      },
    ],
  },
};
