"use client";

// Admin → Customers → one account: what they paid vs what they cost us, their pass, orders, PC sessions,
// referrals and a single activity timeline. Backend: GET /admin/customers/:id. Add or remove days right here.
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useAuth } from "@clerk/nextjs";
import { api } from "@/lib/api";
import AdjustDays, { type Balance } from "./adjust-days";
import { hrs, marginTone } from "./customers-table";
import { Card, Empty, Pill, STATUS_TONE, Stat, usd2, when } from "./ui";

type Detail = {
  profile: { id: string; name: string | null; email: string | null; createdAt: number; lastSignInAt: number | null; lastActiveAt: number | null; signInWith: string[] };
  money: { paidCents: number; feesCents: number; serverCents: number; commissionCents: number; costCents: number; marginCents: number; hours: number };
  pc: { status: string; lastSeenAt: string | null; since: string } | null;
  passes: { id: string; days: number; days_used: number; status: string; created_at: string; activated_at: string | null; expires_at: string | null; state: string }[];
  balance: Balance;
  orders: { id: string; created_at: string; paid_at: string | null; status: string; label: string; amount_cents: number; referral_code: string | null; referral_discount_cents: number; commission_cents: number; fulfillment_note: string | null }[];
  sessions: { id: number; host_id: string | null; started_at: string; ended_at: string | null; end_status: string | null }[];
  referral: {
    code: string | null;
    stats: { people: number; sales: number; salesCents: number; rate: number; earnedCents: number; paidCents: number; owedCents: number } | null;
    referredBy: { code: string; email: string | null; id: string } | null;
  };
  activity: { at: string; kind: string; text: string }[];
};

const PASS: Record<string, string> = { paired: "In use", delivered: "Ready, not used yet", locked: "Locked", preparing: "Old USB Key", shipped: "Old USB Key" };
const KIND_DOT: Record<string, string> = { order: "bg-[#2FBF71]", grant: "bg-brand-yellow", session: "bg-brand-blue", account: "bg-brand-navy/40", payout: "bg-[#c2410c]", removal: "bg-[#c2410c]" };
const duration = (a: string, b: string | null) => hrs(((b ? Date.parse(b) : Date.now()) - Date.parse(a)) / 3_600_000);

