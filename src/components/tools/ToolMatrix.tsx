"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * AI Tool Decision Matrix. Input: goal, size, technical level, privacy
 * sensitivity, budget. Output: tool *categories* with a reason and the
 * matching course — no brands ranked, no affiliate links.
 */
type Goal = "schrijven" | "vindbaarheid" | "automatiseren" | "klantcontact" | "bouwen" | "onderzoek" | "beeld";
type Size = "solo" | "klein" | "mkb";
type Tech = "laag" | "midden" | "hoog";
type Privacy = "laag" | "midden" | "hoog";
type Budget = "0" | "50" | "200" | "500";

const goals: Array<[Goal, string]> = [["schrijven", "Teksten, mails, offertes"], ["vindbaarheid", "Gevonden worden (SEO/GEO)"], ["automatiseren", "Herhalend werk laten lopen"], ["klantcontact", "Klantvragen sneller beantwoorden"], ["bouwen", "Een interne tool of app"], ["onderzoek", "Onderzoek met bronnen"], ["beeld", "Beeld of video maken"]];
const sizes: Array<[Size, string]> = [["solo", "Alleen"], ["klein", "2–10 mensen"], ["mkb", "11–50 mensen"]];
const techs: Array<[Tech, string]> = [["laag", "Ik klik, ik programmeer niet"], ["midden", "Ik durf een koppeling te maken"], ["hoog", "Ik (of iemand bij ons) kan code lezen"]];
const privacies: Array<[Privacy, string]> = [["laag", "Alleen openbare info"], ["midden", "Klantnamen en offertes"], ["hoog", "Gevoelige of bijzondere gegevens"]];
const budgets: Array<[Budget, string]> = [["0", "€ 0"], ["50", "tot € 50 p/m"], ["200", "tot € 200 p/m"], ["500", "meer"]];

type Rec = { category: string; why: string; course: string; courseTitle: string; caution?: string };

const SENSITIVE =
  "Gevoelige of bijzondere gegevens (zoals gezondheid, BSN of strafrechtelijke gegevens) horen ook in een zakelijk account niet zonder meer thuis. Bij zulke gegevens vraagt de AVG vaak eerst een DPIA: een vastgelegde risicobeoordeling. Controleer de verwerkersovereenkomst, overleg met wie bij jullie privacy regelt, en laat de gegevens eruit zolang dat niet rond is.";

function recommend(g: Goal, s: Size, t: Tech, p: Privacy, b: Budget): Rec[] {
  const out: Rec[] = [];
  const paidOk = b !== "0";
  const assistant: Rec = { category: paidOk ? "Zakelijke AI-assistent (Team/Business-abonnement)" : "Gratis AI-assistent, alleen met openbare informatie", why: paidOk ? "Verwerkersovereenkomst, training op je data uit, context één keer vastleggen in een project." : "Zonder zakelijk abonnement hoort er geen klant- of bedrijfsinformatie in.", course: "ai-assistenten", courseTitle: "Werken met ChatGPT, Claude & AI-assistenten", caution: p !== "laag" && !paidOk ? "Met klantgegevens is een gratis account geen optie: dit is een AVG-kwestie, geen handigheidskwestie." : undefined };
  if (g === "schrijven" || g === "onderzoek") out.push(assistant);
  if (g === "onderzoek") out.push({ category: "Onderzoeksassistent met bronvermelding", why: "Antwoorden met links, zodat je de bron zelf kunt lezen. Vaak al onderdeel van je assistent.", course: "ai-voor-ondernemers", courseTitle: "AI voor ondernemers" });
  if (g === "vindbaarheid") {
    out.push({ category: "Je eigen website plus een meetroutine", why: "GEO is geen tool maar een manier van schrijven en meten: antwoord bovenaan, bewijs, consistentie, maandelijks meten.", course: "seo-geo-ai-search", courseTitle: "SEO + GEO" });
    out.push({ category: "Zoekmachine-console en analytics", why: "Gratis en onmisbaar: zie wat Google en AI-bronnen al doen voordat je iets koopt.", course: "seo-geo-ai-search", courseTitle: "SEO + GEO" });
  }
  if (g === "automatiseren") {
    out.push(t === "laag" ? { category: "No-code automatiseringsplatform (visuele workflows)", why: "Trigger, logica, AI-stap, actie, uitzondering — zonder code. Begin met één proces van zes blokken.", course: "ai-automatiseren", courseTitle: "AI Automatiseren" } : { category: "Workflowplatform met eigen hosting of API-koppelingen", why: "Meer controle over data en kosten; AI via API alleen waar taal nodig is.", course: "ai-automatiseren", courseTitle: "AI Automatiseren", caution: p === "hoog" ? "Bij gevoelige gegevens: zelf hosten of een EU-verwerker met verwerkersovereenkomst." : undefined });
    out.push(assistant);
  }
  if (g === "klantcontact") {
    out.push({ category: "Je bestaande helpdesk- of mailtool met AI-conceptantwoorden", why: "Begin bij niveau 2: concept voor de medewerker, mens verstuurt. Pas later zelfservice met escalatie.", course: "ai-klantcontact", courseTitle: "AI voor klantcontact", caution: "Een chatbot zonder kennisbank verzint. Eerst dertig vragen met één antwoord per vraag." });
    if (s !== "solo") out.push({ category: "Kennisbank met zoekfunctie (RAG)", why: "De bron waaruit de assistent antwoordt. Met eigenaar per onderwerp en datum.", course: "ai-klantcontact", courseTitle: "AI voor klantcontact" });
  }
  if (g === "bouwen") {
    out.push(t === "hoog" ? { category: "AI-codeerassistent in een editor", why: "Je leest code mee; de assistent schrijft en verklaart. Snelste route als iemand het kan beoordelen.", course: "bouwen-met-ai", courseTitle: "Bouwen met AI" } : { category: "Prompt-to-app-tool (beschrijf, bekijk, pas aan)", why: "Interne tools en prototypes zonder developer. Vier controles vóór echte data.", course: "bouwen-met-ai", courseTitle: "Bouwen met AI", caution: p !== "laag" ? "Met klant- of persoonsgegevens: laat toegangsregels (RLS) controleren vóór livegang." : undefined });
  }
  if (g === "beeld") out.push({ category: "Beeldgenerator voor sfeer en illustratie", why: "Goed voor headers, moodboards en concepten; slecht voor je eigen product, logo of tekst in beeld. Controleer de licentie voor commercieel gebruik.", course: "ai-content", courseTitle: "Content maken met AI" });
  if (out.length === 0) out.push(assistant);
  if (b === "0" && out.length > 1) out.splice(1);
  // Bijzondere persoonsgegevens (audit 30-11-2026, P0): ook een zakelijk account is dan niet vanzelf in orde.
  if (p === "hoog") return out.map((r) => ({ ...r, caution: r.caution ? `${r.caution} ${SENSITIVE}` : SENSITIVE }));
  return out;
}

