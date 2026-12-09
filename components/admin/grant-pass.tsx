"use client";

// Admin → Grant a pass. Free days for an existing account (influencers, support, goodwill).
// Backend: POST /admin/grant (admin-only).
import { useState } from "react";
import { useAuth } from "@clerk/nextjs";
import { api } from "@/lib/api";

type Result = { ok: true; outcome: "days_added" | "key_created"; keyId: string | null };

const OUTCOME_TEXT = {
  days_added: "Days added to their existing pass.",
  key_created: "A new pass was created for them.",
};

/** `email` set: grant to that account (customer page), no email field. `onDone` runs after a successful grant. */
export default function GrantPass({ email: fixedEmail, onDone }: { email?: string; onDone?: () => void } = {}) {
  const { getToken } = useAuth();
  const [typed, setEmail] = useState("");
  const email = fixedEmail ?? typed;
  const [days, setDays] = useState("7");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    setResult(null);
    const res = await api("/admin/grant", {
      method: "POST",
      token: await getToken(),
      body: JSON.stringify({ email: email.trim().toLowerCase(), days: Number(days), note: note.trim() || undefined }),
    }).catch(() => null);
    setBusy(false);
    if (!res?.ok) {
      setError((await res?.json().catch(() => null))?.error ?? "Grant failed. Try again.");
      return;
    }
    setResult((await res.json()) as Result);
    setEmail("");
    setNote("");
    onDone?.();
  };

  const input = "w-full rounded-xl border border-brand-navy/15 bg-white px-3 py-2 text-sm outline-none focus:border-brand-blue";

  return (
    <section className="rounded-2xl border border-brand-navy/10 bg-white p-5 shadow-sm">
      <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-navy/55">{fixedEmail ? "Grant free days" : "Grant a pass"}</h2>
      <p className="mt-1 text-xs text-brand-navy/55">
        Give free days to an existing account, no payment needed. The days are added to their current pass, or a new pass is created if they have none.
      </p>
      <form onSubmit={submit} className="mt-3 grid gap-3 sm:grid-cols-[1fr_auto]">
        <div className={fixedEmail ? "grid gap-3" : "grid gap-3 sm:grid-cols-[2fr_1fr]"}>
          {!fixedEmail && <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="their@email.com (must have an account)"
            className={input}
            autoComplete="off"
          />}
          <div className="flex items-center gap-2">
            <input
              type="number"
              required
              min={1}
              max={90}
              value={days}
              onChange={(e) => setDays(e.target.value)}
              className={`${input} w-24`}
              aria-label="Days"
            />
            <span className="text-sm text-brand-navy/70">days</span>
          </div>
        </div>
        <button
          type="submit"
          disabled={busy}
          className="rounded-xl bg-brand-navy px-4 py-2 text-sm font-semibold text-white hover:bg-brand-blue disabled:opacity-50"
        >
          {busy ? "Granting…" : "Grant"}
        </button>
        <input
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Note (optional) — why: influencer, support, goodwill…"
          maxLength={200}
          className={`${input} sm:col-span-2`}
        />
      </form>
      {error && <p role="alert" className="mt-3 text-sm text-red-600">{error}</p>}
      {result && (
        <p className="mt-3 rounded-2xl bg-brand-ice px-4 py-3 text-sm">
          Granted. {OUTCOME_TEXT[result.outcome]}
        </p>
      )}
    </section>
  );
}
