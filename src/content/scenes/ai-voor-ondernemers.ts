import { buildScene } from "./patterns";

/**
 * Scènes voor cursus 01 · AI voor ondernemers. Eén per module; de scène
 * draagt het mechanisme van de les, de tekst blijft als verdieping.
 */

export const vierLagenScene = buildScene({
  id: "ai-vier-lagen",
  title: "AI zonder jargon: vier lagen",
  outcomes: ["Wat mensen bedoelen als ze \"AI\" zeggen: vier lagen die op elkaar bouwen.", "Welke laag jij als ondernemer gebruikt.", "De weegzin: wat gebeurt er als het fout gaat, en wie controleert?"],
  objects: [
    { id: "regels", kind: "workflow", label: "Regels", sub: "als dit, dan dat" },
    { id: "ml", kind: "classifier", label: "Machine learning", sub: "patronen uit voorbeelden" },
    { id: "genai", kind: "ai-model", label: "Generatieve AI", sub: "maakt iets nieuws" },
    { id: "agent", kind: "agent", label: "Agent", sub: "handelt in systemen" },
    { id: "jij", kind: "owner", label: "Jij", sub: "controleert", at: [4.2, 8.6] },
  ],
  steps: [
    { id: "vraag", title: "\"AI\" is geen ding", badge: "probleem", body: ["Een leverancier zegt \"wij doen AI\". Je spamfilter doet dat ook, net als ChatGPT. Dat zijn niet dezelfde dingen, en ze vragen niet dezelfde controle.", "Daarom zetten we de vier lagen naast elkaar, in de volgorde waarin ze zijn ontstaan."], show: ["regels"], highlight: ["regels"] },
    { id: "regels", title: "Laag 1: regels", badge: "idee", body: ["Iemand schrijft op: als dit, dan dat. De routeplanner, de thermostaat, het spamfilter van tien jaar geleden. Nuttig, maar niet wat mensen vandaag bedoelen."], focus: ["regels"], state: { regels: "ok" } },
    { id: "ml", title: "Laag 2: machine learning", badge: "techniek", body: ["In plaats van regels te schrijven geef je het systeem duizenden voorbeelden; het vindt zelf de patronen. Je bank herkent zo een verdachte transactie. Dit draait al jaren onzichtbaar in je software."], show: ["ml"], flow: [{ from: "regels", to: "ml", tone: "data", kind: "arrow" }], state: { ml: "ok" } },
    { id: "genai", title: "Laag 3: generatieve AI", badge: "techniek", body: ["De sprong van de laatste jaren: het systeem herkent niet alleen patronen, het maakt iets nieuws. Tekst, beeld, code. Dit bedoelt vrijwel iedereen als ze nu \"AI\" zeggen, en dit is de laag die jij gebruikt."], show: ["genai"], flow: [{ from: "ml", to: "genai", tone: "data", kind: "arrow" }], state: { genai: "ok" } },
    { id: "agent", title: "Laag 4: agents", badge: "techniek", body: ["Generatieve AI die zelf stappen zet in andere systemen: mail versturen, een record wijzigen. Hoe hoger de laag, hoe belangrijker de vraag wie er controleert."], show: ["agent"], flow: [{ from: "genai", to: "agent", tone: "response", kind: "arrow" }], state: { agent: "warn" }, callout: { title: "De weegzin", body: "Plaats elk aanbod in een laag en vraag: wat gebeurt er als het fout gaat, en wie merkt dat als eerste?" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Een webshop stelt producten voor op basis van wat anderen kochten. Welke laag is dat?"],
      choice: {
        prompt: "Welke laag?",
        options: [
          { id: "ml", label: "Machine learning", correct: true, note: "Patronen uit duizenden voorbeelden, zonder dat iemand de regels schreef. Laag twee zit al in je software.", highlight: ["ml"] },
          { id: "genai", label: "Generatieve AI", correct: false, note: "Generatieve AI maakt iets nieuws (tekst, beeld). Een aanbeveling kiest uit wat er al is: laag twee.", highlight: ["genai"] },
          { id: "agent", label: "Een agent", correct: false, note: "Een agent handelt zelf in systemen. De webshop doet een voorstel; jij of de klant beslist.", highlight: ["agent"] },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Vier lagen: regels, machine learning, generatieve AI, agents. Jij gebruikt laag drie; laag twee zit al in je software. Hoe hoger de laag, hoe belangrijker wie er controleert, en dat ben jij."], show: ["jij"], flow: [["agent", "jij", "response"]], state: { jij: "ok" } },
  ],
});

export const assistentOfAgentScene = buildScene({
  id: "assistent-of-agent",
  title: "Assistent of agent: het verschil is rechten",
  outcomes: ["Wat een agent onderscheidt van een assistent: handelen in plaats van antwoorden.", "Waarom een fout van een agent al iets gedaan heeft.", "De vraag die je stelt vóór je een agent iets laat doen."],
  objects: [
    { id: "jij", kind: "owner", label: "Jij", sub: "geeft een doel" },
    { id: "assistent", kind: "assistant", label: "Assistent", sub: "antwoordt" },
    { id: "agent", kind: "agent", label: "Agent", sub: "handelt" },
    { id: "crm", kind: "crm", label: "CRM", sub: "klantgegevens" },
    { id: "mail", kind: "email", label: "E-mail", sub: "gaat de deur uit" },
    { id: "mens", kind: "approval", label: "Mens", sub: "vóór elke onomkeerbare actie" },
  ],
  perRow: 3,
  steps: [
    { id: "assistent", title: "Een assistent antwoordt", badge: "idee", body: ["Jij vraagt, de assistent geeft tekst terug. Jij beslist wat ermee gebeurt. Een fout levert een verkeerde tekst op; jij ziet het, jij corrigeert het."], show: ["jij", "assistent"], flow: [{ from: "jij", to: "assistent", kind: "exchange" }, { from: "assistent", to: "jij", tone: "response", kind: "exchange" }] },
    { id: "agent", title: "Een agent handelt", badge: "techniek", body: ["Je geeft een doel: \"zorg dat deze lead wordt opgevolgd\". De agent bepaalt zelf de stappen: opzoeken in het CRM, een mail schrijven, versturen, een taak aanmaken. Hetzelfde model, andere rechten."], show: ["agent", "crm", "mail"], flow: [["jij", "agent"], ["agent", "crm", "data"], ["crm", "agent", "data"], ["agent", "mail", "response"]], state: { mail: "ok" } },
    { id: "fout", title: "Een fout heeft al iets gedaan", badge: "probleem", body: ["Een agent die een fout maakt, heeft al gemaild, geboekt of gewijzigd. Vaak zie je het pas als de klant het ziet. Daarom zit het risico niet in slimheid, maar in rechten."], flow: [["agent", "mail", "error"]], state: { mail: "error", agent: "warn" }, callout: { title: "Stel altijd", body: "Wat gebeurt er als het fout gaat, en wie merkt dat als eerste?" } },
    {
      id: "keuze",
      title: "Workflow of agent?",
      badge: "check",
      body: ["Elke maandag een rapport uit dezelfde drie bronnen, in hetzelfde formaat. Wat kies je?"],
      choice: {
        prompt: "Wat past hier?",
        options: [
          { id: "workflow", label: "Een vaste workflow", correct: true, note: "Vaste regels, hetzelfde elke keer: een workflow is goedkoper, voorspelbaar en zonder verrassingen.", state: { assistent: "ok" } },
          { id: "agent", label: "Een agent", correct: false, note: "Een agent loont bij open, variabele taken met lage foutkosten. Hier zijn de stappen bekend; dan is vrijheid alleen risico.", state: { agent: "warn" } },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Assistent: antwoordt. Agent: handelt. Lezen vóór schrijven, en een mens vóór elke onomkeerbare actie. Vaste regels → workflow; open en variabel met lage foutkosten → eventueel een agent."], show: ["mens"], flow: [["agent", "mens", "response"], ["mens", "mail", "ok"]], state: { mail: "ok", agent: "idle", mens: "ok" } },
  ],
});

export const achtCriteriaScene = buildScene({
  id: "acht-criteria-model",
  title: "Een model kiezen: drie poortwachters, vijf kwaliteiten",
  outcomes: ["De acht criteria waarop je een model beoordeelt.", "Waarom drie ervan ja-of-nee zijn en eerst komen.", "Weeg per taak twee kwaliteitscriteria, niet acht."],
  objects: [
    { id: "taak", kind: "prompt", label: "Jouw taak", sub: "bijv. offertes schrijven" },
    { id: "privacy", kind: "vault", label: "Privacy", sub: "poortwachter" },
    { id: "integratie", kind: "api", label: "Integraties", sub: "poortwachter" },
    { id: "kosten", kind: "report", label: "Kosten", sub: "poortwachter" },
    { id: "kwaliteit", kind: "classifier", label: "Kwaliteit", sub: "redeneren · context · schrijven · onderzoek · multimodaal" },
    { id: "proef", kind: "eval", label: "Proef", sub: "op een echte taak" },
    { id: "keuze", kind: "output", label: "Keuze", sub: "met datum" },
  ],
  perRow: 4,
  steps: [
    { id: "taak", title: "Begin bij de taak, niet bij de ranglijst", badge: "probleem", body: ["Welk model is het beste? Verkeerde vraag. Het beste voor offertes schrijven is een ander dan voor marktonderzoek. Je begint dus bij de taak."], show: ["taak"], highlight: ["taak"] },
    { id: "poort", title: "Drie poortwachters komen eerst", badge: "techniek", body: ["Privacy, integraties en kosten zijn ja-of-nee. Mag je klantgegevens hier kwijt? Past het op je software? Past het in je budget? Een nee is een nee, hoe goed het model ook schrijft."], show: ["privacy", "integratie", "kosten"], flow: [{ from: "taak", to: "privacy", kind: "arrow" }, { from: "taak", to: "integratie", kind: "arrow" }, { from: "taak", to: "kosten", kind: "arrow" }], state: { privacy: "ok", integratie: "ok", kosten: "warn" } },
    { id: "kwaliteit", title: "Dan twee kwaliteitscriteria, niet acht", badge: "techniek", body: ["Redeneren, context, schrijven, onderzoek, multimodaal. Weeg per taak de twee die ertoe doen en scoor 1 tot 3. Voor offertes: schrijven en context. Voor onderzoek: onderzoek en redeneren."], show: ["kwaliteit"], flow: [{ from: "privacy", to: "kwaliteit", tone: "data", kind: "arrow" }, { from: "integratie", to: "kwaliteit", tone: "data", kind: "arrow" }], state: { kwaliteit: "busy" } },
    { id: "proef", title: "Een proef weegt zwaarder dan het raster", badge: "voorbeeld", body: ["Laat twee kandidaten dezelfde echte taak doen en vergelijk. Leg de keuze vast met datum; over een half jaar loop je het raster opnieuw, zonder opnieuw te beginnen."], show: ["proef", "keuze"], flow: [{ from: "kwaliteit", to: "proef", tone: "response", kind: "arrow" }, { from: "proef", to: "keuze", tone: "ok", kind: "arrow" }], state: { kwaliteit: "ok", proef: "ok", keuze: "ok" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Een tool schrijft prachtig, maar je mag er geen klantgegevens in zetten. Wat nu?"],
      choice: {
        prompt: "Wat doe je?",
        options: [
          { id: "nee", label: "Afvallen: privacy is een poortwachter", correct: true, note: "Bij klantgegevens is privacy een eis, geen weging. Hoe goed het ook schrijft.", state: { privacy: "error" } },
          { id: "wegen", label: "Meewegen tegen de schrijfkwaliteit", correct: false, note: "Poortwachters weeg je niet mee; ze komen eerst. Anders koop je een probleem met een mooie tekst.", state: { kwaliteit: "warn" } },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Taak → drie poortwachters (ja/nee) → twee kwaliteitscriteria (1–3) → proef op een echte taak → keuze met datum. Herbeoordeel over een half jaar."], flow: "all", state: { keuze: "ok" } },
  ],
});

export const drieFasenKlantcontactScene = buildScene({
  id: "drie-fasen-klantmoment",
  title: "AI vóór en ná het klantmoment, een mens erin",
  outcomes: ["De drie fasen van elk klantcontact: ervoor, het moment, erna.", "Waar AI tijd wint zonder dat de klant iets merkt dat hij niet wil merken.", "De regel voor marketing, sales en service in één zin."],
  objects: [
    { id: "ai-voor", kind: "assistant", label: "AI vooraf", sub: "onderzoek, concepten, varianten" },
    { id: "jij", kind: "owner", label: "Jij", sub: "leest en beslist" },
    { id: "klant", kind: "customer", label: "Klant", sub: "het moment zelf" },
    { id: "ai-na", kind: "summary", label: "AI achteraf", sub: "samenvatten, vastleggen" },
    { id: "crm", kind: "crm", label: "CRM", sub: "afspraken, status" },
  ],
  perRow: 5,
  steps: [
    { id: "fasen", title: "Elk klantcontact heeft drie fasen", badge: "idee", body: ["Wat ervóór gebeurt, het moment zelf, en wat erna gebeurt. AI hoort in de eerste en de derde fase; in het midden zit een mens."], show: ["ai-voor", "jij", "klant", "ai-na"] },
    { id: "voor", title: "Vóór: het meeste werk, het minste risico", badge: "techniek", body: ["Onderzoek naar een prospect, drie varianten van een onderwerpregel, een offerteconcept uit jouw sjabloon, een lijst waarschijnlijke bezwaren. Alles wat hier ontstaat, lees jij voordat iemand anders het ziet."], flow: [["ai-voor", "jij", "response"]], state: { "ai-voor": "ok" }, highlight: ["jij"] },
    { id: "moment", title: "Het klantmoment: de klant praat met jou", badge: "voorbeeld", body: ["Het verkoopgesprek, het antwoord op een klacht, het bezoek. Hier ontstaat of verdwijnt vertrouwen. Je gebruikt AI om beter voorbereid binnen te komen, niet om jezelf te vervangen."], flow: [{ from: "jij", to: "klant", tone: "request", kind: "exchange" }, { from: "klant", to: "jij", tone: "request", kind: "exchange" }], state: { klant: "ok" } },
    { id: "na", title: "Ná: de administratie die blijft liggen", badge: "techniek", body: ["Het gesprek samenvatten, de afspraken vastleggen, het CRM bijwerken. Precies het werk dat niemand leuk vindt en daardoor blijft liggen. AI doet het concept; jij controleert."], show: ["crm"], flow: [["jij", "ai-na", "request"], ["ai-na", "crm", "data"]], state: { crm: "ok" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Een boze klant mailt over een factuur. Wat doet AI hier?"],
      choice: {
        prompt: "Wat is de juiste rol van AI?",
        options: [
          { id: "concept", label: "Een conceptantwoord klaarzetten; een mens stuurt", correct: true, note: "AI werkt vóór het moment (concept uit de kennisbank) en erna (samenvatting). De boze klant krijgt een mens.", state: { jij: "ok" } },
          { id: "auto", label: "Automatisch beantwoorden, want het is standaard", correct: false, note: "Bij emotie of een klacht zit een mens in het klantmoment. Nooit automatisch versturen.", state: { klant: "error" } },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["AI maakt de fase ervoor en erna korter en beter; in het klantmoment zit een mens. Marketing: concepten en varianten. Sales: onderzoek, voorbereiding, offerteconcept, samenvatting. Service: classificeren, conceptantwoorden, samenvatten; nooit automatisch versturen."], flow: "all", state: { crm: "ok", klant: "ok" } },
  ],
});

export const impactInspanningScene = buildScene({
  id: "impact-inspanning-matrix",
  title: "De impact × inspanning-matrix",
  outcomes: ["De vier vakken en wat je in elk vak doet.", "Hoe je impact en inspanning eerlijk inschat, inclusief controleren en onderhouden.", "Waarom je begint in het vak dat het minst indrukwekkend klinkt."],
  objects: [
    { id: "kans", kind: "prompt", label: "Een kans", sub: "bijv. offertes voorbereiden" },
    { id: "niet", kind: "guardrail", label: "Niet-lijst", sub: "gaat vóór de matrix" },
    { id: "quick", kind: "trigger", label: "Quick win", sub: "hoge impact, lage inspanning" },
    { id: "strategisch", kind: "workflow", label: "Strategisch", sub: "plannen, één tegelijk" },
    { id: "experiment", kind: "eval", label: "Experimenteel", sub: "vrijdagmiddag" },
    { id: "vermijd", kind: "warning", label: "Vermijden", sub: "opschrijven waarom" },
  ],
  perRow: 3,
  steps: [
    { id: "assen", title: "Twee assen, vier vakken", badge: "idee", body: ["Impact: wat levert het op als het werkt? Inspanning: wat kost het om het werkend te krijgen én te houden? Samen geven ze vier vakken."], show: ["quick", "strategisch", "experiment", "vermijd"] },
    { id: "niet", title: "Eerst de niet-lijst", badge: "techniek", body: ["Vóór je iets in de matrix zet: staat het op je niet-lijst? Gevoelige gegevens, beslissingen over mensen, alles wat je niet kunt controleren. Dan is de matrix niet aan de orde."], show: ["kans", "niet"], flow: [{ from: "kans", to: "niet", kind: "arrow" }], state: { niet: "ok" } },
    { id: "impact", title: "Impact eerlijk rekenen", badge: "techniek", body: ["Impact = tijd per keer × frequentie × wie het merkt, per jaar. Tien minuten per offerte, vijf per week, een klant die sneller antwoord krijgt: dat telt op."], flow: [{ from: "niet", to: "quick", tone: "data", kind: "arrow" }], highlight: ["quick"] },
    { id: "inspanning", title: "Inspanning: het deel dat iedereen vergeet", badge: "probleem", body: ["Inspanning = leren + inrichten + controleren + onderhouden. De laatste twee worden vergeten, en juist die bepalen of iets blijft werken."], flow: [{ from: "niet", to: "strategisch", tone: "data", kind: "arrow" }], state: { strategisch: "warn" } },
    {
      id: "check",
      title: "Controleer jezelf",
      badge: "check",
      body: ["Een terugkerende taak, materiaal dat je al hebt, een controle van één minuut. Welk vak?"],
      choice: {
        prompt: "Welk vak?",
        options: [
          { id: "quick", label: "Quick win: hier begin je", correct: true, note: "Resultaat binnen een maand, en daarmee het vertrouwen en de ervaring voor de rest.", state: { quick: "ok" } },
          { id: "strategisch", label: "Strategisch: eerst goed plannen", correct: false, note: "Strategisch is hoge impact met hoge inspanning. Dit kost weinig: dus quick win, en meteen.", state: { strategisch: "warn" } },
        ],
      },
    },
    { id: "samen", title: "Samengevat", badge: "samenvatting", body: ["Niet-lijst eerst. Dan: quick wins nu, strategisch plannen (één tegelijk), experimenteel op vrijdagmiddag, vermijden met de reden erbij."], flow: [{ from: "niet", to: "quick", tone: "ok", kind: "arrow" }, { from: "niet", to: "strategisch", tone: "data", kind: "arrow" }, { from: "niet", to: "experiment", tone: "event", kind: "arrow" }, { from: "niet", to: "vermijd", tone: "error", kind: "arrow" }], state: { quick: "ok", vermijd: "error" } },
  ],
});
