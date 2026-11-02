"use client";

import { useState } from "react";
import Link from "next/link";
import { USE_CASE_FUNC_LABEL, USE_CASE_INDUSTRY_LABEL, useCases, type UseCase } from "@/content/use-cases";
import { getCourse } from "@/content/courses";
import { cn } from "@/lib/utils";

const Dots = ({ n, tone }: { n: number; tone: "accent" | "coral" }) => (
  <span className="inline-flex gap-0.5" aria-hidden>{[1, 2, 3].map((i) => <span key={i} className={cn("size-1.5 rounded-full", i <= n ? (tone === "accent" ? "bg-accent" : "bg-coral") : "bg-bg-muted")} />)}</span>
);

export function UseCaseLibrary() {
  const [industry, setIndustry] = useState<string>("alle");
  const [team, setTeam] = useState<string>("");
  const [func, setFunc] = useState<string>("");
  const [maxRisk, setMaxRisk] = useState<number>(3);
  const [maxComplexity, setMaxComplexity] = useState<number>(3);
  const list = useCases.filter((u) => (industry === "alle" || u.industry.includes("alle") || u.industry.includes(industry as UseCase["industry"][number])) && (!team || u.team.includes(team as UseCase["team"][number])) && (!func || u.func === func) && u.risk <= maxRisk && u.complexity <= maxComplexity);
  const select = "rounded-md border border-line bg-bg px-3 py-2 text-sm";

  return (
    <div>
      <div className="flex flex-wrap gap-2 rounded-xl border border-line bg-bg-elevated p-4">
        <select value={industry} onChange={(e) => setIndustry(e.target.value)} className={select} aria-label="Sector">{Object.entries(USE_CASE_INDUSTRY_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
        <select value={team} onChange={(e) => setTeam(e.target.value)} className={select} aria-label="Teamgrootte"><option value="">Elke teamgrootte</option><option value="solo">Alleen</option><option value="klein">2–10</option><option value="mkb">11–50</option></select>
        <select value={func} onChange={(e) => setFunc(e.target.value)} className={select} aria-label="Functie"><option value="">Elke functie</option>{Object.entries(USE_CASE_FUNC_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
        <select value={maxComplexity} onChange={(e) => setMaxComplexity(Number(e.target.value))} className={select} aria-label="Complexiteit"><option value={3}>Elke complexiteit</option><option value={1}>Alleen eenvoudig</option><option value={2}>Eenvoudig en middel</option></select>
        <select value={maxRisk} onChange={(e) => setMaxRisk(Number(e.target.value))} className={select} aria-label="Risico"><option value={3}>Elk risico</option><option value={1}>Alleen laag risico</option><option value={2}>Laag en middel</option></select>
      </div>
      <p className="mt-3 text-xs text-fg-subtle" aria-live="polite">{list.length} van {useCases.length} toepassingen</p>
      <ul className="mt-4 grid gap-4 md:grid-cols-2">
        {list.map((u) => {
          const c = getCourse(u.course);
          return (
            <li key={u.id} className="flex flex-col rounded-xl border border-line bg-bg-elevated p-5">
              <div className="flex items-center justify-between gap-3 text-xs text-fg-subtle"><span>{USE_CASE_FUNC_LABEL[u.func]}</span><span className="inline-flex items-center gap-3"><span className="inline-flex items-center gap-1.5">complexiteit <Dots n={u.complexity} tone="accent" /></span><span className="inline-flex items-center gap-1.5">risico <Dots n={u.risk} tone="coral" /></span></span></div>
              <h3 className="mt-2 font-display text-lg font-bold">{u.title}</h3>
              <p className="mt-1.5 text-sm text-fg-muted">{u.what}</p>
              <p className="mt-3 text-xs"><span className="font-medium">Menselijke controle:</span> <span className="text-fg-muted">{u.oversight}</span></p>
              {c && <Link href={`/courses/${c.slug}`} className="mt-auto pt-3 text-sm text-accent-text underline underline-offset-4">Leer het in: {c.title}</Link>}
            </li>
          );
        })}
        {list.length === 0 && <li className="rounded-xl border border-dashed border-line-strong p-8 text-center text-sm text-fg-muted">Geen toepassing met deze combinatie. Verruim het risico of de complexiteit.</li>}
      </ul>
    </div>
  );
}
