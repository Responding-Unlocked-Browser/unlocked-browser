// Referral program (launch offer). The backend (lib/referrals.ts in the api repo) decides everything; this is display copy
// plus the "?ref=CODE" memory, so a code from a shared link is waiting at checkout.

export const referral = {
  friendDiscountPct: 10,
  tiers: [
    { people: "1 to 50 people", pct: 10 },
    { people: "51 to 100 people", pct: 15 },
    { people: "Over 100 people", pct: 20 },
  ],
} as const;

const KEY = "rub_ref";
const MAX_AGE = 30 * 86_400_000; // a shared link is remembered for 30 days

export function rememberReferral(code: string) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ code: code.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 16), at: Date.now() }));
  } catch {}
}

export function savedReferral(): string {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? "null") as { code: string; at: number } | null;
    return v && Date.now() - v.at < MAX_AGE ? v.code : "";
  } catch {
    return "";
  }
}
