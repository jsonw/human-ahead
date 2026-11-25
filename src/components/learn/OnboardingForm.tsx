"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { completeOnboarding } from "@/app/app/actions";
import { Button } from "@/components/ui/Button";

const personas = [
  ["starter", "Starter"],
  ["zzp", "Zzp'er"],
  ["mkb", "MKB"],
  ["marketing", "Marketingprofessional"],
  ["operations", "Operations"],
  ["developer", "Developer / technisch"],
  ["other", "Anders"],
];
const interests = [
  ["marketing", "Marketing"],
  ["content", "Content"],
  ["vindbaarheid", "Vindbaarheid"],
  ["automatisering", "Automatisering"],
  ["klantcontact", "Klantcontact"],
  ["bouwen", "Bouwen"],
  ["productiviteit", "Productiviteit"],
  ["strategie", "Strategie"],
];
const experience = [
  ["new", "Nieuw"],
  ["occasional", "Ik gebruik AI af en toe"],
  ["daily", "Ik gebruik AI dagelijks"],
  ["advanced", "Gevorderd"],
];

function Submit() {
  const { pending } = useFormStatus();
  return <Button type="submit" size="lg" disabled={pending}>{pending ? "Even geduld…" : "Naar mijn startpunt"}</Button>;
}

const chip = "cursor-pointer rounded-full border border-line px-4 py-2 text-sm transition-colors has-[:checked]:border-bg-inverse has-[:checked]:bg-bg-inverse has-[:checked]:text-fg-inverse hover:border-line-strong";

export function OnboardingForm({ plan = "", then = "" }: { plan?: string; /** Een les of cursus waar de deelnemer vandaan kwam: daar gaat hij na de vragen direct heen. */ then?: string }) {
  const [state, action] = useActionState(completeOnboarding, null);
  return (
    <form action={action} className="space-y-10">
      {plan && <input type="hidden" name="plan" value={plan} />}
      {then && <input type="hidden" name="then" value={then} />}
      {state && !state.ok && <p role="alert" className="rounded-md border border-error/40 bg-error-soft px-4 py-3 text-sm">{state.message}</p>}

      <fieldset>
        <legend className="font-display text-lg font-bold">Wat beschrijft jou het beste?</legend>
        <div className="mt-4 flex flex-wrap gap-2">
          {personas.map(([v, l]) => (
            <label key={v} className={chip}><input type="radio" name="persona" value={v} required className="sr-only" />{l}</label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="font-display text-lg font-bold">Waar wil je AI vooral voor gebruiken?</legend>
        <p className="mt-1 text-sm text-fg-subtle">Meerdere antwoorden mogelijk.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {interests.map(([v, l]) => (
            <label key={v} className={chip}><input type="checkbox" name="interests" value={v} className="sr-only" />{l}</label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="font-display text-lg font-bold">Hoe ervaren ben je?</legend>
        <div className="mt-4 flex flex-wrap gap-2">
          {experience.map(([v, l]) => (
            <label key={v} className={chip}><input type="radio" name="experience" value={v} required className="sr-only" />{l}</label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="font-display text-lg font-bold">Hoeveel wil je leren?</legend>
        <p className="mt-1 text-sm text-fg-subtle">Lessen per week. Een les duurt meestal 10 tot 20 minuten.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {[1, 3, 5, 7].map((n) => (
            <label key={n} className={chip}><input type="radio" name="weeklyGoal" value={n} defaultChecked={n === 3} className="sr-only" />{n} per week</label>
          ))}
        </div>
      </fieldset>

      <Submit />
    </form>
  );
}
