import { NextResponse, type NextRequest } from "next/server";
import { reconcileExpiredMemberships } from "@/lib/billing/mollie";
import { sendWeeklyRecaps } from "@/lib/email/recap";

/**
 * Daily maintenance (Vercel Cron, see vercel.json): expire lapsed
 * memberships; on Mondays send weekly recaps to members who asked for them.
 * Protected with CRON_SECRET (Vercel sends it as a bearer token).
 */
export async function GET(request: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) return NextResponse.json({ ok: false }, { status: 401 });
  const expired = await reconcileExpiredMemberships();
  const isMonday = new Date().getUTCDay() === 1;
  const recaps = isMonday || request.nextUrl.searchParams.get("recap") === "1" ? await sendWeeklyRecaps() : 0;
  return NextResponse.json({ ok: true, expired, recaps });
}
