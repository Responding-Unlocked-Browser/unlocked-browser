import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { db } from "@/lib/server/supabase";

export const STUDENT_COOKIE = "svm_student";
const YEAR = 60 * 60 * 24 * 365;

// School domains vary by country: .edu, .edu.xx, .ac.xx, k12 US districts.
export const isSchoolEmail = (email: string) =>
  /^[^@\s]+@[^@\s]+\.(edu|edu\.[a-z]{2}|ac\.[a-z]{2}|k12\.[a-z]{2}\.us)$/i.test(email.trim());

export const hashToken = (token: string) => createHash("sha256").update(token).digest("hex");
export const newToken = () => randomBytes(32).toString("base64url");

/** The verified student email for this browser, or null. */
export async function verifiedStudent(): Promise<string | null> {
  const id = (await cookies()).get(STUDENT_COOKIE)?.value;
  const supa = db();
  if (!id || !supa || !/^[0-9a-f-]{36}$/i.test(id)) return null;
  const { data } = await supa.from("student_verifications").select("email, verified_at").eq("id", id).maybeSingle();
  if (!data?.verified_at) return null;
  if (Date.now() - new Date(data.verified_at).getTime() > YEAR * 1000) return null;
  return data.email as string;
}

export const studentCookieOptions = { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax" as const, path: "/", maxAge: YEAR };

/** A same-site path to send people back to, or the fallback. Blocks //host, backslashes and control chars. */
export function safeNext(next: unknown, origin: string, fallback = "/checkout"): string {
  if (typeof next !== "string" || !next.startsWith("/") || /[\\\u0000-\u001f]/.test(next)) return fallback;
  try {
    const u = new URL(next, origin);
    return u.origin === origin ? u.pathname + u.search : fallback;
  } catch {
    return fallback;
  }
}
