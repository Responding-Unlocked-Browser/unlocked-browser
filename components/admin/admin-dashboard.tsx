// Admin dashboard (server component). Data: GET /admin/summary on the backend.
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

// Plain-language admin page: every number says what it means. No charts, no jargon.

const usd = (cents: number) => `$${(cents / 100).toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
const when = (t: string | number) =>
  new Date(t).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit", timeZone: "America/Los_Angeles" });
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

const PAGE_NAMES: Record<string, string> = {
  "/": "Home page",
  "/pricing": "Pricing",
  "/features": "Features",
  "/checkout": "Checkout",
  "/login": "Log in",
  "/signup": "Create account",
  "/dashboard": "Customer dashboard",
  "/privacy": "Privacy policy",
  "/terms": "Terms",
  "/legal": "Legal notice",
};
const pageName = (p: string) => PAGE_NAMES[p] ?? p;
const sourceName = (s: string) => (s === "$direct" || s === "direct" ? "Typed the address / no link" : s.replace(/^www\./, ""));

const KEY_STATUS: Record<string, string> = {
  preparing: "Waiting to be shipped",
  shipped: "In the mail",
  delivered: "Delivered",
  paired: "Plugged in and in use",
  locked: "Locked",
};
const ORDER_STATUS: Record<string, { label: string; className: string }> = {
  paid: { label: "Paid", className: "text-[#1a7a47]" },
  pending: { label: "Didn't finish paying", className: "text-brand-navy/50" },
  canceled: { label: "Cancelled", className: "text-brand-navy/50" },
};

const LINKS = [
  { label: "Stripe (payments)", href: "https://dashboard.stripe.com/payments" },
  { label: "PostHog (visitors)", href: "https://us.posthog.com" },
  { label: "Clerk (accounts)", href: "https://dashboard.clerk.com" },
  { label: "Supabase (database)", href: "https://supabase.com/dashboard/project/cxqrpalmecbvbotcwwsv" },
];

function Section({ title, hint, children }: { title: string; hint: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-brand-navy/10 bg-white p-6">
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="mt-0.5 text-sm text-brand-navy/55">{hint}</p>
      <div className="mt-4">{children}</div>
    </section>
  );
}

/** Two-column table: label on the left, value on the right. */
function Lines({ rows }: { rows: [string, React.ReactNode][] }) {
  return (
    <dl className="divide-y divide-brand-navy/5">
      {rows.map(([k, v]) => (
        <div key={k} className="flex items-baseline justify-between gap-4 py-2">
          <dt className="text-brand-navy/70">{k}</dt>
          <dd className="text-right font-semibold tabular-nums">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

const NotConnected = ({ what }: { what: string }) => <p className="text-sm text-brand-navy/55">{what} isn&apos;t connected right now.</p>;

export default function AdminDashboard({ data }: { data: Summary }) {
  const o = data.orders.ok ? data.orders.data : null;
  const u = data.users.ok ? data.users.data : null;
  const b = data.balance.ok ? data.balance.data : null;
  const a = data.analytics.ok ? data.analytics.data : null;

  const DAY = 86_400_000;
  const now = new Date(data.generatedAt).getTime();
  const paidSince = (days: number) =>
    o?.recent.filter((r) => r.status === "paid" && new Date(r.created_at).getTime() >= now - days * DAY).length ?? 0;
  const visitors = (days: number) => a?.daily.slice(-days).reduce((n, d) => n + d.visitors, 0) ?? 0;
  const toShip = o?.keyStatus.preparing ?? 0;

  return (
    <div className="mx-auto max-w-5xl space-y-5 px-5 py-10 text-brand-navy sm:px-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Admin</h1>
          <p className="text-sm text-brand-navy/55">Numbers as of {when(data.generatedAt)} (Pacific time). Refresh the page to update.</p>
        </div>
        <a href="/admin/shipping" className="rounded-full bg-brand-navy px-4 py-2 text-sm font-semibold text-white hover:bg-brand-blue">
          {toShip ? `Ship Keys (${toShip} waiting) →` : "Shipping →"}
        </a>
      </header>

      <div className="grid gap-5 md:grid-cols-2">
        <Section title="Money" hint="What customers paid for passes. Each pass is a one-time payment.">
          {o ? (
            <Lines
              rows={[
                ["Today", `${usd(o.revenue.today)} · ${plural(paidSince(1), "sale")}`],
                ["Last 7 days", `${usd(o.revenue.d7)} · ${plural(paidSince(7), "sale")}`],
                ["Last 30 days", `${usd(o.revenue.d30)} · ${plural(o.revenue.paid30, "sale")}`],
                ["Since we started", `${usd(o.revenue.all)} · ${plural(o.revenue.paidCount, "sale")}`],
              ]}
            />
          ) : (
            <NotConnected what="Order data" />
          )}
          {b && (
            <p className="mt-3 text-sm text-brand-navy/60">
              In Stripe: {usd(b.available)} ready to pay out to the bank, {usd(b.pending)} still arriving.
            </p>
          )}
        </Section>

        <Section title="People" hint="Visitors are people who opened the website. Accounts are people who signed up.">
          <Lines
            rows={[
              ["Visitors today", a ? visitors(1) : "—"],
              ["Visitors, last 7 days", a ? visitors(7) : "—"],
              ["Visitors, last 30 days", a ? visitors(30) : "—"],
              ["Accounts in total", u ? u.total : "—"],
              ["New accounts this week", u ? u.d7 : "—"],
            ]}
          />
        </Section>
      </div>

      <Section title="How far visitors get" hint="Last 30 days. Each step counts the people who got that far.">
        {a ? (
          <ol className="grid gap-3 sm:grid-cols-5">
            {[
              ["Opened the website", a.funnel[0]?.n ?? 0],
              ["Looked at checkout", a.funnel[1]?.n ?? 0],
              ["Clicked Pay", a.funnel[2]?.n ?? 0],
              ["Reached the Stripe payment page", o?.checkouts30 ?? 0],
              ["Paid", o?.revenue.paid30 ?? 0],
            ].map(([label, n], i) => (
              <li key={String(label)} className="rounded-xl bg-brand-ice/60 p-3">
                <p className="text-2xl font-semibold tabular-nums">{n}</p>
                <p className="text-sm text-brand-navy/70">
                  {i + 1}. {label}
                </p>
              </li>
            ))}
          </ol>
        ) : (
          <NotConnected what="Visitor data" />
        )}
      </Section>

      <div className="grid gap-5 md:grid-cols-3">
        <Section title="Most visited pages" hint="Last 7 days, by number of visits.">
          {a?.pages.length ? <Lines rows={a.pages.slice(0, 6).map((r) => [pageName(r.label), r.n])} /> : <NotConnected what="Visitor data" />}
        </Section>
        <Section title="How people found us" hint="Last 7 days. The site they came from.">
          {a?.referrers.length ? <Lines rows={a.referrers.slice(0, 6).map((r) => [sourceName(r.label), r.n])} /> : <NotConnected what="Visitor data" />}
        </Section>
        <Section title="Where visitors are" hint="Last 7 days, by country.">
          {a?.countries.length ? <Lines rows={a.countries.slice(0, 6).map((r) => [r.label, r.n])} /> : <NotConnected what="Visitor data" />}
        </Section>
      </div>

      <Section title="Keys" hint="Every paid order gets a USB Key. This is where each one is right now.">
        {o && Object.keys(o.keyStatus).length ? (
          <Lines rows={Object.entries(o.keyStatus).map(([s, n]) => [KEY_STATUS[s] ?? s, n])} />
        ) : (
          <p className="text-sm text-brand-navy/55">No Keys yet. One is created when someone pays.</p>
        )}
      </Section>

      <Section title="Latest orders" hint="Someone starts an order when they click Pay. It only counts as a sale once it says Paid.">
        {o?.recent.length ? (
          <div className="-mx-2 overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead className="text-brand-navy/55">
                <tr>
                  <th className="px-2 py-2 font-medium">Date</th>
                  <th className="px-2 py-2 font-medium">Customer</th>
                  <th className="px-2 py-2 font-medium">Bought</th>
                  <th className="px-2 py-2 text-right font-medium">Price</th>
                  <th className="px-2 py-2 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {o.recent.slice(0, 15).map((r) => {
                  const st = ORDER_STATUS[r.status] ?? { label: r.status, className: "" };
                  return (
                    <tr key={r.id} className="border-t border-brand-navy/5">
                      <td className="whitespace-nowrap px-2 py-2">{when(r.created_at)}</td>
                      <td className="max-w-[220px] truncate px-2 py-2">{r.email ?? "Not signed in"}</td>
                      <td className="px-2 py-2">
                        {plural(r.qty, r.plan)}
                        {r.student ? " (student price)" : ""}
                      </td>
                      <td className="px-2 py-2 text-right tabular-nums">{usd(r.amount_cents)}</td>
                      <td className={`px-2 py-2 font-medium ${st.className}`}>{st.label}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-sm text-brand-navy/55">No orders yet.</p>
        )}
      </Section>

      <Section title="Newest accounts" hint="The latest people to sign up.">
        {u?.recent.length ? (
          <Lines rows={u.recent.slice(0, 10).map((r) => [r.name ? `${r.name} (${r.email})` : (r.email ?? "—"), when(r.createdAt)])} />
        ) : (
          <NotConnected what="Account data" />
        )}
      </Section>

      <p className="text-sm text-brand-navy/55">
        More detail:{" "}
        {LINKS.map((l, i) => (
          <span key={l.label}>
            {i > 0 && " · "}
            <a href={l.href} target="_blank" rel="noreferrer" className="underline hover:text-brand-blue">
              {l.label}
            </a>
          </span>
        ))}
      </p>
    </div>
  );
}