const chip = (active: boolean) => cn("rounded-full border px-3.5 py-2 text-sm transition-colors", active ? "border-bg-inverse bg-bg-inverse text-fg-inverse" : "border-line hover:border-line-strong");

function Group<T extends string>({ label, items, value, onChange }: { label: string; items: Array<[T, string]>; value: T | null; onChange: (v: T) => void }) {
  return (
    <fieldset>
      <legend className="text-sm font-medium">{label}</legend>
      <div className="mt-2 flex flex-wrap gap-2">{items.map(([v, l]) => <button key={v} type="button" aria-pressed={value === v} onClick={() => onChange(v)} className={chip(value === v)}>{l}</button>)}</div>
    </fieldset>
  );
}

export function ToolMatrix() {
  const [g, setG] = useState<Goal | null>(null);
  const [s, setS] = useState<Size>("klein");
  const [t, setT] = useState<Tech>("laag");
  const [p, setP] = useState<Privacy>("midden");
  const [b, setB] = useState<Budget>("50");
  const recs = g ? recommend(g, s, t, p, b) : [];

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
      <div className="surface space-y-6 p-6">
        <Group label="1. Wat wil je voor elkaar krijgen?" items={goals} value={g} onChange={setG} />
        <Group label="2. Hoe groot is je bedrijf?" items={sizes} value={s} onChange={setS} />
        <Group label="3. Hoe technisch ben je?" items={techs} value={t} onChange={setT} />
        <Group label="4. Hoe gevoelig zijn de gegevens die erin gaan?" items={privacies} value={p} onChange={setP} />
        <Group label="5. Budget per maand" items={budgets} value={b} onChange={setB} />
      </div>
      <div aria-live="polite">
        {!g ? (
          <div className="rounded-xl border border-dashed border-line-strong p-8 text-center text-sm text-fg-muted">Kies eerst wat je voor elkaar wilt krijgen. Je krijgt categorieën, geen merken — welke tool binnen een categorie wint, hangt af van je eigen test van een week.</div>
        ) : (
          <ol className="space-y-4">
            {recs.map((r, i) => (
              <li key={r.category} className={cn("rounded-xl border p-5", i === 0 ? "border-accent bg-accent-soft/30" : "border-line bg-bg-elevated")}>
                <p className="text-label text-fg-subtle font-medium">{i === 0 ? "Begin hier" : "Daarna"}</p>
                <p className="mt-1 font-display text-lg font-bold">{r.category}</p>
                <p className="mt-1.5 text-sm text-fg-muted">{r.why}</p>
                {r.caution && <p className="mt-2 rounded-md border border-error/40 bg-error-soft px-3 py-2 text-sm">{r.caution}</p>}
                <Link href={`/courses/${r.course}`} className="mt-3 inline-block text-sm text-accent-text underline underline-offset-4">Leer het in: {r.courseTitle}</Link>
              </li>
            ))}
            <li className="text-xs text-fg-subtle">Geen merken, geen affiliate-links. De keuzemethode zelf (drie taken, harde eisen, acht criteria, één week testen) staat in <Link href="/blog/ai-tools-kiezen-zonder-20-abonnementen" className="underline underline-offset-4">dit artikel</Link>.</li>
          </ol>
        )}
      </div>
    </div>
  );
}
