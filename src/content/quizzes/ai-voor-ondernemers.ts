import type { LessonQuiz } from "./types";

/** Afrondingsquizzen voor ai-voor-ondernemers.ts. Per scène-id zeven vragen; minstens vijf goed om de les af te ronden. */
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
      {
        id: "q4",
        prompt: "Je stelt een taalmodel twee keer exact dezelfde vraag over je openingstijden. Wat kun je verwachten?",
        options: [
          { id: "a", label: "Meestal een andere tekst, en soms een detail dat niet klopt." },
          { id: "b", label: "Twee keer precies dezelfde tekst, want de vraag is gelijk." },
          { id: "c", label: "Een foutmelding, want het model kent je openingstijden niet." },
        ],
        answer: "a",
        why: "Een taalmodel kiest zijn woorden steeds opnieuw, dus je krijgt meestal een andere tekst. Soms vult het een detail in dat overtuigend klinkt maar niet klopt: een hallucinatie.",
      },
      {
        id: "q5",
        prompt: "Welke vraag stel je volgens de les bij elk AI-aanbod, in welke laag het ook zit?",
        options: [
          { id: "a", label: "Hoe slim het model is vergeleken met dat van de concurrent." },
          { id: "b", label: "Wat er gebeurt als het fout gaat, en wie dat als eerste merkt." },
          { id: "c", label: "Hoeveel lagen van AI er in het product zijn verwerkt." },
        ],
        answer: "b",
        why: "Dat is de weegzin uit de les. Elke laag gaat op een eigen manier fout, dus je vraagt per aanbod wat er misgaat en wie het als eerste ziet.",
      },
      {
        id: "q6",
        prompt: "Je boekhoudpakket stelt bij een bonnetje de kostensoort voor op basis van eerdere boekingen, en een taalmodel schrijft er een toelichting bij. Welke lagen zie je?",
        options: [
          { id: "a", label: "Twee keer generatieve AI, want beide heten AI." },
          { id: "b", label: "Regels voor het voorstel, een agent voor de tekst." },
          { id: "c", label: "Machine learning voor het voorstel, generatieve AI voor de tekst." },
        ],
        answer: "c",
        why: "Machine learning herkent patronen uit voorbeelden en kiest uit wat er al is; generatieve AI maakt nieuwe tekst. Elke laag vraagt een eigen controle.",
      },
      {
        id: "q7",
        prompt: "Laag twee, machine learning, zit volgens de les al jaren in je software. Welk voorbeeld hoort daarbij?",
        options: [
          { id: "a", label: "Je thermostaat die om 7 uur naar 20 graden gaat." },
          { id: "b", label: "Je spamfilter dat ongewenste mail herkent." },
          { id: "c", label: "ChatGPT dat een offerte voor je opzet." },
        ],
        answer: "b",
        why: "Machine learning draait al jaren onzichtbaar in software die je gebruikt, zoals je spamfilter en het fraudefilter van je bank. De thermostaat volgt een regel; ChatGPT is generatieve AI.",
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
      {
        id: "q4",
        prompt: "Je vraagt een assistent om een opvolgmail aan Linda Smit. Waarom geef je haar naam en het bedrag zelf mee?",
        options: [
          { id: "a", label: "Omdat de assistent niet in je CRM kan kijken." },
          { id: "b", label: "Omdat de assistent de mail anders zelf verstuurt." },
          { id: "c", label: "Omdat een assistent geen bedragen mag noemen." },
        ],
        answer: "a",
        why: "Een assistent geeft alleen tekst terug en heeft geen toegang tot je systemen. In de les gaf je daarom zelf de naam en de offerte van € 4.850 mee.",
      },
      {
        id: "q5",
        prompt: "Een assistent zet een fout bedrag in een conceptmail. Wanneer merk je dat meestal?",
        options: [
          { id: "a", label: "Als de klant reageert op de verstuurde mail." },
          { id: "b", label: "Als je de tekst leest, voordat er iets gebeurt." },
          { id: "c", label: "Pas bij de volgende controle van je CRM." },
        ],
        answer: "b",
        why: "Bij een assistent staat er bij een fout alleen een verkeerde tekst in het gesprek. Jij ziet hem en verbetert hem voordat er iets gebeurt; bij een agent hoor je het soms pas van de klant.",
      },
      {
        id: "q6",
        prompt: "Wanneer past een agent beter dan een vaste workflow?",
        options: [
          { id: "a", label: "Bij vaste stappen die elke week hetzelfde gaan." },
          { id: "b", label: "Bij taken waar een fout veel geld kan kosten." },
          { id: "c", label: "Bij open, wisselende taken waar een fout weinig kost." },
        ],
        answer: "c",
        why: "Een agent loont bij open, variabele taken met lage foutkosten. Zijn de stappen bekend, zoals bij het maandagrapport, dan is vrijheid alleen risico.",
      },
      {
        id: "q7",
        prompt: "Je laat een agent facturen klaarzetten en versturen. Waar zet je volgens de les een mens?",
        options: [
          { id: "a", label: "Vóór elke actie die niet terug te draaien is." },
          { id: "b", label: "Achteraf, bij een steekproef van de verstuurde facturen." },
          { id: "c", label: "Nergens, zolang het model vooraf goed is getest." },
        ],
        answer: "a",
        why: "Geef een agent alleen de rechten die nodig zijn, en laat een mens goedkeuren vóór alles wat niet terug kan. Een verstuurde factuur haal je niet meer terug.",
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
      {
        id: "q4",
        prompt: "Je zoekt een tool die foto's van schade aan een badkamer beoordeelt. Welke twee kwaliteiten weeg je?",
        options: [
          { id: "a", label: "Multimodaal en redeneren." },
          { id: "b", label: "Schrijven en context." },
          { id: "c", label: "Onderzoek en schrijven." },
        ],
        answer: "a",
        why: "Per taak weeg je alleen de twee kwaliteiten die ertoe doen. Voor een foto van een schade waren dat in de les multimodaal, ook beeld verwerken, en redeneren.",
      },
      {
        id: "q5",
        prompt: "Een tool kost € 20 per gebruiker per maand. Vijf mensen maken offertes en je budget is € 50. Wat zegt de poortwachter kosten?",
        options: [
          { id: "a", label: "Ja, want € 20 past ruim in je budget van € 50." },
          { id: "b", label: "Nee, want met vijf gebruikers kost het € 100." },
          { id: "c", label: "Twijfel, want de kwaliteit weegt hier zwaarder." },
        ],
        answer: "b",
        why: "Bij kosten reken je met de prijs per gebruiker, keer iedereen die de taak doet. Vijf keer € 20 is € 100, en dat past niet in € 50.",
      },
      {
        id: "q6",
        prompt: "Twee modellen maken dezelfde offerte voor een badkamerrenovatie. Waarop vergelijk je ze?",
        options: [
          { id: "a", label: "Welk model het langste en meest uitgebreide stuk schrijft." },
          { id: "b", label: "Welk model het snelst klaar is met de offerte." },
          { id: "c", label: "Wat je nog moest aanpassen voordat je het zou versturen." },
        ],
        answer: "c",
        why: "Bij de proef krijgen beide dezelfde briefing en hetzelfde materiaal, en vergelijk je wat je nog moest aanpassen. Model A won omdat de toon klopte zonder correctie.",
      },
      {
        id: "q7",
        prompt: "Je hebt een model gekozen voor je offertes. Wat leg je bij die keuze vast?",
        options: [
          { id: "a", label: "Alleen de naam van het model, zodat iedereen het vindt." },
          { id: "b", label: "De scores op alle vijf kwaliteiten, voor de volledigheid." },
          { id: "c", label: "De reden en de datum, met een moment om opnieuw te kijken." },
        ],
        answer: "c",
        why: "In de les: model A, vastgelegd op 27 november 2026, opnieuw bekijken in mei 2027. Met reden en datum ga je over een half jaar verder in plaats van opnieuw te beginnen.",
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
      {
        id: "q4",
        prompt: "AI heeft vóór een verkoopgesprek drie dingen over de klant van hun website gehaald. Je wilt er één noemen in het gesprek. Wat doe je eerst?",
        options: [
          { id: "a", label: "Je controleert dat feit, want jij noemt het straks." },
          { id: "b", label: "Niets, want het komt van hun eigen website." },
          { id: "c", label: "Je laat AI het nog een keer samenvatten." },
        ],
        answer: "a",
        why: "Wat AI vooraf klaarzet, lees jij voordat de klant iets ziet; daarom is het risico klein. De les voegde toe: controleer wel elk feit over de klant dat je in het gesprek wilt noemen.",
      },
      {
        id: "q5",
        prompt: "Waarom is de fase vóór het klantcontact volgens de les de plek met het minste risico?",
        options: [
          { id: "a", label: "Omdat AI daar betere teksten schrijft dan erna." },
          { id: "b", label: "Omdat jij alles leest voordat de klant iets ziet." },
          { id: "c", label: "Omdat de klant dan nog niet weet wie je bent." },
        ],
        answer: "b",
        why: "Vóór het moment ontstaat het meeste werk, maar alles wat AI klaarzet lees jij eerst. Een fout vang je dus op voordat iemand anders hem ziet.",
      },
      {
        id: "q6",
        prompt: "Je marketingmedewerker wil AI inzetten. Hoe ziet dezelfde rolverdeling er daar uit?",
        options: [
          { id: "a", label: "AI plaatst de berichten zelf op social media." },
          { id: "b", label: "AI beantwoordt reacties van klanten live." },
          { id: "c", label: "AI maakt concepten en varianten, een mens kiest." },
        ],
        answer: "c",
        why: "De verdeling werkt in elke afdeling: AI zet vooraf iets klaar en een medewerker leest het voordat het verder gaat. Marketing laat AI concepten en varianten maken.",
      },
      {
        id: "q7",
        prompt: "Je klantenservice krijgt elke ochtend tientallen berichten. Waar zet je AI volgens de les in?",
        options: [
          { id: "a", label: "Het beantwoordt alle berichten zelf, zodat de wachtrij kort blijft." },
          { id: "b", label: "Het deelt de berichten in en zet antwoorden klaar voor een medewerker." },
          { id: "c", label: "Het beslist welke klant als eerste een vergoeding krijgt." },
        ],
        answer: "b",
        why: "Service laat AI berichten indelen, antwoorden klaarzetten en gesprekken samenvatten. Een medewerker leest het voordat het naar de klant gaat.",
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
      {
        id: "q4",
        prompt: "Je werkt elke week de notulen van het teamoverleg uit. Je aantekeningen heb je al, en nalezen kost een minuut. In welk vak hoort dit?",
        options: [
          { id: "a", label: "Quick win: hier begin je." },
          { id: "b", label: "Strategisch: eerst goed plannen." },
          { id: "c", label: "Experimenteel: voor een vrijdagmiddag." },
        ],
        answer: "a",
        why: "Een terugkerende taak, materiaal dat je al hebt en een controle van een minuut: weinig inspanning. Zo'n quick win levert binnen een maand resultaat en ervaring op voor de rest.",
      },
      {
        id: "q5",
        prompt: "Een kans scoort laag op impact en hoog op inspanning, zoals een eigen model trainen op je archief. Wat doe je ermee?",
        options: [
          { id: "a", label: "Je plant hem in, één tegelijk, na je quick wins." },
          { id: "b", label: "Je laat hem liggen en schrijft op waarom." },
          { id: "c", label: "Je probeert hem uit op een vrijdagmiddag." },
        ],
        answer: "b",
        why: "Lage impact en hoge inspanning is het vak vermijden. Je laat de kans liggen en schrijft de reden erbij, zoals in de les bij een eigen model trainen op je archief.",
      },
      {
        id: "q6",
        prompt: "AI scheelt je tien minuten per offerte, en je maakt er vijf per week. Hoe reken je de impact?",
        options: [
          { id: "a", label: "Tien minuten per keer: te weinig om mee te tellen." },
          { id: "b", label: "Alleen de tijd telt, wie het merkt doet er niet toe." },
          { id: "c", label: "Tijd per keer maal hoe vaak, en wie het verschil merkt." },
        ],
        answer: "c",
        why: "Impact is de tijd per keer maal de frequentie: in de les ruim 38 uur per jaar. En de klant merkte het, want die kreeg dezelfde dag een offerte.",
      },
      {
        id: "q7",
        prompt: "Je hebt twee kansen met hoge impact en hoge inspanning. Hoe pak je ze aan?",
        options: [
          { id: "a", label: "Je plant ze in, één tegelijk, en begint met een quick win." },
          { id: "b", label: "Je start ze allebei tegelijk, dan ben je sneller klaar." },
          { id: "c", label: "Je laat ze liggen, want veel inspanning loont nooit." },
        ],
        answer: "a",
        why: "Strategische kansen plan je, één tegelijk. Je begint met een quick win, omdat die snel ervaring met je eigen werk oplevert.",
      },
    ],
  },
};
