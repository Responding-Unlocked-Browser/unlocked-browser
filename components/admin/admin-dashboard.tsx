// Admin dashboard (server component). Data: GET /admin/summary on the backend.
import GrantPass from "./grant-pass";
type Result<T> = { ok: true; data: T | null } | { ok: false; error: string };
type Row = { label: string; n: number };

export type Summary = {
  generatedAt: string;
  orders: Result<{
    revenue: { today: number; d7: number; d30: number; all: number; paidCount: number; paid30: number; avgOrder: number; studentShare: number };
    checkouts30: number;
    checkoutConversion30: number;
    byDay: { date: string; cents: number }[];
    recent: { id: string; created_at: string; status: string; plan: string; qty: number; amount_cents: number; student: boolean; email: string | null; user_id: string | null }[];
    keyStatus: Record<string, number>;
  }>;
  users: Result<{
    total: number;
    d1: number;
    d7: number;
    d30: number;
    recent: { id: string; name: string | null; email: string | null; createdAt: number; lastSignInAt: number | null }[];
  }>;
  balance: Result<{ available: number; pending: number; live: boolean }>;
  analytics: Result<{
    daily: { date: string; visitors: number; views: number }[];
    pages: Row[];
    referrers: Row[];
    countries: Row[];
    devices: Row[];
    funnel: Row[];
  }>;
};

