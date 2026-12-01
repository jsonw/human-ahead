import type { LessonQuiz } from "./types";

/** Afrondingsquizzen voor scenes/bouwen-met-ai.ts. Per scène-id drie vragen; minstens twee goed om de les af te ronden. */
export const quizzes: Record<string, LessonQuiz> = {
  "beschrijf-genereer-inspecteer": {
    questions: [
      {
        id: "q1",
        prompt: "Je vraagt de bouwtool of er per tabel policies zijn. Hij antwoordt alleen: 'Inloggen is ingesteld.' Wat doe je?",
        options: [{ id: "a", label: "Je gaat door, want wie moet inloggen kan niet bij andermans gegevens" }, { id: "b", label: "Je test de schermen nog een keer, want als die werken is het in orde" }, { id: "c", label: "Je noteert een open punt en vraagt welke policies er per tabel zijn" }],
        answer: "c",
        why: "Een vaag antwoord is een open punt, geen detail. Bij Studio Noord bleek zo dat inloggen werkte, maar dat nergens was vastgelegd wie wat mag zien.",
      },
      {
        id: "q2",
        prompt: "Je wilt drie dingen laten veranderen: een urenexport, een sorteerbare lijst en policies. Hoe pak je dat aan?",
        options: [{ id: "a", label: "Alle drie in één opdracht, dan is de app sneller klaar" }, { id: "b", label: "Eén wijziging per ronde, en daarna de geraakte schermen nalopen" }, { id: "c", label: "Eerst de export en de lijst, de policies pas na de livegang" }],
        answer: "b",
        why: "Vraag je drie dingen tegelijk, dan weet je niet welke wijziging iets heeft gebroken. Met één wijziging per ronde vind je een regressie meteen terug.",
      },
      {
        id: "q3",
        prompt: "Waarom begint een goede beschrijving bij gebruikers, taken, gegevens en rechten, en niet bij schermen?",
        options: [{ id: "a", label: "Omdat de tool raadt wat je weglaat, en dan kiest voor wat het snelst werkt" }, { id: "b", label: "Omdat een bouwtool geen opdrachten over schermen en knoppen begrijpt" }, { id: "c", label: "Omdat een beschrijving met schermen erin te lang wordt voor de tool" }],
        answer: "a",
        why: "Wat je niet beschrijft, raadt de tool. Uit de sterke beschrijving van Studio Noord volgden de schermen vanzelf, de zwakke liet de rechten aan de tool over.",
      },
    ],
    practice: {
      prompt: "De eerste beschrijving voor de projecten-app van Studio Noord was: 'Maak een app met een dashboard, een knop nieuw project en een mooie lijst.' Schrijf de beschrijving die je de bouwtool wel geeft.",
      placeholder: "Begin met: Gebruikers: ...",
      criteria: [
        "Je noemt wie de app gebruikt, en in welke rol.",
        "Je zegt wat elke rol moet kunnen doen.",
        "Je noemt de gegevens en hoe ze samenhangen, zoals: een project hoort bij één klant.",
        "Je schrijft de rechten als gewone zin: wie mag wat zien en doen.",
        "Je begint niet bij schermen en knoppen.",
      ],
      example: "Gebruikers: ontwerpers en de eigenaar.\nTaken: een ontwerper maakt projecten en schrijft uren.\nGegevens: klanten, projecten, uren. Een project hoort bij één klant.\nRechten: een ontwerper ziet alleen eigen projecten, de eigenaar alles.",
    },
  },
  "api-verzoek-en-antwoord": {
    questions: [
      {
        id: "q1",
        prompt: "Een koppeling met de meubelleverancier werkt ineens niet meer. Wat vraag je als eerste?",
        options: [{ id: "a", label: "Of de gegevens in JSON opnieuw geschreven moeten worden" }, { id: "b", label: "Welke statuscode er in het antwoord terugkwam" }, { id: "c", label: "Of de app een nieuw endpoint moet krijgen" }],
        answer: "b",
        why: "Elk antwoord heeft een statuscode die zegt hoe het ging, zoals 401 voor een ongeldige sleutel of 500 voor een fout aan hun kant. Die code wijst de richting.",
      },
      {
        id: "q2",
        prompt: "Waarom is een API-sleutel van een betaalde dienst in de code van het scherm een probleem?",
        options: [{ id: "a", label: "Iedereen die de pagina opent, kan hem lezen en de dienst op jouw rekening gebruiken" }, { id: "b", label: "Het scherm wordt er trager van, omdat elk verzoek met de sleutel langer duurt" }, { id: "c", label: "De leverancier weigert verzoeken die rechtstreeks uit een scherm komen" }],
        answer: "a",
        why: "Wie de sleutel heeft, is voor de dienst jij. De les vergeleek hem met een creditcardnummer, en daarom hoort hij in een omgevingsvariabele op de server.",
      },
      {
        id: "q3",
        prompt: "Je server krijgt een webhookbericht: 'betaling gelukt, bestelling 2026-118'. Wat doet hij eerst?",
        options: [{ id: "a", label: "De bestelling meteen op betaald zetten, want het bericht noemt de betaaldienst" }, { id: "b", label: "Een GET-verzoek sturen om het bericht nog een keer in JSON op te halen" }, { id: "c", label: "De handtekening controleren, want iedereen die het adres kent kan berichten sturen" }],
        answer: "c",
        why: "Het adres van een webhook is een open deur. Een serieuze dienst ondertekent elk bericht, en jouw server controleert die handtekening voordat hij iets doet.",
      },
    ],
  },
  "mcp-host-client-server": {
    questions: [
      {
        id: "q1",
        prompt: "Een collega wil een MCP-server snel aansluiten met zijn eigen beheerdersaccount. Wat raad je aan?",
        options: [{ id: "a", label: "Prima, zolang de host bij elke tool call eerst om toestemming vraagt" }, { id: "b", label: "Geef de server een eigen account met alleen de rechten die zijn tools nodig hebben" }, { id: "c", label: "Prima, zolang de server alleen tools aanbiedt en geen resources" }],
        answer: "b",
        why: "De assistent erft de rechten van het account van de server. Met least privilege kan een fout of misbruik niet meer dan het werk vraagt.",
      },
      {
        id: "q2",
        prompt: "De planner vraagt de assistent een klus in te plannen, maar de server biedt alleen 'lees planning' aan. Wat gebeurt er?",
        options: [{ id: "a", label: "De assistent logt zelf in op de planningssoftware om de klus toe te voegen" }, { id: "b", label: "De client zoekt een andere server die wel een schrijftool aanbiedt" }, { id: "c", label: "De assistent meldt dat het niet kan, want die tool bestaat voor hem niet" }],
        answer: "c",
        why: "De server is de grens: wat hij niet aanbiedt, bestaat voor de assistent niet. Het model zelf komt nooit in de planningssoftware.",
      },
      {
        id: "q3",
        prompt: "Je kiest in de host 'altijd toestaan' voor alle tools. Welke controle valt daarmee weg?",
        options: [{ id: "a", label: "De toestemming die je per tool call geeft voordat er iets gebeurt" }, { id: "b", label: "De rechten van het account waarmee de server inlogt" }, { id: "c", label: "De lijst met tools die de server aanbiedt" }],
        answer: "a",
        why: "Veel hosts tonen eerst welke tool en welke velden de assistent wil gebruiken. Dat is controle één, en met 'altijd toestaan' valt hij weg.",
      },
    ],
  },
  "tabellen-relaties-authenticatie": {
    questions: [
      {
        id: "q1",
        prompt: "In je urenapp staat de klantnaam in elke urenregel, en een klant verandert van naam. Hoe had een database dit opgevangen?",
        options: [{ id: "a", label: "Met een vast type voor de kolom klantnaam, zodat er alleen tekst in kan" }, { id: "b", label: "Met een tabel klanten waarin de naam één keer staat, en een verwijzing per regel" }, { id: "c", label: "Met een zoekfunctie die alle regels met de oude naam tegelijk aanpast" }],
        answer: "b",
        why: "Een spreadsheet herhaalt, een database verwijst. Staat de naam één keer in een eigen tabel, dan pas je een wijziging op één plek aan.",
      },
      {
        id: "q2",
        prompt: "Een medewerker is ingelogd en zijn browser heeft een geldig token. Wat weet de app daarmee?",
        options: [{ id: "a", label: "Welke urenregels hij mag zien en mag wijzigen" }, { id: "b", label: "Dat hij alle gegevens van zijn bedrijf mag zien" }, { id: "c", label: "Wie hij is, maar nog niet wat hij mag doen" }],
        answer: "c",
        why: "Authenticatie zegt wie je bent. Wat je mag, is de tweede vraag: autorisatie, met een regel die je id aan een kolom koppelt.",
      },
      {
        id: "q3",
        prompt: "Medewerker 12 en de eigenaar openen dezelfde urentabel. Wat zorgt ervoor dat medewerker 12 alleen zijn eigen uren ziet?",
        options: [{ id: "a", label: "Een regel die zijn id uit het token koppelt aan de kolom gebruiker_id" }, { id: "b", label: "Een apart scherm voor medewerkers waarop andermans uren verborgen zijn" }, { id: "c", label: "Een aparte urentabel voor elke medewerker van het bedrijf" }],
        answer: "a",
        why: "In de les zag elk van de twee een ander deel van één tabel. De regel hoort in de database, zodat hij overal geldt.",
      },
    ],
  },
  "vier-beveiligingsregels": {
    questions: [
      {
        id: "q1",
        prompt: "Je app laat een AI-model een bedrag uit een klantmail halen en slaat dat direct op. Welke regel sla je over?",
        options: [{ id: "a", label: "Autorisatie, want het model mocht die klantmail niet lezen" }, { id: "b", label: "Validatie, want ook het antwoord van een model is input" }, { id: "c", label: "Least privilege, want het model heeft een eigen sleutel nodig" }],
        answer: "b",
        why: "Voor je app is de output van een AI-model input zoals elke andere. Een bedrag kan verkeerd zijn, en het model meldt dat niet, dus je server controleert het.",
      },
      {
        id: "q2",
        prompt: "In je app is de knop 'verwijderen' verborgen voor monteurs. Waarom is dat niet genoeg?",
        options: [{ id: "a", label: "Omdat een monteur het verzoek ook zelf kan sturen, buiten de knop om" }, { id: "b", label: "Omdat een eigenaar de verborgen knop dan ook niet meer kan gebruiken" }, { id: "c", label: "Omdat een verborgen knop de app voor monteurs trager laat werken" }],
        answer: "a",
        why: "Alles in de browser kan een gebruiker lezen en veranderen, dus een controle die alleen daar staat is een suggestie. De echte controle hoort op de server en in de database.",
      },
      {
        id: "q3",
        prompt: "Je gebruikt één sleutel met alle rechten voor de AI-dienst, de leverancier en de planning. Wat is het risico?",
        options: [{ id: "a", label: "Er is geen risico, zolang die sleutel in een omgevingsvariabele staat" }, { id: "b", label: "Elke dienst weigert een sleutel die ook bij een andere dienst hoort" }, { id: "c", label: "Lekt die ene sleutel, dan is het geen ongemak maar een incident" }],
        answer: "c",
        why: "Least privilege gaat ervan uit dat er ooit een sleutel lekt. Met per taak een eigen sleutel blijft de schade beperkt tot die ene taak.",
      },
    ],
  },
};
