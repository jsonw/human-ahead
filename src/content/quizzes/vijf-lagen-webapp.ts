import type { LessonQuiz } from "./types";

/** Afrondingsquizzen voor scenes/vijf-lagen-webapp.ts. Per scène-id zeven vragen; minstens vijf goed om de les af te ronden. */
export const quizzes: Record<string, LessonQuiz> = {
  "vijf-lagen-webapp": {
    questions: [
      {
        id: "q1",
        prompt: "Je bouwtool verbergt de knop 'Alle projecten' voor ontwerpers. Is die informatie daarmee afgeschermd?",
        options: [{ id: "a", label: "Ja, wat een ontwerper niet op zijn scherm ziet, kan hij ook niet openen" }, { id: "b", label: "Nee, de knop staat in de frontend en is via de browser weer zichtbaar te maken" }, { id: "c", label: "Ja, want een ontwerper moet eerst inloggen voordat hij de pagina ziet" }],
        answer: "b",
        why: "De frontend staat op de computer van de gebruiker, die alles kan lezen en veranderen. De les liet zien dat een verborgen knop daarom geen beveiliging is.",
      },
      {
        id: "q2",
        prompt: "Sam logt in met zijn e-mailadres en wachtwoord. Wat regelt die stap wel, en wat niet?",
        options: [{ id: "a", label: "Hij bepaalt welke projecten Sam mag zien, maar niet wie Sam is" }, { id: "b", label: "Hij bewaart de sleutels van de app, maar controleert Sam zelf niet" }, { id: "c", label: "Hij controleert wie Sam is, maar beslist niet wat Sam mag zien" }],
        answer: "c",
        why: "Authenticatie levert een token op dat zegt wie je bent. Wat je daarna mag zien, de autorisatie, regelen de backend en de database.",
      },
      {
        id: "q3",
        prompt: "Een collega zet de geheime sleutel van Supabase in een variabele die met NEXT_PUBLIC_ begint, zodat de pagina hem kan gebruiken. Wat zeg je?",
        options: [{ id: "a", label: "Haal hem weg: deze sleutel omzeilt alle policies en hoort alleen op de server" }, { id: "b", label: "Prima: de policies in de database beperken wat deze sleutel kan doen" }, { id: "c", label: "Prima: alleen ingelogde gebruikers kunnen de pagina met de sleutel openen" }],
        answer: "a",
        why: "De secret key omzeilt alle policies. Met het voorvoegsel NEXT_PUBLIC_ komt hij in de browser terecht, en daar kan iedereen hem lezen.",
      },
      {
        id: "q4",
        prompt: "Noor is ontwerper bij Studio Noord en past de URL aan om het project van een collega te openen. De policy in de database staat goed. Wat krijgt ze terug?",
        options: [{ id: "a", label: "Het project van haar collega, omdat de URL rechtstreeks naar dat project wijst" }, { id: "b", label: "Een foutmelding van de frontend, omdat die de aangepaste URL herkent" }, { id: "c", label: "Alleen haar eigen projecten, omdat de database andere rijen niet teruggeeft" }],
        answer: "c",
        why: "De controle zit op de server en in de database, waar Noor niet bij kan. In de les kreeg ze ook met een aangepaste URL alleen haar eigen projecten terug.",
      },
      {
        id: "q5",
        prompt: "Stel dat zowel de frontend als de backend een fout bevat in wie wat mag zien. Wat houdt dan nog tegen dat Noor andermans projecten ziet?",
        options: [{ id: "a", label: "De policy in de database, die alleen toegestane rijen teruggeeft" }, { id: "b", label: "Het token van Noor, dat verloopt om 23:59 en dan alles blokkeert" }, { id: "c", label: "De hosting, die verzoeken van ontwerpers niet doorstuurt naar de server" }],
        answer: "a",
        why: "De les noemde de database de laatste verdediging. Een policy van Row Level Security geeft alleen rijen terug die bij de regel passen, ook als de lagen erboven fout zitten.",
      },
      {
        id: "q6",
        prompt: "Een collega schrikt: de publieke sleutel van Supabase staat in de code van de pagina. Moet die daar weg?",
        options: [{ id: "a", label: "Ja, elke sleutel van de database hoort alleen in de omgevingsvariabelen op de server" }, { id: "b", label: "Nee, die sleutel werkt binnen de policies, dus de regels in de database beschermen je" }, { id: "c", label: "Nee, de pagina is alleen te openen voor wie is ingelogd, dus niemand anders ziet hem" }],
        answer: "b",
        why: "Supabase heeft twee sleutels met een heel ander bereik. De publieke sleutel werkt binnen de policies; alleen de geheime sleutel omzeilt ze en hoort op de server.",
      },
      {
        id: "q7",
        prompt: "Sam klikt op een project. Hoe weet de backend dat het verzoek van Sam komt?",
        options: [{ id: "a", label: "De backend vraagt Sam bij elke klik opnieuw om zijn wachtwoord" }, { id: "b", label: "De browser stuurt bij elk verzoek het token mee dat Sam bij het inloggen kreeg" }, { id: "c", label: "De frontend zet de naam van Sam in de URL, en de backend leest die uit" }],
        answer: "b",
        why: "Na het inloggen geeft de dienst een token terug met gebruiker, rol en geldigheid. De browser stuurt dat bewijs voortaan bij elk verzoek mee naar de backend.",
      },
    ],
  },
};
