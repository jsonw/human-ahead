import type { LessonQuiz } from "./types";

/** Afrondingsquizzen voor scenes/lessons/ai-automatiseren.ts. Per scène-id drie vragen; minstens twee goed om de les af te ronden. */
export const quizzes: Record<string, LessonQuiz> = {
  "apis-het-loket": {
    questions: [
      {
        id: "q1",
        prompt: "Je workflow staat stil, en in de log staat statuscode 401. Wat doe je?",
        options: [{ id: "a", label: "Het een paar keer opnieuw proberen, want het systeem is vast even druk." }, { id: "b", label: "De workflow stoppen en melden dat de sleutel vervangen moet worden." }, { id: "c", label: "Doorgaan met een leeg antwoord en het later met de hand aanvullen." }],
        answer: "b",
        why: "401 betekent dat je bewijs niet klopt of verlopen is. Een retry helpt dan niet; de les liet zien dat je stopt en meldt, zodat iemand de sleutel vervangt.",
      },
      {
        id: "q2",
        prompt: "Je maakt een API-sleutel voor een workflow die alleen hoeft te zien welke monteur vrij is. Welke rechten geef je die sleutel?",
        options: [{ id: "a", label: "Alleen leesrechten, zodat een uitgelekte sleutel weinig kwaad kan." }, { id: "b", label: "Alle rechten, zodat je later niet opnieuw een sleutel hoeft te maken." }, { id: "c", label: "Lees- en schrijfrechten, want misschien wil je straks afspraken maken." }],
        answer: "a",
        why: "Een sleutel krijgt alleen wat nodig is. Van Dijk begon met alleen lezen, omdat een leesfout zichtbaar blijft en een schrijffout meteen in de planning staat.",
      },
      {
        id: "q3",
        prompt: "Wat krijgt je workflow terug als hij een vraag stelt aan de API van een ander systeem?",
        options: [{ id: "a", label: "Een webpagina die de workflow eerst moet uitlezen zoals een mens." }, { id: "b", label: "Een mail met het antwoord, die in de inbox van de workflow belandt." }, { id: "c", label: "Velden in een vaste vorm, plus een code die zegt of het lukte." }],
        answer: "c",
        why: "Het antwoord is gestructureerde tekst met velden, plus een statuscode. De workflow leest die velden zoals hij de velden van een formulier leest.",
      },
    ],
  },
  "bouw-je-eigen-versie": {
    questions: [
      {
        id: "q1",
        prompt: "Na een paar dagen zijn de concepten van je workflow zo goed dat je ze bijna blind verstuurt. Wat doe je met de goedkeuring?",
        options: [{ id: "a", label: "Je haalt hem weg, want de concepten zijn inmiddels goed genoeg." }, { id: "b", label: "Je laat hem staan en leest zinnen met een belofte extra goed." }, { id: "c", label: "Je keurt voortaan alleen nog elk tiende concept even goed." }],
        answer: "b",
        why: "Een model klinkt even zeker als het fout zit. In de les blijft de verzender daarom vóór de lead staan, ook als de concepten goed zijn.",
      },
      {
        id: "q2",
        prompt: "Je test de kwalificatie met je twintig testberichten, en zes worden verkeerd ingedeeld. Wat doe je daarna?",
        options: [{ id: "a", label: "Je past de omschrijvingen aan en draait alle twintig berichten opnieuw." }, { id: "b", label: "Je past de omschrijvingen aan en test alleen de zes foute berichten." }, { id: "c", label: "Je laat de instructie staan, want een AI-stap gaat altijd wel eens mis." }],
        answer: "a",
        why: "Een aanpassing kan ook berichten raken die eerst goed gingen. Daarom draai je volgens de les na elke wijziging alle twintig opnieuw.",
      },
      {
        id: "q3",
        prompt: "Waar zet je de controle op dubbele inzendingen in je leadopvolging?",
        options: [{ id: "a", label: "Na de AI-stap, zodat het model eerst ziet wat er binnenkwam." }, { id: "b", label: "Aan het eind, vlak voordat de lead in het CRM wordt gezet." }, { id: "c", label: "Direct na de trigger en de noodstop, nog vóór de AI-stap." }],
        answer: "c",
        why: "Zo kost een dubbele inzending niets. In de les stopte de tweede inzending al bij de poort, voordat er een AI-stap draaide.",
      },
    ],
  },
  "een-ai-stap-inbouwen": {
    questions: [
      {
        id: "q1",
        prompt: "Je testronde laat vier fouten zien op twintig berichten, en het zijn geen twijfelgevallen. Wat pas je aan?",
        options: [{ id: "a", label: "Je probeert een ander, groter model en kijkt of het dan beter gaat." }, { id: "b", label: "Je voegt de vier berichten als voorbeeld toe en test alleen die vier." }, { id: "c", label: "Je scherpt de omschrijving van de categorie aan en test dezelfde twintig." }],
        answer: "c",
        why: "Een fout wijst naar een omschrijving die je kunt aanscherpen. De les liet zien dat je daarna dezelfde twintig opnieuw draait, zodat je ziet of het echt beter werd.",
      },
      {
        id: "q2",
        prompt: "Het model antwoordt met een hele zin in plaats van met één woord uit je lijst. Wat doet de controle achter de AI-stap?",
        options: [{ id: "a", label: "Hij stuurt het antwoord terug naar het model met de vraag het opnieuw te doen." }, { id: "b", label: "Hij zet het bericht op ONZEKER, omdat het antwoord niet in je lijst staat." }, { id: "c", label: "Hij laat het antwoord door, want het model heeft de vraag wel beantwoord." }],
        answer: "b",
        why: "De controle kijkt of het antwoord letterlijk in je lijst staat. Zo niet, dan wordt het ONZEKER, zodat de route altijd een van je eigen labels krijgt.",
      },
      {
        id: "q3",
        prompt: "Waarom maak je de testset uit twintig echte berichten, en niet uit voorbeelden die je zelf bedenkt?",
        options: [{ id: "a", label: "Omdat je zelfgemaakte voorbeelden schrijft met het label al in je hoofd." }, { id: "b", label: "Omdat het model zelfgemaakte voorbeelden herkent en anders behandelt." }, { id: "c", label: "Omdat echte berichten korter zijn en dus minder kosten per run." }],
        answer: "a",
        why: "Zelfgemaakte voorbeelden zijn te makkelijk, omdat je de categorie al kent terwijl je ze schrijft. Echte berichten laten zien wat er werkelijk binnenkomt.",
      },
    ],
    practice: {
      prompt: "Schrijf de instructie voor de AI-node die elk bericht uit je formulier een label geeft, zodat de controle en de routering erachter er altijd mee verder kunnen.",
      placeholder: "Begin met: Deel het bericht in bij ...",
      criteria: [
        "Je vraagt om precies één categorie per bericht.",
        "Je noemt een vaste lijst categorieën, met ONZEKER als uitweg.",
        "Je omschrijft kort wat een categorie bij jou betekent, zoals OFFERTE: iemand vraagt een prijs of voorstel voor werk.",
        "Je legt de antwoordvorm vast: precies één categorienaam, in hoofdletters, zonder uitleg.",
        "Je zegt wat het model doet bij twijfel.",
      ],
      example: "Deel het bericht in bij precies één categorie.\nCategorieën: OFFERTE, VRAAG, LEVERANCIER, OVERIG, ONZEKER.\nOFFERTE: iemand vraagt een prijs of voorstel voor werk.\nVRAAG: iemand wil informatie, geen prijs.\nAntwoord met precies één categorienaam, in hoofdletters.\nGeen uitleg, geen leestekens.\nBij twijfel: ONZEKER.",
    },
  },
  "eindproject-my-first-ai-automation": {
    questions: [
      {
        id: "q1",
        prompt: "Morgenochtend krijgt een klant twee keer dezelfde mail van je workflow, en jij bent onbereikbaar. Wat doet je collega?",
        options: [{ id: "a", label: "De noodstop omzetten, het melden in het storingskanaal en wachten." }, { id: "b", label: "Zelf in het platform de fout zoeken en die meteen herstellen." }, { id: "c", label: "Niets aanraken en wachten tot jij weer bereikbaar bent." }],
        answer: "a",
        why: "Daar is de noodstop voor. In de les heeft de collega hem zelf geoefend, zodat die hem zonder jou durft om te zetten.",
      },
      {
        id: "q2",
        prompt: "Op je betrouwbaarheidschecklist staat bij 'retries' alleen het woord 'ingesteld'. Is dat punt afgevinkt?",
        options: [{ id: "a", label: "Ja, want de instelling staat aan en is te zien in het platform." }, { id: "b", label: "Nee, want 'ingesteld' is geen bewijs, en een test met een datum wel." }, { id: "c", label: "Ja, als een collega bevestigt dat de instelling er echt staat." }],
        answer: "b",
        why: "Elk punt krijgt één regel bewijs: waar het zit en hoe je het testte. Een punt zonder bewijs komt volgens de les op je lijst voor volgende week.",
      },
      {
        id: "q3",
        prompt: "Je collega leest je documentatie en vraagt wat te doen bij een melding over het CRM. Wat zegt die vraag over je pagina?",
        options: [{ id: "a", label: "Dat je collega eerst zelf de cursus moet volgen om hem te snappen." }, { id: "b", label: "Dat de melding overbodig is en uit de workflow gehaald kan worden." }, { id: "c", label: "Dat er op je pagina nog een zin ontbreekt die je moet toevoegen." }],
        answer: "c",
        why: "Of de pagina goed is, merk je pas als iemand anders hem leest. De les liet zien dat elke vraag van je collega een zin is die nog ontbreekt.",
      },
    ],
  },
  "het-proces-uittekenen": {
    questions: [
      {
        id: "q1",
        prompt: "Een collega beschrijft het verwerken van een bestelling als één stap: 'order invoeren'. Waarom kun je dat zo nog niet automatiseren?",
        options: [{ id: "a", label: "Een workflow heeft eerst een precieze schatting van de totale doorlooptijd nodig." }, { id: "b", label: "Een workflow voert losse handelingen uit, zoals kopiëren en plakken, geen grote stappen." }, { id: "c", label: "Een workflow kan pas starten als je de tool en het platform al hebt gekozen." }],
        answer: "b",
        why: "De les liet zien dat 'klant opzoeken' bij Van Dijk uit vier losse handelingen bestond. Pas op het niveau van de klik zie je wat een workflow moet doen.",
      },
      {
        id: "q2",
        prompt: "In je tekening staat de regel 'kiezen welke monteur gaat, op regio en vak'. Welke letter geef je deze handeling?",
        options: [{ id: "a", label: "O, want de melding gaat daarna door naar de gekozen monteur." }, { id: "b", label: "M, want de monteur is een mens die dit persoonlijk moet horen." }, { id: "c", label: "B, want iemand beoordeelt en kiest op grond van regio en vak." }],
        answer: "c",
        why: "Kiezen en inschatten zijn beslissingen. Daar hoort volgens de les een vaste regel of een AI-stap met controle, geen gewone overdracht.",
      },
      {
        id: "q3",
        prompt: "Je procestekening is af en telt 25 handelingen. Waarmee begin je je eerste automatisering?",
        options: [{ id: "a", label: "Met de drie overdrachten die samen de meeste seconden kosten." }, { id: "b", label: "Met het hele proces in één keer, dan is het meteen af." }, { id: "c", label: "Met de beslissingen, want daar wordt het vaakst getwijfeld." }],
        answer: "a",
        why: "Overdrachten leveren veel tijd op met weinig risico. Bij Van Dijk begonnen ze daarom met de overdrachten, en bleven de beslissingen en het bellen bij de medewerker.",
      },
    ],
  },
  "je-eerste-workflow-in-tien-minuten": {
    questions: [
      {
        id: "q1",
        prompt: "Het bericht komt binnen in het testkanaal, maar de naam van de inzender staat er niet in. Waar kijk je eerst?",
        options: [{ id: "a", label: "Bij de rechten van het account waarmee je het bericht plaatst." }, { id: "b", label: "Bij de veldverwijzingen in de tekst van het chatbericht." }, { id: "c", label: "Bij het formulier, want misschien is het naamveld te kort." }],
        answer: "b",
        why: "Een veldnaam die net anders is, geeft geen foutmelding maar een leeg stukje in het bericht. Daarom kies je de velden uit de echte inzending, zoals de les liet zien.",
      },
      {
        id: "q2",
        prompt: "Je workflow werkte in de editor, maar na het aanzetten komt er geen bericht als iemand het formulier invult. Wat is een waarschijnlijke oorzaak?",
        options: [{ id: "a", label: "Het formulier stuurt nog naar het testadres, dat alleen werkt als de editor wacht." }, { id: "b", label: "De workflow heeft eerst een AI-stap nodig om echte inzendingen te herkennen." }, { id: "c", label: "Het chatkanaal laat geen berichten toe die van buiten het team komen." }],
        answer: "a",
        why: "Het testadres werkt alleen zolang de editor wacht. Bij het aanzetten wissel je naar het productieadres, en de laatste test doe je zonder editor.",
      },
      {
        id: "q3",
        prompt: "Met welk account geef je de workflow toestemming om berichten in je teamchat te plaatsen?",
        options: [{ id: "a", label: "Met je beheerdersaccount, dan loopt de workflow nergens op vast." }, { id: "b", label: "Met het account van een collega, zodat jij er geen last van hebt." }, { id: "c", label: "Met een account dat alleen berichten mag plaatsen, en verder niets." }],
        answer: "c",
        why: "Dat heet least privilege: alleen de rechten die nodig zijn voor deze ene taak. Gaat er iets mis, dan kan het account weinig kapotmaken.",
      },
    ],
  },
  "menselijke-goedkeuring-fallback-en-kosten": {
    questions: [
      {
        id: "q1",
        prompt: "Waar zet je in een leadopvolging de goedkeuring door een mens?",
        options: [{ id: "a", label: "Bij elke stap, zodat er niets ongezien door de workflow gaat." }, { id: "b", label: "Vlak vóór het versturen, zodat je ziet wat de klant krijgt." }, { id: "c", label: "Aan het begin, zodat je elke aanmelding eerst zelf bekijkt." }],
        answer: "b",
        why: "Een goedkeuring op elke stap maakt de workflow traag, en dan kijkt niemand nog echt. Mira keurt vlak vóór de onomkeerbare stap, en ziet het concept zoals het de deur uit gaat.",
      },
      {
        id: "q2",
        prompt: "De AI-dienst heeft een storing van drie uur, en je workflow kan aanmeldingen niet meer indelen. Wat moet de workflow doen?",
        options: [{ id: "a", label: "De aanmeldingen zonder label in het CRM zetten en gewoon doorgaan." }, { id: "b", label: "Het elke minuut opnieuw proberen, net zo lang tot de dienst weer werkt." }, { id: "c", label: "De aanmeldingen op 'onzeker' zetten en doorsturen naar een mens." }],
        answer: "c",
        why: "Zonder label kan de workflow niet verder. De les liet zien dat de fallback dan een mens of een wachtrij is, en dat stil doorgaan nooit het plan B is.",
      },
      {
        id: "q3",
        prompt: "Mira's AI-stap kost maar enkele euro's per maand. Waarom zette ze toch een plafond van vijftig runs per dag?",
        options: [{ id: "a", label: "Omdat ze op één dag niet meer dan vijftig concepten kan lezen." }, { id: "b", label: "Omdat haar AI-leverancier helemaal geen budgetmelding aanbiedt." }, { id: "c", label: "Omdat het platform anders na vijftig runs vanzelf stilvalt." }],
        answer: "a",
        why: "Het geld was voor Mira het kleinste argument. Het plafond beschermt ook de mens die elk concept moet goedkeuren.",
      },
    ],
  },
  "monitoring-en-noodstop": {
    questions: [
      {
        id: "q1",
        prompt: "Om acht uur belt een klant over een dubbele mail van je workflow. Jij bent op vakantie. Wat zorgt ervoor dat een collega de workflow meteen kan stilzetten?",
        options: [{ id: "a", label: "Een handleiding voor het platform, zodat een collega daar zelf kan inloggen." }, { id: "b", label: "Een schakelaar in een gedeelde spreadsheet, die de workflow direct na de trigger leest." }, { id: "c", label: "Een foutmelding die naar jouw telefoon gaat, zodat jij het vanaf je vakantie regelt." }],
        answer: "b",
        why: "De noodstop is voor wie het als eerste merkt, en die heeft vaak geen toegang tot het platform. Daarom is het in de les één cel die iedereen kan omzetten.",
      },
      {
        id: "q2",
        prompt: "Door een verlopen sleutel start je workflow geen enkele run meer. Welk onderdeel van de bewaking merkt dit op?",
        options: [{ id: "a", label: "De foutmelding, want die gaat af bij elke stap die mislukt." }, { id: "b", label: "De noodstop, want die ziet dat er niets meer gebeurt." }, { id: "c", label: "Het stilte-alarm, want dat meldt nul runs op een werkdag." }],
        answer: "c",
        why: "Geen run betekent geen fout, dus ook geen foutmelding. De les liet zien dat alleen een stilte-alarm met een drempel die stilte als signaal meldt.",
      },
      {
        id: "q3",
        prompt: "Je workflow heeft vannacht per ongeluk twintig mails verstuurd. Je zet de noodstop op UIT. Wat doet dat?",
        options: [{ id: "a", label: "Hij houdt nieuwe runs tegen, maar de verstuurde mails blijven verstuurd." }, { id: "b", label: "Hij haalt de verstuurde mails terug en zet daarna de workflow stil." }, { id: "c", label: "Hij zet alleen de foutmeldingen uit, terwijl de workflow doordraait." }],
        answer: "a",
        why: "De noodstop stopt nieuwe runs, maar draait niets terug. Daarom vervangt hij volgens de les niet de mens vóór een actie die niet terug kan.",
      },
    ],
  },
  "wanneer-je-juist-niet-automatiseert": {
    questions: [
      {
        id: "q1",
        prompt: "Een collega wil een formulier automatiseren dat jullie één keer per jaar invullen. Het kost per keer twintig minuten. Wat raad je aan?",
        options: [{ id: "a", label: "Wel doen, want elke taak die terugkomt is het automatiseren waard." }, { id: "b", label: "Niet doen, want bij zo weinig volume verdien je de bouwtijd pas na jaren terug." }, { id: "c", label: "Wel doen, want zeldzame taken vergeet je juist, en een workflow onthoudt ze." }],
        answer: "b",
        why: "Het eerste stopsignaal is te weinig volume. De les gaf als vuistregel: automatiseer pas wat minstens wekelijks terugkomt of per keer een uur of meer kost.",
      },
      {
        id: "q2",
        prompt: "Je vraagt de uitvoerder hoe een aanvraag verloopt, en bij bijna elke stap hoor je 'dat hangt ervan af'. Wat zegt dat?",
        options: [{ id: "a", label: "Dat je een slimmere tool nodig hebt die al die keuzes zelf aankan." }, { id: "b", label: "Dat de uitvoerder het werk nog niet goed genoeg heeft opgeschreven." }, { id: "c", label: "Dat het eerder een reeks losse gevallen is dan een vast proces." }],
        answer: "c",
        why: "Elke keer 'dat hangt ervan af' is een keuze die je vooraf in een regel moet vangen. Bij bijna elke stap bouw je dan een doolhof in plaats van een workflow.",
      },
      {
        id: "q3",
        prompt: "Een proces komt vaak voor en verloopt voorspelbaar, maar een fout gaat direct naar de klant. Wat doe je?",
        options: [{ id: "a", label: "Je automatiseert de overdrachten, met een mens vóór de stap naar de klant." }, { id: "b", label: "Je automatiseert niets, want een dure fout is altijd een volledig nee." }, { id: "c", label: "Je automatiseert alles en controleert daarna af en toe een steekproef." }],
        answer: "a",
        why: "Hoge foutkosten zijn een nee tegen volledig automatiseren, niet tegen alles. De les koos dan deelautomatisering, met een mens vóór de stap die niet terug kan.",
      },
    ],
  },
  "wanneer-wel-en-wanneer-niet-een-agent": {
    questions: [
      {
        id: "q1",
        prompt: "Elke klacht die binnenkomt is anders, maar een fout in het antwoord raakt direct de klant. Wat bouw je?",
        options: [{ id: "a", label: "Een agent-stap die onderzoekt en voorstelt, met een mens vóór de actie." }, { id: "b", label: "Een agent die de klacht zelf afhandelt en het antwoord meteen verstuurt." }, { id: "c", label: "Geen agent, want bij klachten kan een fout nooit worden goedgemaakt." }],
        answer: "a",
        why: "Hoge foutkosten zijn geen nee tegen de agent, maar tegen de agent als laatste stap. De agent bereidt voor en stelt voor, en een mens beslist en verstuurt.",
      },
      {
        id: "q2",
        prompt: "Een collega zegt over een taak die je wilt automatiseren: 'Het hangt ervan af.' Wat doe je volgens de eerste vraag?",
        options: [{ id: "a", label: "Je concludeert dat de taak te variabel is en dus een agent nodig heeft." }, { id: "b", label: "Je vraagt 'waarvan dan?' en probeert de regels alsnog op te schrijven." }, { id: "c", label: "Je laat de taak bij je collega, want variabel werk is niet te automatiseren." }],
        answer: "b",
        why: "'Het hangt ervan af' is vaak een regel die nog niet op papier staat. Kun je hem opschrijven, dan is een workflow goedkoper en voorspelbaarder dan een agent.",
      },
      {
        id: "q3",
        prompt: "Een agent die offertes voorbereidt werkt in de demo vlekkeloos, maar er is geen log en geen plafond. Wat is het antwoord op vraag 5?",
        options: [{ id: "a", label: "Ja, want de taak past goed en een mens leest elk resultaat." }, { id: "b", label: "Ja, als de agent alleen leestools heeft en niets kan wijzigen." }, { id: "c", label: "Nog niet, want je ziet niet wat hij doet en weet niet wat hij kost." }],
        answer: "c",
        why: "Zonder log zie je niet wat de agent deed, en zonder plafond weet je niet wat het kost. De les noemde 'nog niet' daarom een volwaardig antwoord.",
      },
    ],
  },
  "wat-er-misgaat-in-deze-automation": {
    questions: [
      {
        id: "q1",
        prompt: "Een leverancier laat een agent zien die in de demo drie nette testmails vlekkeloos afhandelt. Welke vraag stel je als eerste?",
        options: [{ id: "a", label: "Hoeveel mails de agent per uur aankan als het druk wordt." }, { id: "b", label: "Wat er gebeurt als een klant twee keer mailt over één storing." }, { id: "c", label: "Welk taalmodel de agent gebruikt en hoe nieuw dat model is." }],
        answer: "b",
        why: "Nette testmails testen alleen het pad waarop alles goed gaat. Bij Van Dijk leverde een dubbele mail op dinsdag twee afspraken op, omdat er geen ontdubbeling was.",
      },
      {
        id: "q2",
        prompt: "Je wilt dat een agent na tien stappen per run stopt. Waar zet je die grens?",
        options: [{ id: "a", label: "In de workflow om de agent heen, als harde grens die altijd geldt." }, { id: "b", label: "In de instructie aan de agent, zodat hij zelf weet wanneer hij stopt." }, { id: "c", label: "In de log, zodat je achteraf ziet wanneer de grens bereikt werd." }],
        answer: "a",
        why: "Een plafond in de workflow geldt altijd, wat het model ook kiest. Bij de ombouw zette Van Dijk het daarom om de agent heen, niet in zijn instructie.",
      },
      {
        id: "q3",
        prompt: "Na de ombouw bevestigt de kantoormedewerker elke afspraak en mail. Welke incidenten uit de eerste week had dat kunnen tegenhouden?",
        options: [{ id: "a", label: "Alleen de lus van donderdag, toen de planning in onderhoud was." }, { id: "b", label: "Geen enkel, want alle fouten zaten in de tools van de agent zelf." }, { id: "c", label: "Het oude bedrag van woensdag en de verkeerde week van vrijdag." }],
        answer: "c",
        why: "Beide fouten bereikten de klant omdat niemand las wat er verstuurd werd. In de dertig seconden lezen per melding hadden ze kunnen opvallen.",
      },
    ],
  },
};
