import { NextResponse, type NextRequest } from "next/server";
import type { EmailOtpType } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";
import { safeInternalPath } from "@/lib/utils";
import { onFirstLogin } from "@/lib/auth/lifecycle";

/**
 * Completes every e-mail based auth flow: sign-up confirmation, magic link,
 * password recovery, e-mail change and OAuth (Google). Supabase sends the
 * user here with either a PKCE `code` or a `token_hash` + `type`.
 */
export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const tokenHash = searchParams.get("token_hash");
  const type = searchParams.get("type") as EmailOtpType | null;
  const next = safeInternalPath(searchParams.get("next"), "/app");
  const supabase = await createClient();
  if (!supabase) return NextResponse.redirect(`${origin}/login?error=config`);

  let ok = false;
  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    ok = !error;
  } else if (tokenHash && type) {
    const { error } = await supabase.auth.verifyOtp({ token_hash: tokenHash, type });
    ok = !error;
  }

  if (!ok) return NextResponse.redirect(`${origin}/login?error=link`);

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (user) await onFirstLogin(user);

  if (type === "recovery") return NextResponse.redirect(`${origin}/app/settings?reset=1`);
  if (type === "email_change") return NextResponse.redirect(`${origin}/app/settings?email=changed`);
  return NextResponse.redirect(`${origin}${next}`);
}
