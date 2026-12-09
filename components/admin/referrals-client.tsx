"use client";

// Admin → Referrals. Who brought whom, what each referrer earned, what's still owed, and recording cash payouts.
// Backend: GET /admin/referrals, POST /admin/referrals/payout (admin-only).
import { useCallback, useEffect, useState } from "react";
import { useAuth } from "@clerk/nextjs";
import { api } from "@/lib/api";

type Referrer = {
  userId: string;
  code: string;
  email: string | null;
  people: number;
  sales: number;
  salesCents: number;
  rate: number;
  next: { at: number; rate: number } | null;
  earnedCents: number;
  paidCents: number;
  owedCents: number;
};
export type ReferralData = {
  totals: { codes: number; referrers: number; people: number; salesCents: number; earnedCents: number; paidCents: number; owedCents: number };
  referrers: Referrer[];
  sales: { id: string; paid_at: string; plan: string; qty: number; amount_cents: number; referral_discount_cents: number; commission_cents: number; commission_rate: number | null; referral_code: string; email: string }[];
  payouts: { id: string; amount_cents: number; method: string | null; note: string | null; paid_at: string; code: string; email: string | null }[];
};

const usd = (cents: number) => `$${(cents / 100).toLocaleString("en-US", { minimumFractionDigits: cents % 100 ? 2 : 0, maximumFractionDigits: 2 })}`;
const pct = (r: number | null) => `${Math.round((r ?? 0) * 100)}%`;
const when = (t: string) => new Date(t).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit", timeZone: "America/Los_Angeles" });

function Stat({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="rounded-2xl border border-brand-navy/10 bg-white p-5 shadow-sm">
      <p className="text-sm text-brand-navy/60">{label}</p>
      <p className="mt-1 text-3xl font-semibold tabular-nums">{value}</p>
      {sub && <p className="mt-1 text-xs text-brand-navy/50">{sub}</p>}
    </div>
  );
}

const card = "rounded-2xl border border-brand-navy/10 bg-white p-5 shadow-sm";
const h2 = "text-sm font-semibold uppercase tracking-wide text-brand-navy/55";

function PayoutForm({ r, onDone }: { r: Referrer; onDone: () => void }) {
  const { getToken } = useAuth();
  const [amount, setAmount] = useState((r.owedCents / 100).toFixed(2));
  const [method, setMethod] = useState("PayPal");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    const res = await api("/admin/referrals/payout", {
      method: "POST",
      token: await getToken(),
      body: JSON.stringify({ user_id: r.userId, amount_cents: Math.round(Number(amount) * 100), method, note: note.trim() || undefined }),
    }).catch(() => null);
    setBusy(false);
    if (!res?.ok) return setError((await res?.json().catch(() => null))?.error ?? "Couldn't record it. Try again.");
    onDone();
  };

  const input = "rounded-xl border border-brand-navy/15 bg-white px-3 py-1.5 text-sm outline-none focus:border-brand-blue";
  return (
    <form onSubmit={submit} className="mt-2 flex flex-wrap items-center gap-2 rounded-xl bg-brand-ice/60 p-3 text-sm">
      <span>Record cash sent to {r.email ?? r.code}:</span>
      <input aria-label="Amount in dollars" inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} className={`${input} w-24`} />
      <input aria-label="Method" value={method} onChange={(e) => setMethod(e.target.value)} className={`${input} w-28`} />
      <input aria-label="Note" placeholder="Note (optional)" value={note} onChange={(e) => setNote(e.target.value)} className={`${input} w-48`} />
      <button disabled={busy} className="rounded-full bg-brand-navy px-4 py-1.5 font-semibold text-white hover:bg-brand-blue disabled:opacity-50">
        {busy ? "Saving…" : "Mark as paid"}
      </button>
      {error && <span className="text-red-600">{error}</span>}
    </form>
  );
}

