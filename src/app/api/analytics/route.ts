import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { FORBIDDEN_PROP_KEYS, track, type EventName } from "@/lib/analytics";
import { parseConsent, CONSENT_COOKIE } from "@/lib/consent";
import { clientKey, rateLimit } from "@/lib/rate-limit";

const schema = z.object({
  name: z.enum(["page_view", "cta_click", "demo_started", "practice_choice", "practice_completed"]),
  props: z.record(z.string().max(40), z.union([z.string().max(200), z.number(), z.boolean()])).default({}),
});

/** Client events. Only accepted with analytics consent; never stores identifiers. */
export async function POST(request: NextRequest) {
  const consent = parseConsent(request.cookies.get(CONSENT_COOKIE)?.value);
  if (!consent?.analytics) return NextResponse.json({ ok: false }, { status: 204 });
  const limit = await rateLimit("analytics", await clientKey(), 120, 60);
  if (!limit.ok) return NextResponse.json({ ok: false }, { status: 429 });
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ ok: false }, { status: 400 });
  const props = Object.fromEntries(Object.entries(parsed.data.props).filter(([k]) => !FORBIDDEN_PROP_KEYS.includes(k.toLowerCase())));
  await track(parsed.data.name as EventName, props, null);
  return NextResponse.json({ ok: true });
}
