"use server";

import { z } from "zod";
import { NOT_CONFIGURED_MESSAGE } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

const schema = z.object({
  name: z.string().trim().min(2, "Vul je naam in."),
  email: z.email("Dit lijkt geen geldig e-mailadres."),
  company: z.string().trim().min(2, "Vul de naam van je bedrijf in."),
  seats: z.string().trim().max(8).optional(),
  message: z.string().trim().min(10, "Vertel in een paar zinnen wat je zoekt.").max(4000),
});

export type TeamsRequestResult = { ok: boolean; message: string; errors?: Record<string, string> };

export async function submitTeamsRequest(_prev: TeamsRequestResult | null, form: FormData): Promise<TeamsRequestResult> {
  const parsed = schema.safeParse({
    name: form.get("name"),
    email: form.get("email"),
    company: form.get("company"),
    seats: form.get("seats"),
    message: form.get("message"),
  });

  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && !errors[key]) errors[key] = issue.message;
    }
    return { ok: false, message: "Er ontbreekt nog iets. Loop de gemarkeerde velden na.", errors };
  }

  const supabase = await createClient();
  if (!supabase) return { ok: false, message: NOT_CONFIGURED_MESSAGE };

  const { error } = await supabase.from("leads").insert({
    kind: "teams",
    name: parsed.data.name,
    email: parsed.data.email,
    company: parsed.data.company,
    seats: parsed.data.seats ?? "",
    message: parsed.data.message,
  });

  if (error) {
    console.error("Teams-aanvraag opslaan mislukt:", error.message);
    return { ok: false, message: "Versturen lukte niet. Probeer het opnieuw of mail hallo@humanahead.nl." };
  }

  return { ok: true, message: "Dank je wel. We reageren doorgaans binnen één werkdag." };
}
