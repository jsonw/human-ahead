import type { LessonQuiz } from "./types";

/** Afrondingsquizzen voor scenes/ai-operating-system.ts. Per scène-id drie vragen; minstens twee goed om de les af te ronden. */
export const quizzes: Record<string, LessonQuiz> = {
  "probleem-first": {
    questions: [
      {
        id: "q1",
        prompt: "De kennisbank noemt drie verschillende levertijden, en de directeur wil een AI-tool voor de klantenservice. Wat doe je eerst?",
        options: [{ id: "a", label: "De tool kopen, dan gebeurt er tenminste iets" }, { id: "b", label: "De tool laten bepalen welke levertijd klopt" }, { id: "c", label: "Eén document met de juiste levertijd en een eigenaar" }],
        answer: "c",
        why: "Een chatbot op tegenstrijdige informatie kan elk van de drie levertijden geven, en klinkt daarbij even zeker. Dit los je op met een afspraak, niet met een abonnement.",
      },
      {
        id: "q2",
        prompt: "Waarom meet je een week lang hoe lang een taak duurt, voordat je iets verandert?",
        options: [{ id: "a", label: "Om de kosten van een nieuwe tool te schatten" }, { id: "b", label: "Om achteraf te zien of de oplossing helpt" }, { id: "c", label: "Om te zien welke collega het snelst werkt" }],
        answer: "b",
        why: "Zonder nulmeting kun je na het experiment niets vergelijken. Bij de groothandel werd het overtypen van offerteaanvragen vooraf geteld, en na de test op dezelfde manier.",
      },
      {
        id: "q3",
        prompt: "Je gaat één taak een week testen met een AI-tool. Wat spreek je vóór de start af?",
        options: [{ id: "a", label: "Wanneer de test geslaagd is, en wat je doet als hij mislukt" }, { id: "b", label: "Welke tool je daarna voor het hele bedrijf koopt" }, { id: "c", label: "Hoe je de uitkomst aan de directie presenteert" }],
        answer: "a",
        why: "Achteraf vind je bijna altijd een reden om een proef geslaagd te noemen. Bij de groothandel stond vooraf vast: minder minuten en niet meer fouten.",
      },
    ],
    practice: {
      prompt: "Bij de groothandel zegt de binnendienst: 'We hebben een AI-tool nodig voor de offertes.' Schrijf het probleem eronder op zoals de les het leert, met een nulmeting en wanneer het gelukt is.",
      placeholder: "Begin met: Taak: ... Wie: ...",
      criteria: [
        "Je beschrijft concreet werk: welke taak, met welk document en wie het doet, niet een tool.",
        "Je zegt hoe vaak het voorkomt, hoe lang het duurt en wat er misgaat.",
        "Je schrijft op hoe je meet, zodat je na een experiment op dezelfde manier meet.",
        "Je legt vooraf vast wanneer het gelukt is.",
        "Je rekent niet meteen door naar euro's zonder je aannames erbij te zetten.",
      ],
      example: "Taak: offerteaanvragen uit de mail overtypen in het systeem. Wie: de binnendienst.\nHoe vaak: ongeveer 15 aanvragen per dag.\nHoe lang: 6 à 8 minuten per aanvraag.\nWat misgaat: soms een verkeerd artikelnummer.\nMeten: een week lang per aanvraag de tijd en de fouten noteren; na het experiment precies zo.\nGeslaagd als: het minder minuten per aanvraag kost en er niet meer fouten in zitten.",
    },
  },
  "vier-fasen-volwassenheid": {
    questions: [
      {
        id: "q1",
        prompt: "Drie collega's gebruiken AI elke dag, de rest niet, en er zijn geen afspraken. In welke fase zit het bedrijf?",
        options: [{ id: "a", label: "Adopteren, want het gebruik is al intensief" }, { id: "b", label: "Verkennen, want er zijn nog geen afspraken" }, { id: "c", label: "Integreren, want AI zit al in het werk" }],
        answer: "b",
        why: "Intensief gebruik door een paar mensen is nog geen adoptie. Adopteren betekent dat het team met gedeelde afspraken een taak anders doet, en dat je dat meet.",
      },
      {
        id: "q2",
        prompt: "Je bedrijf heeft tien zakelijke licenties, maar niemand weet wat ermee mag. Wat ontbreekt er om te adopteren?",
        options: [{ id: "a", label: "Gedeelde afspraken en één gemeten taak" }, { id: "b", label: "Meer licenties, zodat iedereen meedoet" }, { id: "c", label: "Een vaste AI-stap in elk proces" }],
        answer: "a",
        why: "Licenties zijn geen adoptie. Voor adopteren heb je een eerlijk register, één zakelijke omgeving, een taak met een nulmeting en afspraken die mensen kennen.",
      },
      {
        id: "q3",
        prompt: "Een bedrijf werkt al anderhalf jaar met AI, maar heeft vier privé-accounts en nog geen nulmeting. Hoe bepaal je de fase?",
        options: [{ id: "a", label: "Naar het sterkste onderdeel, dat laat zien wat kan" }, { id: "b", label: "Naar het gemiddelde van alle onderdelen samen" }, { id: "c", label: "Naar het zwakste onderdeel, dat bepaalt de fase" }],
        answer: "c",
        why: "Je fase is de laagste die past, want daar breekt het als je verder bouwt. Voor Van Dijk betekende dat verkennen, met een kleine en duidelijke volgende stap.",
      },
    ],
  },
  "governance-vijf-onderdelen": {
    questions: [
      {
        id: "q1",
        prompt: "Een medewerker heeft een klantmail met naam in zijn gratis account geplakt. Wat doe je?",
        options: [{ id: "a", label: "Een reprimande geven en AI in klantmails verbieden" }, { id: "b", label: "Niets doen, want het was maar één klantmail" }, { id: "c", label: "Vragen waarom niet zakelijk, en dat makkelijker maken" }],
        answer: "c",
        why: "Een klantnaam is oranje en hoort alleen in de zakelijke omgeving. Een verbod zonder alternatief verplaatst het gebruik naar plekken waar je het niet ziet.",
      },
      {
        id: "q2",
        prompt: "Welke regel over goedgekeurde tools werkt op het A4?",
        options: [{ id: "a", label: "De assistent die de meeste collega's al gebruiken" }, { id: "b", label: "De zakelijke assistent via het bedrijfsaccount" }, { id: "c", label: "Elke assistent van een bekende leverancier" }],
        answer: "b",
        why: "Een tool staat erop met het soort account. Zonder accounttype valt ook het gratis account van een collega eronder, terwijl juist het account bepaalt wat de leverancier met je gegevens mag.",
      },
      {
        id: "q3",
        prompt: "Waarom schrijf je bij oranje 'de intakeverslagen' en niet 'persoonsgegevens'?",
        options: [{ id: "a", label: "Omdat een collega het herkent als hij iets wil plakken" }, { id: "b", label: "Omdat de privacywet die woorden voorschrijft" }, { id: "c", label: "Omdat het korter is en beter op het A4 past" }],
        answer: "a",
        why: "De keuze valt in een paar seconden. Op dat moment denkt niemand aan een juridische categorie, maar wel aan het document dat hij in handen heeft.",
      },
    ],
  },
  "drie-soorten-gegevens": {
    questions: [
      {
        id: "q1",
        prompt: "In een gespreksverslag staat geen naam, wel 'de eigenaar van de bakkerij op de hoek'. Is dat een persoonsgegeven?",
        options: [{ id: "a", label: "Nee, want de naam is weggelaten" }, { id: "b", label: "Ja, want de persoon is te herkennen" }, { id: "c", label: "Nee, want het gaat over een bedrijf" }],
        answer: "b",
        why: "Een persoonsgegeven gaat over iemand die je kunt herkennen, met of zonder naam. Pas als niemand de persoon nog kan herleiden, is het anoniem.",
      },
      {
        id: "q2",
        prompt: "Een leverancier zegt in het verkoopgesprek: 'Wij zijn volledig AVG-compliant.' Wat doe je?",
        options: [{ id: "a", label: "Je vraagt naar overeenkomst, opslag, training en bewaartermijn" }, { id: "b", label: "Je begint direct, want de leverancier is dan verantwoordelijk" }, { id: "c", label: "Je begint direct, want een bekende leverancier regelt dat goed" }],
        answer: "a",
        why: "Jij blijft verantwoordelijk voor wat er met de gegevens gebeurt. 'Compliant' is een claim; met de vragen maak je controleerbaar of de leverancier echt in jouw opdracht werkt.",
      },
      {
        id: "q3",
        prompt: "Je laat een rustig antwoord schrijven op een klacht over een late levering. Wat zet je in de tool?",
        options: [{ id: "a", label: "De hele klantmail, zodat het antwoord persoonlijk wordt" }, { id: "b", label: "Naam en adres erbij, zodat het antwoord klopt" }, { id: "c", label: "De klacht en de bestelling, zonder naam en adres" }],
        answer: "c",
        why: "Alleen wat de taak nodig heeft, gaat de tool in. Voor dit antwoord zijn naam, adres en telefoon niet nodig; het risico wordt kleiner en het antwoord niet slechter.",
      },
    ],
  },
  "mensen-en-ai-vier-thema": {
    questions: [
      {
        id: "q1",
        prompt: "Een collega zegt in het overleg: 'Over een jaar doet AI mijn werk.' Wat is de beste reactie?",
        options: [{ id: "a", label: "Het gebruik verplichten, want het staat in het beleid" }, { id: "b", label: "Wachten tot de rest van het team overtuigd is" }, { id: "c", label: "Bespreken welk werk verschuift, en klein beginnen" }],
        answer: "c",
        why: "Weerstand is informatie. Een bezwaar over de baan vraagt om een eerlijk gesprek; verplichten zonder gesprek levert stiekem gebruik of tegenwerking op.",
      },
      {
        id: "q2",
        prompt: "Je team heeft al honderd goede concepten nagelezen. Waarom blijf je de checklist gebruiken?",
        options: [{ id: "a", label: "Omdat je het systeem anders te veel gaat vertrouwen" }, { id: "b", label: "Omdat de leverancier dat in de voorwaarden eist" }, { id: "c", label: "Omdat het model na honderd keer slechter wordt" }],
        answer: "a",
        why: "Hoe vaker een systeem gelijk had, hoe minder scherp je leest. Dat heet automation bias; een korte vaste checklist houdt je scherp, ook bij de honderdste offerte.",
      },
      {
        id: "q3",
        prompt: "Een monteur ziet dat een concept dinsdag noemt, terwijl de planning woensdag zegt. Wat gebeurt er met zijn melding?",
        options: [{ id: "a", label: "Hij verbetert het zelf, verder hoeft niemand het te weten" }, { id: "b", label: "Ze gaat naar een vaste plek, en de briefing wordt beter" }, { id: "c", label: "De collega die de briefing schreef, wordt aangesproken" }],
        answer: "b",
        why: "Een gevonden fout zegt iets over de briefing of de input. Bij Van Dijk haalt de briefing de dag nu altijd uit de planning; na een reprimande meldt niemand meer iets.",
      },
    ],
  },
  "roi-vijf-bronnen": {
    questions: [
      {
        id: "q1",
        prompt: "Op een dia staat: 'Het scheelt elke medewerker een uur per dag.' Wat ontbreekt er?",
        options: [{ id: "a", label: "Een percentage van de totale tijdwinst" }, { id: "b", label: "Een nulmeting, een meting erna en een bestemming" }, { id: "c", label: "Het uurtarief, om er een jaarbedrag van te maken" }],
        answer: "b",
        why: "Zonder meting is het een gevoel, zonder bestemming een pauze. Tijdwinst maal uurtarief als jaarbesparing is precies de fout die de les liet zien.",
      },
      {
        id: "q2",
        prompt: "Een offerte kost na AI 25 minuten in plaats van 60. Wanneer wordt die winst echt waarde?",
        options: [{ id: "a", label: "Als je weet waar de gewonnen tijd heen gaat" }, { id: "b", label: "Als je hem omrekent met het uurtarief" }, { id: "c", label: "Als je hem over het hele jaar optelt" }],
        answer: "a",
        why: "Zonder bestemming verdwijnt tijdwinst in het werk zelf. In de les ging de tijd naar drie extra klantgesprekken per week.",
      },
      {
        id: "q3",
        prompt: "Je verwacht dit jaar dankzij AI geen extra medewerker nodig te hebben. Hoe zet je dat in je berekening?",
        options: [{ id: "a", label: "Als feit, want je hebt niemand aangenomen" }, { id: "b", label: "Niet, want er komt geen geld binnen" }, { id: "c", label: "Als aanname, want het hangt af van de groei" }],
        answer: "c",
        why: "Vermeden kosten mogen in de berekening, maar met het juiste label. Een opgezegd bureau met factuur is een feit; geen extra medewerker nodig hebben is een aanname.",
      },
    ],
  },
  "roadmap-nu-volgende-later": {
    questions: [
      {
        id: "q1",
        prompt: "In de kolom Nu staat een item met als eigenaar 'het MT' en als resultaat 'AI breder inzetten'. Wat is er mis?",
        options: [{ id: "a", label: "Niets, het managementteam is nu eenmaal verantwoordelijk" }, { id: "b", label: "Er ontbreekt alleen een datum, verder is het goed" }, { id: "c", label: "Er is geen persoon als eigenaar en geen zichtbaar resultaat" }],
        answer: "c",
        why: "Een item in Nu heeft één naam, een datum binnen dertig dagen en een resultaat waaraan je ziet dat het klaar is. Zonder dat is het een wens.",
      },
      {
        id: "q2",
        prompt: "Een collega zag een demo en wil de nieuwe tool nog dit kwartaal proberen. Waar zet je het idee?",
        options: [{ id: "a", label: "In Later, tot de kwartaalherziening" }, { id: "b", label: "In Nu, omdat het team enthousiast is" }, { id: "c", label: "In Volgende, met een datum erbij" }],
        answer: "a",
        why: "Later bewaak je het strengst. Items verhuizen alleen bij de kwartaalherziening en als er ruimte is; zo krijgt het enthousiasme een plek zonder dat het plan verschuift.",
      },
      {
        id: "q3",
        prompt: "Welke voorwaarde past bij een item in de kolom Volgende?",
        options: [{ id: "a", label: "Als er dit kwartaal nog tijd over is" }, { id: "b", label: "Zodra iedereen de basistraining heeft afgerond" }, { id: "c", label: "Op 1 maart, zoals in de agenda staat" }],
        answer: "b",
        why: "Een item in Volgende krijgt geen datum maar een voorwaarde die aan iets in Nu vastzit, zodat het vanzelf meeschuift. 'Als er tijd is' wordt nooit waar.",
      },
    ],
  },
};
