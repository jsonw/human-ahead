import type { LessonQuiz } from "./types";

/** Afrondingsquizzen voor scenes/kcc-agent-assist.ts. Per scène-id zeven vragen; minstens vijf goed om de les af te ronden. */
export const quizzes: Record<string, LessonQuiz> = {
  "kcc-agent-assist": {
    questions: [
      {
        id: "q1",
        prompt: "Het voorstel op je scherm belooft de klant een termijn die niet in de vaste kern staat. Wat doe je?",
        options: [{ id: "a", label: "Je noemt de termijn toch, want de assistent heeft hem vast ergens gevonden." }, { id: "b", label: "Je schrapt de zin en vraagt de eigenaar van de regel de kern aan te vullen." }, { id: "c", label: "Je noemt de termijn, maar zegt erbij dat het om een schatting gaat." }],
        answer: "b",
        why: "De kern mag anders geformuleerd worden, maar er komen geen termijnen bij. Een toegevoegde termijn is een toezegging die niemand goedkeurde, en die repareer je in de kennisbank.",
      },
      {
        id: "q2",
        prompt: "Een klant belt boos, voor de derde keer over dezelfde storing. Wat doet de triage?",
        options: [{ id: "a", label: "Hij geeft geen voorstel, maar escaleert naar een mens met de reden erbij." }, { id: "b", label: "Hij kiest de toon voor een boze klant en zet een voorstel klaar." }, { id: "c", label: "Hij zet het gewone voorstel klaar en laat de medewerker kiezen." }],
        answer: "a",
        why: "Bij boosheid of een herhaalde klacht komt er in de les geen voorstel. Dan beslist een mens, zonder sjabloon.",
      },
      {
        id: "q3",
        prompt: "Waarom werkt één vaste kern per onderwerp beter dan tien losse standaardmails?",
        options: [{ id: "a", label: "Omdat de assistent dan zelf nieuwe antwoorden kan bedenken." }, { id: "b", label: "Omdat klanten dan exact dezelfde zinnen horen, wie er ook opneemt." }, { id: "c", label: "Omdat je na een beleidswijziging maar één plek hoeft aan te passen." }],
        answer: "c",
        why: "Bij losse standaardmails moet je na elke wijziging alle versies aanpassen, en dat gebeurt vaak niet. De kern staat op één plek, en alleen de zin eromheen beweegt mee.",
      },
      {
        id: "q4",
        prompt: "Tijdens het gesprek over de ketel verschijnt de transcriptie op je scherm. Hoe behandel je die tekst?",
        options: [{ id: "a", label: "Als een klantbericht, net als een mail, en je blijft zelf meeluisteren." }, { id: "b", label: "Als een apart kanaal met eigen sjablonen, want bellers praten anders." }, { id: "c", label: "Als een exact verslag, zodat je zelf niet meer hoeft mee te luisteren." }],
        answer: "a",
        why: "In de les is de transcriptie een klantbericht zoals een mail: dezelfde kennisbank en regels gelden. Je luistert wel mee, want een transcriptie kan een woord verkeerd verstaan.",
      },
      {
        id: "q5",
        prompt: "Een klant wacht al een tijd op de monteur en klinkt wat ongeduldig. Wat mag de assistent in het concept laten meebewegen?",
        options: [{ id: "a", label: "De kern, zodat de termijn voor deze klant wat gunstiger klinkt." }, { id: "b", label: "Niets, want bij ongeduld gaat het gesprek meteen naar escalatie." }, { id: "c", label: "De zin eromheen, terwijl de kern er letterlijk in blijft staan." }],
        answer: "c",
        why: "Bij de toonstand 'wachtend' staat de kern uit de kennisbank er letterlijk; alleen de schil beweegt mee met hoe de klant zich voelt. Escaleren is voor boosheid, een herhaalde klacht, geld of iets juridisch.",
      },
      {
        id: "q6",
        prompt: "Je past als medewerker een concept aan, omdat er een feit uit de kennisbank ontbrak. Wat doe je daarna?",
        options: [{ id: "a", label: "Niets extra's: de klant kreeg het goede antwoord, dus het is opgelost." }, { id: "b", label: "Je noteert waarom je het aanpaste, zodat die kennisbankregel wordt gerepareerd." }, { id: "c", label: "Je laat de assistent dat feit voortaan zelf aan de kern toevoegen." }],
        answer: "b",
        why: "In de les is elke aanpassing informatie over de kennisbank. Wie noteert waarom (een ontbrekend feit of een verkeerde toon), weet welke regel of openingszin gerepareerd moet worden.",
      },
      {
        id: "q7",
        prompt: "Je wilt agent assist invoeren in je eigen klantcontact. Waar begin je?",
        options: [{ id: "a", label: "Met één onderwerp: een kern, drie toonstanden en een duidelijke escalatie." }, { id: "b", label: "Met alle onderwerpen tegelijk, zodat niemand twee werkwijzen hoeft te leren." }, { id: "c", label: "Met een standaardmail per stemming, zodat elke klant zijn eigen toon krijgt." }],
        answer: "a",
        why: "De les raadt aan met één onderwerp te beginnen en pas uit te breiden als dat een paar weken zonder verrassingen werkt. Losse standaardmails per stemming zijn juist het probleem waarmee de les opent.",
      },
    ],
  },
};
