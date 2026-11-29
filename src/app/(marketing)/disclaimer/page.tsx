import type { Metadata } from "next";
import { LegalPage } from "@/components/marketing/LegalPage";
import { company } from "@/config/company";

export const metadata: Metadata = { title: "Disclaimer", description: "Wat Human Ahead wel en niet belooft: educatieve inhoud, AI-tools van derden, en de grenzen van metingen van AI-zichtbaarheid.", alternates: { canonical: "/disclaimer" } };

export default function DisclaimerPage() {
  return (
    <LegalPage title="Disclaimer" updated="2026-10-05" intro="Human Ahead leert je AI toepassen in je bedrijf. Hieronder staat beknopt wat die inhoud wel en niet is.">
      <h2>Educatief, geen professioneel advies</h2>
      <p>Lessen, artikelen, templates en tools zijn bedoeld om je te helpen begrijpen en zelf te bouwen. Ze vervangen geen advies van een jurist, accountant, belastingadviseur, financieel adviseur of beveiligingsexpert. Waar we wetgeving bespreken (zoals de AVG of de AI-verordening), doen we dat zorgvuldig en gedateerd, maar algemeen; toets besluiten met gevolgen voor jouw bedrijf bij een professional.</p>

      <h2>AI-tools van derden</h2>
      <p>De cursussen gebruiken voorbeelden van tools zoals ChatGPT, Claude, Gemini, n8n, Make, Lovable en anderen. Deze aanbieders wijzigen functies, voorwaarden en prijzen regelmatig. We controleren materiaal periodiek (de controledatum staat bij elke les en elk artikel), maar een beschrijving kan op het moment van lezen afwijken. Lees altijd de actuele voorwaarden van een tool, zeker als je er bedrijfs- of persoonsgegevens in zet. Human Ahead is niet verbonden aan deze aanbieders en ontvangt geen vergoeding voor vermeldingen.</p>

      <h2 id="ai-visibility">AI-zichtbaarheid en de GEO Readiness Audit</h2>
      <ul>
        <li><strong>Geen garanties.</strong> Human Ahead garandeert geen posities, vermeldingen, citaties of verkeer in Google, ChatGPT, Perplexity, Copilot, Gemini of welk systeem dan ook. Niemand kent de volledige werking van deze systemen; wie dat beweert, overdrijft.</li>
        <li><strong>Wat de audit meet.</strong> De GEO Readiness Audit toetst waarneembare factoren op een openbare pagina (techniek, entiteit, antwoordbaarheid, bewijs, structuur, dekking, conversie). De score is een checklist-score, geen voorspelling van zichtbaarheid.</li>
        <li><strong>Wat de metingen meten.</strong> Vermeldingen en citaties worden door jou (of door jou vastgelegde) metingen bepaald voor een vaste set vragen; AI-antwoorden variëren per keer, dus rapporteer trends, geen losse uitkomsten. AI-verwijsverkeer is altijd een ondergrens: veel assistenten sturen geen verwijzing mee, AI Overviews zijn niet te onderscheiden van gewoon Google-verkeer, en vermeldingen zonder klik zijn onzichtbaar.</li>
        <li><strong>Demodata.</strong> In de demo en in voorbeelden op de site zijn alle cijfers fictief en als zodanig gemarkeerd.</li>
      </ul>

      <h2>Resultaat van cursussen</h2>
      <p>Een afgeronde cursus of certificaat bevestigt dat je het materiaal hebt doorlopen en de toetsen hebt gehaald. Het garandeert geen commercieel resultaat; dat hangt af van je markt, je uitvoering en je keuzes.</p>

      <h2>Voorbeeldbedrijven</h2>
      <p>Studio Noord, Van Dijk Installatie en Mira Coaching zijn fictieve voorbeeldbedrijven die door de hele site consistent worden gebruikt om principes concreet te maken. Overeenkomsten met bestaande bedrijven berusten op toeval. We publiceren geen klantverhalen zonder toestemming en zonder de cijfers erbij.</p>

      <h2>Fouten en correcties</h2>
      <p>Klopt iets niet (meer)? Gebruik de correctieknop bij artikelen en lessen of mail <a href={`mailto:${company.supportEmail}`}>{company.supportEmail}</a>. We beoordelen elke melding en vermelden bij een wijziging de nieuwe controledatum.</p>
    </LegalPage>
  );
}
