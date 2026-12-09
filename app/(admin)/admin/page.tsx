import Link from "next/link";
import { Suspense } from "react";
import { WithSummary, errorOf } from "@/components/admin/summary";
import { Bars, Card, Missing, PageHeader, Ranked, Stat, pct, usd, when } from "@/components/admin/ui";
import OrdersTable from "@/components/admin/orders-table";

// Admin → Overview: the headline numbers and a glance at each area. Details live on their own pages.
export default function OverviewPage() {
  return (
    <Suspense fallback={<p className="py-24 text-center text-brand-navy/60">Loading overview…</p>}>
      <WithSummary>
        {(data) => {
          const o = data.orders.ok ? data.orders.data : null;
          const u = data.users.ok ? data.users.data : null;
          const b = data.balance.ok ? data.balance.data : null;
          const a = data.analytics.ok ? data.analytics.data : null;
          const r = data.referrals?.ok ? data.referrals.data : null;
          const visitors7 = a?.daily.slice(-7).reduce((n, d) => n + d.visitors, 0);
          const pending = o?.recent.filter((r) => r.status === "pending").length ?? 0;
          return (
            <>
              <PageHeader title="Overview" sub={`As of ${when(data.generatedAt)} PT · reload the page for fresh numbers`} />

              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                <Stat label="Sales, last 30 days" value={o ? usd(o.revenue.d30) : "n/a"} sub={o ? `${o.revenue.paid30} passes sold · ${usd(o.revenue.today)} today` : undefined} />
                <Stat label="Sales, all time" value={o ? usd(o.revenue.all) : "n/a"} sub={o ? `${o.revenue.paidCount} passes sold · ${usd(o.revenue.avgOrder)} average` : undefined} />
                <Stat label="Sign-ups" value={u ? String(u.total) : "n/a"} sub={u ? `${u.d1} today · ${u.d7} in the last 7 days` : undefined} />
                <Stat label="Site visitors, last 7 days" value={visitors7 != null ? String(visitors7) : "n/a"} sub={a ? "unique people, from PostHog" : "PostHog not connected"} />
              </div>
              <p className="text-xs text-brand-navy/50">
                Every pass is a one-time payment, so there is no monthly recurring revenue. Use &ldquo;Sales, last 30 days&rdquo; as the monthly run rate.
              </p>

              <div className="grid gap-4 lg:grid-cols-2">
                <Card title="Sales per day, last 30 days" action={<a href="/admin/orders" className="text-sm font-medium text-brand-blue hover:underline">Orders →</a>}>
                  {o ? <Bars points={o.byDay.map((d) => ({ label: d.date, value: d.cents }))} format={usd} /> : <Missing what="Orders" error={errorOf(data.orders)} />}
                </Card>
                <Card title="Visitors per day, last 30 days" action={<a href="/admin/traffic" className="text-sm font-medium text-brand-blue hover:underline">Traffic →</a>}>
                  {a ? <Bars points={a.daily.map((d) => ({ label: d.date, value: d.visitors }))} format={String} /> : <Missing what="PostHog" error={errorOf(data.analytics)} />}
                </Card>
              </div>

              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                <Card title="From visit to sale, last 30 days">
                  {a ? <Ranked rows={[...a.funnel, { label: "Started checkout", n: o?.checkouts30 ?? 0 }, { label: "Paid", n: o?.revenue.paid30 ?? 0 }]} /> : <Missing what="PostHog" />}
                  {o && <p className="mt-3 text-xs text-brand-navy/55">{pct(o.checkoutConversion30)} of started checkouts were paid</p>}
                </Card>
                <Card title="Money in Stripe">
                  {b ? (
                    <dl className="space-y-2 text-sm">
                      <div className="flex justify-between"><dt>Ready to pay out</dt><dd className="font-semibold tabular-nums">{usd(b.available)}</dd></div>
                      <div className="flex justify-between"><dt>On its way</dt><dd className="font-semibold tabular-nums">{usd(b.pending)}</dd></div>
                      <div className="flex justify-between text-brand-navy/55"><dt>Mode</dt><dd>{b.live ? "Live" : "Test"}</dd></div>
                    </dl>
                  ) : (
                    <Missing what="Stripe balance (the API key needs Balance: read)" />
                  )}
                </Card>
                <Card title="Referrals" action={<a href="/admin/referrals" className="text-sm font-medium text-brand-blue hover:underline">Open →</a>}>
                  {r ? (
                    <dl className="space-y-2 text-sm">
                      <div className="flex justify-between"><dt>Sales from referrals</dt><dd className="font-semibold tabular-nums">{usd(r.totals.salesCents)}</dd></div>
                      <div className="flex justify-between"><dt>People brought</dt><dd className="font-semibold tabular-nums">{r.totals.people}</dd></div>
                      <div className="flex justify-between"><dt>Owed to referrers</dt><dd className="font-semibold tabular-nums">{usd(r.totals.owedCents)}</dd></div>
                      <div className="flex justify-between text-brand-navy/55"><dt>Paid out</dt><dd className="tabular-nums">{usd(r.totals.paidCents)}</dd></div>
                    </dl>
                  ) : (
                    <Missing what="Referrals" error={data.referrals ? errorOf(data.referrals) : undefined} />
                  )}
                </Card>
                <Card title="Needs attention">
                  <ul className="space-y-2 text-sm">
                    <li className="flex justify-between"><a href="/admin/referrals" className="hover:underline">Owed to referrers</a><span className="font-semibold tabular-nums">{r ? usd(r.totals.owedCents) : "n/a"}</span></li>
                    <li className="flex justify-between"><a href="/admin/orders" className="hover:underline">Checkouts not finished (latest 40)</a><span className="font-semibold tabular-nums">{pending}</span></li>
                    <li className="flex justify-between"><Link href="/admin/customers" className="hover:underline">New accounts today</Link><span className="font-semibold tabular-nums">{u?.d1 ?? 0}</span></li>
                  </ul>
                </Card>
              </div>

              <Card title="Recent orders" action={<a href="/admin/orders" className="text-sm font-medium text-brand-blue hover:underline">All orders →</a>}>
                <OrdersTable orders={o?.recent.slice(0, 8) ?? []} />
              </Card>
            </>
          );
        }}
      </WithSummary>
    </Suspense>
  );
}
