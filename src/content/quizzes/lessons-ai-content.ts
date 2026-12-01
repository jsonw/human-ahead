import type { LessonQuiz } from "./types";

/** Afrondingsquizzen voor scenes/lessons/ai-content.ts. Per scène-id drie vragen; minstens twee goed om de les af te ronden. */
export const quizzes: Record<string, LessonQuiz> = {
  "contentpijlers-kiezen": {
    questions: [
      {
        id: "q1",
        prompt: "Klanten vragen je vaak welke bureaulamp het minst verblindt, maar je verkoopt geen lampen. Wordt dat een pijler?",
        options: [{ id: "a", label: "Ja, want klanten vragen er vaak om en het trekt lezers" }, { id: "b", label: "Nee, het is een gratis helpdesk die niet naar je aanbod leidt" }, { id: "c", label: "Ja, als je de assistent er genoeg stukken over laat schrijven" }],
        answer: "b",
        why: "Een pijler zit in de overlap van wat klanten vragen en wat jij verkoopt. Eén keer ja is niet genoeg: zo'n onderwerp levert lezers op die nooit klant worden.",
      },
      {
        id: "q2",
        prompt: "Waarom schrijf je klantvragen letterlijk op, en niet als trefwoord zoals 'akoestiek'?",
        options: [{ id: "a", label: "Een trefwoord is te kort voor de assistent om iets mee te doen" }, { id: "b", label: "Letterlijke vragen zijn makkelijker te clusteren dan trefwoorden" }, { id: "c", label: "De letterlijke vraag zegt wat de klant wil weten, in zijn eigen woorden" }],
        answer: "c",
        why: "'Waarom galmt onze vergaderruimte zo?' vertelt je het probleem en de woorden waarmee de klant zoekt. Die woorden gebruik je later in je koppen.",
      },
      {
        id: "q3",
        prompt: "Een cluster scoort ja, nee, ja op de drie toetsen. Wat doe je ermee?",
        options: [{ id: "a", label: "Je parkeert het: je mag erover schrijven, maar niet elke maand" }, { id: "b", label: "Je maakt er een pijler van, want twee keer ja is genoeg" }, { id: "c", label: "Je schrapt het en schrijft er voortaan nooit meer over" }],
        answer: "a",
        why: "Drie keer ja is een pijler, twee keer ja is parkeren. Zo ging het bij Studio Noord met kleurtrends: een onderwerp voor af en toe.",
      },
    ],
  },
  "menselijke-redactie-en-factcheck": {
    questions: [
      {
        id: "q1",
        prompt: "Je assistent schrijft: 'Uit onderzoek blijkt dat de meeste teams beter werken met een vaste overlegdag.' Wat doe je?",
        options: [{ id: "a", label: "Je vraagt het model welk onderzoek het bedoelt en neemt die bron over" }, { id: "b", label: "Je zoekt het onderzoek zelf op, en vind je het niet, dan schrap je de zin" }, { id: "c", label: "Je laat de zin staan, maar maakt van 'de meeste teams' gewoon 'veel teams'" }],
        answer: "b",
        why: "Na 'uit onderzoek blijkt' verzint een model vaak iets dat precies past. Vraag je het model om de bron, dan krijg je soms een bron die ook verzonnen is.",
      },
      {
        id: "q2",
        prompt: "Waarom lees je een concept in drie rondes met elk één vraag, en niet één keer grondig?",
        options: [{ id: "a", label: "Omdat het model tussen de rondes door zelf kan verbeteren" }, { id: "b", label: "Omdat een concept te lang is om in één keer goed te lezen" }, { id: "c", label: "Omdat je anders vooral spelfouten ziet en de kern of het cijfer mist" }],
        answer: "c",
        why: "Elke ronde heeft één vraag, en daardoor vindt elke ronde iets anders. Bij Mira vond ronde 1 de kern in alinea vier en ronde 3 het cijfer zonder bron.",
      },
      {
        id: "q3",
        prompt: "Waarom komt de controle op cijfers en bronnen pas in de laatste ronde?",
        options: [{ id: "a", label: "Zodat je geen zinnen controleert die je daarna toch schrapt" }, { id: "b", label: "Omdat het model cijfers pas aan het eind van het concept zet" }, { id: "c", label: "Omdat je in de eerste rondes het onderwerp nog niet kent" }],
        answer: "a",
        why: "In de eerste twee rondes verplaats en schrap je nog zinnen. Wie eerst controleert, besteedt tijd aan zinnen die er later niet meer staan.",
      },
    ],
  },
  "schrijf-een-artikel-in-vijf-rondes": {
    questions: [
      {
        id: "q1",
        prompt: "Je dictaat voor de briefing bevat alleen feiten over warmtepompen, geen situatie en geen mening. Wat doe je?",
        options: [{ id: "a", label: "Je gaat door naar de outline, het model vult de rest wel aan" }, { id: "b", label: "Je praat nog twee minuten door over een klant en wat jij vindt" }, { id: "c", label: "Je laat het model een passende klantsituatie voor je bedenken" }],
        answer: "b",
        why: "Een concrete situatie en een mening zijn de enige dingen die het model niet zelf kan aanvullen. Zonder die twee heeft het artikel niets om op te draaien.",
      },
      {
        id: "q2",
        prompt: "Het model meldt bij het concept: 'Ik mis de gasrekening van vóór de ombouw.' Je weet hem niet. Wat doe je?",
        options: [{ id: "a", label: "Je laat dat deel weg uit het artikel" }, { id: "b", label: "Je laat het model een gemiddelde rekening invullen" }, { id: "c", label: "Je zet er een schatting in met 'ongeveer' ervoor" }],
        answer: "a",
        why: "De harde regel is dat het model alleen uit jouw materiaal schrijft en meldt wat ontbreekt. Van Dijk wist de rekening niet en liet hem weg.",
      },
      {
        id: "q3",
        prompt: "Welke kop maakt het artikel publicatieklaar?",
        options: [{ id: "a", label: "Warmtepompen en oudere woningen" }, { id: "b", label: "Alles over de warmtepomp in je woning" }, { id: "c", label: "Past een warmtepomp bij een huis uit 1975?" }],
        answer: "c",
        why: "De kop is de vraag van de lezer, in de woorden waarmee hij zoekt. 'Warmtepompen en oudere woningen' kwam uit het concept en is een thema, geen vraag.",
      },
    ],
  },
  "het-profiel-testen-en-bijstellen": {
    questions: [
      {
        id: "q1",
        prompt: "Het model schrijft in de testronde een mail vol uitroeptekens. Je wilt typen: 'maak het rustiger'. Wat doe je?",
        options: [{ id: "a", label: "Je typt het, zodat de mail alsnog bruikbaar wordt" }, { id: "b", label: "Je past de mail zelf aan en gaat door naar de post" }, { id: "c", label: "Je stuurt niet bij en markeert de plekken met 'toon'" }],
        answer: "c",
        why: "Je test het profiel, niet je vaardigheid om bij te sturen. Stuur je bij, dan meet je wat jij in het gesprek zei in plaats van wat het profiel doet.",
      },
      {
        id: "q2",
        prompt: "'Ontzorgen' staat twee keer in je markeringen, 'optimaal' één keer. Wat doe je ermee?",
        options: [{ id: "a", label: "'Ontzorgen' wordt een regel, 'optimaal' gaat in het logboek" }, { id: "b", label: "Allebei worden een regel, dan is het profiel meteen streng" }, { id: "c", label: "Allebei gaan in het logboek tot ze drie keer voorkomen" }],
        answer: "a",
        why: "Wat twee keer of vaker voorkomt, wordt een regel. Wat één keer voorkwam, kan toeval zijn en wacht in het logboek, zodat het profiel kort blijft.",
      },
      {
        id: "q3",
        prompt: "Waarom kreeg het profiel van Van Dijk naast vijftien verboden woorden ook één positieve regel?",
        options: [{ id: "a", label: "Omdat een profiel met alleen verboden te lang wordt voor het model" }, { id: "b", label: "Omdat het model met alleen verboden een ander, even leeg woord zoekt" }, { id: "c", label: "Omdat een project in een assistent altijd een positieve regel vraagt" }],
        answer: "b",
        why: "Verbied je 'ontzorgen', dan kiest het model een ander vaag woord. De positieve regel zei wat het wel moest doen: zeggen wat de klant op zijn energierekening ziet.",
      },
    ],
  },
  "merkconsistentie-in-beeld": {
    questions: [
      {
        id: "q1",
        prompt: "Je schrijft als beeldregel: 'warm en professioneel'. Wat is daar mis mee?",
        options: [{ id: "a", label: "Hij sluit niets uit, dus je kunt niet snel zien of een beeld hem haalt" }, { id: "b", label: "Hij is te streng, waardoor de generator te weinig variatie maakt" }, { id: "c", label: "Hij hoort bij de regel over kleur, niet bij de regel over licht" }],
        answer: "a",
        why: "Een regel is pas bruikbaar als hij iets uitsluit. Kun je niet binnen tien seconden zeggen of een beeld de regel haalt, dan is hij te vaag.",
      },
      {
        id: "q2",
        prompt: "Je regel 'altijd een monteur in beeld' breekt vier van je tien goede beelden. Wat doe je?",
        options: [{ id: "a", label: "Je houdt hem, want de generator moet zich aan je regels houden" }, { id: "b", label: "Je past de regel aan of kiest andere referenties" }, { id: "c", label: "Je haalt die vier beelden uit je moodboard" }],
        answer: "b",
        why: "Breken drie of meer van je goede beelden een regel, dan beschrijft die regel niet hoe jij eruitziet. Dan pas je hem aan.",
      },
      {
        id: "q3",
        prompt: "Waarom laat je de lijntest doen door iemand die je merk niet kent?",
        options: [{ id: "a", label: "Omdat collega's de gegenereerde beelden al eerder hebben gezien" }, { id: "b", label: "Omdat een buitenstaander beter is in het herkennen van AI-beelden" }, { id: "c", label: "Omdat jij je beelden te goed kent en ziet wat je wilt zien" }],
        answer: "c",
        why: "De lijntest gaat niet om misleiden, maar om de vraag of de stijl klopt. Wat een buitenstaander opvalt, is de regel die nog niet op papier stond.",
      },
    ],
  },
  "short-form-hergebruik-en-ondertitels": {
    questions: [
      {
        id: "q1",
        prompt: "Je clip begint met de vraag 'Waarom raad je het soms af?' en dan 'Nou, dat is een goede vraag.' Wat verander je?",
        options: [{ id: "a", label: "Je laat de clip beginnen bij 'Soms raad ik een warmtepomp af.'" }, { id: "b", label: "Je zet de vraag als tekst in beeld, zodat de kijker hem leest" }, { id: "c", label: "Je laat de vraag staan, want zonder vraag snapt niemand het" }],
        answer: "a",
        why: "Een clip begint midden in de kern, bij de zin die het antwoord is. Wie door een tijdlijn scrolt, beslist in een paar seconden of hij blijft kijken.",
      },
      {
        id: "q2",
        prompt: "De automatische ondertitel zegt 'ongeveer 1.300 euro extra', terwijl je 1.800 zei. Wat leer je daarvan?",
        options: [{ id: "a", label: "Je moet duidelijker praten, zodat de spraakherkenning je verstaat" }, { id: "b", label: "Spraakherkenning kiest het waarschijnlijkste woord, dus cijfers kijk je na" }, { id: "c", label: "Bedragen laat je voortaan het best helemaal uit je ondertitels weg" }],
        answer: "b",
        why: "Spraakherkenning gaat voorspelbaar mis bij namen, bedragen en vaktermen. Een verkeerd bedrag in een ondertitel staat er in jouw naam.",
      },
      {
        id: "q3",
        prompt: "Je hebt tien clips klaar. Hoe plaats je ze?",
        options: [{ id: "a", label: "Alle tien in één week, dan heb je meteen veel bereik" }, { id: "b", label: "Eén per maand, zodat je lang met de opname kunt doen" }, { id: "c", label: "Verspreid over een paar weken, elk met een eigen volgende stap" }],
        answer: "c",
        why: "Tien clips in één week is vooral ruis. Van Dijk plaatste twee clips per week, elk met een eigen call-to-action die bij het onderwerp paste.",
      },
    ],
  },
  "eindproject-30-day-content-engine": {
    questions: [
      {
        id: "q1",
        prompt: "Je vult je eerste contentkalender met dertig rijen, één stuk per dag. Wat is het risico?",
        options: [{ id: "a", label: "Elke rij kost werk, en een kalender die niet gehaald wordt, opent niemand meer" }, { id: "b", label: "Dertig stukken is te weinig om in een maand zichtbaar te worden" }, { id: "c", label: "Met dertig rijen past er geen meetmoment meer in de maand" }],
        answer: "a",
        why: "Dertig rijen voelt als een plan, maar elke rij kost minstens een half uur. Daarom begin je met twaalf tot vijftien rijen, zoals Studio Noord met veertien.",
      },
      {
        id: "q2",
        prompt: "Het is druk en de review van een stuk is niet gedaan. Wat gebeurt er volgens de regel voor overslaan van Studio Noord?",
        options: [{ id: "a", label: "Het stuk gaat toch online, en de review volgt achteraf" }, { id: "b", label: "Het stuk wordt niet gepubliceerd en schuift een week op" }, { id: "c", label: "Wie de briefing schreef, doet de review dan zelf even" }],
        answer: "b",
        why: "Als het druk is, sneuvelt bijna altijd de controle. Een regel die je in een rustig moment maakte, beslist dan voor je: geen review, geen publicatie.",
      },
      {
        id: "q3",
        prompt: "Waarom zet je de kernstukken vooraan in de maand?",
        options: [{ id: "a", label: "Omdat lezers aan het begin van de maand meer tijd hebben" }, { id: "b", label: "Omdat de laatste week alleen voor meten bedoeld is" }, { id: "c", label: "Omdat de kleinere stukken uit het kernstuk voortkomen" }],
        answer: "c",
        why: "De kalender is een contentpiramide: per kernidee één kernstuk met afgeleiden. Die afgeleiden kun je pas maken als het kernstuk er is.",
      },
    ],
  },
};
