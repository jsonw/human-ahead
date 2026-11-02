import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { classifyReferrer } from "@/lib/visibility/referrers";
import { clientKey, rateLimit } from "@/lib/rate-limit";
import { createAdminClient } from "@/lib/supabase/admin";

/**
 * First-party AI referral collector. A member's website includes the
 * snippet from /app/visibility/setup; on each landing it posts the
 * referrer host and path. We store only: source class, referrer host,
 * landing path, timestamp. No IPs, no user agents, no cookies.
 */
const schema = z.object({ key: z.string().regex(/^hak_[a-f0-9]{24}$/), referrer: z.string().max(2000).optional().default(""), path: z.string().max(500).optional().default("/"), converted: z.boolean().optional().default(false) });

const cors = { "access-control-allow-origin": "*", "access-control-allow-methods": "POST, OPTIONS", "access-control-allow-headers": "content-type" };

export function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: cors });
}

export async function POST(request: NextRequest) {
  const limit = await rateLimit("collect", await clientKey(), 240, 60);
  if (!limit.ok) return NextResponse.json({ ok: false }, { status: 429, headers: cors });
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400, headers: cors });
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ ok: false }, { status: 400, headers: cors });
  const { source, host } = classifyReferrer(parsed.data.referrer);
  // Only AI-attributable visits are stored; everything else is dropped at the edge.
  if (source === "direct" || source === "other") return NextResponse.json({ ok: true, stored: false }, { headers: cors });
  const admin = createAdminClient();
  if (!admin) return NextResponse.json({ ok: false }, { status: 503, headers: cors });
  const { data: biz } = await admin.from("businesses").select("id").eq("site_key", parsed.data.key).maybeSingle();
  if (!biz) return NextResponse.json({ ok: false }, { status: 404, headers: cors });
  const path = parsed.data.path.split("?")[0].slice(0, 300) || "/";
  await admin.from("referral_visits").insert({ business_id: biz.id, source, referrer_host: host, landing_path: path, converted: parsed.data.converted });
  return NextResponse.json({ ok: true, stored: true }, { headers: cors });
}
