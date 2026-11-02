import { createDecipheriv } from "node:crypto";
import { classifyReferrer } from "./referrers";

/**
 * GA4 import via the official Analytics Data API (runReport). Reads only
 * sessions by sessionSource/landing page for the last 30 days and
 * classifies sources with the shared referrer list. Used by the daily cron
 * once a member has connected a property.
 */

function decrypt(blob: string) {
  const keyB64 = process.env.GA4_TOKEN_KEY;
  if (!keyB64) throw new Error("GA4_TOKEN_KEY missing");
  const [iv, tag, enc] = blob.split(".").map((p) => Buffer.from(p, "base64"));
  const d = createDecipheriv("aes-256-gcm", Buffer.from(keyB64, "base64"), iv);
  d.setAuthTag(tag);
  return Buffer.concat([d.update(enc), d.final()]).toString("utf8");
}

async function accessToken(refreshTokenEnc: string) {
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ client_id: process.env.GOOGLE_CLIENT_ID ?? "", client_secret: process.env.GOOGLE_CLIENT_SECRET ?? "", refresh_token: decrypt(refreshTokenEnc), grant_type: "refresh_token" }),
  });
  const json = (await res.json()) as { access_token?: string };
  if (!json.access_token) throw new Error("GA4 token refresh failed");
  return json.access_token;
}

export type Ga4Row = { source: string; landingPage: string; sessions: number; date: string };

/** Pulls AI-attributable sessions for a property; everything else is discarded client-side. */
export async function fetchAiSessions(propertyId: string, refreshTokenEnc: string, days = 30): Promise<Ga4Row[]> {
  const token = await accessToken(refreshTokenEnc);
  const res = await fetch(`https://analyticsdata.googleapis.com/v1beta/properties/${propertyId}:runReport`, {
    method: "POST",
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify({
      dateRanges: [{ startDate: `${days}daysAgo`, endDate: "today" }],
      dimensions: [{ name: "sessionSource" }, { name: "landingPage" }, { name: "date" }],
      metrics: [{ name: "sessions" }],
      limit: 10000,
    }),
  });
  if (!res.ok) throw new Error(`GA4 runReport ${res.status}`);
  const json = (await res.json()) as { rows?: Array<{ dimensionValues: Array<{ value: string }>; metricValues: Array<{ value: string }> }> };
  const out: Ga4Row[] = [];
  for (const r of json.rows ?? []) {
    const [source, landingPage, date] = r.dimensionValues.map((d) => d.value);
    const cls = classifyReferrer(source);
    if (cls.source === "direct" || cls.source === "other") continue;
    out.push({ source: cls.source, landingPage, sessions: Number(r.metricValues[0]?.value ?? 0), date });
  }
  return out;
}
