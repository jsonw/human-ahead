"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CourseVisual } from "@/components/brand/CourseVisual";
import { Button } from "@/components/ui/Button";
import { recordScan } from "@/app/app/scan/actions";
import { cn } from "@/lib/utils";

/**
 * AI Opportunity Scan: six questions about where time goes, answered in
 * five minutes. Scores the nine courses' domains and returns three
 * opportunities with a quick win each. The logic is deliberately simple
 * and transparent — it is a starting point, not a verdict.
 */
type Q = { id: string; label: string; options: Array<{ v: number; l: string }> };
const questions: Array<{ key: string; title: string; qs: Q[] }> = [
  { key: "tijd", title: "Waar gaat wekelijks tijd aan verloren?", qs: [
    { id: "mails", label: "Dezelfde klantvragen beantwoorden", options: [{ v: 0, l: "Nauwelijks" }, { v: 1, l: "Een uur per week" }, { v: 2, l: "Meerdere uren" }, { v: 3, l: "Elke dag" }] },
    { id: "teksten", label: "Teksten schrijven: offertes, mails, posts", options: [{ v: 0, l: "Nauwelijks" }, { v: 1, l: "Een uur per week" }, { v: 2, l: "Meerdere uren" }, { v: 3, l: "Elke dag" }] },
    { id: "admin", label: "Gegevens overtypen tussen systemen", options: [{ v: 0, l: "Nauwelijks" }, { v: 1, l: "Een uur per week" }, { v: 2, l: "Meerdere uren" }, { v: 3, l: "Elke dag" }] },
  ] },
  { key: "groei", title: "Waar zit de groei?", qs: [
    { id: "vindbaar", label: "Vinden nieuwe klanten je via Google of AI-assistenten?", options: [{ v: 3, l: "Geen idee" }, { v: 2, l: "Nauwelijks" }, { v: 1, l: "Soms" }, { v: 0, l: "Regelmatig, en ik meet het" }] },
    { id: "content", label: "Publiceer je regelmatig iets dat klanten helpt?", options: [{ v: 3, l: "Nooit" }, { v: 2, l: "Af en toe" }, { v: 1, l: "Maandelijks" }, { v: 0, l: "Wekelijks, met een plan" }] },
    { id: "afspraken", label: "Zijn er afspraken over welke AI-tools het team gebruikt en met welke gegevens?", options: [{ v: 3, l: "Nee" }, { v: 2, l: "Mondeling" }, { v: 1, l: "Op papier, niet bijgehouden" }, { v: 0, l: "Ja, met een eigenaar" }] },
  ] },
];

type Result = { course: string; title: string; why: string; quickWin: string; score: number };

function evaluate(a: Record<string, number>): Result[] {
  const r: Result[] = [
    { course: "ai-klantcontact", title: "Klantvragen sneller beantwoorden", why: "Dezelfde vragen kosten je elke week tijd. Conceptantwoorden uit een kennisbank halveren die tijd, terwijl een mens blijft versturen.", quickWin: "Verzamel de tien meest gestelde vragen en schrijf per vraag één goed antwoord.", score: a.mails * 1.2 },
    { course: "ai-assistenten", title: "Teksten in jouw toon, in een kwart van de tijd", why: "Offertes, mails en posts zijn patroontaken: precies waar een assistent met een stemprofiel goed in is.", quickWin: "Zet vijf eigen teksten in een project als stijlvoorbeeld en laat de volgende offerte als concept schrijven.", score: a.teksten * 1.1 },
    { course: "ai-automatiseren", title: "Overtypen laten verdwijnen", why: "Gegevens tussen systemen verplaatsen is de goedkoopste automatisering die er is: trigger, actie, uitzondering.", quickWin: "Teken één wekelijks proces uit in zes blokken; bouw het kleinste werkende stuk.", score: a.admin * 1.1 },
    { course: "seo-geo-ai-search", title: "Gevonden worden in Google én in AI-antwoorden", why: "Steeds meer klanten vragen een assistent vóór ze een site openen. Of je genoemd wordt, is meetbaar — en beïnvloedbaar.", quickWin: "Stel drie klantvragen aan een assistent met zoekfunctie en noteer wie wordt genoemd.", score: a.vindbaar * 1.2 },
    { course: "ai-content", title: "Eén kernidee per maand, zonder je stem te verliezen", why: "Regelmaat verslaat volume. Eén maandmiddag levert een kernstuk, vier posts en een nieuwsbrief op.", quickWin: "Kies één vraag die klanten deze maand drie keer stelden en dicteer vijf minuten wat je erover weet.", score: a.content },
    { course: "ai-operating-system", title: "Afspraken die AI veilig en bruikbaar maken", why: "Zonder A4-beleid gebruikt iedereen iets anders, met gegevens die er niet in horen. Eén uur met het team lost dat op.", quickWin: "Schrijf de drie categorieën gegevens op: groen, oranje, rood — met twee voorbeelden per categorie.", score: a.afspraken },
  ];
  return r.sort((x, y) => y.score - x.score).slice(0, 3);
}