export default function CustomerDetail({ id }: { id: string }) {
  const { getToken } = useAuth();
  const [d, setD] = useState<Detail | null>(null);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    const res = await api(`/admin/customers/${encodeURIComponent(id)}`, { token: await getToken(), cache: "no-store" }).catch(() => null);
    if (!res?.ok) return setError((await res?.json().catch(() => null))?.error ?? "Couldn't load this account.");
    setD((await res.json()) as Detail);
  }, [getToken, id]);

  useEffect(() => {
    const t = setTimeout(load, 0);
    return () => clearTimeout(t);
  }, [load]);

  if (!d) return <p className="py-24 text-center text-brand-navy/60">{error || "Loading account…"}</p>;
  const { profile: p, money: m } = d;

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Link href="/admin/customers" className="text-sm text-brand-blue hover:underline">
            ← Customers
          </Link>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight">{p.name ?? p.email}</h1>
          <p className="mt-1 text-sm text-brand-navy/55">
            {p.email} · signed up {when(p.createdAt)} · last active {p.lastActiveAt ? when(p.lastActiveAt) : "never"}
            {p.signInWith.length ? ` · signs in with ${p.signInWith.join(", ")}` : ""}
          </p>
        </div>
        {d.pc && (
          <Pill className={d.pc.status === "running" ? "bg-[#2FBF71]/15 text-[#1a7a47]" : "bg-brand-butter text-brand-navy"}>
            PC {d.pc.status === "running" ? "running now" : d.pc.status}
            {d.pc.lastSeenAt ? ` · app seen ${when(d.pc.lastSeenAt)}` : ""}
          </Pill>
        )}
      </header>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat label="Paid" value={usd2(m.paidCents)} sub={`${d.orders.filter((o) => o.status === "paid" && o.amount_cents > 0).length} paid orders`} />
        <Stat label="Cost to us" value={usd2(m.costCents)} sub={`servers ${usd2(m.serverCents)} · fees ${usd2(m.feesCents)} · referral ${usd2(m.commissionCents)}`} />
        <Stat label="Margin" value={usd2(m.marginCents)} sub={m.paidCents ? `${Math.round((m.marginCents / m.paidCents) * 100)}% of what they paid` : "nothing paid yet"} />
        <Stat label="PC time" value={m.hours ? hrs(m.hours) : "0"} sub={`${d.sessions.length} sessions logged`} />
      </div>
      <p className={`-mt-3 text-xs ${marginTone(m.marginCents)}`}>
        {m.marginCents >= 0 ? "This account makes money." : "This account costs more than it paid."}{" "}
        <span className="text-brand-navy/50">Server share splits each server-hour between the PCs on it; Stripe fees are estimated; PC time is logged from Dec 9, 2026.</span>
      </p>

      <div className="grid gap-4 lg:grid-cols-[2fr_3fr]">
        <div className="space-y-4">
          <AdjustDays userId={p.id} balance={d.balance} onDone={load} />

          <Card title="Pass">
            {d.passes.length ? (
              <ul className="space-y-2 text-sm">
                {d.passes.map((k) => (
                  <li key={k.id} className="flex justify-between gap-3">
                    <span className="font-mono text-xs">{k.id}</span>
                    <span className="text-right">
                      {k.days} days · {PASS[k.status] ?? k.status}
                      <span className="block text-xs text-brand-navy/55">
                        {k.state === "running" && k.expires_at ? `running, ends ${when(k.expires_at)}` : k.state === "unused" ? `${k.days - k.days_used} unused` : k.state}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <Empty>No pass yet.</Empty>
            )}
          </Card>

          <Card title="Referrals">
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between">
                <dt>Their code</dt>
                <dd className="font-mono">{d.referral.code ?? "not opened yet"}</dd>
              </div>
              {d.referral.stats && (
                <>
                  <div className="flex justify-between"><dt>People brought</dt><dd className="tabular-nums">{d.referral.stats.people}</dd></div>
                  <div className="flex justify-between"><dt>Earned · owed</dt><dd className="tabular-nums">{usd2(d.referral.stats.earnedCents)} · {usd2(d.referral.stats.owedCents)}</dd></div>
                </>
              )}
              <div className="flex justify-between">
                <dt>Referred by</dt>
                <dd>
                  {d.referral.referredBy ? (
                    <Link href={`/admin/customer?id=${encodeURIComponent(d.referral.referredBy.id)}`} className="text-brand-blue hover:underline">
                      {d.referral.referredBy.email ?? d.referral.referredBy.code}
                    </Link>
                  ) : (
                    "nobody"
                  )}
                </dd>
              </div>
            </dl>
          </Card>
        </div>

        <Card title="Activity">
          {d.activity.length ? (
            <ol className="max-h-[560px] space-y-2 overflow-y-auto pr-1 text-sm">
              {d.activity.map((e, i) => (
                <li key={`${e.at}-${i}`} className="flex gap-3">
                  <span className={`mt-1.5 size-2 shrink-0 rounded-full ${KIND_DOT[e.kind] ?? "bg-brand-navy/30"}`} aria-hidden />
                  <span className="w-32 shrink-0 tabular-nums text-brand-navy/55">{when(e.at)}</span>
                  <span>{e.text}</span>
                </li>
              ))}
            </ol>
          ) : (
            <Empty>Nothing yet.</Empty>
          )}
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card title="Orders">
          {d.orders.length ? (
            <div className="-mx-2 overflow-x-auto">
              <table className="w-full min-w-[480px] text-left text-sm">
                <thead className="text-brand-navy/55">
                  <tr>
                    <th className="px-2 py-1.5 font-medium">When (PT)</th>
                    <th className="px-2 py-1.5 font-medium">What</th>
                    <th className="px-2 py-1.5 text-right font-medium">Paid</th>
                    <th className="px-2 py-1.5 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {d.orders.map((o) => (
                    <tr key={o.id} className="border-t border-brand-navy/5">
                      <td className="whitespace-nowrap px-2 py-1.5">{when(o.paid_at ?? o.created_at)}</td>
                      <td className="px-2 py-1.5">
                        {o.label}
                        {o.amount_cents === 0 && /granted/i.test(o.fulfillment_note ?? "") && <span className="text-brand-navy/50"> · granted</span>}
                        {o.referral_code && <span className="text-brand-navy/50"> · code {o.referral_code}</span>}
                      </td>
                      <td className="px-2 py-1.5 text-right tabular-nums">{usd2(o.amount_cents)}</td>
                      <td className="px-2 py-1.5"><Pill className={STATUS_TONE[o.status] ?? ""}>{o.status}</Pill></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <Empty>No orders.</Empty>
          )}
        </Card>

        <Card title="PC sessions">
          {d.sessions.length ? (
            <div className="-mx-2 overflow-x-auto">
              <table className="w-full min-w-[420px] text-left text-sm">
                <thead className="text-brand-navy/55">
                  <tr>
                    <th className="px-2 py-1.5 font-medium">Started (PT)</th>
                    <th className="px-2 py-1.5 text-right font-medium">Length</th>
                    <th className="px-2 py-1.5 font-medium">Ended</th>
                  </tr>
                </thead>
                <tbody>
                  {d.sessions.map((s) => (
                    <tr key={s.id} className="border-t border-brand-navy/5">
                      <td className="whitespace-nowrap px-2 py-1.5">{when(s.started_at)}</td>
                      <td className="px-2 py-1.5 text-right tabular-nums">{duration(s.started_at, s.ended_at)}</td>
                      <td className="px-2 py-1.5">{s.ended_at ? s.end_status ?? "stopped" : <span className="text-[#1a7a47]">still on</span>}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <Empty>No PC sessions logged yet (logging started Dec 9, 2026).</Empty>
          )}
        </Card>
      </div>
    </div>
  );
}
