import type { LessonQuiz } from "./types";

/** Afrondingsquizzen voor visual-first-standard.ts. Per scène-id drie vragen; minstens twee goed om de les af te ronden. */
export const quizzes: Record<string, LessonQuiz> = {
  "opzoeken-versus-voorspellen": {
    questions: [
      {
        id: "q1",
        prompt: "Je vraagt een taalmodel naar het telefoonnummer van een klant, en je krijgt meteen een nummer dat er echt uitziet. Wat zegt dat?",
        options: [
          { id: "a", label: "Het model heeft dit nummer ergens in zijn training gezien." },
          { id: "b", label: "Het model maakte een nummer dat past, niet per se het juiste." },
          { id: "c", label: "Het model zocht het nummer op in een openbare bedrijvengids." },
        ],
        answer: "b",
        why: "Een taalmodel voorspelt het waarschijnlijkste vervolg. In de les gaf het een nummer voor Jansen Techniek dat het nooit had gezien, in dezelfde zekere toon als een juist antwoord.",
      },
      {
        id: "q2",
        prompt: "Welke van deze vragen geef je het beste aan een taalmodel?",
        options: [
          { id: "a", label: "Welk btw-tarief geldt voor ons nieuwe product?" },
          { id: "b", label: "Op welke dag haalt de gemeente het afval op?" },
          { id: "c", label: "Kun je deze lange offertemail korter maken?" },
        ],
        answer: "c",
        why: "Inkorten is een vormvraag, en daar is een taalmodel sterk in. Bij een vastgelegd feit, zoals een tarief of een ophaaldag, begin je bij de bron.",
      },
      {
        id: "q3",
        prompt: "Een assistent met zoekfunctie beantwoordt je vraag over een regel voor je producten, met drie links eronder. Wat doe je voordat je erop handelt?",
        options: [
          { id: "a", label: "Je opent de officiële bron en leest wat daar staat." },
          { id: "b", label: "Je neemt het over, want er staan bronnen onder." },
          { id: "c", label: "Je stelt de vraag nog eens zonder zoekfunctie." },
        ],
        answer: "a",
        why: "Een assistent met zoekfunctie vat bronnen samen, en één ervan kan een blog van een leverancier zijn. De webshop in sportvoeding wist het pas zeker bij de officiële Europese lijst zelf.",
      },
    ],
  },
  "schema-types-in-de-praktijk": {
    questions: [
      {
        id: "q1",
        prompt: "Waarom gebruik je op elke pagina hetzelfde @id voor je bedrijf?",
        options: [
          { id: "a", label: "Zodat een zoekmachine ziet dat alle blokken over hetzelfde bedrijf gaan." },
          { id: "b", label: "Zodat Google je bedrijf hoger zet in de gewone zoekresultaten." },
          { id: "c", label: "Zodat je de naam van je bedrijf niet op elke pagina hoeft te typen." },
        ],
        answer: "a",
        why: "Een crawler volgt het @id van blok naar blok. Doordat het overal gelijk is, hoeft hij bij Van Dijk niet te raden welk bedrijf achter een artikel of cursus zit.",
      },
      {
        id: "q2",
        prompt: "Een collega wil Article-markup zetten op de pagina 'Onze diensten: zonnepanelen', omdat daar veel tekst staat. Wat zeg je?",
        options: [
          { id: "a", label: "Goed idee, want meer markup geeft meer kans op een rich result." },
          { id: "b", label: "Prima, zolang er ook een auteur bij de tekst wordt genoemd." },
          { id: "c", label: "Niet doen, een dienstenpagina is geen artikel; Organization mag wel." },
        ],
        answer: "c",
        why: "Markup beschrijft wat iets werkelijk is. In de les mocht de warmtepomppagina van Van Dijk Organization krijgen, maar geen Article.",
      },
      {
        id: "q3",
        prompt: "Een coach biedt losse adviesgesprekken en één groepstraject met een eigen pagina, vaste duur en vaste prijs. Wat markeer je als Course?",
        options: [
          { id: "a", label: "Allebei, want het is allebei een vorm van begeleiding." },
          { id: "b", label: "Alleen het groepstraject met eigen pagina, duur en prijs." },
          { id: "c", label: "Alleen de adviesgesprekken, want die boek je los." },
        ],
        answer: "b",
        why: "Course gebruik je alleen bij echt leeraanbod met een eigen pagina. Bij Mira Coaching telde het groepstraject wel en haar losse gesprekken niet.",
      },
    ],
  },
  "multimodaal-vier-ingangen": {
    questions: [
      {
        id: "q1",
        prompt: "Je assistent leest het typenummer van een cv-ketel van een foto. Wat doe je voordat het op de werkbon komt?",
        options: [
          { id: "a", label: "Niets, want lezen is de veilige richting." },
          { id: "b", label: "Het nummer vergelijken met het typeplaatje." },
          { id: "c", label: "De assistent vragen of hij het zeker weet." },
        ],
        answer: "b",
        why: "Lezen is niet meten. In de les las het model HR-288 als HR-2B8, en de monteur ving dat pas op door het origineel te bekijken.",
      },
      {
        id: "q2",
        prompt: "Je hebt een idee om iets met foto's of spraak te doen in je bedrijf. Welke vraag stel je als eerste?",
        options: [
          { id: "a", label: "Welk model de meeste soorten informatie kan lezen." },
          { id: "b", label: "Of je beter een foto of een video kunt gebruiken." },
          { id: "c", label: "Van welke input naar welke output het moet gaan." },
        ],
        answer: "c",
        why: "Elke toepassing is een vertaling. Wie die benoemt, zoals van foto plus spraak naar werkbon, weet meteen wat hij aanlevert en waarop hij controleert.",
      },
      {
        id: "q3",
        prompt: "Je laat een afbeelding voor je nieuwsbrief maken. Waar let je dan vooral op, anders dan bij lezen?",
        options: [
          { id: "a", label: "Merk, gebruiksrechten, herkenbaarheid en tekst in het beeld." },
          { id: "b", label: "Of het model de kleine cijfers in de foto goed heeft gelezen." },
          { id: "c", label: "Of de foto die je instuurde scherp genoeg was om te lezen." },
        ],
        answer: "a",
        why: "De richting bepaalt het risico. Bij maken produceert het model iets nieuws, dus vraag je of het bij je merk past, of je het mag gebruiken en of de tekst erin klopt.",
      },
    ],
  },
  "nulmeting-in-vier-stappen": {
    questions: [
      {
        id: "q1",
        prompt: "Waarom stel je elke vraag drie keer in dezelfde assistent?",
        options: [
          { id: "a", label: "Omdat de eerste antwoorden vaak nog onvolledig zijn." },
          { id: "b", label: "Omdat een assistent elke keer anders kan antwoorden." },
          { id: "c", label: "Omdat je dan het gunstigste antwoord kunt kiezen." },
        ],
        answer: "b",
        why: "Een taalmodel kiest zijn woorden en bronnen elke keer opnieuw. Daarom is het aandeel over alle metingen het getal, niet één losse meting.",
      },
      {
        id: "q2",
        prompt: "Je meet samen met een collega. Zij is ingelogd en deelt haar locatie, jij niet. Wat is het probleem?",
        options: [
          { id: "a", label: "Jullie metingen gebeuren niet onder dezelfde omstandigheden." },
          { id: "b", label: "Er is geen probleem, zolang de vragen letterlijk gelijk zijn." },
          { id: "c", label: "Alleen haar metingen tellen, want zo zoeken echte klanten." },
        ],
        answer: "a",
        why: "Ingelogd kan een assistent eerdere gesprekken meewegen, en een gedeelde locatie levert andere namen op. Het meetprotocol legt vast dat elke meting onder dezelfde omstandigheden gebeurt.",
      },
      {
        id: "q3",
        prompt: "Tijdens het meten noemt een assistent je bedrijf 'cv-specialist', terwijl je vooral warmtepompen plaatst. Wat doe je nu?",
        options: [
          { id: "a", label: "Je stopt met meten en past eerst je website aan." },
          { id: "b", label: "Je laat deze meting weg, want het antwoord klopt niet." },
          { id: "c", label: "Je zet het in de notitie en meet gewoon verder." },
        ],
        answer: "c",
        why: "Eerst meten, dan kijken. Bij Van Dijk werd zo'n onjuiste bewering een bevinding, en daarna de eerste taak om aan te werken.",
      },
    ],
  },
};
