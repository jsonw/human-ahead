import type { Metadata } from "next";
import { LegalPage } from "@/components/marketing/LegalPage";
import { company } from "@/config/company";
import { site } from "@/config/site";

export const metadata: Metadata = { title: "Privacyverklaring", description: "Welke persoonsgegevens Human Ahead verwerkt, waarom, hoe lang, en welke rechten je hebt.", alternates: { canonical: "/privacy" } };

/**
 * Written against the actual data flows in this codebase (see README →
 * "Legal"). Keep in sync when a table, provider or e-mail flow changes.
 * Reviewed by a Dutch legal professional before commercial launch (launch
 * checklist blocker).
 */
export default function PrivacyPage() {
  return (
    <LegalPage title="Privacyverklaring" updated="2026-10-05" intro="Human Ahead is een leerplatform. We verwerken alleen wat nodig is om je account, je voortgang en je lidmaatschap te laten werken — en we leggen hier precies uit wat dat is.">
      <h2>1. Wie verantwoordelijk is</h2>
      <p>De verwerkingsverantwoordelijke is <strong>{company.legalName}</strong>, handelend onder de naam {company.tradeName}, gevestigd aan {company.address.street}, {company.address.postalCode} {company.address.city}, ingeschreven bij de Kamer van Koophandel onder nummer {company.kvk}. Vragen over privacy: <a href={`mailto:${company.privacyEmail}`}>{company.privacyEmail}</a> ({company.legalContact}).</p>

      <h2>2. Welke gegevens we verwerken en waarom</h2>
      <table>
        <thead><tr><th>Gegevens</th><th>Waarvoor</th><th>Grondslag</th><th>Bewaartermijn</th></tr></thead>
        <tbody>
          <tr><td><strong>Account:</strong> naam, e-mailadres, bedrijfsnaam, wachtwoord (gehasht), rol, plan, accountstatus, voorkeur voor thema</td><td>Inloggen, je account beheren, de dienst leveren</td><td>Uitvoering van de overeenkomst</td><td>Zolang je account bestaat; na verwijdering direct gewist</td></tr>
          <tr><td><strong>Onboarding:</strong> rol, interesses, ervaringsniveau, weekdoel</td><td>Aanbevelingen en je startpunt bepalen</td><td>Uitvoering van de overeenkomst</td><td>Zolang je account bestaat</td></tr>
          <tr><td><strong>Leergegevens:</strong> ingeschreven cursussen, afgeronde lessen, quizpogingen en -antwoorden, XP, badges, certificaten, bookmarks, implementatietaken</td><td>Voortgang bijhouden, certificaten uitgeven, je dashboard tonen</td><td>Uitvoering van de overeenkomst</td><td>Zolang je account bestaat</td></tr>
          <tr><td><strong>Privénotities</strong> bij lessen</td><td>Alleen voor jou; nooit zichtbaar voor beheerders of anderen</td><td>Uitvoering van de overeenkomst</td><td>Zolang je account bestaat</td></tr>
          <tr><td><strong>Bedrijfscontext (optioneel):</strong> bedrijfsnaam, website, sector, doelgroep, diensten, doelen, concurrenten, merkbeschrijving</td><td>Oefeningen en AI-zichtbaarheid personaliseren</td><td>Uitvoering van de overeenkomst</td><td>Zolang je account bestaat</td></tr>
          <tr><td><strong>AI-zichtbaarheid:</strong> gemonitorde vragen, handmatige metingen, GEO-audits van door jou opgegeven URL&apos;s, en — als je de snippet installeert — AI-verwijsbezoeken op jouw website (bron, verwijzende host, landingspad, tijdstip; geen IP-adressen of bezoekersprofielen)</td><td>Je zichtbaarheid in AI-systemen meten</td><td>Uitvoering van de overeenkomst</td><td>Zolang je account bestaat; verwijsbezoeken maximaal 24 maanden</td></tr>
          <tr><td><strong>Betaalgegevens:</strong> klantnummer bij onze betaalprovider, abonnementsstatus, betaalgeschiedenis (bedrag, datum, methode). Rekening- en kaartnummers verwerkt alleen de betaalprovider.</td><td>Lidmaatschap afrekenen en verlengen, betalingsbewijzen</td><td>Uitvoering van de overeenkomst; wettelijke plicht (fiscale bewaarplicht)</td><td>7 jaar na de betaling (fiscale bewaarplicht), ook na accountverwijdering</td></tr>
          <tr><td><strong>E-mails:</strong> welke serviceberichten we je hebben gestuurd (type, tijdstip, bezorgstatus)</td><td>Bewijs van verzending en foutopsporing</td><td>Gerechtvaardigd belang (beheer van de dienst)</td><td>12 maanden</td></tr>
          <tr><td><strong>Nieuwsbriefconsent:</strong> tijdstip van aan- en afmelding</td><td>Alleen mailen wie dat wil, en dat kunnen aantonen</td><td>Toestemming (art. 6 lid 1 sub a AVG)</td><td>Zolang de toestemming geldt plus 2 jaar als bewijs</td></tr>
          <tr><td><strong>Contact- en supportberichten:</strong> naam, e-mail, bedrijf, bericht, eventueel de pagina waarover het gaat</td><td>Je vraag beantwoorden, correcties verwerken</td><td>Gerechtvaardigd belang / precontractueel</td><td>24 maanden na afhandeling</td></tr>
          <tr><td><strong>Gebruiksstatistieken:</strong> bekeken pagina&apos;s en geklikte knoppen op de publieke site, zonder IP-adres, zonder profiel; in de leeromgeving productgebeurtenissen (cursus gestart, les afgerond, audit uitgevoerd) gekoppeld aan je account</td><td>Begrijpen wat werkt en de dienst verbeteren</td><td>Publieke site: toestemming via de cookiebanner. Leeromgeving: gerechtvaardigd belang (productverbetering)</td><td>26 maanden</td></tr>
          <tr><td><strong>Beveiligingsgegevens:</strong> tijdelijke tellers per IP-adres of account voor het beperken van inlogpogingen en misbruik; beheerdersacties in een auditlog</td><td>Misbruik voorkomen, verantwoording</td><td>Gerechtvaardigd belang (beveiliging)</td><td>Tellers: maximaal 24 uur. Auditlog: 24 maanden</td></tr>
        </tbody>
      </table>

      <h2>3. Waar de gegevens staan en wie erbij kan</h2>
      <p>Je gegevens staan in een database bij <strong>Supabase</strong> (hosting in de Europese Unie) en de website draait bij <strong>Vercel</strong>. Betalingen lopen via <strong>Mollie B.V.</strong> (Amsterdam). Serviceberichten versturen we via <strong>Resend</strong>. Met elk van deze partijen hebben we een verwerkersovereenkomst of gelden hun verwerkersvoorwaarden. Voor zover een verwerker gegevens buiten de EER verwerkt, gebeurt dat op basis van de standaardcontractbepalingen van de Europese Commissie.</p>
      <p>Binnen Human Ahead kunnen beheerders je accountgegevens, plan, leeroverzicht en certificaten inzien om je te helpen. Beheerders kunnen je privénotities <strong>niet</strong> lezen; dat is technisch afgedwongen in de database. Elke beheerdersactie wordt vastgelegd.</p>

      <h2>4. AI-tools en jouw gegevens</h2>
      <p>De lessen leren je werken met AI-assistenten van derden (zoals ChatGPT, Claude of Gemini). Wat je in die tools invoert, valt onder de voorwaarden van die aanbieders — niet onder deze verklaring. Human Ahead stuurt je gegevens niet naar AI-modellen. De GEO Readiness Audit leest uitsluitend de openbare pagina waarvan jij de URL opgeeft.</p>

      <h2>5. Cookies</h2>
      <p>Welke cookies en lokale opslag we gebruiken en hoe je je keuze aanpast, staat in de <a href="/cookies">cookieverklaring</a>.</p>

      <h2>6. Geautomatiseerde besluitvorming</h2>
      <p>We nemen geen besluiten met rechtsgevolg of vergelijkbare impact op basis van geautomatiseerde verwerking. Aanbevelingen voor cursussen worden berekend uit je antwoorden en voortgang; je kunt ze altijd negeren.</p>

      <h2>7. Je rechten</h2>
      <ul>
        <li><strong>Inzage, correctie en verwijdering:</strong> je naam, bedrijf, e-mailadres en voorkeuren pas je zelf aan via Instellingen. Je account en alle leergegevens verwijder je zelf, direct en definitief, via Instellingen → Account verwijderen.</li>
        <li><strong>Overdraagbaarheid:</strong> mail ons voor een export van je gegevens in een gangbaar bestandsformaat.</li>
        <li><strong>Bezwaar en beperking:</strong> tegen verwerking op basis van gerechtvaardigd belang kun je bezwaar maken.</li>
        <li><strong>Toestemming intrekken:</strong> nieuwsbrief en statistieken zet je uit via Instellingen respectievelijk de cookie-instellingen onderaan elke pagina.</li>
        <li><strong>Klacht:</strong> je kunt een klacht indienen bij de Autoriteit Persoonsgegevens (autoriteitpersoonsgegevens.nl). We horen het liever eerst van jou via <a href={`mailto:${company.privacyEmail}`}>{company.privacyEmail}</a>.</li>
      </ul>
      <p>We reageren binnen een maand op verzoeken en kunnen om identificatie vragen om te voorkomen dat we gegevens aan de verkeerde persoon geven.</p>

      <h2>8. Beveiliging</h2>
      <p>Verbindingen zijn versleuteld (TLS). Wachtwoorden worden gehasht opgeslagen. Toegang tot persoonlijke gegevens is op databaseniveau beperkt tot de eigenaar (row level security). Inlogpogingen en abuse-gevoelige functies zijn gelimiteerd. Geheime sleutels staan nooit in de browser.</p>

      <h2>9. Minderjarigen</h2>
      <p>Human Ahead richt zich op ondernemers en bedrijven. We verwerken niet bewust gegevens van personen onder de 16 jaar.</p>

      <h2>10. Wijzigingen</h2>
      <p>Bij inhoudelijke wijzigingen passen we de versiedatum bovenaan aan en informeren we leden per e-mail als de wijziging hen raakt. Eerdere versies zijn op verzoek beschikbaar.</p>
      <p>Website: {site.url}.</p>
    </LegalPage>
  );
}
