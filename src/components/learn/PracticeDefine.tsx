"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Copy, Download, RotateCcw } from "lucide-react";
import type { PracticeDefine as DefineDef } from "@/engine/types";
import { DOCK, PRIMARY, PracticeHead, SECONDARY, ToneBox, clock, flyToObject, load, save, since, type PracticeState } from "@/components/learn/practice-ui";
import { trackClient } from "@/components/consent/Analytics";
import { cn } from "@/lib/utils";

/**
 * Zelf formuleren op het podium (masterrework 28-11-2026): de leerling schrijft een eigen probleem
 * op, één veld tegelijk. Geen goed of fout; wel feedback op wat concreet en meetbaar genoeg is (de
 * regels hieronder zijn eenvoudige taalcontroles, geen beoordeling van de inhoud, en de tekst zegt
 * dat ook). De kaart staat alleen in deze browser; downloaden en kopiëren kan altijd. Er gaat niets
 * naar een server, en de analytics krijgen alleen of een veld sterk was, nooit de tekst.
 */

type Field = DefineDef["fields"][number];
type Verdict = { tone: "ok" | "warn"; text: string };

const GENERIC = /\b(alles|veel dingen|efficiënt(er)?|sneller|beter|processen|digitalisering|ai|innovatie|optimaliseren)\b/i;

export function judge(f: Field, value: string): Verdict {
  const v = value.trim();
  const words = v ? v.split(/\s+/).length : 0;
  if (f.check === "frequency") {
    return /\d|\b(elke|iedere|per|dagelijks|wekelijks|maandelijks|keer)\b/i.test(v)
      ? { tone: "ok", text: "Je weet hoe vaak het terugkomt. Daarmee kun je straks tellen." }
      : { tone: "warn", text: "Noem hoe vaak het gebeurt: per dag, per week of per maand. Een schatting mag, als je erbij zet dat het een schatting is." };
  }
  if (f.check === "measure") {
    if (!/\d/.test(v)) return { tone: "warn", text: "Maak het meetbaar: minuten per keer, het aantal fouten of klachten per week. Zonder getal zie je later niet of een oplossing helpt." };
    return /schat|ongeveer|±|~|denk/i.test(v)
      ? { tone: "ok", text: "Een getal, en je zegt dat het een schatting is. Tel een week mee: dan wordt het je nulmeting." }
      : { tone: "ok", text: "Een getal. Zet erbij hoe je het hebt gemeten, zodat je achteraf op dezelfde manier meet." };
  }
  if (f.check === "open") {
    return words >= 3
      ? { tone: "ok", text: "Dit meet je eerst, vóór je een oplossing kiest." }
      : { tone: "warn", text: "Er is bijna altijd iets dat je nog niet weet, bijvoorbeeld hoe lang het echt duurt of hoe vaak het misgaat. Schrijf het op: dat meet je eerst." };
  }
  if (words < 4) return { tone: "warn", text: "Nog kort. Wie doet wat, en met welk document of systeem? Dan herkent een collega het werk." };
  if (GENERIC.test(v) && words < 9) return { tone: "warn", text: "Dat is nog een richting, geen taak. Noem het werk zelf: wie doet wat, en waar gaat het mis?" };
  return { tone: "ok", text: "Concreet: een collega herkent om welk werk het gaat." };
}

function asMarkdown(practice: DefineDef, values: Record<string, string>) {
  return [`# ${practice.title}`, "", ...practice.fields.map((f) => `- **${f.label}:** ${values[f.id]?.trim() || "(nog niet ingevuld)"}`), "", practice.verify ? `> ${practice.verify}` : "", "", "Gemaakt in Human Ahead, les 'Van tool-first naar probleem-first'."].join("\n");
}

