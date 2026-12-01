import type { LessonQuiz } from "./types";

/** Afrondingsquizzen voor scenes/ai-marketing.ts. Per scène-id drie vragen; minstens twee goed om de les af te ronden. */
export const quizzes: Record<string, LessonQuiz> = {
  "markt-doelgroep-probleem-aanbod": {
    questions: [
      {
        id: "q1",
        prompt: "Je vraagt een AI-assistent om een advertentie voor je offertetool en krijgt 'Slimmer werken, bespaar tijd'. Wat doe je eerst?",
        options: [{ id: "a", label: "Je probeert een ander model dat creatiever schrijft" }, { id: "b", label: "Je maakt de vier antwoorden scherp en geeft ze mee" }, { id: "c", label: "Je vraagt om dezelfde tekst met sterkere woorden" }],
        answer: "b",
        why: "Vaag in, vaag uit. Zonder scherpe markt, doelgroep, probleem en aanbod vult het model de gaten met de woorden van iedereen.",
      },
      {
        id: "q2",
        prompt: "Welke zin over het probleem werkt het best in een campagne voor kleine aannemers?",
        options: [{ id: "a", label: "'Ik ben elke avond offertes aan het typen.'" }, { id: "b", label: "'Er is sprake van een inefficiënt offerteproces.'" }, { id: "c", label: "'Aannemers hebben behoefte aan digitalisering.'" }],
        answer: "a",
        why: "De les liet zien dat een lezer zich herkent in zijn eigen woorden. Die letterlijke klanttaal heet voice of customer.",
      },
      {
        id: "q3",
        prompt: "Waarom vul je het aanbod als laatste van de vier in?",
        options: [{ id: "a", label: "Omdat het aanbod het minst belangrijke antwoord is" }, { id: "b", label: "Omdat AI het aanbod het best zelf kan bedenken" }, { id: "c", label: "Omdat het aanbod moet volgen uit doelgroep en probleem" }],
        answer: "c",
        why: "Elk antwoord bepaalt het volgende. Wie bij het aanbod begint, schrijft 'offertesoftware' op en zoekt er achteraf een probleem bij.",
      },
    ],
  },
  "review-mining": {
    questions: [
      {
        id: "q1",
        prompt: "Je hebt 200 reviews en vraagt de assistent: 'Vat samen wat klanten vinden.' Wat is het grootste risico?",
        options: [{ id: "a", label: "Dat de samenvatting te lang wordt om te lezen" }, { id: "b", label: "Dat zeldzame maar felle klachten wegvallen" }, { id: "c", label: "Dat het model alleen de positieve reviews leest" }],
        answer: "b",
        why: "Samenvatten middelt uit: het model zoekt wat de meeste reviews gemeen hebben. Juist in de uitzonderingen zat het pijnpunt.",
      },
      {
        id: "q2",
        prompt: "Na het tellen zie je een groot thema dat vooral positief is en een klein thema dat bijna alleen negatief is. Waar zoek je het pijnpunt?",
        options: [{ id: "a", label: "In het grote thema, omdat het vaakst voorkomt" }, { id: "b", label: "In beide evenveel, omdat elk thema even zwaar telt" }, { id: "c", label: "In het kleine thema met bijna alleen klachten" }],
        answer: "c",
        why: "Een groot, positief thema is een sterk punt. De les liet zien dat een klein thema met bijna alleen negatieve reacties vaak naar de pijn wijst.",
      },
      {
        id: "q3",
        prompt: "Je vindt een sterke klantzin in de uitkomst van het model. Wat doe je voordat hij in een advertentie komt?",
        options: [{ id: "a", label: "Je zoekt hem op in de review waar hij vandaan komt" }, { id: "b", label: "Je laat het model de zin nog wat mooier maken" }, { id: "c", label: "Je kiest de zin die in de meeste reviews staat" }],
        answer: "a",
        why: "Je beste materiaal gebruik je letterlijk. De les liet zien dat je elk citaat eerst tegen de bron controleert.",
      },
    ],
  },
  "boodschaphierarchie": {
    questions: [
      {
        id: "q1",
        prompt: "Waar komt een goede hoofdbelofte vandaan?",
        options: [{ id: "a", label: "Uit wat het bureau zelf het best kan" }, { id: "b", label: "Uit het grootste pijnpunt van klanten" }, { id: "c", label: "Uit de slogan die het mooiste klinkt" }],
        answer: "b",
        why: "In de les werd 'Wij ontwerpen kantoren' vervangen door een belofte die het grootste pijnpunt omdraait tot wat de klant daarna heeft.",
      },
      {
        id: "q2",
        prompt: "Je onderbouwing is 'Eén aanspreekpunt van schets tot oplevering', maar je hebt er geen bewijs voor. Wat doe je?",
        options: [{ id: "a", label: "Je laat hem staan, want hij klinkt sterk" }, { id: "b", label: "Je maakt de zin stelliger en duidelijker" }, { id: "c", label: "Je verzamelt bewijs of je schrapt de regel" }],
        answer: "c",
        why: "Een onderbouwing zonder bewijs is een bewering die je concurrent ook kan opschrijven. De regel uit de les: maak het bewijs of schrap de regel.",
      },
      {
        id: "q3",
        prompt: "Een model geeft je twintig versies van je belofte. Hoe kies je?",
        options: [{ id: "a", label: "Je kiest de versie die klanten zelf al zeiden" }, { id: "b", label: "Je kiest de versie die het meest als reclame klinkt" }, { id: "c", label: "Je kiest de versie die het model zelf aanraadt" }],
        answer: "a",
        why: "Wie op smaak kiest, kiest vaak de zin die het meest als marketing klinkt. De les liet je kiezen met de klantcitaten ernaast.",
      },
    ],
    practice: {
      prompt: "Het ontwerpbureau hoorde in zijn klantonderzoek: 'het past niet bij ons', 'verrassingen op de factuur' en 'niemand weet hoe het zit'. Op de site staat nu 'Wij ontwerpen kantoren'. Schrijf de hoofdbelofte en de onderbouwingen, elk met bewijs.",
      placeholder: "Begin met: Belofte: ...",
      criteria: [
        "Je belofte zegt wat de klant daarna heeft, niet wat het bureau doet.",
        "Je belofte is één zin en komt uit het grootste pijnpunt.",
        "Elke onderbouwing hoort bij een ander pijnpunt, en het zijn er hooguit drie.",
        "Bij elke onderbouwing staat bewijs dat de klant zelf kan nagaan, of je zegt eerlijk dat het nog ontbreekt.",
        "Je verzint geen cijfer of klantcitaat om een gat te vullen.",
      ],
      example: "Belofte: een kantoor dat past bij hoe je nu werkt, zonder verrassingen op de factuur.\n1. Twee weken meekijken. Bewijs: het meekijkverslag dat elke klant krijgt.\n2. Vaste prijs per fase, vooraf op papier. Bewijs: eindfactuur naast offerte, per project uit de administratie.\n3. Eén aanspreekpunt van schets tot oplevering. Bewijs: nog niet. Verzamelen, of de regel weglaten.",
    },
  },
  "grote-idee-kanaalplan": {
    questions: [
      {
        id: "q1",
        prompt: "Welke van deze drie is een campagne-idee, en niet alleen een onderwerp of doel?",
        options: [{ id: "a", label: "Meer aanvragen voor warmtepompen dit voorjaar" }, { id: "b", label: "Wat de thermostaat aangaf in februari" }, { id: "c", label: "Onze warmtepompen onder de aandacht brengen" }],
        answer: "b",
        why: "Het thermostaatidee beantwoordt het grootste bezwaar ('wordt het wel warm genoeg?') en je kunt het laten zien. De andere twee zijn een doel en een onderwerp.",
      },
      {
        id: "q2",
        prompt: "Een assistent geeft je tien campagne-ideeën die allemaal redelijk klinken. Hoe kies je?",
        options: [{ id: "a", label: "Je legt elk idee langs de drie toetsen uit de les" }, { id: "b", label: "Je laat de assistent het beste idee aanwijzen" }, { id: "c", label: "Je kiest het idee dat jij het leukst vindt" }],
        answer: "a",
        why: "AI is goed in ideeën bedenken, maar niet in kiezen. De drie toetsen zijn: hangt het aan je onderzoek, kun je het laten zien, kun je het dertig dagen herhalen.",
      },
      {
        id: "q3",
        prompt: "Je schrijft voor advertentie, pagina en mail elk een losse prompt. Wat is het gevolg?",
        options: [{ id: "a", label: "Elke uiting wordt sterker, omdat ze apart is gemaakt" }, { id: "b", label: "Er verandert niets, zolang het model hetzelfde is" }, { id: "c", label: "De uitingen klinken alsof ze van drie bedrijven komen" }],
        answer: "c",
        why: "Zonder gedeelde briefing vult het model de gaten steeds anders in. Met één briefing past het alleen de vorm aan, en blijft het één campagne.",
      },
    ],
  },
  "gepaste-personalisatie": {
    questions: [
      {
        id: "q1",
        prompt: "Welke openingszin voor een mail voelt voor de klant als aandacht en niet als bekeken worden?",
        options: [{ id: "a", label: "'Nu de kinderen het huis uit zijn, is dit het moment.'" }, { id: "b", label: "'Als gepensioneerde heeft u vast tijd voor een klus.'" }, { id: "c", label: "'U vroeg vorige week een berekening aan voor uw huis.'" }],
        answer: "c",
        why: "Die zin rust op wat de klant zelf bij jou deed. De les liet zien dat persoonskenmerken als observatie voelen, ook als je goed raadt.",
      },
      {
        id: "q2",
        prompt: "In je overleg stelt iemand voor om aanbiedingen af te stemmen op het gemiddelde inkomen in de wijk. Wat doe je?",
        options: [{ id: "a", label: "Je doet het niet en zet het op de niet-lijst" }, { id: "b", label: "Je doet het als de jurist zegt dat het mag" }, { id: "c", label: "Je doet het alleen bij de duurste modellen" }],
        answer: "a",
        why: "Het inkomen is een afgeleid persoonskenmerk dat de klant je niet gaf. De griezeltoets gaat vóór de juridische check.",
      },
      {
        id: "q3",
        prompt: "Hoe weet je of een regel voor een segment goed genoeg is?",
        options: [{ id: "a", label: "Als hij zoveel mogelijk gegevens over de klant gebruikt" }, { id: "b", label: "Als je hem in één zin aan de klant zelf kunt uitleggen" }, { id: "c", label: "Als je e-mailtool hem automatisch kan uitvoeren" }],
        answer: "b",
        why: "De les gaf die toets: lukt het niet om de regel in één zin uit te leggen, dan is hij te ingewikkeld of te persoonlijk.",
      },
    ],
  },
  "doel-nulmeting-conversie": {
    questions: [
      {
        id: "q1",
        prompt: "Welke van deze drie is een doel zoals de les het bedoelt?",
        options: [{ id: "a", label: "Meer bekendheid in de regio dit voorjaar" }, { id: "b", label: "Twaalf aanvragen voor een berekening in dertig dagen" }, { id: "c", label: "Actiever worden op LinkedIn en Instagram" }],
        answer: "b",
        why: "Een doel is een telbare uitkomst met een termijn. Na dertig dagen weet je of je twaalf aanvragen hebt gehaald, bij de andere twee niet.",
      },
      {
        id: "q2",
        prompt: "Je campagne leverde twaalf aanvragen op. Wat heb je nodig om te weten wat de campagne toevoegde?",
        options: [{ id: "a", label: "Het aantal aanvragen in de maanden ervoor" }, { id: "b", label: "Het aantal likes op de campagneposts" }, { id: "c", label: "Het aantal mensen dat de advertentie zag" }],
        answer: "a",
        why: "Zonder nulmeting weet je niet hoeveel er toch al gekomen waren. In de les kwamen er zonder campagne ongeveer zes per maand binnen.",
      },
      {
        id: "q3",
        prompt: "Je collega wijst op een post met vierhonderd likes en nul aanvragen, en noemt hem een succes. Wat zeg je?",
        options: [{ id: "a", label: "Dat likes het beste bewijs zijn voor bereik" }, { id: "b", label: "Dat we beide posts even zwaar moeten wegen" }, { id: "c", label: "Dat alleen de aanvragen tellen als resultaat" }],
        answer: "c",
        why: "De primaire conversie is de ene handeling die telt als 'het werkte'. Likes zijn een vanity metric: ze voelen goed, maar zeggen niet of iemand iets deed.",
      },
    ],
    practice: {
      prompt: "Een bedrijf start een campagne van dertig dagen voor aanvragen voor een berekening. In de drie maanden ervoor kwamen er 5, 7 en 6 aanvragen binnen. Schrijf het meetplan van één pagina dat je vóór de start vastlegt.",
      placeholder: "Begin met: Doel: ...",
      criteria: [
        "Je doel is een telbare uitkomst met een termijn, geen wens als 'meer bekendheid'.",
        "Je noemt de nulmeting: hoeveel er zonder campagne per maand binnenkwam, en waar je dat telde.",
        "Je kiest één primaire conversie: een handeling, zoals het formulier voor een berekening invullen.",
        "Je zet likes, bereik en kliks bij de context, niet bij het bewijs dat het werkte.",
      ],
      example: "Doel: twaalf aanvragen voor een berekening in dertig dagen.\nNulmeting: de afgelopen drie maanden 5, 7 en 6 aanvragen, dus zonder campagne ongeveer zes per maand. Geteld in de formulieren, per bron.\nPrimaire conversie: het formulier voor een berekening invullen.\nContext: doorkliks naar de landingspagina laten zien waar mensen afhaken; getekende offertes volgen we, maar die komen te laat om bij te sturen. Likes en bereik bepalen niet of het werkte.",
    },
  },
};
