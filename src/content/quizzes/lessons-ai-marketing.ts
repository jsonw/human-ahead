import type { LessonQuiz } from "./types";

/** Afrondingsquizzen voor scenes/lessons/ai-marketing.ts. Per scène-id drie vragen; minstens twee goed om de les af te ronden. */
export const quizzes: Record<string, LessonQuiz> = {
  "positionering-en-kanaal": {
    questions: [
      {
        id: "q1",
        prompt: "Een concurrent kan de zin op jouw homepage overnemen zonder te liegen. Wat betekent dat?",
        options: [{ id: "a", label: "Dat je zin nog geen positionering is" }, { id: "b", label: "Dat je zin goed aansluit bij de markt" }, { id: "c", label: "Dat je zin vooral bewijs mist op de site" }],
        answer: "a",
        why: "De concurrententest uit de les: kan een ander dezelfde zin zonder liegen gebruiken, dan is het een slogan en geen keuze.",
      },
      {
        id: "q2",
        prompt: "Waar haalde Van Dijk de kern van zijn positionering vandaan?",
        options: [{ id: "a", label: "Uit wat het bedrijf zelf het sterkst vond" }, { id: "b", label: "Uit een voorstel van een AI-assistent" }, { id: "c", label: "Uit wat klanten in mails en reviews schreven" }],
        answer: "c",
        why: "Klanten schreven steeds dat ze eindelijk wisten wat het kostte en wanneer het klaar was. Dat werd de positionering, omdat klanten het zelf zeiden.",
      },
      {
        id: "q3",
        prompt: "Je assistent schrijft stellig: 'Klanten vinden duurzaamheid het belangrijkst.' Wat doe je?",
        options: [{ id: "a", label: "Je neemt het over, want het klinkt aannemelijk" }, { id: "b", label: "Je vraagt waar het staat en toetst het aan je mails" }, { id: "c", label: "Je vraagt het model om een tweede, betere formulering" }],
        answer: "b",
        why: "Een voorstel van AI is een idee om te toetsen. Kan het model geen bron in jouw materiaal aanwijzen, dan is het een hypothese.",
      },
    ],
  },
  "je-strategie-op-een-pagina": {
    questions: [
      {
        id: "q1",
        prompt: "Je twijfelt wat er in het vak 'doelgroep' moet. Wat doe je volgens de les?",
        options: [{ id: "a", label: "Je laat het vak leeg tot je het zeker weet" }, { id: "b", label: "Je schrijft je beste gok op, met een vraagteken" }, { id: "c", label: "Je laat de assistent het vak voor je invullen" }],
        answer: "b",
        why: "Een gok met een vraagteken kan de assistent bevragen en kun je bij klanten toetsen. Een leeg of verzonnen vak levert niets op.",
      },
      {
        id: "q2",
        prompt: "Welke opdracht past bij de rol die AI in deze les kreeg?",
        options: [{ id: "a", label: "'Stel vragen over wat ik nog niet heb beantwoord.'" }, { id: "b", label: "'Herschrijf mijn canvas zodat het professioneler klinkt.'" }, { id: "c", label: "'Vul de vakken in die ik nog leeg heb gelaten.'" }],
        answer: "a",
        why: "Jij vult in, AI stelt vragen, bekritiseert en speelt de klant. Een model dat herschrijft, vult aan met aannemelijke tekst in plaats van te laten zien wat je niet weet.",
      },
      {
        id: "q3",
        prompt: "De assistent speelt je klant en begrijpt je positioneringszin meteen. Wat weet je nu?",
        options: [{ id: "a", label: "Dat echte klanten de zin ook zullen geloven" }, { id: "b", label: "Dat de zin klaar is om op je site te zetten" }, { id: "c", label: "Dat de zin in elk geval begrijpelijk is" }],
        answer: "c",
        why: "Het model speelt een gemiddelde klant. Een rollenspel test begrijpelijkheid, en vervangt geen gesprek met echte klanten.",
      },
    ],
  },
  "concurrentie-en-zoekvragen": {
    questions: [
      {
        id: "q1",
        prompt: "Alle vier de concurrenten in je tabel beloven 'vakkundig en betrouwbaar'. Wat doe je met die belofte?",
        options: [{ id: "a", label: "Je gebruikt hem niet als onderscheid" }, { id: "b", label: "Je zegt hem net iets sterker dan zij" }, { id: "c", label: "Je zet hem bovenaan je eigen pagina" }],
        answer: "a",
        why: "Wat iedereen zegt, is misschien waar, maar het kan voor niemand meer een verschil maken. Die regel in de tabel laat zien wat je kunt schrappen.",
      },
      {
        id: "q2",
        prompt: "Waar vind je volgens de les de beste plek voor je boodschap?",
        options: [{ id: "a", label: "In wat jouw bedrijf het langst doet" }, { id: "b", label: "In de vragen die klanten stellen en niemand beantwoordt" }, { id: "c", label: "In de belofte die de grootste concurrent gebruikt" }],
        answer: "b",
        why: "Naast elkaar laten de twee lijsten het gat zien. Bij Van Dijk waren dat vier vragen waar geen concurrent antwoord op gaf.",
      },
      {
        id: "q3",
        prompt: "Een assistent geeft je tien vragen die mensen zouden zoeken voordat ze een installateur bellen. Hoe gebruik je die lijst?",
        options: [{ id: "a", label: "Als bewijs van hoe vaak mensen zoeken" }, { id: "b", label: "Als vervanging van je eigen onderzoek" }, { id: "c", label: "Als hypothese die je toetst aan echte bronnen" }],
        answer: "c",
        why: "Het model weet niet wat mensen echt typen. Echte zoeksuggesties en je eigen inbox zijn betrouwbaarder; de lijst van het model is een startpunt.",
      },
    ],
  },
  "steekproefbias-en-grenzen": {
    questions: [
      {
        id: "q1",
        prompt: "Waarom zijn Mira's reviews bijna allemaal lyrisch?",
        options: [{ id: "a", label: "Omdat vooral heel tevreden en ontevreden klanten schrijven" }, { id: "b", label: "Omdat haar klanten bijna allemaal heel tevreden zijn" }, { id: "c", label: "Omdat negatieve reviews door de site worden verwijderd" }],
        answer: "a",
        why: "Onderzoek naar reviews laat steeds dat patroon zien. De klant die het prima vond en wie afhaakte, staan er meestal niet in.",
      },
      {
        id: "q2",
        prompt: "Uit je reviews blijkt dat de meeste over prijs gaan. Wat mag je daaruit concluderen?",
        options: [{ id: "a", label: "Dat de meeste van al je klanten prijs belangrijk vinden" }, { id: "b", label: "Dat prijs een thema is dat je verder moet toetsen" }, { id: "c", label: "Dat je campagne vooral op prijs moet draaien" }],
        answer: "b",
        why: "Reviews zijn een goede bron voor woorden en pijnpunten, maar een slechte bron voor cijfers over al je klanten. Je toetst het bij de stille groep.",
      },
      {
        id: "q3",
        prompt: "Je vraagt een model om je reviews samen te vatten. Welke opdracht voeg je volgens de les toe?",
        options: [{ id: "a", label: "'Laat de felste reacties weg uit het overzicht.'" }, { id: "b", label: "'Geef vooral de positieve punten weer.'" }, { id: "c", label: "'Noem welke groepen waarschijnlijk ontbreken.'" }],
        answer: "c",
        why: "Het model kan de scheefheid van zijn bron benoemen, maar doet dat meestal pas als je erom vraagt.",
      },
    ],
  },
  "onderzoek-je-eigen-klanten": {
    questions: [
      {
        id: "q1",
        prompt: "Je wilt honderd klantmails in een AI-tool plakken voor je onderzoek. Wat doe je eerst?",
        options: [{ id: "a", label: "Je haalt namen en mailadressen eruit" }, { id: "b", label: "Je vat elke mail samen in één zin" }, { id: "c", label: "Je verwijdert de mails met klachten" }],
        answer: "a",
        why: "Bron en datum blijven staan, wie het zei niet. Namen heb je voor dit onderzoek niet nodig, en de Autoriteit Persoonsgegevens waarschuwde voor datalekken via AI-chatbots.",
      },
      {
        id: "q2",
        prompt: "In de tabel van het model staat bij een uiting: 'Klant vindt de planning onduidelijk.' Wat is er aan de hand?",
        options: [{ id: "a", label: "Het model heeft het thema verkeerd gekozen" }, { id: "b", label: "Het is een parafrase en geen letterlijk citaat" }, { id: "c", label: "Het model heeft de uiting goed samengevat" }],
        answer: "b",
        why: "Een model herformuleert graag, en dan is de klanttaal weg. Daarom controleer je de citaten steekproefsgewijs tegen de bron.",
      },
      {
        id: "q3",
        prompt: "Het model stelt een pijnpunt voor dat jij niet herkent. Wat doe je?",
        options: [{ id: "a", label: "Je schrapt het, want jij kent je klanten beter" }, { id: "b", label: "Je neemt het over, want het model zag een patroon" }, { id: "c", label: "Je zoekt de uitingen op waar het thema aan hangt" }],
        answer: "c",
        why: "Elk thema hangt aan een letterlijk zinsdeel. Door die uitingen op te zoeken zie je of het pijnpunt echt in je materiaal staat.",
      },
    ],
  },
  "bezwaren-en-bewijs": {
    questions: [
      {
        id: "q1",
        prompt: "Een klant twijfelt of zijn huis in de winter warm genoeg wordt. Welk bewijs helpt het meest?",
        options: [{ id: "a", label: "Een tijdelijke korting op de installatie" }, { id: "b", label: "Een klant met naam en bouwjaar die het vertelt" }, { id: "c", label: "Een zin op de site dat het altijd goed komt" }],
        answer: "b",
        why: "Dit is een risicobezwaar, en daar helpt geen korting tegen. Bij Van Dijk werkte een echte klant met naam en bouwjaar als bewijs.",
      },
      {
        id: "q2",
        prompt: "Een model noemt vijftien bezwaren tegen je aanbod. Wat is de volgende stap?",
        options: [{ id: "a", label: "Je sorteert ze met je eigen onderzoek ernaast" }, { id: "b", label: "Je beantwoordt ze alle vijftien op je pagina" }, { id: "c", label: "Je kiest de bezwaren die het model het vaakst noemt" }],
        answer: "a",
        why: "Het model is een goed startpunt om niets te vergeten, maar een slecht eindpunt. Wat ook in je onderzoek staat, gaat omhoog.",
      },
      {
        id: "q3",
        prompt: "In je bezwarentabel blijft bij één bezwaar de bewijscel leeg. Wat betekent dat?",
        options: [{ id: "a", label: "Dat het bezwaar niet echt speelt" }, { id: "b", label: "Dat je het bezwaar beter weglaat" }, { id: "c", label: "Dat je eerst bewijs moet regelen" }],
        answer: "c",
        why: "Een lege bewijscel is ook een uitkomst: hij zegt wat je vóór de campagne moet maken. Lukt dat niet, dan benoem je het bezwaar eerlijk.",
      },
    ],
  },
  "je-stem-vastleggen": {
    questions: [
      {
        id: "q1",
        prompt: "Waarmee begin je als je je stem wilt vastleggen?",
        options: [{ id: "a", label: "Met vijf teksten die je zelf schreef" }, { id: "b", label: "Met drie bijvoeglijke naamwoorden" }, { id: "c", label: "Met een stemprofiel van een concurrent" }],
        answer: "a",
        why: "Een stem kun je slecht beschrijven door erover na te denken. Voorbeelden zeggen een model meer, omdat het daaruit patronen kan afleiden.",
      },
      {
        id: "q2",
        prompt: "Welke regel kun je als don't in je stemprofiel zetten?",
        options: [{ id: "a", label: "'Schrijf altijd warm en toegankelijk.'" }, { id: "b", label: "'Geen uitroeptekens in de tekst.'" }, { id: "c", label: "'Klink zo professioneel mogelijk.'" }],
        answer: "b",
        why: "Een regel is pas een regel als je van elke zin kunt aanwijzen of hij hem volgt. Bij de andere twee kan dat niet.",
      },
      {
        id: "q3",
        prompt: "Je testtekst opent met 'uw comfort staat bij ons voorop'. Zo praat jij niet. Wat doe je?",
        options: [{ id: "a", label: "Je herschrijft die zin zelf en gaat door" }, { id: "b", label: "Je vraagt het model om een andere variant" }, { id: "c", label: "Je voegt een regel toe en test opnieuw" }],
        answer: "c",
        why: "Elke zin die niet van jou is, wijst naar een regel die nog ontbreekt. Je verbetert het profiel, zodat de volgende tekst de fout niet meer maakt.",
      },
    ],
  },
  "we-bouwen-een-campagne-van-idee-tot-landingspagina": {
    questions: [
      {
        id: "q1",
        prompt: "Welke uiting maak je als eerste?",
        options: [{ id: "a", label: "De advertenties, omdat die het meeste bereik hebben" }, { id: "b", label: "De landingspagina, omdat alles daarnaartoe leidt" }, { id: "c", label: "De mails, omdat die het snelst klaar zijn" }],
        answer: "b",
        why: "De landingspagina is het eindpunt en de enige uiting die de hele boodschap draagt. Daarom maakte Studio Noord hem als eerste.",
      },
      {
        id: "q2",
        prompt: "Mail 2 noemt 'honderden tevreden klanten', maar dat cijfer staat niet in de briefing. Wat doe je?",
        options: [{ id: "a", label: "Je laat het model de bron aanwijzen, of schrapt de zin" }, { id: "b", label: "Je laat het staan, want het klinkt overtuigend" }, { id: "c", label: "Je maakt er 'tientallen tevreden klanten' van" }],
        answer: "a",
        why: "Een model vult gaten met wat aannemelijk klinkt. Niets gaat naar buiten voordat je elk cijfer en elke naam tegen de bron hebt gelegd.",
      },
      {
        id: "q3",
        prompt: "Je leest de koppen van al je uitingen achter elkaar en één klinkt als een andere campagne. Wat doe je?",
        options: [{ id: "a", label: "Je laat hem staan, want variatie houdt het fris" }, { id: "b", label: "Je verwijdert alle andere uitingen behalve die ene" }, { id: "c", label: "Je brengt hem terug naar het idee uit de briefing" }],
        answer: "c",
        why: "De koppentest maakt zichtbaar wat afdrijft. Wat afdrijft, gaat terug naar het ene idee: 'Alles inclusief, ook de vloer.'",
      },
    ],
  },
  "varianten-maken-zonder-te-verwateren": {
    questions: [
      {
        id: "q1",
        prompt: "Je hebt drie advertentiekoppen met elk een andere toon, lengte en belofte. Wat heb je?",
        options: [{ id: "a", label: "Drie varianten die je goed kunt testen" }, { id: "b", label: "Drie campagnes waarvan je niet weet waarom er één wint" }, { id: "c", label: "Drie koppen die precies op één as verschillen" }],
        answer: "b",
        why: "Een variant verschilt op één as en is verder gelijk. Verschilt alles, dan weet je bij een winnaar niet wat het verschil maakte.",
      },
      {
        id: "q2",
        prompt: "Wanneer schrijf je op waarop je een variant kiest?",
        options: [{ id: "a", label: "Voordat je de varianten leest" }, { id: "b", label: "Nadat je de mooiste hebt gevonden" }, { id: "c", label: "Pas als de test is afgelopen" }],
        answer: "a",
        why: "Een criterium dat vooraf vaststaat, voorkomt dat je keuze achteraf naar de zin met het mooiste ritme toe redeneert.",
      },
      {
        id: "q3",
        prompt: "Je kop B verliest op het criterium klanttaal. Wat doe je ermee?",
        options: [{ id: "a", label: "Je gooit hem weg, want hij verloor" }, { id: "b", label: "Je gebruikt hem als nieuwe hoofdkop" }, { id: "c", label: "Je bewaart hem als testvariant" }],
        answer: "c",
        why: "Nummer twee is precies de variant die je later in een test tegen de winnaar zet. Daarom bewaarde Mira hem.",
      },
    ],
  },
  "avg-en-personalisatie": {
    questions: [
      {
        id: "q1",
        prompt: "Iemand vroeg een offerte aan en gaf daarvoor zijn mailadres. Mag hij nu ook de nieuwsbrief krijgen?",
        options: [{ id: "a", label: "Ja, want het adres staat al in je systeem" }, { id: "b", label: "Niet zonder eigen grondslag, zoals een apart vinkje" }, { id: "c", label: "Ja, als je in de mail een afmeldlink zet" }],
        answer: "b",
        why: "Doelbinding: je gebruikt gegevens waarvoor je ze kreeg. 'We hebben die data toch al' is geen grondslag. Van Dijk loste het op met een apart, niet-aangevinkt vinkje.",
      },
      {
        id: "q2",
        prompt: "Een tool kan je klantprofielen aanvullen met leeftijd en woonwijk. Wat zegt de AVG daarover?",
        options: [{ id: "a", label: "Gebruik niet meer gegevens dan je doel nodig heeft" }, { id: "b", label: "Meer gegevens maakt je personalisatie beter" }, { id: "c", label: "Openbare gegevens mag je altijd gebruiken" }],
        answer: "a",
        why: "Dataminimalisatie: niet meer gegevens dan voor je doel nodig is. De les liet zien hoe weinig een regel meestal nodig heeft.",
      },
      {
        id: "q3",
        prompt: "Je plakt klantgegevens in een AI-tool om mails te laten schrijven. Wie is verantwoordelijk voor die gegevens?",
        options: [{ id: "a", label: "De leverancier van de AI-tool" }, { id: "b", label: "Niemand, zolang de tool veilig is" }, { id: "c", label: "Jij, als degene die ze verwerkt" }],
        answer: "c",
        why: "De tool verwerkt de gegevens, maar de vragen beantwoord jij. Je controleert of de leverancier ze alleen voor jou gebruikt en sluit een verwerkersovereenkomst.",
      },
    ],
  },
  "cac-attributiegrenzen-en-experimenten": {
    questions: [
      {
        id: "q1",
        prompt: "Wat reken je mee als je je CAC eerlijk wilt berekenen?",
        options: [{ id: "a", label: "Alleen het advertentiebudget" }, { id: "b", label: "Alle kosten, ook je eigen uren" }, { id: "c", label: "Alleen de kosten van je tools" }],
        answer: "b",
        why: "CAC is wat het je gemiddeld kost om één nieuwe klant te winnen. Het is grof, en dat mag, zolang je ook je eigen uren en tools meetelt.",
      },
      {
        id: "q2",
        prompt: "Je dashboard zegt dat zes van de negen aanvragen via LinkedIn kwamen. Hoe lees je dat?",
        options: [{ id: "a", label: "Als uitkomst van een rekenregel, niet als feit" }, { id: "b", label: "Als bewijs dat LinkedIn je beste kanaal is" }, { id: "c", label: "Als foutmelding van je analysetool" }],
        answer: "a",
        why: "Het getal per bron hangt af van het attributiemodel. Precies toewijzen per kanaal kan niet; bronnen zijn een indicatie.",
      },
      {
        id: "q3",
        prompt: "Je verandert in één maand vijf dingen tegelijk en krijgt meer aanvragen. Wat kun je concluderen?",
        options: [{ id: "a", label: "Dat de nieuwe aanpak als geheel werkt" }, { id: "b", label: "Dat de grootste verandering het verschil maakte" }, { id: "c", label: "Niet welke verandering het effect had" }],
        answer: "c",
        why: "Een experiment heeft één verschil, vooraf vastgelegd, en genoeg volume. Met vijf veranderingen tegelijk weet je niet wat werkte.",
      },
    ],
  },
  "eindproject-30-day-growth-campaign": {
    questions: [
      {
        id: "q1",
        prompt: "Wanneer is je campagnedocument volgens de les af?",
        options: [{ id: "a", label: "Als iemand anders het kan uitvoeren zonder jou te bellen" }, { id: "b", label: "Als alle zes onderdelen minstens één pagina lang zijn" }, { id: "c", label: "Als een assistent alle onderdelen heeft herschreven" }],
        answer: "a",
        why: "De toets van het eindproject is uitvoerbaarheid. Daarom liet Sam een assistent een freelancer spelen die hem dertig dagen niet kon bereiken.",
      },
      {
        id: "q2",
        prompt: "De assistent in de rol van uitvoerder vindt een tegenstrijdigheid tussen kanaalplan en strategie. Wat doe je?",
        options: [{ id: "a", label: "Je laat de assistent het kanaalplan herschrijven" }, { id: "b", label: "Je gaat zelf terug naar het onderdeel en beslist" }, { id: "c", label: "Je laat het staan, want het gaat om details" }],
        answer: "b",
        why: "AI leest als criticus en speelt de uitvoerder, maar schrijft geen onderdeel. Een tegenstrijdigheid wijst terug naar de strategie of de boodschap.",
      },
      {
        id: "q3",
        prompt: "Wat doe je op dag 30 van de campagne?",
        options: [{ id: "a", label: "Je start meteen een nieuwe campagne met andere kanalen" }, { id: "b", label: "Je kiest het cijfer dat het meest gestegen is" }, { id: "c", label: "Je vergelijkt met de nulmeting en schrijft één les op" }],
        answer: "c",
        why: "Op dag 30 leg je de resultaten naast de nulmeting en neem je één les mee naar de volgende campagne. Zo wordt elke campagne beter.",
      },
    ],
  },
};
