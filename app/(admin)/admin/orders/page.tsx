import { Suspense } from "react";
import { WithSummary, errorOf } from "@/components/admin/summary";
import { Bars, Card, Missing, PageHeader, Ranked, Stat, pct, usd } from "@/components/admin/ui";
import OrdersBrowser from "@/components/admin/orders-browser";

// Admin → Orders: revenue detail, passes, and the latest orders with search and status filter.
// Plain labels; passes live in the backend's "keys" table (historic name).
const PASS_STATUS: Record<string, string> = { paired: "In use", delivered: "Ready, not used yet", locked: "Locked", preparing: "Old USB Key (unused)", shipped: "Old USB Key (unused)" };

export default function OrdersPage() {
  return (
    <Suspense fallback={<p className="py-24 text-center text-brand-navy/60">Loading orders…</p>}>
      <WithSummary>
        {(data) => {
          const o = data.orders.ok ? data.orders.data : null;
          if (!o) return <><PageHeader title="Orders" /><Missing what="Orders" error={errorOf(data.orders)} /></>;
          return (
            <>
              <PageHeader title="Orders" sub={`${o.revenue.paidCount} paid all time · ${o.checkouts30} checkouts opened in 30 days`} />
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                <Stat label="Today" value={usd(o.revenue.today)} />
                <Stat label="Last 7 days" value={usd(o.revenue.d7)} />
                <Stat label="Last 30 days" value={usd(o.revenue.d30)} sub={`${o.revenue.paid30} sales`} />
                <Stat label="Average order" value={usd(o.revenue.avgOrder)} sub={`checkout → paid ${pct(o.checkoutConversion30)} (30 d)`} />
              </div>
              <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
                <Card title="Revenue per day (30 days)">
                  <Bars points={o.byDay.map((d) => ({ label: d.date, value: d.cents }))} format={usd} />
                </Card>
                <Card title="Passes">
                  {Object.keys(o.keyStatus).length ? <Ranked rows={Object.entries(o.keyStatus).map(([s, n]) => ({ label: PASS_STATUS[s] ?? s, n }))} /> : <p className="text-sm text-brand-navy/55">No passes yet.</p>}
                  {o.revenue.studentShare > 0 && <p className="mt-3 text-xs text-brand-navy/55">Old student discount: {pct(o.revenue.studentShare)} of sales</p>}
                </Card>
              </div>
              <Card title="Latest orders (up to 40)">
                <OrdersBrowser orders={o.recent} />
              </Card>
            </>
          );
        }}
      </WithSummary>
    </Suspense>
  );
}