const usd = (cents: number) => `$${(cents / 100).toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
const pct = (x: number) => `${Math.round(x * 100)}%`;
const when = (t: string | number) =>
  new Date(t).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit", timeZone: "America/Los_Angeles" });

const LINKS = [
  { label: "Stripe", href: "https://dashboard.stripe.com/payments" },
  { label: "PostHog", href: "https://us.posthog.com" },
  { label: "Clerk", href: "https://dashboard.clerk.com" },
  { label: "Supabase", href: "https://supabase.com/dashboard/project/cxqrpalmecbvbotcwwsv" },
  { label: "Vercel", href: "https://vercel.com/responding-unlocked-browser/supervm" },
  { label: "Resend", href: "https://resend.com/emails" },
];

function Card({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`rounded-2xl border border-brand-navy/10 bg-white p-5 shadow-sm ${className}`}>
      <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-navy/55">{title}</h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}

function Stat({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="rounded-2xl border border-brand-navy/10 bg-white p-5 shadow-sm">
      <p className="text-sm text-brand-navy/60">{label}</p>
      <p className="mt-1 text-3xl font-semibold tabular-nums">{value}</p>
      {sub && <p className="mt-1 text-xs text-brand-navy/50">{sub}</p>}
    </div>
  );
}

function Missing({ what, error }: { what: string; error?: string }) {
  return (
    <p className="text-sm text-brand-navy/55">
      {what} isn&apos;t connected yet{error && error !== "not configured" ? ` (${error})` : ""}.
    </p>
  );
}

/** Vertical bars; one per day. */
function Bars({ points, format }: { points: { label: string; value: number }[]; format: (n: number) => string }) {
  const max = Math.max(1, ...points.map((p) => p.value));
  return (
    <div>
      <div className="flex h-36 items-end gap-[3px]" role="img" aria-label={`Daily values, peak ${format(max)}`}>
        {points.map((p) => (
          <div key={p.label} className="group relative flex-1">
            <div className="w-full rounded-t-sm bg-brand-blue/85 group-hover:bg-brand-blue" style={{ height: `${Math.max(2, (p.value / max) * 144)}px` }} />
            <span className="pointer-events-none absolute -top-7 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded bg-brand-navy px-1.5 py-0.5 text-[11px] text-white group-hover:block">
              {p.label.slice(5)}: {format(p.value)}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-1 flex justify-between text-[11px] text-brand-navy/45">
        <span>{points[0]?.label.slice(5)}</span>
        <span>peak {format(max)}</span>
        <span>{points.at(-1)?.label.slice(5)}</span>
      </div>
    </div>
  );
}

/** Ranked list with inline bars. */
function Ranked({ rows }: { rows: Row[] }) {
  if (!rows.length) return <p className="text-sm text-brand-navy/55">No data yet.</p>;
  const max = Math.max(1, ...rows.map((r) => r.n));
  return (
    <ul className="space-y-1.5 text-sm">
      {rows.map((r) => (
        <li key={r.label} className="relative flex justify-between gap-3 overflow-hidden rounded-md px-2 py-1">
          <span className="absolute inset-y-0 left-0 bg-brand-sky/40" style={{ width: `${(r.n / max) * 100}%` }} aria-hidden />
          <span className="relative truncate">{r.label}</span>
          <span className="relative font-medium tabular-nums">{r.n}</span>
        </li>
      ))}
    </ul>
  );
}

const STATUS: Record<string, string> = { paid: "bg-[#2FBF71]/15 text-[#1a7a47]", pending: "bg-brand-butter text-brand-navy", canceled: "bg-brand-navy/10 text-brand-navy/60" };

export default function AdminDashboard({ data }: { data: Summary }) {
  const o = data.orders.ok ? data.orders.data : null;
  const u = data.users.ok ? data.users.data : null;
  const b = data.balance.ok ? data.balance.data : null;
  const a = data.analytics.ok ? data.analytics.data : null;
  const visitors7 = a?.daily.slice(-7).reduce((n, d) => n + d.visitors, 0);

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-5 py-10 sm:px-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Admin</h1>
          <p className="text-sm text-brand-navy/55">Updated {when(data.generatedAt)} PT · refresh for live numbers</p>
        </div>
        <nav className="flex flex-wrap gap-2">
          <a href="/admin/shipping" className="rounded-full bg-brand-navy px-3 py-1 text-sm font-semibold text-white hover:bg-brand-blue">
            Shipping{o?.keyStatus.preparing ? ` (${o.keyStatus.preparing})` : ""} →
          </a>
          <a href="/admin/fleet" className="rounded-full bg-brand-navy px-3 py-1 text-sm font-semibold text-white hover:bg-brand-blue">
            Fleet →
          </a>
          {LINKS.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="rounded-full border border-brand-navy/15 bg-white px-3 py-1 text-sm font-medium hover:border-brand-blue">
              {l.label} ↗
            </a>
          ))}
        </nav>
      </header>

      {/* headline numbers */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat label="Revenue, last 30 days" value={o ? usd(o.revenue.d30) : "n/a"} sub={o ? `${o.revenue.paid30} sales · today ${usd(o.revenue.today)}` : undefined} />
        <Stat label="Revenue, all time" value={o ? usd(o.revenue.all) : "n/a"} sub={o ? `${o.revenue.paidCount} sales · avg ${usd(o.revenue.avgOrder)}` : undefined} />
        <Stat label="Accounts" value={u ? String(u.total) : "n/a"} sub={u ? `+${u.d1} today · +${u.d7} this week` : undefined} />
        <Stat label="Visitors, last 7 days" value={visitors7 != null ? String(visitors7) : "n/a"} sub={a ? "unique people (PostHog)" : "PostHog not connected"} />
      </div>
      <p className="text-xs text-brand-navy/50">
        Passes are one-time payments, so there&apos;s no true MRR. &ldquo;Revenue, last 30 days&rdquo; is the run-rate stand-in.
      </p>

      <GrantPass />

      <div className="grid gap-4 lg:grid-cols-2">
        <Card title="Revenue per day (30 days)">
          {o ? <Bars points={o.byDay.map((d) => ({ label: d.date, value: d.cents }))} format={usd} /> : <Missing what="Orders" error={data.orders.ok ? undefined : data.orders.error} />}
        </Card>
        <Card title="Visitors per day (30 days)">
          {a ? <Bars points={a.daily.map((d) => ({ label: d.date, value: d.visitors }))} format={String} /> : <Missing what="PostHog" error={data.analytics.ok ? undefined : data.analytics.error} />}
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card title="Funnel (30 days)">
          {a ? (
            <Ranked rows={[...a.funnel, { label: "Opened Stripe", n: o?.checkouts30 ?? 0 }, { label: "Paid", n: o?.revenue.paid30 ?? 0 }]} />
          ) : (
            <Missing what="PostHog" />
          )}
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
        <Card title="Keys">
          {o && Object.keys(o.keyStatus).length ? (
            <Ranked rows={Object.entries(o.keyStatus).map(([label, n]) => ({ label, n }))} />
          ) : (
            <p className="text-sm text-brand-navy/55">No Keys yet.</p>
          )}
          {o && <p className="mt-3 text-xs text-brand-navy/55">Students: {pct(o.revenue.studentShare)} of sales</p>}
        </Card>
        <Card title="Devices (7 days)">{a ? <Ranked rows={a.devices} /> : <Missing what="PostHog" />}</Card>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card title="Top pages (7 days)">{a ? <Ranked rows={a.pages} /> : <Missing what="PostHog" />}</Card>
        <Card title="Where they came from (7 days)">{a ? <Ranked rows={a.referrers} /> : <Missing what="PostHog" />}</Card>
        <Card title="Countries (7 days)">{a ? <Ranked rows={a.countries} /> : <Missing what="PostHog" />}</Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-[3fr_2fr]">
        <Card title="Latest orders">
          {o?.recent.length ? (
            <div className="-mx-2 overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead className="text-brand-navy/55">
                  <tr>
                    <th className="px-2 py-1.5 font-medium">When (PT)</th>
                    <th className="px-2 py-1.5 font-medium">Customer</th>
                    <th className="px-2 py-1.5 font-medium">Plan</th>
                    <th className="px-2 py-1.5 text-right font-medium">Amount</th>
                    <th className="px-2 py-1.5 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {o.recent.map((r) => (
                    <tr key={r.id} className="border-t border-brand-navy/5">
                      <td className="whitespace-nowrap px-2 py-1.5">{when(r.created_at)}</td>
                      <td className="max-w-[200px] truncate px-2 py-1.5">{r.email ?? (r.user_id ? "account" : "guest")}</td>
                      <td className="px-2 py-1.5">{r.qty} {r.plan}{r.qty > 1 ? "s" : ""}{r.student ? " · student" : ""}</td>
                      <td className="px-2 py-1.5 text-right tabular-nums">{usd(r.amount_cents)}</td>
                      <td className="px-2 py-1.5"><span className={`rounded-full px-2 py-0.5 text-xs font-medium ${STATUS[r.status] ?? ""}`}>{r.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-sm text-brand-navy/55">No orders yet.</p>
          )}
        </Card>
        <Card title="Newest accounts">
          {u?.recent.length ? (
            <ul className="divide-y divide-brand-navy/5 text-sm">
              {u.recent.map((r) => (
                <li key={r.id} className="flex justify-between gap-3 py-1.5">
                  <span className="min-w-0 truncate">{r.name ? `${r.name} · ` : ""}{r.email}</span>
                  <span className="shrink-0 text-brand-navy/55">{when(r.createdAt)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <Missing what="Clerk" error={data.users.ok ? undefined : data.users.error} />
          )}
        </Card>
      </div>
    </div>
  );
}
