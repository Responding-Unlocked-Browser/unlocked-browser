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
          const visitors7 = a?.daily.slice(-7).reduce((n, d) => n + d.visitors, 0);
          const pending = o?.recent.filter((r) => r.status === "pending").length ?? 0;
          return (
            <>
              <PageHeader title="Overview" sub={`Updated ${when(data.generatedAt)} PT · refresh for live numbers`} />

              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                <Stat label="Revenue, last 30 days" value={o ? usd(o.revenue.d30) : "n/a"} sub={o ? `${o.revenue.paid30} sales · today ${usd(o.revenue.today)}` : undefined} />
                <Stat label="Revenue, all time" value={o ? usd(o.revenue.all) : "n/a"} sub={o ? `${o.revenue.paidCount} sales · avg ${usd(o.revenue.avgOrder)}` : undefined} />
                <Stat label="Accounts" value={u ? String(u.total) : "n/a"} sub={u ? `+${u.d1} today · +${u.d7} this week` : undefined} />
                <Stat label="Visitors, last 7 days" value={visitors7 != null ? String(visitors7) : "n/a"} sub={a ? "unique people (PostHog)" : "PostHog not connected"} />
              </div>
              <p className="text-xs text-brand-navy/50">
                Passes are one-time payments, so there&apos;s no true MRR. &ldquo;Revenue, last 30 days&rdquo; is the run-rate stand-in.
              </p>

              <div className="grid gap-4 lg:grid-cols-2">
                <Card title="Revenue per day (30 days)" action={<a href="/admin/orders" className="text-sm font-medium text-brand-blue hover:underline">Orders →</a>}>
                  {o ? <Bars points={o.byDay.map((d) => ({ label: d.date, value: d.cents }))} format={usd} /> : <Missing what="Orders" error={errorOf(data.orders)} />}
                </Card>
                <Card title="Visitors per day (30 days)" action={<a href="/admin/traffic" className="text-sm font-medium text-brand-blue hover:underline">Traffic →</a>}>
                  {a ? <Bars points={a.daily.map((d) => ({ label: d.date, value: d.visitors }))} format={String} /> : <Missing what="PostHog" error={errorOf(data.analytics)} />}
                </Card>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <Card title="Funnel (30 days)">
                  {a ? <Ranked rows={[...a.funnel, { label: "Opened Stripe", n: o?.checkouts30 ?? 0 }, { label: "Paid", n: o?.revenue.paid30 ?? 0 }]} /> : <Missing what="PostHog" />}
                  {o && <p className="mt-3 text-xs text-brand-navy/55">Stripe checkout → paid: {pct(o.checkoutConversion30)}</p>}
                </Card>
                <Card title="Stripe balance">
                  {b ? (
                    <dl className="space-y-2 text-sm">
                      <div className="flex justify-between"><dt>Available</dt><dd className="font-semibold tabular-nums">{usd(b.available)}</dd></div>
                      <div className="flex justify-between"><dt>Pending</dt><dd className="font-semibold tabular-nums">{usd(b.pending)}</dd></div>
                      <div className="flex justify-between text-brand-navy/55"><dt>Mode</dt><dd>{b.live ? "Live" : "Test"}</dd></div>
                    </dl>
                  ) : (
                    <Missing what="Balance (needs Balance: read on the Stripe key)" />
                  )}
                </Card>
                <Card title="Needs attention">
                  <ul className="space-y-2 text-sm">
                    <li className="flex justify-between"><a href="/admin/shipping" className="hover:underline">Keys to ship</a><span className="font-semibold tabular-nums">{o?.keyStatus.preparing ?? 0}</span></li>
                    <li className="flex justify-between"><a href="/admin/orders" className="hover:underline">Unpaid checkouts (latest 40)</a><span className="font-semibold tabular-nums">{pending}</span></li>
                    <li className="flex justify-between"><a href="/admin/customers" className="hover:underline">New accounts today</a><span className="font-semibold tabular-nums">{u?.d1 ?? 0}</span></li>
                  </ul>
                </Card>
              </div>

              <Card title="Latest orders" action={<a href="/admin/orders" className="text-sm font-medium text-brand-blue hover:underline">All orders →</a>}>
                <OrdersTable orders={o?.recent.slice(0, 8) ?? []} />
              </Card>
            </>
          );
        }}
      </WithSummary>
    </Suspense>
  );
}
