import { Suspense } from "react";
import { WithSummary, errorOf } from "@/components/admin/summary";
import { Bars, Card, Missing, PageHeader, Ranked, Stat } from "@/components/admin/ui";

// Admin → Traffic: PostHog visitors, funnel, pages, sources, countries, devices.
export default function TrafficPage() {
  return (
    <Suspense fallback={<p className="py-24 text-center text-brand-navy/60">Loading traffic…</p>}>
      <WithSummary>
        {(data) => {
          const a = data.analytics.ok ? data.analytics.data : null;
          const o = data.orders.ok ? data.orders.data : null;
          if (!a) return <><PageHeader title="Traffic" /><Missing what="PostHog" error={errorOf(data.analytics)} /></>;
          const sum = (days: number, k: "visitors" | "views") => a.daily.slice(-days).reduce((n, d) => n + d[k], 0);
          return (
            <>
              <PageHeader title="Traffic" sub="PostHog, cookieless until consent. Unique people per day are summed, so a returning visitor counts once per day." />
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                <Stat label="Visitors, 7 days" value={String(sum(7, "visitors"))} />
                <Stat label="Page views, 7 days" value={String(sum(7, "views"))} />
                <Stat label="Visitors, 30 days" value={String(sum(30, "visitors"))} />
                <Stat label="Page views, 30 days" value={String(sum(30, "views"))} />
              </div>
              <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
                <Card title="Visitors per day (30 days)">
                  <Bars points={a.daily.map((d) => ({ label: d.date, value: d.visitors }))} format={String} />
                </Card>
                <Card title="Funnel (30 days)">
                  <Ranked rows={[...a.funnel, { label: "Opened Stripe", n: o?.checkouts30 ?? 0 }, { label: "Paid", n: o?.revenue.paid30 ?? 0 }]} />
                </Card>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <Card title="Top pages (7 days)"><Ranked rows={a.pages} /></Card>
                <Card title="Where they came from (7 days)"><Ranked rows={a.referrers} /></Card>
                <Card title="Countries (7 days)"><Ranked rows={a.countries} /></Card>
                <Card title="Devices (7 days)"><Ranked rows={a.devices} /></Card>
              </div>
            </>
          );
        }}
      </WithSummary>
    </Suspense>
  );
}
