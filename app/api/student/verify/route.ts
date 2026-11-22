import { NextResponse } from "next/server";
import { db } from "@/lib/server/supabase";
import { STUDENT_COOKIE, hashToken, safeNext, studentCookieOptions } from "@/lib/server/student";
import { track } from "@/lib/server/posthog";

// GET ?token=…&next=/checkout… → marks the email verified and sets the student cookie.
export async function GET(req: Request) {
  const url = new URL(req.url);
  const token = url.searchParams.get("token") ?? "";
  const next = safeNext(url.searchParams.get("next"), url.origin);
  const back = (ok: boolean) => {
    const to = new URL(next, url.origin);
    to.searchParams.set("student", ok ? "verified" : "expired");
    return to;
  };

  const supa = db();
  if (!supa || !token) return NextResponse.redirect(back(false));

  // Single use: only an unused, unexpired token flips to verified (atomic), so a forwarded link can't be reused.
  const { data } = await supa
    .from("student_verifications")
    .update({ verified_at: new Date().toISOString() })
    .eq("token_hash", hashToken(token))
    .is("verified_at", null)
    .gt("expires_at", new Date().toISOString())
    .select("id, email")
    .maybeSingle();
  if (!data) return NextResponse.redirect(back(false));
  await track(data.email, "student_verified");
  const res = NextResponse.redirect(back(true));
  res.cookies.set(STUDENT_COOKIE, data.id, studentCookieOptions);
  return res;
}
