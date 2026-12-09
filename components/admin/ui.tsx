// Shared admin building blocks (server-safe: no hooks). Used by every admin page.
type Row = { label: string; n: number };

export const usd = (cents: number) => `$${(cents / 100).toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
export const usd2 = (cents: number) => `$${(cents / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
export const pct = (x: number) => `${Math.round(x * 100)}%`;
export const when = (t: string | number) =>
  new Date(t).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit", timeZone: "America/Los_Angeles" });

export function PageHeader({ title, sub, children }: { title: string; sub?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
        {sub && <p className="mt-1 text-sm text-brand-navy/55">{sub}</p>}
      </div>
      {children && <div className="flex flex-wrap gap-2">{children}</div>}
    </header>
  );
}

export function Card({ title, action, children, className = "" }: { title: string; action?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <section className={`rounded-2xl border border-brand-navy/10 bg-white p-5 shadow-sm ${className}`}>
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-navy/55">{title}</h2>
        {action}
      </div>
      <div className="mt-3">{children}</div>
    </section>
  );
}

export function Stat({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="rounded-2xl border border-brand-navy/10 bg-white p-5 shadow-sm">
      <p className="text-sm text-brand-navy/60">{label}</p>
      <p className="mt-1 text-3xl font-semibold tabular-nums">{value}</p>
      {sub && <p className="mt-1 text-xs text-brand-navy/50">{sub}</p>}
    </div>
  );
}

export function Missing({ what, error }: { what: string; error?: string }) {
  return (
    <p className="text-sm text-brand-navy/55">
      {what} isn&apos;t connected yet{error && error !== "not configured" ? ` (${error})` : ""}.
    </p>
  );
}

export function Empty({ children }: { children: React.ReactNode }) {
  return <p className="text-sm text-brand-navy/55">{children}</p>;
}

/** Vertical bars; one per day. */
export function Bars({ points, format }: { points: { label: string; value: number }[]; format: (n: number) => string }) {
  const max = Math.max(1, ...points.map((p) => p.value));
  return (
    <div>
      <div className="flex h-36 items-end gap-[3px]" role="img" aria-label={`Daily values, peak ${format(max)}`}>
        {points.map((p) => (
          <div key={p.label} className="group relative flex-1">
            <div className="w-full rounded-t-sm bg-brand-blue/85 group-hover:bg-brand-blue" style={{ height: `${Math.max(2, (p.value / max) * 144)}px` }} />
            <span className="pointer-events-none absolute -top-7 left-1/2 z-10 hidden -translate-x-1/2 whitespace-nowrap rounded bg-brand-navy px-1.5 py-0.5 text-[11px] text-white group-hover:block">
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
export function Ranked({ rows }: { rows: Row[] }) {
  if (!rows.length) return <Empty>No data yet.</Empty>;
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

export const STATUS_TONE: Record<string, string> = {
  paid: "bg-[#2FBF71]/15 text-[#1a7a47]",
  pending: "bg-brand-butter text-brand-navy",
  canceled: "bg-brand-navy/10 text-brand-navy/60",
};

export function Pill({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${className}`}>{children}</span>;
}

export const LinkButton = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} className="rounded-full border border-brand-navy/15 bg-white px-3 py-1 text-sm font-medium hover:border-brand-blue">
    {children}
  </a>
);