export default function ReferralsClient() {
  const { getToken } = useAuth();
  const [data, setData] = useState<ReferralData | null>(null);
  const [error, setError] = useState("");
  const [open, setOpen] = useState<string | null>(null);

  const load = useCallback(async () => {
    const res = await api("/admin/referrals", { token: await getToken(), cache: "no-store" }).catch(() => null);
    if (!res?.ok) return setError(res?.status === 403 ? "This account isn't an admin." : "Couldn't load referrals. Refresh to try again.");
    setData((await res.json()) as ReferralData);
  }, [getToken]);

  useEffect(() => {
    const t = setTimeout(load, 0);
    return () => clearTimeout(t);
  }, [load]);

  if (!data) return <p className="py-24 text-center text-brand-navy/60">{error || "Loading referrals…"}</p>;
  const t = data.totals;

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Referrals</h1>
          <p className="text-sm text-brand-navy/55">Launch offer: friend gets 10% off their first order; referrer earns 10% (1–50 people), 15% (51–100), 20% (100+).</p>
        </div>
      </header>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat label="Owed to referrers" value={usd(t.owedCents)} sub={`${usd(t.paidCents)} paid out so far`} />
        <Stat label="Commission earned" value={usd(t.earnedCents)} sub="all time, after refunds and chargebacks" />
        <Stat label="Sales from referrals" value={usd(t.salesCents)} sub={`${t.people} paying people brought`} />
        <Stat label="Active referrers" value={String(t.referrers)} sub={`${t.codes} codes handed out`} />
      </div>

      <section className={card}>
        <h2 className={h2}>Referrers</h2>
        {!data.referrers.length ? (
          <p className="mt-3 text-sm text-brand-navy/55">No one has brought a paying customer yet.</p>
        ) : (
          <div className="-mx-2 mt-3 overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="text-brand-navy/55">
                <tr>
                  <th className="px-2 py-1.5 font-medium">Referrer</th>
                  <th className="px-2 py-1.5 font-medium">Code</th>
                  <th className="px-2 py-1.5 text-right font-medium">People</th>
                  <th className="px-2 py-1.5 text-right font-medium">Rate</th>
                  <th className="px-2 py-1.5 text-right font-medium">Their sales</th>
                  <th className="px-2 py-1.5 text-right font-medium">Earned</th>
                  <th className="px-2 py-1.5 text-right font-medium">Paid</th>
                  <th className="px-2 py-1.5 text-right font-medium">Owed</th>
                  <th className="px-2 py-1.5" />
                </tr>
              </thead>
              <tbody>
                {data.referrers.map((r) => (
                  <tr key={r.userId} className="border-t border-brand-navy/5 align-top">
                    <td className="max-w-[240px] px-2 py-2">
                      <span className="block truncate">{r.email ?? r.userId}</span>
                      {open === r.userId && (
                        <PayoutForm
                          r={r}
                          onDone={() => {
                            setOpen(null);
                            load();
                          }}
                        />
                      )}
                    </td>
                    <td className="px-2 py-2 font-mono">{r.code}</td>
                    <td className="px-2 py-2 text-right tabular-nums">{r.people}</td>
                    <td className="px-2 py-2 text-right tabular-nums">{pct(r.rate)}</td>
                    <td className="px-2 py-2 text-right tabular-nums">{usd(r.salesCents)}</td>
                    <td className="px-2 py-2 text-right tabular-nums">{usd(r.earnedCents)}</td>
                    <td className="px-2 py-2 text-right tabular-nums">{usd(r.paidCents)}</td>
                    <td className="px-2 py-2 text-right font-semibold tabular-nums">{usd(r.owedCents)}</td>
                    <td className="px-2 py-2 text-right">
                      {r.owedCents > 0 && open !== r.userId && (
                        <button onClick={() => setOpen(r.userId)} className="rounded-full bg-brand-yellow px-3 py-1 text-xs font-semibold hover:bg-brand-amber">
                          Pay out
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <p className="mt-3 text-xs text-brand-navy/50">
          Pay by hand (PayPal, Zelle, bank transfer), then press Mark as paid. Check for self-referrals before paying: the same person behind both accounts voids the commission.
        </p>
      </section>

      <div className="grid gap-4 lg:grid-cols-[3fr_2fr]">
        <section className={card}>
          <h2 className={h2}>Latest referral sales</h2>
          {!data.sales.length ? (
            <p className="mt-3 text-sm text-brand-navy/55">None yet.</p>
          ) : (
            <div className="-mx-2 mt-3 overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead className="text-brand-navy/55">
                  <tr>
                    <th className="px-2 py-1.5 font-medium">When (PT)</th>
                    <th className="px-2 py-1.5 font-medium">Buyer</th>
                    <th className="px-2 py-1.5 font-medium">Code</th>
                    <th className="px-2 py-1.5 text-right font-medium">Paid</th>
                    <th className="px-2 py-1.5 text-right font-medium">Commission</th>
                  </tr>
                </thead>
                <tbody>
                  {data.sales.map((s) => (
                    <tr key={s.id} className="border-t border-brand-navy/5">
                      <td className="whitespace-nowrap px-2 py-1.5">{when(s.paid_at)}</td>
                      <td className="px-2 py-1.5">{s.email}</td>
                      <td className="px-2 py-1.5 font-mono">{s.referral_code}</td>
                      <td className="px-2 py-1.5 text-right tabular-nums">
                        {usd(s.amount_cents)}
                        {s.referral_discount_cents > 0 && <span className="text-brand-navy/50"> (−{usd(s.referral_discount_cents)})</span>}
                      </td>
                      <td className="px-2 py-1.5 text-right tabular-nums">
                        {usd(s.commission_cents)} <span className="text-brand-navy/50">{pct(s.commission_rate)}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
        <section className={card}>
          <h2 className={h2}>Payouts recorded</h2>
          {!data.payouts.length ? (
            <p className="mt-3 text-sm text-brand-navy/55">None yet.</p>
          ) : (
            <ul className="mt-3 divide-y divide-brand-navy/5 text-sm">
              {data.payouts.map((p) => (
                <li key={p.id} className="flex justify-between gap-3 py-1.5">
                  <span className="min-w-0 truncate">
                    {p.email ?? p.code}
                    <span className="text-brand-navy/50"> · {p.method ?? "cash"}{p.note ? ` · ${p.note}` : ""}</span>
                  </span>
                  <span className="shrink-0 tabular-nums">
                    {usd(p.amount_cents)} <span className="text-brand-navy/50">{when(p.paid_at)}</span>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
