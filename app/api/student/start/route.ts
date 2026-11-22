import { NextResponse } from "next/server";
import { db } from "@/lib/server/supabase";
import { sendStudentVerification } from "@/lib/server/email";
import { hashToken, isSchoolEmail, newToken } from "@/lib/server/student";

// POST { email, next } → emails a one-hour verification link.
export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const email = String(body.email ?? "").trim().toLowerCase();
  const next = typeof body.next === "string" && body.next.startsWith("/") && !body.next.startsWith("//") ? body.next : "/checkout";
  if (!isSchoolEmail(email)) return NextResponse.json({ error: "Use your school email, like name@school.edu." }, { status: 400 });

  const supa = db();
  if (!supa) return NextResponse.json({ error: "Student check isn't set up yet." }, { status: 503 });

  const token = newToken();
  const { error } = await supa.from("student_verifications").insert({
    email,
    token_hash: hashToken(token),
    expires_at: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
  });
  if (error) return NextResponse.json({ error: "Couldn't start the check. Try again." }, { status: 500 });

  const link = `${new URL(req.url).origin}/api/student/verify?token=${token}&next=${encodeURIComponent(next)}`;
  try {
    await sendStudentVerification(email, link);
  } catch {
    return NextResponse.json({ error: "Couldn't send the email. Try again." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
