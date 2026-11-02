import { NextResponse, type NextRequest } from "next/server";
import { processPaymentWebhook } from "@/lib/billing/mollie";

/**
 * Mollie webhook. Mollie posts only an id; verification = fetching the
 * payment from Mollie with our API key (the body is never trusted). Always
 * responds 200 quickly so Mollie does not retry a processed event.
 */
export async function POST(request: NextRequest) {
  let id: string | null = null;
  const type = request.headers.get("content-type") ?? "";
  try {
    if (type.includes("application/json")) id = String((await request.json())?.id ?? "");
    else id = String((await request.formData()).get("id") ?? "");
  } catch {
    id = null;
  }
  if (!id || !/^(tr|sub)_[A-Za-z0-9]+$/.test(id)) return NextResponse.json({ ok: false }, { status: 400 });
  if (id.startsWith("sub_")) return NextResponse.json({ ok: true }); // subscription status updates arrive as payments
  try {
    await processPaymentWebhook(id);
  } catch (e) {
    console.error("[billing] webhook error", e instanceof Error ? e.message : e);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
