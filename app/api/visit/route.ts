// POST /api/visit: one summary per visit from <VisitReporter/>, posted to Discord (#visits).
// Uses Vercel's geo headers; the IP itself is never stored or forwarded.
import { NextResponse, type NextRequest } from "next/server";

const BOT = /bot|crawl|spider|slurp|headless|lighthouse|preview|facebookexternalhit|vercel|curl|python|axios|node-fetch/i;
const seen = new Map<string, number>(); // per-instance flood guard: ip → last post time

function device(ua: string, width: number) {
  const os = /iPhone|iPad/.test(ua) ? "iOS" : /Android/.test(ua) ? "Android" : /CrOS/.test(ua) ? "ChromeOS" : /Mac OS X/.test(ua) ? "macOS" : /Windows/.test(ua) ? "Windows" : /Linux/.test(ua) ? "Linux" : "Other";
  const browser = /Edg\//.test(ua) ? "Edge" : /Chrome\//.test(ua) ? "Chrome" : /Firefox\//.test(ua) ? "Firefox" : /Safari\//.test(ua) ? "Safari" : "Other";
  const kind = width && width < 768 ? "📱" : "💻";
  return `${kind} ${os} · ${browser}`;
}

const flag = (cc: string) => (/^[A-Z]{2}$/.test(cc) ? String.fromCodePoint(...[...cc].map((c) => 0x1f1a5 + c.charCodeAt(0))) : "🌐");
const dur = (s: number) => (s < 60 ? `${s}s` : s < 3600 ? `${Math.floor(s / 60)}m ${s % 60}s` : `${Math.floor(s / 3600)}h ${Math.floor((s % 3600) / 60)}m`);
// Visitor-supplied text goes into Discord: keep only plain characters so nobody can inject links or markdown.
const clean = (s: unknown, max = 120) => String(s ?? "").replace(/[^\p{L}\p{N} ._,\/-]/gu, "").slice(0, max);
const PATH = /^\/[A-Za-z0-9/_-]{0,79}$/;

export async function POST(req: NextRequest) {
  const url = process.env.DISCORD_VISITS_WEBHOOK_URL ?? process.env.DISCORD_WEBHOOK_URL;
  const ua = req.headers.get("user-agent") ?? "";
  if (!url || BOT.test(ua)) return new NextResponse(null, { status: 204 });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "?";
  const now = Date.now();
  if (now - (seen.get(ip) ?? 0) < 5000) return new NextResponse(null, { status: 204 });
  seen.set(ip, now);
  if (seen.size > 5000) seen.clear();

  const raw = await req.text();
  if (raw.length > 8000) return new NextResponse(null, { status: 413 });
  let v: { pages?: unknown; newPagesFrom?: unknown; seconds?: unknown; referrer?: unknown; utm?: unknown; signedIn?: unknown; width?: unknown; lang?: unknown };
  try {
    v = JSON.parse(raw);
  } catch {
    return new NextResponse(null, { status: 400 });
  }
  const pages = (Array.isArray(v.pages) ? v.pages : []).slice(0, 40).map(String).filter((p) => PATH.test(p));
  if (!pages.length) return new NextResponse(null, { status: 204 });
  const from = Math.max(0, Math.min(Number(v.newPagesFrom) || 0, pages.length));

  const cc = req.headers.get("x-vercel-ip-country") ?? "";
  let city = "";
  try {
    city = clean(decodeURIComponent(req.headers.get("x-vercel-ip-city") ?? ""), 60);
  } catch {}
  const region = clean(req.headers.get("x-vercel-ip-country-region"), 10);
  let ref = "direct";
  try {
    if (v.referrer) ref = clean(new URL(String(v.referrer)).hostname, 80) || "direct";
  } catch {}
  if (ref.endsWith("respondingunlockedbrowser.com")) ref = "internal";

  const hot = pages.some((p) => p.startsWith("/checkout")) ? "🔥 " : "";
  const trail = pages.map((p, i) => (i >= from ? `**${p.replace(/_/g, "\\_")}**` : p.replace(/_/g, "\\_"))).join(" → ");
  const embed = {
    title: `${hot}${flag(cc)} ${from ? "Visitor is back" : "New visit"}${city ? ` · ${city}${region ? `, ${region}` : ""}` : ""}`,
    description: trail.slice(0, 2000),
    color: hot ? 0xf5c518 : 0x1f4fe0,
    fields: [
      { name: "Time on site", value: dur(Math.max(0, Math.min(Number(v.seconds) || 0, 86400))), inline: true },
      { name: "From", value: clean(v.utm) ? `${ref} (${clean(v.utm)})` : ref, inline: true },
      { name: "Device", value: device(ua, Number(v.width) || 0), inline: true },
      { name: "Signed in", value: v.signedIn ? "yes" : "no", inline: true },
      { name: "Language", value: clean(v.lang, 20) || "n/a", inline: true },
    ],
    timestamp: new Date().toISOString(),
  };

  await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username: "Visitors", embeds: [embed], allowed_mentions: { parse: [] } }),
    signal: AbortSignal.timeout(4000),
  }).catch(() => null);
  return new NextResponse(null, { status: 204 });
}
