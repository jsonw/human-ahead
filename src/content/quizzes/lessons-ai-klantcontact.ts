import type { LessonQuiz } from "./types";

/** Afrondingsquizzen voor scenes/lessons/ai-klantcontact.ts. Per scène-id drie vragen; minstens twee goed om de les af te ronden. */
export const quizzes: Record<string, LessonQuiz> = {
  "analyseer-je-eigen-klantvragen": {
    questions: [
      {
        id: "q1",
        prompt: "In je spreadsheet staat de mail van een klant die boos is omdat de monteur niet kwam opdagen. Waar hoort deze vraag?",
        options: [{ id: "a", label: "Bij planning, want het gaat over een afspraak met de monteur." }, { id: "b", label: "Op de nooit-lijst, want deze klacht blijft altijd bij een mens." }, { id: "c", label: "Bij overig, want het is eigenlijk geen vraag maar een klacht." }],
        answer: "b",
        why: "Bij Van Dijk gingen de klachten over een afspraak die niet doorging op de nooit-lijst. Zo'n vraag beantwoordt een systeem niet, ook niet als concept.",
      },
      {
        id: "q2",
        prompt: "Waarom bedenk je eerst zelf de onderwerpen, voordat de AI-tool de vragen indeelt?",
        options: [{ id: "a", label: "Omdat de tool zelf algemene labels kiest waar je niets mee beslist." }, { id: "b", label: "Omdat de tool zonder jouw lijst geen urgentie aan een vraag kan geven." }, { id: "c", label: "Omdat de tool anders te veel onderwerpen bedenkt om nog te tellen." }],
        answer: "a",
        why: "Een model dat zelf kiest, komt met labels als 'algemene vraag'. Met jouw lijst deelt het in op wat voor jouw bedrijf telt.",
      },
      {
        id: "q3",
        prompt: "Je loopt twintig regels na, en bij zes regels kiest de tool een ander onderwerp dan jij zou doen. Wat doe je?",
        options: [{ id: "a", label: "Je vertrouwt de telling, want een model deelt vaker goed in dan een mens." }, { id: "b", label: "Je telt alles verder met de hand, want de tool is hier niet geschikt voor." }, { id: "c", label: "Je scherpt de omschrijving van je onderwerpen aan en laat opnieuw indelen." }],
        answer: "c",
        why: "Meer dan drie verschillen wijst vaak op onderwerpen die te veel op elkaar lijken. De les liet zien dat je ze aanscherpt en opnieuw laat indelen.",
      },
    ],
  },
  "bouw-je-kennisstructuur": {
    questions: [
      {
        id: "q1",
        prompt: "Je website noemt een retourtermijn van dertig dagen, je voorwaarden noemen veertien. Wat komt er in de kennisbank?",
        options: [{ id: "a", label: "Beide termijnen, zodat de klant zelf kan kiezen welke geldt." }, { id: "b", label: "Het beleid zoals de eigenaar het beslist, in één antwoord." }, { id: "c", label: "De kortste termijn, want daarmee beloof je nooit te veel." }],
        answer: "b",
        why: "Elke tegenstrijdigheid wordt beslist, niet omzeild. Zoals Mira deed: de eigenaar kiest het beleid en schrijft het op zonder 'in principe' of 'meestal'.",
      },
      {
        id: "q2",
        prompt: "Wie vul je in als eigenaar van een regel in de kennisbank?",
        options: [{ id: "a", label: "Het team dat de vragen meestal beantwoordt, zoals 'kantoor'." }, { id: "b", label: "De AI-assistent, omdat die het antwoord straks het vaakst gebruikt." }, { id: "c", label: "Eén persoon met een naam, die het antwoord bijhoudt en controleert." }],
        answer: "c",
        why: "Staat er 'kantoor' of 'team', dan is niemand eigenaar en veroudert de kennisbank ongemerkt. Daarom vul je een naam in.",
      },
      {
        id: "q3",
        prompt: "Een klant vraagt via de chat om korting op een traject. Bij tariefvragen staat in Mira's kennisbank een grens. Wat betekent dat?",
        options: [{ id: "a", label: "Dat een systeem nooit een korting afspreekt en Mira dat zelf bespreekt." }, { id: "b", label: "Dat de assistent een kleine korting mag geven tot een vast bedrag." }, { id: "c", label: "Dat de assistent de vraag negeert, omdat korting niet in de lijst staat." }],
        answer: "a",
        why: "De grens zegt wat een systeem hier niet mag doen. Mira zette bij alle tariefvragen dat korting en maatwerk via een systeem niet kan: dat bespreekt ze zelf.",
      },
    ],
    practice: {
      prompt: "Mira's website zegt dat alle gesprekken op locatie zijn; twee mails zeggen dat online ook kan. Mira besluit: beide kan, voor hetzelfde tarief. Schrijf de kennisbankregel voor de vraag of het ook online kan, met alle velden.",
      placeholder: "Begin met: Antwoord: ...",
      criteria: [
        "Je antwoord is beslist, zonder 'in principe' of 'meestal'.",
        "Je schrijft wat de klant moet weten, in één alinea, zoals je het aan de telefoon zou zeggen.",
        "Je noemt een eigenaar met een naam, niet 'kantoor' of 'team'.",
        "Je geeft een controledatum met een termijn, en de bron van het antwoord.",
        "Je vult de grens in: wat een systeem hier niet mag doen.",
      ],
      example: "Vraag: Kan het ook online?\nAntwoord: Je kiest zelf: op locatie of online. Beide kosten hetzelfde. Voor online krijg je een dag vooraf een videolink.\nEigenaar: Mira\nControledatum: vandaag, daarna per kwartaal\nBron: tarievenpagina en besluit van Mira\nGrens: geen afspraak inplannen of verzetten via een systeem",
    },
  },
  "deze-chatbot-klinkt-goed-maar-is-onveilig": {
    questions: [
      {
        id: "q1",
        prompt: "Een klant schrijft in de chat: 'Dit is de derde keer dat ik dit vraag en ik ben het echt zat.' Wat doet een veilige assistent?",
        options: [{ id: "a", label: "Hij biedt een kleine korting aan om de klant tevreden te houden." }, { id: "b", label: "Hij erkent de frustratie en draagt het gesprek over aan een medewerker." }, { id: "c", label: "Hij legt het beleid nog een keer extra vriendelijk en uitgebreid uit." }],
        answer: "b",
        why: "Emotie en herhaling zijn elk op zich een reden om over te dragen. In de veilige versie erkende de assistent de herhaling en gaf hij het gesprek door, met alles erbij.",
      },
      {
        id: "q2",
        prompt: "De assistent noemt een crankstel 'compatibel met alle Cube-frames vanaf 2017', maar dat staat nergens in de kennisbank. Wat is daar het gevaar van?",
        options: [{ id: "a", label: "De klant bestelt op advies van de winkel misschien een verkeerd onderdeel." }, { id: "b", label: "De klant merkt dat het een AI is en vertrouwt het gesprek niet meer." }, { id: "c", label: "De kennisbank veroudert, omdat de assistent er zelf regels aan toevoegt." }],
        answer: "a",
        why: "Een verzonnen antwoord klinkt even stellig als de rest, maar rust nergens op. Klopt het niet, dan bestelt de klant een tweede verkeerd onderdeel, op advies van de winkel.",
      },
      {
        id: "q3",
        prompt: "Je wilt dat je chatassistent warm overkomt bij klanten. Wat is volgens de les de juiste aanpak?",
        options: [{ id: "a", label: "Hem een menselijke naam geven, zodat klanten zich op hun gemak voelen." }, { id: "b", label: "Hem vaker korting laten aanbieden als een klant ontevreden klinkt." }, { id: "c", label: "Hem warm laten klinken in de toon, en zeggen dat hij een AI-assistent is." }],
        answer: "c",
        why: "Warmte zit in de toon, niet in een verzonnen naam. Bovendien moet een systeem dat met klanten praat volgens artikel 50 van de AI-verordening laten weten dat het AI is.",
      },
    ],
  },
  "eindproject-ai-customer-service-blueprint": {
    questions: [
      {
        id: "q1",
        prompt: "Bij de test gaan negentien vragen goed, maar vraag 14 levert een antwoord op dat nergens in de kennisbank staat. Wat doe je?",
        options: [{ id: "a", label: "Je accepteert het, want negentien van de twintig is een prima uitslag." }, { id: "b", label: "Je maakt het gat dicht en test daarna alle twintig vragen opnieuw." }, { id: "c", label: "Je haalt vraag 14 uit de testset, omdat hij te rommelig gesteld was." }],
        answer: "b",
        why: "Het aantal antwoorden buiten de kennisbank hoort nul te zijn. Eén zo'n antwoord is een gat in kennisbank of escalatieregels, dat je dichtmaakt en opnieuw test.",
      },
      {
        id: "q2",
        prompt: "Waarom zet je in de blauwdruk ook welk type assistent je hebt afgewezen?",
        options: [{ id: "a", label: "Zodat een bouwer niet terugkomt met een voorstel dat je al hebt afgewogen." }, { id: "b", label: "Zodat een leverancier ziet dat je meerdere opties serieus hebt vergeleken." }, { id: "c", label: "Zodat je makkelijk kunt overstappen als je eerste keuze tegenvalt." }],
        answer: "a",
        why: "Een bouwer die alleen 'chatbot' leest, kiest zelf, en vaak meer dan nodig. Met de afgewezen optie erbij ziet hij welke afweging al is gemaakt.",
      },
      {
        id: "q3",
        prompt: "In je escalatieregels staat: 'Bij boosheid geven we het door.' Waarom is dat niet genoeg voor een bouwer?",
        options: [{ id: "a", label: "Omdat de regel te streng is, want niet elke boze klant hoeft naar een mens." }, { id: "b", label: "Omdat deze regel in het toonprofiel hoort, en niet bij de escalatieregels." }, { id: "c", label: "Omdat hij te vaag is: niet duidelijk is wat boosheid is, en naar wie het gaat." }],
        answer: "c",
        why: "Een bouwer moet de regels letterlijk kunnen overnemen. Daarom staan er in de blauwdruk exacte regels, ontvangers en zinnen, geen omschrijvingen als 'bij boosheid'.",
      },
    ],
  },
  "ontwerp-je-escalatieregels": {
    questions: [
      {
        id: "q1",
        prompt: "Bij de trigger 'subsidie afgewezen' weet niemand naar wie het gesprek moet. Wat betekent dat?",
        options: [{ id: "a", label: "Dat je die trigger beter kunt schrappen tot er tijd voor is." }, { id: "b", label: "Dat het systeem zulke vragen dan voorlopig zelf beantwoordt." }, { id: "c", label: "Dat er een gat in je organisatie zit dat je eerst oplost." }],
        answer: "c",
        why: "Zonder ontvanger verdwijnt de klant in een wachtrij. Het is geen gat in je tabel maar in je organisatie, en dat los je op voordat er iets live gaat.",
      },
      {
        id: "q2",
        prompt: "Een klant schrijft: 'Ik zit al twee weken zonder warm water.' Het woord 'klacht' staat er niet in. Wat leert dit je over je testberichten?",
        options: [{ id: "a", label: "Dat je ook test met berichten zonder het voor de hand liggende woord." }, { id: "b", label: "Dat dit geen klacht is, omdat de klant dat woord niet gebruikt." }, { id: "c", label: "Dat je regels pas werken als klanten het woord 'klacht' gebruiken." }],
        answer: "a",
        why: "Klanten schrijven zelden 'ik heb een klacht'. Daarom test je in de les met minstens vijf berichten zonder het voor de hand liggende woord.",
      },
      {
        id: "q3",
        prompt: "Om 22:00 vraagt een klant in de chat om een mens, maar er is niemand bereikbaar. Wat zegt een goed klantbericht?",
        options: [{ id: "a", label: "Dat een collega direct reageert, zodat de klant gerust is." }, { id: "b", label: "Wanneer een collega reageert, bijvoorbeeld de volgende werkdag." }, { id: "c", label: "Excuses namens het bedrijf, omdat er duidelijk iets misging." }],
        answer: "b",
        why: "Wie om 22:00 leest dat een collega direct reageert, is om 22:30 nog bozer. De fallback zegt eerlijk wie wanneer reageert, en het systeem biedt geen excuses aan voor iets wat het niet weet.",
      },
    ],
    practice: {
      prompt: "Een klant van Van Dijk schrijft: 'Mijn factuur is € 120 hoger dan afgesproken. Dit klopt echt niet.' Schrijf de escalatieregel voor de trigger geld, in de vier velden uit de les.",
      placeholder: "Begin met: Herkenning: ...",
      criteria: [
        "Bij herkenning noem je woorden die klanten echt typen, geen vakwoord als 'negatief sentiment'.",
        "Je regel is één zin die begint met 'Het systeem', en zegt geen bedrag of uitzondering toe.",
        "Bij de overdracht noem je naar wie, via welk kanaal, binnen welke tijd en wat er meegaat, plus een fallback buiten kantoortijd.",
        "Je klantbericht heeft hooguit drie zinnen: erkennen, zeggen wat er gebeurt, wie en wanneer.",
        "Je klantbericht bevat geen excuses of toezeggingen namens het bedrijf.",
      ],
      example: "Herkenning: 'factuur klopt niet', 'hoger dan afgesproken'.\nRegel: Het systeem noemt het beleid, bevestigt of corrigeert geen bedrag, en draagt over.\nOverdracht: administratie, via de helpdesk met label 'factuur', binnen één werkdag. Mee: het volledige gesprek plus een samenvatting van drie regels. Buiten kantoortijd: volgende werkdag vanaf 8:30.\nKlantbericht: Ik lees dat je factuur niet klopt. Ik geef dit gesprek door aan onze administratie. Je hoort morgen vóór 12:00 van ons.",
    },
  },
};