export function PracticeDefine({ practice, stage, onState, lessonId, stepId, next }: { practice: DefineDef; stage: React.RefObject<HTMLElement | null>; onState: (s: PracticeState) => void; lessonId: string; stepId: string; /** Volgende handeling na het resultaat (walkthrough: "Volgende stap"). */ next?: React.ReactNode }) {
  const fields = practice.fields;
  const [values, setValues] = useState<Record<string, string>>({});
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<"write" | "feedback" | "card">("write");
  const [sample, setSample] = useState(false);
  const [copied, setCopied] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const startedAt = useRef(0);

  // Terugkomen: de kaart staat er nog (alleen in deze browser).
  useEffect(() => {
    const t = window.setTimeout(() => {
      const saved = load(practice.store);
      const valid = Object.fromEntries(fields.filter((f) => typeof saved[f.id] === "string" && saved[f.id].trim()).map((f) => [f.id, saved[f.id]]));
      if (!Object.keys(valid).length) return;
      setValues(valid);
      if (fields.every((f) => valid[f.id])) setPhase("card");
      else setIndex(fields.findIndex((f) => !valid[f.id]));
    }, 0);
    startedAt.current = clock();
    return () => window.clearTimeout(t);
  }, [practice.store, fields]);

  const field = fields[Math.min(index, fields.length - 1)];
  const value = values[field.id] ?? "";
  const verdict = judge(field, value);
  const done = phase === "card";

  // Het podium: het veld van nu licht op, ingevulde velden dragen hun tekst; klaar = de kaart staat.
  useEffect(() => {
    const subs: Record<string, string> = {};
    for (const f of fields) {
      const v = values[f.id]?.trim();
      if (f.object && v && (done || fields.indexOf(f) < index || (f.id === field.id && phase === "feedback"))) subs[f.object] = v.length > 26 ? `${v.slice(0, 24)}…` : v;
    }
    if (done) subs[practice.object] = "klaar om mee te nemen";
    onState({
      target: done ? practice.object : (field.object ?? practice.object),
      subs,
      objects: [practice.object, ...fields.map((f) => f.object).filter((o): o is string => Boolean(o))],
      links: [],
      states: done ? { [practice.object]: "ok" } : {},
      key: done ? "done" : `${index}:${phase}`,
    });
  }, [values, index, phase, done, field, fields, practice.object, onState]);

  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (phase === "write") input.current?.focus({ preventScroll: true });
    else heading.current?.focus({ preventScroll: true });
  }, [index, phase]);

  const set = (v: string) => {
    const next = { ...values, [field.id]: v };
    setValues(next);
    save(practice.store, next);
  };
  const submit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!value.trim()) return;
    trackClient("practice_choice", { lesson: lessonId, step: stepId, part: field.id, option: "eigen tekst", tone: verdict.tone, ms: since(startedAt.current) });
    if (input.current && field.object) flyToObject(input.current, stage.current, field.object);
    setPhase("feedback");
  };
  const nextField = () => {
    if (index + 1 < fields.length) {
      setIndex(index + 1);
      setPhase("write");
    } else {
      setPhase("card");
      trackClient("practice_completed", { lesson: lessonId, step: stepId, all_strong: fields.every((f) => judge(f, values[f.id] ?? "").tone === "ok"), revisions: 0, ms: since(startedAt.current) });
    }
  };
  const edit = (i: number) => {
    setIndex(i);
    setPhase("write");
  };
  const restart = () => {
    setValues({});
    save(practice.store, {});
    setIndex(0);
    setPhase("write");
  };
  const download = () => {
    const blob = new Blob([asMarkdown(practice, values)], { type: "text/markdown;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "probleemkaart.md";
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(asMarkdown(practice, values));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {}
  };

  const steps = [...fields.map((f, i) => ({ done: Boolean(values[f.id]?.trim()) && (done || i < index), now: !done && i === index, name: f.label })), { done, now: done, name: "Kaart" }];

  return (
    <>
      <PracticeHead task={practice.task} steps={steps} />
      <div className={DOCK} data-practice="define" data-phase={phase}>
        <div className="rounded-[16px] bg-bg/95 p-4 shadow-float ring-1 ring-inset ring-line-strong">
          {!done && (
            <form onSubmit={submit}>
              <p className="text-[13px] font-medium text-fg-muted">
                {index + 1} van {fields.length} · {field.label}
              </p>
              <h3 ref={phase === "feedback" ? heading : undefined} tabIndex={-1} className="mt-1 text-[17px] font-semibold leading-snug text-fg outline-none">
                <label htmlFor={`define-${field.id}`}>{field.question}</label>
              </h3>
              {field.hint && <p className="mt-1 text-[14px] leading-snug text-fg-muted">{field.hint}</p>}
              <textarea
                ref={input}
                id={`define-${field.id}`}
                value={value}
                onChange={(e) => {
                  set(e.target.value);
                  if (phase === "feedback") setPhase("write");
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) submit(e);
                }}
                rows={2}
                maxLength={280}
                placeholder={field.placeholder}
                className="mt-2.5 block w-full resize-none rounded-[10px] bg-bg-elevated px-3.5 py-2.5 text-[16px] leading-snug text-fg ring-1 ring-inset ring-line-strong placeholder:text-fg-subtle focus:outline-none focus:ring-2 focus:ring-edge"
                data-define-input
              />
              {phase === "feedback" ? (
                <div className="mt-3" role="status">
                  <ToneBox tone={verdict.tone} label={verdict.tone === "ok" ? "Bruikbaar" : "Kan concreter"} text={verdict.text} />
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <button type="button" onClick={() => edit(index)} className={SECONDARY}>
                      Aanpassen
                    </button>
                    <button type="button" onClick={nextField} className={cn(PRIMARY, "ml-auto")} data-define-next>
                      {index + 1 < fields.length ? "Volgende vraag" : "Bekijk je kaart"}
                      <ArrowRight className="size-4" aria-hidden />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {index > 0 && (
                    <button type="button" onClick={() => edit(index - 1)} className="text-[14px] font-medium text-fg-muted underline underline-offset-4 hover:text-fg">
                      Vorige vraag
                    </button>
                  )}
                  <button type="submit" disabled={!value.trim()} className={cn(PRIMARY, "ml-auto disabled:cursor-not-allowed disabled:opacity-40")} data-define-submit>
                    Klaar
                  </button>
                </div>
              )}
              <p className="mt-2 text-[12.5px] leading-snug text-fg-muted">De feedback kijkt alleen of je antwoord concreet en meetbaar is, niet of het klopt. Je tekst blijft in deze browser.</p>
            </form>
          )}

          {done && (
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 ref={heading} tabIndex={-1} className="font-display text-[20px] font-semibold leading-tight text-fg outline-none">
                  {practice.title}
                </h3>
                {practice.sample && (
                  <button type="button" onClick={() => setSample((s) => !s)} aria-pressed={sample} className="text-[14px] font-medium text-fg-muted underline underline-offset-4 hover:text-fg">
                    {sample ? "Verberg het voorbeeld" : `Leg naast het voorbeeld van ${practice.sample.name.toLowerCase()}`}
                  </button>
                )}
              </div>
              <dl className="mt-3 grid gap-2" data-define-card>
                {fields.map((f, i) => {
                  const vv = judge(f, values[f.id] ?? "");
                  return (
                    <div key={f.id} className={cn("grid gap-x-3 rounded-[10px] bg-bg-elevated px-3 py-2 ring-1 ring-inset ring-line", sample ? "@lg:grid-cols-[7rem_minmax(0,1fr)_minmax(0,1fr)]" : "@lg:grid-cols-[7rem_minmax(0,1fr)_auto]")}>
                      <dt className="text-[13px] font-semibold text-fg-muted">{f.label}</dt>
                      <dd className="text-[15px] leading-snug text-fg">
                        {values[f.id]}
                        {vv.tone === "warn" && <span className="mt-0.5 block text-[13px] text-warn-text">Kan concreter: {vv.text.split(".")[0].toLowerCase()}.</span>}
                      </dd>
                      {sample && practice.sample ? (
                        <dd className="text-[14px] leading-snug text-fg-muted">
                          <span className="sr-only">Voorbeeld: </span>
                          {practice.sample.values[f.id]}
                        </dd>
                      ) : (
                        <dd>
                          <button type="button" onClick={() => edit(i)} className="text-[13px] font-medium text-fg-muted underline underline-offset-4 hover:text-fg" aria-label={`${f.label} aanpassen`}>
                            Aanpassen
                          </button>
                        </dd>
                      )}
                    </div>
                  );
                })}
              </dl>
              {practice.verify && <p className="mt-3 text-[14.5px] leading-snug text-fg">{practice.verify}</p>}
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <button type="button" onClick={download} className={SECONDARY} data-define-download>
                  <Download className="size-4" aria-hidden />
                  Download als bestand
                </button>
                <button type="button" onClick={copy} className={SECONDARY}>
                  <Copy className="size-4" aria-hidden />
                  {copied ? "Gekopieerd" : "Kopieer"}
                </button>
                <button type="button" onClick={restart} className="ml-auto inline-flex min-h-11 items-center gap-1.5 px-2 text-[14px] font-medium text-fg-muted hover:text-fg">
                  <RotateCcw className="size-3.5" aria-hidden />
                  Opnieuw beginnen
                </button>
              </div>
              <p className="mt-1 text-[12.5px] text-fg-muted" role="status">
                Bewaard in deze browser. {copied ? "De kaart staat op je klembord." : ""}
              </p>
              {next && <div className="mt-3 flex justify-end">{next}</div>}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