export function ScanForm({ isDemo }: { isDemo: boolean }) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [step, setStep] = useState(0);
  const [results, setResults] = useState<Result[] | null>(null);
  const [pending, start] = useTransition();
  const group = questions[step];
  const complete = group.qs.every((q) => answers[q.id] !== undefined);

  if (results) {
    return (
      <div className="space-y-5" aria-live="polite">
        <ol className="space-y-4">
          {results.map((r, i) => (
            <li key={r.course} className={cn("grid gap-4 rounded-xl border p-5 sm:grid-cols-[auto_1fr]", i === 0 ? "border-accent bg-accent-soft/30" : "border-line bg-bg-elevated")}>
              <CourseVisual slug={r.course} className="size-16" />
              <div>
                <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-fg-subtle">{i === 0 ? "Grootste kans" : `Kans ${i + 1}`}</p>
                <h2 className="mt-1 font-display text-lg font-bold">{r.title}</h2>
                <p className="mt-1 text-sm text-fg-muted">{r.why}</p>
                <p className="mt-2 text-sm"><span className="font-medium">Quick win deze week:</span> {r.quickWin}</p>
                <Link href={`/app/courses/${r.course}`} className="mt-3 inline-flex items-center gap-1.5 text-sm text-accent-text underline underline-offset-4">Naar de cursus<ArrowRight className="size-3.5" aria-hidden /></Link>
              </div>
            </li>
          ))}
        </ol>
        <p className="text-xs text-fg-subtle">Een startpunt, geen oordeel. De volledige AI Opportunity Map — tien kansen, eerlijk gerangschikt — maak je in module 5 van AI voor ondernemers.{isDemo ? " In de demo wordt de scan niet opgeslagen." : ""}</p>
        <Button href="/app">Naar je dashboard</Button>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-line bg-bg-elevated p-6">
      <p className="font-mono text-xs uppercase tracking-[0.16em] text-fg-subtle">Stap {step + 1} van {questions.length}</p>
      <h2 className="mt-2 font-display text-xl font-bold">{group.title}</h2>
      <div className="mt-5 space-y-5">
        {group.qs.map((q) => (
          <fieldset key={q.id}>
            <legend className="text-sm font-medium">{q.label}</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {q.options.map((o) => (
                <button key={o.l} type="button" aria-pressed={answers[q.id] === o.v} onClick={() => setAnswers({ ...answers, [q.id]: o.v })} className={cn("rounded-full border px-3.5 py-2 text-sm transition-colors", answers[q.id] === o.v ? "border-bg-inverse bg-bg-inverse text-fg-inverse" : "border-line hover:border-line-strong")}>{o.l}</button>
              ))}
            </div>
          </fieldset>
        ))}
      </div>
      <div className="mt-6 flex items-center gap-3">
        {step > 0 && <Button variant="secondary" size="sm" onClick={() => setStep(step - 1)}>Vorige</Button>}
        {step < questions.length - 1 ? (
          <Button size="sm" disabled={!complete} onClick={() => setStep(step + 1)}>Volgende</Button>
        ) : (
          <Button size="sm" disabled={!complete || pending} onClick={() => { const res = evaluate(answers); setResults(res); start(async () => { await recordScan(res.map((r) => r.course)); }); }}>Bekijk mijn kansen</Button>
        )}
      </div>
    </div>
  );
}
