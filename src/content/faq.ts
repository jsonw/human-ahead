import { foundingOffer, getPlan } from "@/config/pricing";
import { formatEuro } from "@/lib/utils";

/**
 * Vragen die op meer dan één pagina terugkomen (prijzen, membership, teams).
 * Eén antwoord per vraag, zodat de site zichzelf niet tegenspreekt. De
 * voorwaarden zelf staan in /terms en /abonnementsvoorwaarden; deze tekst
 * vat ze samen en mag ze nooit tegenspreken.
 */
const ahead = getPlan("ahead");
const teams = getPlan("teams");
const years = foundingOffer.lockedRenewalYears;

export const sharedFaq = {
  tryFirst: {
    q: "Kan ik eerst een les proberen?",
    a: "Ja. Van elke cursus is de eerste les gratis, bij de twee startcursussen ook de tweede. Je hebt er geen account voor nodig.",
  },
  cancel: {
    q: "Kan ik maandelijks opzeggen?",
    a: "Ja, als je per maand betaalt. Een jaarlidmaatschap loopt een jaar en verlengt daarna automatisch. Je krijgt uiterlijk 30 dagen vooraf een herinnering, en na het eerste jaar kun je op elk moment opzeggen met hooguit een maand opzegtermijn. De details staan in de abonnementsvoorwaarden.",
  },
  access: {
    q: "Blijf ik toegang houden tot de cursussen?",
    a: "Zolang je lidmaatschap loopt. Behaalde certificaten en projecten die je hebt gedownload blijven van jou.",
  },
  guarantee: {
    q: "Kan Human Ahead garanderen dat ik in ChatGPT genoemd word?",
    a: "Nee, niemand kan dat. We helpen je vindbaarheid verbeteren en meten de zichtbaarheid die waarneembaar is. Of je in AI-antwoorden komt, is niet te garanderen.",
  },
  teams: {
    q: "Hoe werkt de prijs voor teams?",
    a: `Teams kost ${formatEuro(teams.monthly!)} per maand of ${formatEuro(teams.yearly!)} per jaar voor maximaal vijf gebruikers, exclusief btw. Jaarlijks betalen scheelt twee maanden. Ieder teamlid krijgt alle Ahead-content, jij een beheeromgeving met voortgang, certificaten en gedeelde bedrijfscontext. Meer dan vijf gebruikers? Dan maken we een voorstel.`,
  },
  founding: {
    q: "Hoe lang houd ik de Founding Member-prijs?",
    a: `Je betaalt ${formatEuro(foundingOffer.yearly)} per jaar, ook bij de volgende ${years === 1 ? "verlenging" : `${years} verlengingen`}, zolang je lidmaatschap ononderbroken doorloopt. Daarna geldt het gewone tarief, nu ${formatEuro(ahead.yearly!)} per jaar. Het is geen levenslange deal, en dat zeggen we er eerlijk bij.`,
  },
} as const;
