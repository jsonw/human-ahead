import type { Metadata } from "next";
import { LegalPage } from "@/components/marketing/LegalPage";
import { company } from "@/config/company";
import { foundingOffer, getPlan } from "@/config/pricing";
import { formatEuro } from "@/lib/utils";

export const metadata: Metadata = { title: "Algemene voorwaarden", description: "De voorwaarden voor het gebruik van Human Ahead: account, lidmaatschap, betaling, content, aansprakelijkheid en opzeggen.", alternates: { canonical: "/terms" } };

export default function TermsPage() {
  const ahead = getPlan("ahead");
  return (
    <LegalPage title="Algemene voorwaarden" updated="2026-10-05" intro="Deze voorwaarden gelden voor elk gebruik van Human Ahead: het gratis account (Gratis), het betaalde Lidmaatschap, Teams en bestaande abonnementen op Lidmaatschap Pro.">
      <h2>1. Wie wij zijn</h2>
      <p>Human Ahead wordt aangeboden door {company.legalName} (handelsnaam {company.tradeName}), {company.address.street}, {company.address.postalCode} {company.address.city}, KVK {company.kvk}, btw-nummer {company.vat}. Contact: <a href={`mailto:${company.email}`}>{company.email}</a>.</p>

      <h2>2. De dienst</h2>
      <p>Human Ahead is een online leer- en groeiplatform met cursussen, oefeningen, templates, playbooks en meetinstrumenten (AI-zichtbaarheid, GEO Readiness Audit) over het toepassen van AI in kleine en middelgrote bedrijven. De inhoud is educatief: ze helpt je zelf keuzes te maken en dingen te bouwen. Wat je ermee bereikt, hangt af van je eigen inzet en situatie; zie ook de <a href="/disclaimer">disclaimer</a>.</p>

      <h2>3. Account</h2>
      <ul>
        <li>Je maakt een account aan met een geldig e-mailadres en bent verantwoordelijk voor de geheimhouding van je inloggegevens.</li>
        <li>Een persoonlijk account is niet overdraagbaar en bedoeld voor één persoon. Bij Teams zijn seats aan de organisatie gebonden en kan de beheerder ze opnieuw toewijzen.</li>
        <li>Je kunt je account altijd zelf verwijderen via Instellingen. Daarmee eindigt ook een lopend lidmaatschap (zie artikel 6).</li>
        <li>We kunnen een account blokkeren bij misbruik, zoals het delen van inloggegevens of lesmateriaal, geautomatiseerd afnemen van content, of pogingen de beveiliging te omzeilen. We informeren je daarover en je kunt reageren.</li>
      </ul>

      <h2>4. Lidmaatschap en prijzen</h2>
      <ul>
        <li>Prijzen op de site zijn in euro&apos;s. Voor leden die als consument afnemen zijn de prijzen van Lidmaatschap en (voor bestaande abonnementen) Lidmaatschap Pro <strong>inclusief btw</strong>; voor Teams zijn prijzen <strong>exclusief btw</strong>. Het exacte bedrag inclusief btw zie je altijd vóór je betaalt.</li>
        <li>Je kiest maandelijks of jaarlijks betalen. De actuele tarieven staan op de prijzenpagina; bij het schrijven van deze voorwaarden kost het Lidmaatschap {formatEuro(ahead.monthly!)} per maand of {formatEuro(ahead.yearly!)} per jaar.</li>
        <li>Prijswijzigingen gelden pas vanaf de eerstvolgende verlenging na een aankondiging per e-mail van minimaal 30 dagen. Ben je het er niet mee eens, dan kun je vóór de verlenging opzeggen.</li>
        <li>Betaling verloopt via onze betaalprovider (Mollie). Je geeft bij de eerste betaling een machtiging voor de automatische verlenging; dat staat duidelijk bij het afrekenen.</li>
      </ul>

      <h2>5. Looptijd, verlenging en opzeggen</h2>
      <p>De details — inclusief je herroepingsrecht en hoe opzeggen werkt — staan in de <a href="/abonnementsvoorwaarden">abonnements- en annuleringsvoorwaarden</a>, die onderdeel zijn van deze voorwaarden. Kort: een maandlidmaatschap loopt per maand en is maandelijks opzegbaar; een jaarlidmaatschap loopt een jaar, verlengt daarna automatisch en is na de eerste periode op elk moment opzegbaar met een opzegtermijn van maximaal één maand. Opzeggen kan altijd zelf via Lidmaatschap, zonder opgaaf van reden.</p>

      <h2>6. Founding Member</h2>
      <p>Voor bestaande Founding-leden geldt het Founding Member-tarief ({formatEuro(foundingOffer.yearly)} per jaar) voor het eerste jaar en de {foundingOffer.lockedRenewalYears} verlengingsjaren daarna, zolang het lidmaatschap ononderbroken doorloopt. Daarna geldt het dan geldende reguliere tarief. Het is een prijsafspraak voor een vaste periode, geen levenslange garantie.</p>

      <h2>7. Toegang tot content en intellectueel eigendom</h2>
      <ul>
        <li>Je hebt toegang tot cursussen, templates en tools zolang je lidmaatschap actief is. Behaalde certificaten blijven geldig en verifieerbaar; wat je zelf hebt gemaakt (je eindprojecten, notities, bedrijfscontext) is van jou en kun je exporteren.</li>
        <li>Alle lesteksten, video&apos;s, templates, diagrammen en software zijn auteursrechtelijk beschermd en eigendom van {company.tradeName} of haar licentiegevers. Je mag ze gebruiken voor je eigen bedrijf, inclusief het aanpassen van templates voor intern gebruik. Je mag ze niet doorverkopen, publiceren, delen met niet-leden of gebruiken om een concurrerende dienst te maken.</li>
        <li>Door jou ingevoerde gegevens (bedrijfscontext, metingen, notities) blijven van jou. Je geeft ons alleen het recht ze te verwerken om de dienst te leveren.</li>
      </ul>

      <h2>8. AI-output en meetinstrumenten</h2>
      <ul>
        <li>De lessen laten je werken met AI-tools van derden. Hun output kan onjuist, verouderd of ongeschikt zijn; je blijft zelf verantwoordelijk voor controle en gebruik. Aanbieders, functies en prijzen van tools veranderen; we actualiseren het materiaal, maar kunnen niet garanderen dat alles op elk moment overeenkomt met de laatste versie van een tool.</li>
        <li>AI-zichtbaarheid en de GEO Readiness Audit meten waarneembare factoren en door jou ingevoerde gegevens. Ze voorspellen geen posities, vermeldingen of verkeer en garanderen die niet. Zie de <a href="/disclaimer#ai-visibility">disclaimer over AI-zichtbaarheid</a>.</li>
      </ul>

      <h2>9. Aanvaardbaar gebruik</h2>
      <p>Niet toegestaan: de dienst gebruiken voor onrechtmatige doeleinden, de beveiliging testen of omzeilen zonder toestemming, geautomatiseerd content afnemen, de GEO-audit richten op systemen die niet van jou zijn of waarvoor je geen toestemming hebt, en het versturen van onwettige inhoud via formulieren.</p>

      <h2>10. Beschikbaarheid en wijzigingen</h2>
      <p>We streven naar een continu beschikbare dienst, maar garanderen geen ononderbroken werking; onderhoud kondigen we waar mogelijk aan. We kunnen functies toevoegen, wijzigen of vervangen. Een wezenlijke vermindering van wat je lidmaatschap biedt, kondigen we 30 dagen vooraf aan; je kunt dan opzeggen tegen het einde van de lopende periode.</p>

      <h2>11. Aansprakelijkheid</h2>
      <ul>
        <li>We zijn niet aansprakelijk voor schade die voortvloeit uit keuzes die je op basis van het lesmateriaal of de meetinstrumenten maakt, uit het gebruik van AI-tools van derden, of uit het niet beschikbaar zijn van de dienst, tenzij er sprake is van opzet of bewuste roekeloosheid van onze kant.</li>
        <li>Voor zover wij toch aansprakelijk zijn, is onze aansprakelijkheid beperkt tot het bedrag dat je in de twaalf maanden vóór de gebeurtenis voor het lidmaatschap hebt betaald.</li>
        <li>Deze beperkingen gelden niet voor zover de wet dat niet toestaat, in het bijzonder niet voor wettelijke rechten van consumenten.</li>
      </ul>

      <h2>12. Klachten</h2>
      <p>Klachten of vragen stuur je naar <a href={`mailto:${company.supportEmail}`}>{company.supportEmail}</a> of via de <a href="/contact">contactpagina</a>. We reageren binnen vijf werkdagen. Consumenten kunnen bij een onopgelost geschil ook terecht bij het Europese ODR-platform (ec.europa.eu/odr).</p>

      <h2>13. Toepasselijk recht</h2>
      <p>Op deze voorwaarden is {company.governingLaw} van toepassing. Geschillen worden voorgelegd aan de bevoegde rechter: {company.competentCourt}, tenzij de wet een andere rechter voorschrijft voor consumenten.</p>

      <h2>14. Wijziging van deze voorwaarden</h2>
      <p>We kunnen deze voorwaarden wijzigen. Wijzigingen die jouw rechten of plichten raken, kondigen we minimaal 30 dagen vooraf per e-mail aan. Blijf je de dienst daarna gebruiken, dan gelden de nieuwe voorwaarden; wil je dat niet, dan kun je opzeggen tegen het einde van de lopende periode.</p>
    </LegalPage>
  );
}
