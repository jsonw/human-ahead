import type { LessonQuiz } from "./types";

/** Afrondingsquizzen voor scenes/ai-assistenten.ts. Per scène-id zeven vragen; minstens vijf goed om de les af te ronden. */
export const quizzes: Record<string, LessonQuiz> = {
  "drie-manieren-context": {
    questions: [
      {
        id: "q1",
        prompt: "Je beantwoordt vandaag de klachtmail van één klant met hulp van de assistent. Hoe geef je die mail mee?",
        options: [
          { id: "a", label: "Als projectkennis, dan staat hij altijd klaar" },
          { id: "b", label: "Als bijlage in het gesprek van vandaag" },
          { id: "c", label: "Als gespreksstatus voor een nieuw gesprek" },
        ],
        answer: "b",
        why: "De klachtmail hoort bij deze ene taak. In de les ging de mail van mevrouw De Boer daarom als bijlage mee, zodat hij bij een andere klant niet opduikt.",
      },
      {
        id: "q2",
        prompt: "Waarom zet je geen archief met oude klantmails in je projectkennis?",
        options: [
          { id: "a", label: "Het geeft ruis en oude afspraken, en klantgegevens staan dan in elk gesprek klaar" },
          { id: "b", label: "Het project kan maar een paar bestanden aan, dus er past geen archief in" },
          { id: "c", label: "Het model leest projectkennis alleen in het eerste gesprek van het project" },
        ],
        answer: "a",
        why: "Projectkennis staat in elk gesprek klaar. De les liet zien dat je er alleen bewust gekozen stukken in zet, zoals een toonprofiel, en geen archief of klantgegevens.",
      },
      {
        id: "q3",
        prompt: "Een lang gesprek over je nieuwsbrief wordt vaag. Je laat een gespreksstatus maken voor een nieuw gesprek. Welk kopje voorkomt dat een afgewezen idee terugkomt?",
        options: [
          { id: "a", label: "Besloten" },
          { id: "b", label: "Volgende stap" },
          { id: "c", label: "Afgekeurd" },
        ],
        answer: "c",
        why: "Zonder het kopje Afgekeurd weet het nieuwe gesprek niet dat de winactie al was afgewezen, en stelt het hem opnieuw voor.",
      },
      {
        id: "q4",
        prompt: "Je twijfelt of een stuk materiaal als bijlage of in projectkennis hoort. Wat kies je?",
        options: [
          { id: "a", label: "Een bijlage, dat is de veilige keuze bij twijfel" },
          { id: "b", label: "Projectkennis, dan hoef je het niet meer te plakken" },
          { id: "c", label: "Een gespreksstatus, die neemt het mee naar later" },
        ],
        answer: "a",
        why: "Iets ten onrechte vastzetten in een project kost je later meer dan iets een keer te veel plakken. Daarom is de bijlage bij twijfel de veilige keuze.",
      },
      {
        id: "q5",
        prompt: "Je hebt een rapport van veertig pagina's, maar je vraag gaat over één hoofdstuk. Hoe geef je het mee?",
        options: [
          { id: "a", label: "Het hele rapport als bijlage, dan mist het model niets" },
          { id: "b", label: "Alleen het hoofdstuk waar je vraag over gaat, als bijlage" },
          { id: "c", label: "Het hele rapport in projectkennis, dan staat het altijd klaar" },
        ],
        answer: "b",
        why: "Ook een bijlage neemt ruimte in het venster in, en bij een groot bestand krijgt niet elk deel evenveel aandacht. Geef alleen het deel mee waar je vraag over gaat.",
      },
      {
        id: "q6",
        prompt: "Het model maakt een gespreksstatus van je lange gesprek over de nieuwsbrief. Wat doe je voordat je hem in een nieuw gesprek plakt?",
        options: [
          { id: "a", label: "Niets, het model heeft het hele gesprek gezien" },
          { id: "b", label: "Hem inkorten tot alleen Besloten en Volgende stap" },
          { id: "c", label: "Hem nalezen, want ook het model kan iets gemist hebben" },
        ],
        answer: "c",
        why: "In een lang gesprek raakt het begin uit beeld, ook voor het model dat de status schrijft. Lees hem dus na voordat je ermee verdergaat.",
      },
      {
        id: "q7",
        prompt: "Vorige week legde je in een ander gesprek uitgebreid uit hoe je bedrijf werkt. Wat weet het model daar vandaag van, in een nieuw gesprek?",
        options: [
          { id: "a", label: "De hoofdlijnen, omdat het dezelfde assistent is" },
          { id: "b", label: "Niets, tenzij het in projectkennis of een bijlage staat" },
          { id: "c", label: "Alles, zolang je met hetzelfde account werkt" },
        ],
        answer: "b",
        why: "Het model ziet alleen wat in het contextvenster staat. Wat je vorige week in een ander gesprek uitlegde, staat daar niet vanzelf in.",
      },
    ],
  },
  "drie-patronen-dagelijks": {
    questions: [
      {
        id: "q1",
        prompt: "Je vraagt de assistent een mail aan een klant korter te maken. Wat moet er zeker in je opdracht staan?",
        options: [
          { id: "a", label: "Welke rol de assistent aanneemt, zoals ervaren tekstschrijver" },
          { id: "b", label: "Welke toon je wilt, zoals vriendelijk en zakelijk" },
          { id: "c", label: "Wat letterlijk moet blijven staan, zoals prijs en datum" },
        ],
        answer: "c",
        why: "Bij herschrijven weet het model niet wat voor jou vaststaat. In de les kortte het anders ook in op de prijs van € 1.250 en de datum.",
      },
      {
        id: "q2",
        prompt: "Je laat een gespreksverslag samenvatten. Wat geeft de samenvatting de meeste richting?",
        options: [
          { id: "a", label: "Zeggen wie het leest en welke beslissing eruit volgt" },
          { id: "b", label: "Vragen om een zo volledig mogelijke samenvatting" },
          { id: "c", label: "Het verslag eerst zelf in stukken knippen" },
        ],
        answer: "a",
        why: "Alleen 'vat samen' middelt uit. In de les wist het model pas wat erin moest toen de prompt zei dat de eigenaar morgen over het project beslist.",
      },
      {
        id: "q3",
        prompt: "Je vraagt 'Wat vind je van dit contract?' en krijgt een algemene mening terug. Wat werkt beter?",
        options: [
          { id: "a", label: "Vragen om een kortere mening in vijf regels" },
          { id: "b", label: "Een kader meegeven met vaste punten en per punt een citaat" },
          { id: "c", label: "Het contract opnieuw plakken in een nieuw gesprek" },
        ],
        answer: "b",
        why: "Met een kader kijkt het model naar vaste punten die je kunt nakijken. Zo liet het huurcontract in de les ook zien wat ontbrak.",
      },
      {
        id: "q4",
        prompt: "Je laat een mail inkorten tot hooguit 80 woorden, met de prijsafspraak van € 1.250 erin. Wat controleer je als eerste?",
        options: [
          { id: "a", label: "Of de toon nog vriendelijk genoeg is" },
          { id: "b", label: "Of prijs en datum er letterlijk in staan" },
          { id: "c", label: "Of de mail precies 80 woorden telt" },
        ],
        answer: "b",
        why: "Een model herformuleert graag, ook als dat niet mag. Daarom kijk je eerst of de vaste delen, zoals € 1.250 en 12 december, er letterlijk in staan.",
      },
      {
        id: "q5",
        prompt: "Je laat de assistent een huurcontract nalopen met per punt een citaat. Wat doe je met die citaten?",
        options: [
          { id: "a", label: "Je zoekt ze zelf op in het contract" },
          { id: "b", label: "Je neemt ze over, ze staan tussen aanhalingstekens" },
          { id: "c", label: "Je vraagt het model of de citaten kloppen" },
        ],
        answer: "a",
        why: "Een model kan een zin in eigen woorden navertellen en hem toch als citaat presenteren. Controleer de citaten dus zelf in het contract.",
      },
      {
        id: "q6",
        prompt: "Waarom zet je een getal in je opdracht, zoals 'hooguit vijf regels'?",
        options: [
          { id: "a", label: "Dan werkt het model zorgvuldiger en preciezer" },
          { id: "b", label: "Dan neemt het antwoord minder ruimte in het venster in" },
          { id: "c", label: "Het model krijgt een grens en jij een snelle controle" },
        ],
        answer: "c",
        why: "Een getal zegt het model hoe ver het moet gaan, en jij ziet in één oogopslag of de output klopt. In de les kwam dat terug bij 80 woorden en vijf regels.",
      },
      {
        id: "q7",
        prompt: "Je laat een verslag samenvatten voor de eigenaar die morgen beslist. Welke laatste regel laat het model ook naar de gaten kijken?",
        options: [
          { id: "a", label: "'Maak de samenvatting zo volledig mogelijk.'" },
          { id: "b", label: "'Sluit af met wat de eigenaar nog moet weten.'" },
          { id: "c", label: "'Zet de belangrijkste punten bovenaan.'" },
        ],
        answer: "b",
        why: "Een samenvatting laat alleen zien wat er staat. Met de vraag wat de eigenaar nog moet weten, kijkt het model ook naar wat ontbreekt.",
      },
    ],
  },
  "vier-rondes": {
    questions: [
      {
        id: "q1",
        prompt: "Het eerste concept van je mail is netjes maar vaag. Wat doe je volgens de vier rondes?",
        options: [
          { id: "a", label: "Opnieuw beginnen met een nieuwe briefing" },
          { id: "b", label: "Het concept zelf helemaal herschrijven" },
          { id: "c", label: "Het concept kritisch laten lezen, eerst door jou" },
        ],
        answer: "c",
        why: "Een eerste concept is grondstof en een zeven is normaal. Daarna volgt de kritiekronde, waarin eerst jij leest en dan het model.",
      },
      {
        id: "q2",
        prompt: "Waarom lees jij het concept kritisch voordat het model dat doet?",
        options: [
          { id: "a", label: "Zodat de lijst van het model jouw eigen blik niet kleurt" },
          { id: "b", label: "Omdat het model pas kritiek kan geven na jouw punten" },
          { id: "c", label: "Omdat jouw kritiek altijd zwaarder weegt dan die van het model" },
        ],
        answer: "a",
        why: "Lees je eerst de lijst van het model, dan verdwijnen je eigen bezwaren erachter. Daarom komt jouw lezing in de les eerst.",
      },
      {
        id: "q3",
        prompt: "Na twee lussen van kritiek en verbeteren gaat de kritiek alleen nog over stijl. Wat doe je?",
        options: [
          { id: "a", label: "Nog een lus, tot de kritiek helemaal leeg is" },
          { id: "b", label: "Controleren met de vaste lijst en dan stoppen" },
          { id: "c", label: "Een ander model om nieuwe kritiek vragen" },
        ],
        answer: "b",
        why: "Na twee lussen wordt een tekst meestal niet beter, alleen anders. De les sloot af met een vaste lijst en dan stoppen.",
      },
      {
        id: "q4",
        prompt: "Je laat het model de punten uit de kritiekronde verwerken. Welke vervolgvraag werkt het best?",
        options: [
          { id: "a", label: "'Herschrijf de mail met deze punten erin.'" },
          { id: "b", label: "'Pas punt 1, 2 en 4 aan. Houd de rest gelijk.'" },
          { id: "c", label: "'Maak er een nieuwe, betere versie van.'" },
        ],
        answer: "b",
        why: "Zonder 'houd de rest gelijk' herschrijft het model ook wat al goed was. Concept en kritiek staan nog in het venster, dus een korte vervolgvraag is genoeg.",
      },
      {
        id: "q5",
        prompt: "Het model merkt op dat er nergens sorry in de mail staat; jij had dat niet genoteerd. Wat doe je?",
        options: [
          { id: "a", label: "Je beoordeelt het zelf, want jij kent de klant" },
          { id: "b", label: "Je neemt het meteen over, het model las als de klant" },
          { id: "c", label: "Je laat het weg, want alleen jouw punten tellen" },
        ],
        answer: "a",
        why: "Wat jullie allebei zien, gaat eruit. Wat alleen het model ziet, weeg jij af, want het model kent meneer Bakker niet.",
      },
      {
        id: "q6",
        prompt: "In de controleronde lees je het woord 'gegarandeerd' in de mail. Waarom let je daar extra op?",
        options: [
          { id: "a", label: "Het woord is te formeel voor een klantmail" },
          { id: "b", label: "Het model gebruikt het pas als het zeker is" },
          { id: "c", label: "Het model neemt het snel over uit klantmails" },
        ],
        answer: "c",
        why: "Woorden als 'gegarandeerd' komen in klantmails vaak voor, dus het model gebruikt ze makkelijk. Jij vraagt je af of jullie dat echt kunnen waarmaken.",
      },
      {
        id: "q7",
        prompt: "Waarom controleer je in ronde 4 met een vaste lijst, in plaats van de mail nog eens helemaal te lezen?",
        options: [
          { id: "a", label: "Een lijst is sneller, en tijd telt in de laatste ronde" },
          { id: "b", label: "Na drie rondes ken je de tekst en lees je over fouten heen" },
          { id: "c", label: "Het model kan de lijst dan zelf voor je afvinken" },
        ],
        answer: "b",
        why: "Na drie rondes ken je de tekst zo goed dat je over fouten heen leest. Een lijst met cijfers, namen, beloftes en de niet-lijst vangt wat je op gevoel had laten staan.",
      },
    ],
  },
  "drie-lagen-assistent": {
    questions: [
      {
        id: "q1",
        prompt: "Je wilt dat je offerte-assistent altijd met u schrijft. Waar zet je die regel?",
        options: [
          { id: "a", label: "In de systeeminstructie" },
          { id: "b", label: "In elk gesprek opnieuw" },
          { id: "c", label: "In een apart kennisbestand" },
        ],
        answer: "a",
        why: "De systeeminstructie staat bij elk gesprek vooraan. Daar hoort in wat altijd geldt, zoals de toon van Schildersbedrijf Mulder.",
      },
      {
        id: "q2",
        prompt: "Je overweegt een map met tien jaar oude offertes in de kennislaag te zetten. Waarom is dat geen goed idee?",
        options: [
          { id: "a", label: "Oude offertes maken de systeeminstructie te lang" },
          { id: "b", label: "De tool kan daarin net zo makkelijk een oude prijs vinden" },
          { id: "c", label: "De assistent leest alleen bestanden van dit jaar" },
        ],
        answer: "b",
        why: "De tool zoekt per vraag stukken op die lijken te passen. In de les werkten korte bestanden met een duidelijke naam beter dan een groot archief.",
      },
      {
        id: "q3",
        prompt: "Je assistent noemt voor de derde keer een prijs die niet in het prijsblad staat. Wat doe je?",
        options: [
          { id: "a", label: "Je corrigeert de prijs opnieuw in het gesprek" },
          { id: "b", label: "Je zet alle oude prijzen ook in de kennislaag" },
          { id: "c", label: "Je zet er een regel over in de kwaliteitslijst" },
        ],
        answer: "c",
        why: "Een correctie in het gesprek is morgen weg. Een regel in de instructie geldt voor elk gesprek, al blijf je de bedragen wel controleren.",
      },
      {
        id: "q4",
        prompt: "Je hebt de kennislaag van je offerte-assistent ingericht. Hoe test je of hij het juiste prijsblad gebruikt?",
        options: [
          { id: "a", label: "Je vraagt de assistent welke bestanden hij heeft gelezen" },
          { id: "b", label: "Je uploadt het prijsblad voor de zekerheid nog een keer" },
          { id: "c", label: "Je vraagt de prijs per m² en kijkt of die uit prijsblad-2026 komt" },
        ],
        answer: "c",
        why: "Stel een vraag waarvan je het antwoord kent. Komt het bedrag uit het actuele prijsblad, dan vindt de tool het juiste stuk.",
      },
      {
        id: "q5",
        prompt: "Mulder wil ook nieuwsbrieven laten schrijven. Hoe pak je dat aan?",
        options: [
          { id: "a", label: "Een aparte assistent, met eigen toon, bestanden en lijst" },
          { id: "b", label: "In de offerte-assistent, één assistent houdt het overzichtelijk" },
          { id: "c", label: "In de offerte-assistent, met de nieuwsbrieven in de kennislaag" },
        ],
        answer: "a",
        why: "Een offerte-assistent en een nieuwsbrief-assistent hebben een andere toon, andere bestanden en een andere kwaliteitslijst. Alles in één geeft een instructie vol uitzonderingen.",
      },
      {
        id: "q6",
        prompt: "Je prijzen veranderen elk kwartaal. Waar zet je ze?",
        options: [
          { id: "a", label: "In de systeeminstructie, die staat bij elk gesprek vooraan" },
          { id: "b", label: "In een kort prijsblad in de kennislaag" },
          { id: "c", label: "In een map met alle offertes, daar vindt de tool ze vanzelf" },
        ],
        answer: "b",
        why: "Alles in de systeeminstructie telt in elk gesprek mee, dus daar horen geen gegevens die vaak veranderen. Een kort, actueel prijsblad zoals prijsblad-2026 hoort in de kennislaag.",
      },
      {
        id: "q7",
        prompt: "Je zet 'Noem alleen prijzen uit het prijsblad; anders: op aanvraag' in de kwaliteitslijst. Wat verandert er aan je eigen controle?",
        options: [
          { id: "a", label: "Je kunt de bedragen voortaan overslaan" },
          { id: "b", label: "Niets, je blijft de bedragen nakijken" },
          { id: "c", label: "Je kijkt alleen nog naar 'op aanvraag'" },
        ],
        answer: "b",
        why: "Een regel maakt de fout veel minder waarschijnlijk, maar niet onmogelijk. Houd de controle op bedragen in je werkwijze, ook als het een tijd goed gaat.",
      },
    ],
  },
  "controle-drie-plekken": {
    questions: [
      {
        id: "q1",
        prompt: "Je assistent maakt offertes met het prijsblad van vorig jaar. Waar vang je die fout het goedkoopst?",
        options: [
          { id: "a", label: "Vooraf, bij het materiaal dat naar het model gaat" },
          { id: "b", label: "Tussen, bij het lezen van het concept" },
          { id: "c", label: "Achteraf, bij de laatste blik voor verzending" },
        ],
        answer: "a",
        why: "Een fout in de input vermenigvuldigt zich. Achteraf ziet een verkeerd bedrag er net zo geloofwaardig uit, dus vang je hem vooraf.",
      },
      {
        id: "q2",
        prompt: "Na twintig goede mails keur je de volgende goed zonder echt te lezen. Hoe heet dat, en wat helpt?",
        options: [
          { id: "a", label: "Hallucinatie; vaker opnieuw laten schrijven helpt" },
          { id: "b", label: "Automation bias; een vaste lijst en een steekproef helpen" },
          { id: "c", label: "Contextverlies; een nieuw gesprek beginnen helpt" },
        ],
        answer: "b",
        why: "Automation bias is de output vertrouwen zonder echt te kijken. De les gaf je blik iets om op te letten: een lijst, een steekproef en afstand.",
      },
      {
        id: "q3",
        prompt: "Hoe bepaal je hoeveel controle een taak nodig heeft?",
        options: [
          { id: "a", label: "Hoe lang de tekst is en hoeveel tijd je hebt" },
          { id: "b", label: "Welk model je gebruikt en hoe nieuw het is" },
          { id: "c", label: "Hoe groot het gevolg is en hoe makkelijk het herstel" },
        ],
        answer: "c",
        why: "Die twee vragen kwamen terug in de check: een samenvatting voor jezelf vraagt minder controle dan een offerte aan een klant.",
      },
      {
        id: "q4",
        prompt: "Het concept gaat over de prijs, maar de klant vroeg vooral naar de planning. Op welke plek vang je dat?",
        options: [
          { id: "a", label: "Vooraf, bij het nakijken van de briefing" },
          { id: "b", label: "Tussen, als je het concept op inhoud leest" },
          { id: "c", label: "Achteraf, bij de laatste blik voor verzending" },
        ],
        answer: "b",
        why: "Achteraf lees je een nette mail en let je op bedrag, naam en datum. De keuze om met de startdatum van 3 februari te beginnen, maak je tussen.",
      },
      {
        id: "q5",
        prompt: "Je controleert elke offertemail direct nadat de assistent hem schreef. Wat maakt die controle scherper?",
        options: [
          { id: "a", label: "De mail twee keer achter elkaar lezen" },
          { id: "b", label: "Het model vragen of de mail foutloos is" },
          { id: "c", label: "Afstand: controleren na de lunch, niet meteen" },
        ],
        answer: "c",
        why: "Met afstand tussen maken en controleren lees je minder wat je verwacht. Dat is een van de vier middelen tegen automation bias.",
      },
      {
        id: "q6",
        prompt: "Wat vraag je je af voordat de input naar het model gaat?",
        options: [
          { id: "a", label: "Briefing compleet, materiaal actueel, geen gevoelige gegevens?" },
          { id: "b", label: "Is de toon vriendelijk genoeg en klopt de spelling overal?" },
          { id: "c", label: "Beantwoordt het concept de vraag die de klant stelde?" },
        ],
        answer: "a",
        why: "Een model geeft geen signaal als het met verkeerd materiaal werkt. Een fout die je vooraf vangt, zoals een oud prijsblad, hoeft nergens anders meer gevangen te worden.",
      },
      {
        id: "q7",
        prompt: "Bij een taak is het gevolg van een fout groot en is die fout niet terug te draaien. Wat is dan de sterkste controle?",
        options: [
          { id: "a", label: "Alle drie de controleplekken, plus een extra lezer" },
          { id: "b", label: "Besluiten dat het model deze taak niet doet" },
          { id: "c", label: "Een strengere systeeminstructie met meer regels" },
        ],
        answer: "b",
        why: "Hoeveel controle past, hangt af van het gevolg en van hoe makkelijk het herstel is. Is een fout niet terug te draaien, dan is de sterkste controle dat het model de taak niet doet.",
      },
    ],
  },
};
