import type { LessonQuiz } from "./types";

/** Afrondingsquizzen voor visual-first-standard.ts. Per scène-id zeven vragen; minstens vijf goed om de les af te ronden. */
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
      {
        id: "q4",
        prompt: "Je klantenbestand geeft voor Jansen meteen een telefoonnummer terug, zonder enige twijfel. Wat moet je daarbij beseffen?",
        options: [{ id: "a", label: "Het nummer klopt zeker, want een database raadt niet en geeft alleen wat erin staat." }, { id: "b", label: "Het nummer is zo goed als je bestand: is het niet bijgehouden, dan kan het oud zijn." }, { id: "c", label: "Het nummer is een voorspelling, net zoals een taalmodel een nummer voorspelt." }],
        answer: "b",
        why: "Een database geeft wat erin staat, of niets; raden doet hij niet. Maar hij geeft net zo stellig een nummer terug dat al jaren niet meer klopt, dus je houdt hem bij.",
      },
      {
        id: "q5",
        prompt: "Je zoekt op 'loodgieter Amersfoort' en ziet op een van de pagina's een uurtarief. Wie staat er voor dat tarief in?",
        options: [{ id: "a", label: "De zoekmachine, want die heeft deze pagina bovenaan gezet." }, { id: "b", label: "Niemand, want zoekresultaten zijn net als een taalmodel voorspellingen." }, { id: "c", label: "De eigenaar van die pagina; daarom kijk je van wie de pagina is." }],
        answer: "c",
        why: "Een zoekmachine beweert zelf niets, hij wijst naar bronnen van anderen. Het oordeel ligt bij jou, dus je kijkt eerst van wie een pagina is.",
      },
      {
        id: "q6",
        prompt: "De eigenaar van een sportvoedingwebshop vraagt een taalmodel of een ingrediënt in zijn product mag, en krijgt een stellig ja. Wat is zijn volgende stap?",
        options: [{ id: "a", label: "De officiële Europese lijst opzoeken en daar nalezen of het mag." }, { id: "b", label: "Dezelfde vraag nog twee keer stellen en het meerderheidsantwoord nemen." }, { id: "c", label: "Het antwoord overnemen, want bij zo'n concrete vraag weet het model het." }],
        answer: "a",
        why: "In de les wist de eigenaar het pas zeker bij de officiële Europese lijst. Gaat een feit over wat je mag verkopen, dan zoek je de officiële bron op.",
      },
      {
        id: "q7",
        prompt: "Je hebt de nieuwe openingstijden uit je eigen systeem en wilt er een vriendelijk bericht voor klanten van maken. Hoe pak je dat aan?",
        options: [{ id: "a", label: "Je laat het model de openingstijden zelf opzoeken en in een bericht zetten." }, { id: "b", label: "Je geeft het model je eigen tijden en laat het alleen de tekst schrijven." }, { id: "c", label: "Je schrijft het zelf, want een model hoort niet in de buurt van klantberichten." }],
        answer: "b",
        why: "Een feitvraag begint bij de bron, een vormvraag bij het model. Je levert het feit zelf aan en laat het model alleen de vorm maken, zoals herschrijven of inkorten.",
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
      {
        id: "q4",
        prompt: "Je webbouwer wil in het Organization-blok van Van Dijk Installatie ook een keurmerk zetten dat nergens op de site staat. Wat vind je daarvan?",
        options: [{ id: "a", label: "Prima, want hoe meer gegevens in de markup, hoe beter je gevonden wordt." }, { id: "b", label: "Niet goed: in Organization staat alleen wat zeker is en zichtbaar op de pagina." }, { id: "c", label: "Prima, zolang het keurmerk later dit jaar ook op de site verschijnt." }],
        answer: "b",
        why: "De les zegt: zet in Organization alleen wat zeker is en zichtbaar op de pagina staat. Markup beschrijft wat er echt is, niet wat je hoopt.",
      },
      {
        id: "q5",
        prompt: "Je wilt dat het kennisartikel over warmtepompen vers oogt, en laat de markup elke maand automatisch een nieuwe datum krijgen. Klopt dat?",
        options: [{ id: "a", label: "Ja, een recente datum laat zien dat je site actief wordt bijgehouden." }, { id: "b", label: "Ja, zolang de auteur in de markup een echte medewerker van je is." }, { id: "c", label: "Nee, de datum verandert alleen bij een echte wijziging van het artikel." }],
        answer: "c",
        why: "Een echte auteur en een eerlijke datum maken de markup geloofwaardig. In de les verandert de datum alleen bij een echte wijziging, en zegt de markup hetzelfde als de pagina.",
      },
      {
        id: "q6",
        prompt: "In de Article-markup van Van Dijk wijst publisher naar een ander adres dan het @id in het Organization-blok. Wat is het gevolg?",
        options: [{ id: "a", label: "De crawler ziet twee losse beschrijvingen in plaats van één bedrijf." }, { id: "b", label: "Niets, want de crawler herkent het bedrijf ook gewoon aan de naam." }, { id: "c", label: "De zoekmachine neemt de pagina helemaal niet meer op in de resultaten." }],
        answer: "a",
        why: "Doordat het @id overeenkomt, hoeft de crawler niet te raden welk bedrijf erachter zit. Eén afwijkend adres maakt van één bedrijf weer twee losse beschrijvingen.",
      },
      {
        id: "q7",
        prompt: "De pagina over oudere woningen heeft boven de titel een paadje van drie stappen, maar je webbouwer wil in de markup een korter pad. Wat doe je?",
        options: [{ id: "a", label: "Je kiest het kortere pad, want dat leest een crawler sneller." }, { id: "b", label: "Je laat de markup precies het pad volgen dat de bezoeker ziet." }, { id: "c", label: "Je laat de broodkruimels weg, want een crawler heeft er niets aan." }],
        answer: "b",
        why: "Het pad in de markup is in de les het pad dat de bezoeker ook in de broodkruimels boven de titel ziet. Markup beschrijft wat er echt is.",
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
      {
        id: "q4",
        prompt: "Op kantoor tik je elke dag gegevens over van foto's die de monteurs maken. Wat laat de les je daarover zien?",
        options: [{ id: "a", label: "Dat je eerst een apart programma nodig hebt dat foto's omzet in tekst." }, { id: "b", label: "Dat één model die foto's rechtstreeks kan lezen, zonder dat jij overtikt." }, { id: "c", label: "Dat foto's te onbetrouwbaar zijn en je de monteurs beter laat typen." }],
        answer: "b",
        why: "Multimodaal betekent dat één model tekst, beeld, audio en video leest, zonder los programma ertussen. Heb je de informatie al als foto of spraak, dan hoef je die niet eerst over te tikken.",
      },
      {
        id: "q5",
        prompt: "De assistent maakt van twee foto's en dertig seconden spraak een conceptwerkbon. Wie mag die werkbon versturen?",
        options: [{ id: "a", label: "Iemand die het typenummer tegen de installatie heeft gecheckt." }, { id: "b", label: "De assistent zelf, als de opmaak klopt met het vaste sjabloon." }, { id: "c", label: "Elke collega op kantoor, want de input kwam van de monteur zelf." }],
        answer: "a",
        why: "De vaste opmaak komt van de assistent, het juiste typenummer van de monteur. Versturen doet in de les pas iemand die het typenummer tegen de installatie heeft gecheckt.",
      },
      {
        id: "q6",
        prompt: "Monteurs maken foto's in woningen en klanten spreken berichten in die het model uitwerkt. Hoe behandel je dat materiaal?",
        options: [{ id: "a", label: "Als gewoon werkmateriaal, want het gaat over de installatie." }, { id: "b", label: "Als persoonsgegevens, zodra er mensen te zien of te horen zijn." }, { id: "c", label: "Als vrij te gebruiken, ook in je nieuwsbrief, want jij maakte het." }],
        answer: "b",
        why: "De les sluit af met zorgvuldig omgaan met beeld en geluid van mensen: foto's en opnames van mensen behandel je als persoonsgegevens.",
      },
      {
        id: "q7",
        prompt: "Je wilt gemaakte afbeeldingen gaan gebruiken in je bedrijf. Waarvoor zijn ze volgens de les vooral geschikt?",
        options: [{ id: "a", label: "Als productfoto's in je webshop, want die hoeven niet exact te zijn." }, { id: "b", label: "Als beelden van echte projecten, omdat die er dan mooier uitzien." }, { id: "c", label: "Om ideeën te verkennen; voor publicatie loop je eerst de vier vragen langs." }],
        answer: "c",
        why: "Gebruik gemaakte beelden vooral om ideeën te verkennen. Wil je er een publiceren, dan loop je in de les eerst de vier vragen langs en lees je elke letter in het beeld na.",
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
      {
        id: "q4",
        prompt: "Je begint aan je nulmeting. Wat leg je vast voordat je de eerste vraag stelt?",
        options: [{ id: "a", label: "Welke uitkomst je verwacht, zodat je die later kunt toetsen." }, { id: "b", label: "Je meetprotocol: welke assistenten, welk account, nieuw gesprek, geen locatie." }, { id: "c", label: "Alleen de tien vragen; de omstandigheden noteer je achteraf wel." }],
        answer: "b",
        why: "Het meetprotocol zet op papier wat je over een jaar precies zo herhaalt. Daarom schrijf je het op voordat je begint, en bewaar je het bij je metingen.",
      },
      {
        id: "q5",
        prompt: "Je stelt een vraag uit je prompt set, maar formuleert hem deze keer wat korter. Waarom is dat een probleem?",
        options: [{ id: "a", label: "Het is geen probleem, zolang de betekenis van de vraag gelijk blijft." }, { id: "b", label: "Het is geen probleem, want een kortere vraag geeft een eerlijker antwoord." }, { id: "c", label: "Je meet dan iets anders; je plakt elke vraag letterlijk uit je prompt set." }],
        answer: "c",
        why: "In de les plak je elke vraag letterlijk uit je prompt set, zodat elke meting onder dezelfde omstandigheden gebeurt en je over een jaar eerlijk kunt vergelijken.",
      },
      {
        id: "q6",
        prompt: "Je hebt een antwoord gelezen en de vier vakjes ingevuld. Hoe leg je het bewijs vast?",
        options: [{ id: "a", label: "Met een schermafbeelding, met de datum in de bestandsnaam." }, { id: "b", label: "Met een korte samenvatting van wat het antwoord betekent." }, { id: "c", label: "Met een link naar het gesprek, die je later weer opent." }],
        answer: "a",
        why: "Feiten in de velden, het bewijs in de bestandsnaam. De les maakt bij elke meting direct een schermafbeelding met de datum erin; wat het betekent komt pas later.",
      },
      {
        id: "q7",
        prompt: "Van Dijk wordt in vier van de zes metingen genoemd, maar in de notities staat twee keer een onjuiste zin over wat ze doen. Waar zit de snelste verbetering?",
        options: [{ id: "a", label: "In het getal: vier van de zes is al een prima score." }, { id: "b", label: "In die onjuiste zin over het bedrijf uit de notities." }, { id: "c", label: "In extra metingen, zodat het getal betrouwbaarder wordt." }],
        answer: "b",
        why: "Het getal zegt hoe vaak, de notitie zegt wat er niet klopt. Eén onjuiste zin over je bedrijf is volgens de les vaak de snelste verbetering die je kunt maken.",
      },
    ],
  },
};
