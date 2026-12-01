import type { LessonQuiz } from "./types";

/** Afrondingsquizzen voor scenes/ai-klantcontact.ts. Per scène-id drie vragen; minstens twee goed om de les af te ronden. */
export const quizzes: Record<string, LessonQuiz> = {
  "kennisbank-drie-eisen": {
    questions: [
      {
        id: "q1",
        prompt: "In de eerste maand past de projectleider van Studio Noord zes van de twintig antwoorden aan. Wat zegt dat?",
        options: [{ id: "a", label: "Dat de kennisbank onvolledig was en nu groeit." }, { id: "b", label: "Dat de projectleider de assistent niet vertrouwt." }, { id: "c", label: "Dat de assistent te slecht is en vervangen moet." }],
        answer: "a",
        why: "Elke aanpassing is informatie over de kennisbank, niet over de medewerker. Zo bleek bij Studio Noord dat de uitzondering voor maatwerk ontbrak.",
      },
      {
        id: "q2",
        prompt: "Wie maak je eigenaar van de antwoorden over levertijden?",
        options: [{ id: "a", label: "De administratie, omdat die alle klantvragen ziet binnenkomen." }, { id: "b", label: "De collega die zelf de levertijden plant, met een naam erbij." }, { id: "c", label: "De assistent zelf, omdat die de antwoorden het vaakst gebruikt." }],
        answer: "b",
        why: "Eigenaarschap volgt het werk, en een eigenaar is een naam, geen afdeling. 'De administratie' voelt zich niet aangesproken als een antwoord veroudert.",
      },
      {
        id: "q3",
        prompt: "Je assistent geeft verkeerde antwoorden over retouren, terwijl de techniek goed werkt. Waar kijk je eerst?",
        options: [{ id: "a", label: "Naar een groter, duurder model dat klanten beter begrijpt." }, { id: "b", label: "Naar de instellingen van de chat, zoals de toon en de lengte." }, { id: "c", label: "Naar de bronnen, bijvoorbeeld of er meerdere versies van het beleid zijn." }],
        answer: "c",
        why: "Bij Studio Noord zat de oorzaak in de bronnen: drie versies van hetzelfde retourbeleid. Een model weet niet welke geldt en klinkt bij elke versie even zeker.",
      },
    ],
  },
  "toon-vier-elementen": {
    questions: [
      {
        id: "q1",
        prompt: "Noor leest een concept dat AI schreef, past twee zinnen aan en verstuurt het. Moet in het bericht staan dat het met AI is voorbereid?",
        options: [{ id: "a", label: "Ja, elk bericht waarbij AI hielp vermeldt dat altijd onderaan." }, { id: "b", label: "Nee, Noor staat ervoor, en vraagt de klant ernaar, dan is ze eerlijk." }, { id: "c", label: "Nee, en ook als de klant ernaar vraagt, hoeft Noor het niet te zeggen." }],
        answer: "b",
        why: "De klant praat met een mens die het antwoord heeft gelezen. Het is een interne werkwijze, maar op een directe vraag ben je volgens de les altijd eerlijk.",
      },
      {
        id: "q2",
        prompt: "Een klant mailt boos dat zijn bestelling te laat is. Hoe begint een goed antwoord?",
        options: [{ id: "a", label: "Met drie zinnen excuses, zodat de klant voelt dat je met hem meeleeft." }, { id: "b", label: "Meteen met het antwoord, want erkenning is bij klachten overbodig." }, { id: "c", label: "Met één zin die erkent wat er speelt, en daarna meteen het antwoord." }],
        answer: "c",
        why: "Empathie is erkennen, niet uitgebreid meeleven. Wie eerst drie zinnen excuses maakt, schuift het antwoord naar beneden.",
      },
      {
        id: "q3",
        prompt: "Een klant vraagt in de chat: 'Praat ik nu met een robot?' Wat antwoordt de assistent?",
        options: [{ id: "a", label: "Dat hij een AI-assistent is, en hoe de klant een mens kan bereiken." }, { id: "b", label: "Dat hij Sanne van de klantenservice is, zodat het persoonlijk blijft." }, { id: "c", label: "Dat die vraag er niet toe doet, zolang het antwoord maar klopt." }],
        answer: "a",
        why: "Op die vraag is het antwoord ja. Een assistent noemt nooit een mensennaam, en artikel 50 van de AI-verordening vraagt dat hij laat weten dat hij AI is.",
      },
    ],
    practice: {
      prompt: "Een klant vraagt waar zijn pakket blijft. Het concept luidt: 'Wat ontzettend vervelend, ik begrijp volledig hoe frustrerend dit moet zijn! Je zaak is doorgezet naar de tweede lijn. Kan ik nog iets anders voor je doen?' Herschrijf het met de vier eigenschappen uit de les. Het pakket komt donderdag.",
      placeholder: "Begin met één zin erkenning, dan het antwoord ...",
      criteria: [
        "Je begint met hooguit één zin erkenning, zonder uitgebreid meeleven.",
        "Daarna volgt meteen het antwoord en de concrete stap, zonder interne woorden als 'tweede lijn'.",
        "Je belooft niets wat je niet weet; weet je iets niet zeker, dan zeg je dat.",
        "Je sluit af met wat er nu gebeurt en wanneer de klant iets hoort, niet met 'Kan ik nog iets voor je doen?'",
      ],
      example: "Ik begrijp dat je hierop zit te wachten. Je pakket komt donderdag. Vanavond krijg je de link om het te volgen.",
    },
  },
  "vier-soorten-assistenten": {
    questions: [
      {
        id: "q1",
        prompt: "Een klant vraagt in de chat om een retour en om zijn geld terug. Welk systeem mag dat afhandelen?",
        options: [{ id: "a", label: "Een agent, want die kan zelf bepalen welke stappen nodig zijn." }, { id: "b", label: "Een RAG-assistent, want die haalt het retourbeleid uit de kennisbank." }, { id: "c", label: "Een transactionele assistent met begrensde rechten, bevestiging en een log." }],
        answer: "c",
        why: "Geld en wijzigingen zijn handelingen, en een handeling is al gebeurd voordat iemand meeleest. Daarom horen er begrensde rechten, een bevestiging vooraf en een logregel bij.",
      },
      {
        id: "q2",
        prompt: "Een klant vraagt 'kan die terug?', terwijl in de kennisbank het woord 'retour' staat. Welk type begrijpt dat toch?",
        options: [{ id: "a", label: "De RAG-assistent, die de passende regel ophaalt en zelf formuleert." }, { id: "b", label: "De FAQ-bot, die alle vooraf geschreven antwoorden al kent." }, { id: "c", label: "Geen van beide, omdat de woorden niet precies hetzelfde zijn." }],
        answer: "a",
        why: "Een RAG-assistent zoekt bij elke vraag de passende regels op en legt zelf het verband. In de les noemde hij daarbij ook de bron.",
      },
      {
        id: "q3",
        prompt: "Je klanten stellen vooral dezelfde tien vragen, en er hoeft niets te gebeuren in je software. Welk type kies je?",
        options: [{ id: "a", label: "Een RAG-assistent, omdat die moderner is en vragen beter begrijpt." }, { id: "b", label: "Een FAQ-bot, omdat die de vragen afdekt en geen antwoord verzint." }, { id: "c", label: "Een agent, omdat je dan later ook handelingen kunt toevoegen." }],
        answer: "b",
        why: "Je kiest het laagste type dat je vragen afdekt. Een FAQ-bot formuleert niets zelf, dus hij kan geen verkeerd antwoord verzinnen.",
      },
    ],
  },
  "vijf-klantcontact-metingen": {
    questions: [
      {
        id: "q1",
        prompt: "Het aantal gesprekken dat naar een mens gaat, daalt al drie maanden. Wat controleer je als eerste?",
        options: [{ id: "a", label: "Of de klanttevredenheid in die maanden ook is gestegen." }, { id: "b", label: "Of de vragen van de nooit-lijst nog bij een mens terechtkomen." }, { id: "c", label: "Of de reactietijd van het systeem nog verder omlaag kan." }],
        answer: "b",
        why: "Escalatie die naar nul daalt, is een waarschuwing en geen succes. Komt ze onder het aandeel nooit-lijstvragen, dan beantwoordt het systeem klachten zelf.",
      },
      {
        id: "q2",
        prompt: "Een klant kreeg een verkeerde toezegging over een verzendbedrag, en gaf het gesprek toch een hoog cijfer. Wat leert dit je?",
        options: [{ id: "a", label: "Dat onveilige antwoorden zich niet melden en je er zelf naar moet zoeken." }, { id: "b", label: "Dat zo'n antwoord geen probleem is zolang de klant tevreden is." }, { id: "c", label: "Dat het tevredenheidscijfer de beste manier is om zulke fouten te vinden." }],
        answer: "a",
        why: "Een klant met een verkeerde toezegging is vaak eerst tevreden. Daarom zoek je onveilige antwoorden met een steekproef, een meldknop en klantreacties.",
      },
      {
        id: "q3",
        prompt: "Je manager wil medewerkers beoordelen op hoe vaak ze AI-concepten aanpassen. Wat is het gevolg?",
        options: [{ id: "a", label: "Ze lezen kritischer, omdat ze weten dat elke aanpassing telt." }, { id: "b", label: "De kennisbank verbetert sneller, omdat fouten eerder zichtbaar worden." }, { id: "c", label: "Er komen minder correcties, maar meer fouten die blijven staan." }],
        answer: "c",
        why: "Correcties zeggen iets over de kennisbank, niet over de medewerker. Wie medewerkers erop afrekent, krijgt volgens de les meer fouten die blijven staan.",
      },
    ],
  },
  "wanneer-ai-overdraagt": {
    questions: [
      {
        id: "q1",
        prompt: "Een klant schrijft rustig en beleefd dat hij al eerder contact had over dit probleem. Wat doet de bot?",
        options: [{ id: "a", label: "Hij antwoordt zelf, want de klant is kalm en toont geen emotie." }, { id: "b", label: "Hij draagt over, want herhaling is een signaal, ook zonder emotie." }, { id: "c", label: "Hij vraagt eerst of de klant echt een medewerker wil spreken." }],
        answer: "b",
        why: "Het eerdere contact heeft niet geholpen. Herhaling is op zichzelf een trigger, en een tweede antwoord van het systeem laat zien dat niemand luistert.",
      },
      {
        id: "q2",
        prompt: "Er gaat een trigger af in de chat. Welke zin past bij een goede overdracht?",
        options: [{ id: "a", label: "Een medewerker neemt zo snel mogelijk contact met je op." }, { id: "b", label: "Als goedmakertje krijg je alvast tien procent korting." }, { id: "c", label: "Een collega reageert vandaag vóór 17:00 op je bericht." }],
        answer: "c",
        why: "'Vandaag vóór 17:00' is informatie, 'zo snel mogelijk' niet. Of er een tegemoetkoming komt, bepaalt de medewerker, niet de bot.",
      },
      {
        id: "q3",
        prompt: "Waarom gaat het gesprek met een samenvatting van drie regels naar de collega?",
        options: [{ id: "a", label: "Zodat de klant niets hoeft te herhalen en de collega weet wat er al is gezegd." }, { id: "b", label: "Zodat de collega het gesprek niet hoeft te lezen en het sneller kan afsluiten." }, { id: "c", label: "Zodat de bot kan bijhouden hoeveel gesprekken hij heeft overgedragen." }],
        answer: "a",
        why: "Een overdracht is pas goed als de klant niets hoeft te herhalen. De collega ziet het hele gesprek, met de samenvatting erboven, en spreekt de bot niet tegen.",
      },
    ],
  },
};
