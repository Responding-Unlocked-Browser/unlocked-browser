"use client";

// Admin → Customers: search by email, see days left, add/remove days, and paid vs cost per account.
// Backend: GET /admin/customers?q= . Click a row for the full account (/admin/customer?id=).
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useAuth } from "@clerk/nextjs";
import { api } from "@/lib/api";
import AdjustDays, { daysText } from "./adjust-days";
import { Card, Empty, usd2, when } from "./ui";

export type CustomerRow = {
  id: string;
  name: string | null;
  email: string | null;
  createdAt: number;
  lastActiveAt: number | null;
  orders: number;
  daysLeft: number;
  passRunning: boolean;
  passEndsAt: string | null;
  online: boolean;
  paidCents: number;
  costCents: number;
  marginCents: number;
  hours: number;
};

export const marginTone = (c: number) => (c > 0 ? "text-[#1a7a47]" : c < 0 ? "text-[#c2410c]" : "text-brand-navy/60");
export const hrs = (h: number) => (h < 1 ? `${Math.round(h * 60)} min` : `${h.toFixed(1)} h`);

export default function CustomersTable() {
  const { getToken } = useAuth();
  const [q, setQ] = useState("");
  const [rows, setRows] = useState<CustomerRow[] | null>(null);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState("");
  const [adjusting, setAdjusting] = useState<string | null>(null);

  const load = useCallback(
    async (query: string) => {
      const res = await api(`/admin/customers${query ? `?q=${encodeURIComponent(query)}` : ""}`, { token: await getToken(), cache: "no-store" }).catch(() => null);
      if (!res?.ok) return setError((await res?.json().catch(() => null))?.error ?? "Couldn't load customers. Refresh to try again.");
      const data = (await res.json()) as { customers: CustomerRow[]; total: number };
      setError("");
      setRows(data.customers);
      setTotal(data.total);
    },
    [getToken],
  );

  useEffect(() => {
    const t = setTimeout(() => load(q.trim()), q ? 300 : 0);
    return () => clearTimeout(t);
  }, [q, load]);

  const sum = (k: "paidCents" | "costCents" | "marginCents") => (rows ?? []).reduce((n, r) => n + r[k], 0);

  return (
    <Card title={`Accounts${rows ? ` (${rows.length}${total > rows.length ? ` of ${total}` : ""})` : ""}`}>
      <input
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search by email (or name)…"
        aria-label="Search customers by email"
        autoFocus
        className="mb-4 w-full rounded-xl border border-brand-navy/15 bg-white px-4 py-3 text-base outline-none focus:border-brand-blue"
      />
      {error && <p className="text-sm text-red-600">{error}</p>}
      {!rows && !error && <Empty>Loading accounts…</Empty>}
      {rows && !rows.length && <Empty>No accounts match.</Empty>}
      {rows && rows.length > 0 && (
        <div className="-mx-2 overflow-x-auto">
          <table className="w-full min-w-[920px] text-left text-sm">
            <thead className="text-brand-navy/55">
              <tr>
                <th className="px-2 py-1.5 font-medium">Customer</th>
                <th className="px-2 py-1.5 font-medium">Signed up</th>
                <th className="px-2 py-1.5 font-medium">Last active</th>
                <th className="px-2 py-1.5 text-right font-medium">PC time</th>
                <th className="px-2 py-1.5 text-right font-medium">Days left</th>
                <th className="px-2 py-1.5 text-right font-medium">Paid</th>
                <th className="px-2 py-1.5 text-right font-medium">Cost to us</th>
                <th className="px-2 py-1.5 text-right font-medium">Margin</th>
                <th className="px-2 py-1.5" />
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-t border-brand-navy/5 align-top hover:bg-brand-ice/40">
                  <td className="max-w-[260px] px-2 py-2">
                    <Link href={`/admin/customer?id=${encodeURIComponent(r.id)}`} className="block truncate font-medium text-brand-blue hover:underline">
                      {r.name ?? r.email ?? r.id}
                    </Link>
                    {r.name && <span className="block truncate text-xs text-brand-navy/55">{r.email}</span>}
                    {adjusting === r.id && (
                      <div className="mt-2 min-w-[420px]">
                        <AdjustDays
                          compact
                          userId={r.id}
                          balance={{ daysLeft: r.daysLeft, running: r.passRunning, endsAt: r.passEndsAt }}
                          onDone={() => load(q.trim())}
                        />
                      </div>
                    )}
                  </td>
                  <td className="whitespace-nowrap px-2 py-2">{when(r.createdAt)}</td>
                  <td className="whitespace-nowrap px-2 py-2">
                    {r.online && <span className="mr-1.5 inline-block size-2 rounded-full bg-[#2FBF71]" title="PC running now" />}
                    {r.lastActiveAt ? when(r.lastActiveAt) : <span className="text-brand-navy/40">never</span>}
                  </td>
                  <td className="px-2 py-2 text-right tabular-nums">{r.hours ? hrs(r.hours) : "—"}</td>
                  <td className="whitespace-nowrap px-2 py-2 text-right tabular-nums" title={r.passEndsAt ? `Ends ${when(r.passEndsAt)}` : undefined}>
                    {r.daysLeft ? daysText(r.daysLeft) : "—"}
                    {r.passRunning && <span className="ml-1 text-xs text-[#1a7a47]">running</span>}
                  </td>
                  <td className="px-2 py-2 text-right tabular-nums">{usd2(r.paidCents)}</td>
                  <td className="px-2 py-2 text-right tabular-nums">{usd2(r.costCents)}</td>
                  <td className={`px-2 py-2 text-right font-semibold tabular-nums ${marginTone(r.marginCents)}`}>{usd2(r.marginCents)}</td>
                  <td className="whitespace-nowrap px-2 py-2 text-right">
                    <button
                      onClick={() => setAdjusting(adjusting === r.id ? null : r.id)}
                      className="rounded-full bg-brand-yellow px-3 py-1 text-xs font-semibold hover:bg-brand-amber"
                    >
                      {adjusting === r.id ? "Close" : "Add / remove days"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="border-t border-brand-navy/15 font-semibold">
              <tr>
                <td className="px-2 py-2" colSpan={5}>
                  Total for these accounts
                </td>
                <td className="px-2 py-2 text-right tabular-nums">{usd2(sum("paidCents"))}</td>
                <td className="px-2 py-2 text-right tabular-nums">{usd2(sum("costCents"))}</td>
                <td className={`px-2 py-2 text-right tabular-nums ${marginTone(sum("marginCents"))}`}>{usd2(sum("marginCents"))}</td>
                <td />
              </tr>
            </tfoot>
          </table>
        </div>
      )}
      <p className="mt-3 text-xs text-brand-navy/50">
        Cost to us = their share of server time (each server-hour split between the PCs on it) + Stripe fees (estimated 2.9% + 30¢) + referral
        commission on their orders. PC time is logged from Dec 9, 2026.
      </p>
    </Card>
  );
}
