"use client";

// Admin → adjust a customer's days: add free days or take days away.
// Backend: POST /admin/customers/:id/days { delta, note } (admin-only).
// Adding = a free granted order on their pass. Removing takes unused days first, then shortens a running pass
// (if it runs out, their cloud PC is cut on the fleet's next sweep).
import { useState } from "react";
import { useAuth } from "@clerk/nextjs";
import { api } from "@/lib/api";
import { when } from "./ui";

export type Balance = { daysLeft: number; running: boolean; endsAt: string | null };

export const daysText = (n: number) => `${n % 1 ? n.toFixed(1) : n} day${n === 1 ? "" : "s"}`;

export default function AdjustDays({ userId, balance, onDone, compact = false }: { userId: string; balance: Balance; onDone?: () => void; compact?: boolean }) {
  const { getToken } = useAuth();
  const [days, setDays] = useState("1");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState("");

  const send = async (delta: number) => {
    if (!Number.isInteger(delta) || delta === 0) return setError("Enter a whole number of days.");
    if (delta < 0 && !confirm(`Remove ${-delta} day${delta === -1 ? "" : "s"} from this account?${balance.running ? " If their pass runs out, their cloud PC is cut." : ""}`)) return;
    setBusy(true);
    setError("");
    setDone("");
    const res = await api(`/admin/customers/${encodeURIComponent(userId)}/days`, {
      method: "POST",
      token: await getToken(),
      body: JSON.stringify({ delta, note: note.trim() || undefined }),
    }).catch(() => null);
    setBusy(false);
    if (!res?.ok) return setError((await res?.json().catch(() => null))?.error ?? "Couldn't change the days. Try again.");
    const { changed } = (await res.json()) as { changed: number };
    setDone(changed > 0 ? `Added ${daysText(changed)}.` : `Removed ${daysText(-changed)}.`);
    setNote("");
    onDone?.();
  };

  const n = Math.abs(Math.trunc(Number(days)));
  const input = "rounded-xl border border-brand-navy/15 bg-white px-3 py-2 text-sm outline-none focus:border-brand-blue";
  const btn = "rounded-xl px-3 py-2 text-sm font-semibold disabled:opacity-50";

  return (
    <section className={compact ? "rounded-2xl border border-brand-navy/10 bg-brand-ice/40 p-4" : "rounded-2xl border border-brand-navy/10 bg-white p-5 shadow-sm"}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-navy/55">Days</h2>
        <p className="text-sm">
          <span className="text-2xl font-semibold tabular-nums">{daysText(balance.daysLeft)}</span> left
          {balance.endsAt && <span className="text-brand-navy/55"> · {balance.running ? "running, ends" : "ends"} {when(balance.endsAt)}</span>}
          {!balance.running && balance.daysLeft > 0 && <span className="text-brand-navy/55"> · clock starts at their first launch</span>}
        </p>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        {[-7, -1, 1, 7].map((d) => (
          <button
            key={d}
            type="button"
            disabled={busy || (d < 0 && balance.daysLeft <= 0)}
            onClick={() => send(d)}
            className={`${btn} ${d < 0 ? "bg-[#c2410c]/10 text-[#c2410c] hover:bg-[#c2410c]/20" : "bg-brand-yellow hover:bg-brand-amber"}`}
          >
            {d > 0 ? `+${d}` : d}
          </button>
        ))}
        <span className="mx-1 h-6 w-px bg-brand-navy/10" aria-hidden />
        <input type="number" min={1} max={365} value={days} onChange={(e) => setDays(e.target.value)} className={`${input} w-20`} aria-label="Days" />
        <button type="button" disabled={busy || !n} onClick={() => send(n)} className={`${btn} bg-brand-navy text-white hover:bg-brand-blue`}>
          Add
        </button>
        <button type="button" disabled={busy || !n || balance.daysLeft <= 0} onClick={() => send(-n)} className={`${btn} bg-[#c2410c] text-white hover:bg-[#9a3412]`}>
          Remove
        </button>
        {balance.daysLeft > 0 && (
          <button type="button" disabled={busy} onClick={() => send(-Math.ceil(balance.daysLeft))} className="text-xs font-medium text-[#c2410c] underline-offset-2 hover:underline disabled:opacity-50">
            Remove all
          </button>
        )}
      </div>
      <input
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Note (optional): influencer, support, refund, abuse…"
        maxLength={200}
        className={`${input} mt-3 w-full`}
      />
      {busy && <p className="mt-2 text-sm text-brand-navy/55">Saving…</p>}
      {error && <p role="alert" className="mt-2 text-sm text-red-600">{error}</p>}
      {done && <p className="mt-2 text-sm text-[#1a7a47]">{done}</p>}
    </section>
  );
}
