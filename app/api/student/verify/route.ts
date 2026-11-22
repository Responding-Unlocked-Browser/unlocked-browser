import { NextResponse } from "next/server";
import { db } from "@/lib/server/supabase";
import { STUDENT_COOKIE, hashToken, studentCookieOptions } from "@/lib/server/student";
import { track } from "@/lib/server/posthog";

// GET ?token=…&next=/checkout… → marks the email verified and sets the student cookie.
export async function GET(req: Request) {
  const url = new URL(req.url);
  const token = url.searchParams.get("token") ?? "";
  const nextParam = url.searchParams.get("next") ?? "/checkout";
  const next = nextParam.startsWith("/") && !nextParam.startsWith("//") ? nextParam : "/checkout";
  const back = (ok: boolean) => {
    const to = new URL(next, url.origin);
    to.searchParams.set("student", ok ? "verified" : "expired");
    return to;
  };

  const supa = db();
  if (!supa || !token) return NextResponse.redirect(back(false));

  const { data } = await supa
    .from("student_verifications")
    .select("id, email, expires_at, verified_at")
    .eq("token_hash", hashToken(token))
    .maybeSingle();
  if (!data || (!data.verified_at && new Date(data.expires_at).getTime() < Date.now())) return NextResponse.redirect(back(false));

  if (!data.verified_at) {
    await supa.from("student_verifications").update({ verified_at: new Date().toISOString() }).eq("id", data.id);
    await track(data.email, "student_verified");
  }
  const res = NextResponse.redirect(back(true));
  res.cookies.set(STUDENT_COOKIE, data.id, studentCookieOptions);
  return res;
}
