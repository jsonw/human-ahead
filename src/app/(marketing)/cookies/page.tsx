import type { Metadata } from "next";
import { LegalPage } from "@/components/marketing/LegalPage";
import { CookieSettingsButton } from "@/components/consent/CookieSettingsButton";

export const metadata: Metadata = { title: "Cookieverklaring", description: "Welke cookies en lokale opslag Human Ahead gebruikt, in welke categorie, en hoe je je keuze aanpast.", alternates: { canonical: "/cookies" } };

export default function CookiesPage() {
  return (
    <LegalPage title="Cookieverklaring" updated="2026-10-05" intro="Geen advertentiecookies, geen tracking door derden. Hieronder staat per cookie wat hij doet, hoe lang hij blijft en of we er toestemming voor vragen.">
      <h2>Overzicht</h2>
      <table>
        <thead><tr><th>Naam</th><th>Categorie</th><th>Doel</th><th>Bewaartermijn</th><th>Toestemming</th></tr></thead>
        <tbody>
          <tr><td><code>sb-*-auth-token</code></td><td>Noodzakelijk</td><td>Ingelogd blijven (Supabase Auth)</td><td>Sessie, max. 1 jaar bij verlenging</td><td>Nee (vereist voor de dienst)</td></tr>
          <tr><td><code>ha-consent</code></td><td>Noodzakelijk</td><td>Je cookiekeuze onthouden</td><td>12 maanden</td><td>Nee</td></tr>
          <tr><td><code>ha-demo</code></td><td>Noodzakelijk</td><td>De demo-sessie herkennen (alleen als je de demo start)</td><td>6 uur</td><td>Nee</td></tr>
          <tr><td><code>ha-theme</code> (localStorage)</td><td>Voorkeuren</td><td>Licht/donker thema onthouden</td><td>Tot je het wist</td><td>Ja</td></tr>
          <tr><td><code>ha-checklist-*</code>, <code>ha-demo-tour</code> (localStorage)</td><td>Voorkeuren</td><td>Aangevinkte checklist-items en de demo-rondleiding onthouden; verlaat je browser niet</td><td>Tot je het wist</td><td>Ja</td></tr>
          <tr><td>Geen cookie (first-party verzoek)</td><td>Statistieken</td><td>Bekeken pagina&apos;s en geklikte knoppen op de publieke site, zonder IP-adres of profiel, naar onze eigen server</td><td>26 maanden (geaggregeerd)</td><td>Ja</td></tr>
          <tr><td>—</td><td>Marketing</td><td>Niet in gebruik. Mocht dat veranderen, dan vragen we opnieuw om toestemming.</td><td>—</td><td>Ja</td></tr>
        </tbody>
      </table>

      <h2>Embeds</h2>
      <p>Video&apos;s in lessen worden, zodra ze zijn opgenomen, geladen via privacyvriendelijke embeds (YouTube no-cookie of Vimeo met Do-Not-Track). Zo&apos;n embed plaatst pas cookies als je de video afspeelt.</p>

      <h2>Je keuze aanpassen</h2>
      <p>Open de instellingen via de knop hieronder of via &ldquo;Cookie-instellingen&rdquo; onderaan elke pagina. Je keuze geldt voor dit apparaat en deze browser.</p>
      <p><CookieSettingsButton /></p>

      <h2>Grondslag</h2>
      <p>Noodzakelijke cookies plaatsen we op grond van artikel 11.7a lid 3 Telecommunicatiewet. Voor voorkeuren en statistieken vragen we toestemming; je kunt die altijd intrekken. We delen geen cookiegegevens met derden.</p>
    </LegalPage>
  );
}
