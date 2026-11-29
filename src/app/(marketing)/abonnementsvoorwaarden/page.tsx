import type { Metadata } from "next";
import { LegalPage } from "@/components/marketing/LegalPage";
import { company } from "@/config/company";

export const metadata: Metadata = { title: "Abonnements- en annuleringsvoorwaarden", description: "Looptijd, verlenging, opzeggen en herroepingsrecht van een Human Ahead-lidmaatschap, in gewone taal.", alternates: { canonical: "/abonnementsvoorwaarden" } };

export default function SubscriptionTermsPage() {
  return (
    <LegalPage title="Abonnement en opzeggen" updated="2026-10-05" intro="Hoe een lidmaatschap loopt, verlengt en stopt — en wat je herroepingsrecht is. Dit document hoort bij de algemene voorwaarden.">
      <h2>1. Soorten lidmaatschap</h2>
      <table>
        <thead><tr><th>Plan</th><th>Looptijd</th><th>Verlenging</th><th>Opzeggen</th></tr></thead>
        <tbody>
          <tr><td>Gratis</td><td>Onbepaald, gratis</td><td>—</td><td>Account verwijderen via Instellingen</td></tr>
          <tr><td>Lidmaatschap en bestaand Lidmaatschap Pro, maandelijks</td><td>1 maand</td><td>Automatisch per maand</td><td>Elk moment, tegen het einde van de lopende maand</td></tr>
          <tr><td>Lidmaatschap en bestaand Lidmaatschap Pro, jaarlijks</td><td>12 maanden</td><td>Automatisch; na het eerste jaar loopt het lidmaatschap voor onbepaalde tijd door</td><td>Vóór het einde van het eerste jaar: tegen het einde van dat jaar. Daarna: elk moment, met een opzegtermijn van maximaal één maand</td></tr>
          <tr><td>Teams</td><td>Volgens offerte (12 maanden tenzij anders afgesproken)</td><td>Volgens offerte</td><td>Volgens offerte, minimaal de wettelijke regels voor zakelijke klanten</td></tr>
        </tbody>
      </table>
      <p>Bij een jaarlidmaatschap sturen we je uiterlijk 30 dagen vóór de verlenging een herinnering met het bedrag en de datum. Je bent dus nooit verrast door een afschrijving.</p>

      <h2>2. Betaling</h2>
      <p>Je betaalt vooraf per periode via onze betaalprovider (Mollie): iDEAL, creditcard of automatische incasso. Bij de eerste betaling geef je een machtiging voor de automatische verlenging; dat staat op het betaalscherm. Lukt een verlenging niet (bijvoorbeeld door een verlopen kaart), dan mailen we je, proberen we het opnieuw en houd je toegang tot het einde van de al betaalde periode. Daarna gaat je account door op het plan Gratis totdat de betaling is hersteld.</p>

      <h2>3. Opzeggen</h2>
      <ul>
        <li>Opzeggen doe je zelf via <strong>Lidmaatschap</strong> in de leeromgeving, met één bevestiging. Geen telefoontje, geen verplichte reden, geen wachttijd.</li>
        <li>Na opzegging houd je toegang tot het einde van de betaalde periode. Niets wordt verwijderd: je voortgang, certificaten en projecten blijven staan en je account gaat door op het plan Gratis.</li>
        <li>Lukt opzeggen via de site niet, dan mail je <a href={`mailto:${company.supportEmail}`}>{company.supportEmail}</a>; de opzegging geldt dan vanaf de datum van je mail.</li>
      </ul>

      <h2>4. Herroepingsrecht (bedenktijd)</h2>
      <p>Sluit je als consument een lidmaatschap af, dan heb je wettelijk 14 dagen bedenktijd vanaf de dag van de overeenkomst. Omdat Human Ahead een digitale dienst is die direct na betaling beschikbaar is, vragen we je bij het afrekenen om <strong>uitdrukkelijk in te stemmen met directe levering</strong> en te bevestigen dat je daarmee afziet van je herroepingsrecht. Zonder die instemming starten we het lidmaatschap pas na de bedenktijd.</p>
      <p>Heb je ingestemd met directe levering en wil je toch binnen 14 dagen stoppen? Mail ons dan; we zeggen het lidmaatschap op tegen het einde van de lopende periode en kijken coulant naar terugbetaling als je de content niet of nauwelijks hebt gebruikt. Dat is een service, geen wettelijke verplichting.</p>
      <p>Zakelijke afnemers (Teams en leden die als bedrijf afnemen) hebben geen wettelijk herroepingsrecht.</p>

      <h2>5. Plan wijzigen</h2>
      <p>Upgraden naar Lidmaatschap Pro kan altijd; het nieuwe plan gaat direct in en de nieuwe periode start bij die betaling. Downgraden naar Lidmaatschap of Gratis gaat in aan het einde van de lopende periode. Wisselen van maandelijks naar jaarlijks (of andersom) kan bij elke verlenging.</p>

      <h2>6. Teruggave</h2>
      <p>Buiten de situaties hierboven geven we geen geld terug voor al betaalde periodes. Beëindigen wij de dienst of een plan, dan betalen we het resterende deel van een vooruitbetaalde periode terug.</p>

      <h2>7. Prijswijzigingen</h2>
      <p>Een nieuwe prijs geldt pas bij de eerstvolgende verlenging na een aankondiging per e-mail van minimaal 30 dagen. Je kunt tot die verlenging opzeggen tegen de oude voorwaarden.</p>
    </LegalPage>
  );
}
