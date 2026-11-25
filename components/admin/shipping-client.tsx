"use client";

// Admin → Shipping. Daily routine: for each order, check the Key, buy the label, print it, pack, mark shipped.
// Data + actions: /admin/fulfillment on the backend (admin-only).
import { useAuth } from "@clerk/nextjs";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/api";

type Address = { name?: string; address?: { line1?: string; line2?: string | null; city?: string; state?: string; postal_code?: string } };
type Order = {
  id: string;
  label: string;
  kind: "pass" | "replacement";
  email: string | null;
  paid_at: string;
  shipping: Address | null;
  shipping_method: "standard" | "express" | null;
  fulfillment_status: string;
  fulfillment_note: string | null;
  key_id: string | null;
  carrier: string | null;
  tracking_number: string | null;
  tracking_url: string | null;
  label_url: string | null;
  shipped_at: string | null;
  delivered_at: string | null;
};
type Data = {
  queue: Order[];
  problems: Order[];
  recent: Order[];
  stock: { count: number; keys: { id: string; serial: string | null }[] };
  shippoReady: boolean;
};

const when = (t: string | null) =>
  t ? new Date(t).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit", timeZone: "America/Los_Angeles" }) : "n/a";

function Badge({ children, tone = "plain" }: { children: React.ReactNode; tone?: "plain" | "hot" | "good" | "bad" }) {
  const c = { plain: "bg-brand-navy/5 text-brand-navy/70", hot: "bg-brand-yellow text-brand-navy", good: "bg-[#2FBF71]/15 text-[#1a7a47]", bad: "bg-red-100 text-red-700" }[tone];
  return <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${c}`}>{children}</span>;
}

// One line per address part: paste-ready for Pirate Ship / USPS Click-N-Ship / a handwritten envelope.
const addressText = (s: Address | null) => {
  const a = s?.address;
  if (!a) return "";
  return [s?.name, a.line1, a.line2, `${a.city}, ${a.state} ${a.postal_code}`].filter(Boolean).join("\n");
};

// Pirate Ship "Import spreadsheet" file for the queue (map columns on import if asked). Parcel = our padded envelope.
// Customer-typed text: neutralise spreadsheet formulas (=, +, -, @, tab, CR) before quoting.
const csvCell = (v: unknown) => {
  let s = String(v ?? "");
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
};
function downloadPirateShipCsv(orders: Order[]) {
  const head = ["Order ID", "Name", "Address Line 1", "Address Line 2", "City", "State", "Zipcode", "Country", "Email", "Service", "Ounces", "Length", "Width", "Height", "Key"];
  const rows = orders
    .filter((o) => o.shipping?.address)
    .map((o) => {
      const a = o.shipping!.address!;
      return [o.id.slice(0, 8), o.shipping?.name, a.line1, a.line2, a.city, a.state, a.postal_code, "US", o.email, o.shipping_method === "express" ? "Priority Mail Express Flat Rate Envelope" : "Ground Advantage", 2, 7, 5, 1, o.key_id];
    });
  const csv = [head, ...rows].map((r) => r.map(csvCell).join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `pirate-ship-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

function AddressBlock({ s }: { s: Address | null }) {
  const [copied, setCopied] = useState(false);
  const a = s?.address;
  if (!a) return <p className="text-sm text-red-600">No address</p>;
  return (
    <div className="space-y-1">
      <address className="text-sm not-italic leading-5">
        {s?.name}
        <br />
        {a.line1}
        {a.line2 ? `, ${a.line2}` : ""}
        <br />
        {a.city}, {a.state} {a.postal_code}
      </address>
      <button
        onClick={() => void navigator.clipboard.writeText(addressText(s)).then(() => setCopied(true))}
        className="text-xs font-semibold text-brand-blue hover:underline"
      >
        {copied ? "Copied ✓" : "Copy address"}
      </button>
    </div>
  );
}

export default function ShippingClient() {
  const { getToken } = useAuth();
  const [data, setData] = useState<Data | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [notice, setNotice] = useState<{ id: string; text: string; bad?: boolean } | null>(null);

  const fetchData = useCallback(async (): Promise<{ data: Data } | { error: string }> => {
    const res = await api("/admin/fulfillment", { token: await getToken(), cache: "no-store" }).catch(() => null);
    if (!res?.ok) return { error: res?.status === 403 ? "This account isn't an admin." : "Couldn't load shipping. Refresh to try again." };
    return { data: (await res.json()) as Data };
  }, [getToken]);

  const apply = (r: { data: Data } | { error: string }) => {
    if ("error" in r) return setError(r.error);
    setError(null);
    setData(r.data);
  };
  const load = async () => apply(await fetchData());

  useEffect(() => {
    let alive = true;
    void fetchData().then((r) => alive && apply(r));
    return () => {
      alive = false;
    };
  }, [fetchData]);

  async function act(id: string, action: string, body?: unknown, success?: string) {
    setBusy(`${id}:${action}`);
    setNotice(null);
    try {
      const res = await api(`/admin/fulfillment/${id}/${action}`, { method: "POST", token: await getToken(), body: JSON.stringify(body ?? {}) });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setNotice({ id, text: json.error ?? `Failed (${res.status})`, bad: true });
        return null;
      }
      if (success) setNotice({ id, text: success });
      await load();
      return json;
    } finally {
      setBusy(null);
    }
  }

  async function buyLabel(o: Order) {
    const json = await act(o.id, "label", undefined, "Label bought. Print it, pack the Key, then mark shipped.");
    if (json?.label?.labelUrl) window.open(json.label.labelUrl, "_blank", "noopener");
  }

  if (error) return <p className="mx-auto max-w-xl px-6 py-32 text-center text-lg font-semibold">{error}</p>;
  if (!data) return <p className="px-6 py-32 text-center text-brand-navy/60">Loading shipping…</p>;

  const isBusy = (id: string, a: string) => busy === `${id}:${a}`;
  const btn = "rounded-full px-3 py-1.5 text-sm font-semibold disabled:opacity-40";

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-5 py-10 sm:px-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm"><Link href="/admin" className="text-brand-blue hover:underline">← Admin</Link></p>
          <h1 className="text-3xl font-semibold tracking-tight">Shipping</h1>
          <p className="text-sm text-brand-navy/55">
            {data.queue.length} to ship · <span className={data.stock.count < 5 ? "font-semibold text-red-600" : ""}>{data.stock.count} Keys in stock</span>
            {!data.shippoReady && " · Labels: buy on Pirate Ship, then paste the tracking # below"}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {data.queue.length > 0 && (
            <button onClick={() => downloadPirateShipCsv(data.queue)} className={`${btn} border border-brand-navy/15 bg-white`}>
              Pirate Ship CSV ({data.queue.length})
            </button>
          )}
          <button onClick={() => void load()} className={`${btn} border border-brand-navy/15 bg-white`}>Refresh</button>
        </div>
      </header>

      {!data.shippoReady && (
        <ol className="list-decimal space-y-1 rounded-2xl border border-brand-navy/10 bg-white p-5 pl-9 text-sm text-brand-navy/70">
          <li>Assign a provisioned Key to each order (type the Key ID from the drive).</li>
          <li>
            Download the Pirate Ship CSV and import it at{" "}
            <a href="https://ship.pirateship.com/ship" target="_blank" rel="noreferrer" className="text-brand-blue hover:underline">pirateship.com</a>{" "}
            (or copy one address). Express orders → Priority Mail Express Flat Rate Envelope; everything else → Ground Advantage.
          </li>
          <li>Print the labels, pack each Key with its setup card, drop off at USPS.</li>
          <li>Paste each tracking number into its order and press Shipped: the customer gets the tracking email.</li>
          <li>When USPS shows delivered, press &ldquo;Mark delivered&rdquo; under Recently shipped (no auto-tracking without Shippo).</li>
        </ol>
      )}

      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-navy/55">To ship</h2>
        {data.queue.length === 0 && <p className="rounded-2xl border border-brand-navy/10 bg-white p-5 text-sm text-brand-navy/55">Nothing to ship. 🎉</p>}
        {data.queue.map((o) => (
          <QueueCard
            key={o.id}
            o={o}
            stock={data.stock.keys}
            shippoReady={data.shippoReady}
            notice={notice?.id === o.id ? notice : null}
            isBusy={(a) => isBusy(o.id, a)}
            btn={btn}
            onAssign={(keyId) => act(o.id, "assign", { key_id: keyId }, `Key ${keyId} assigned.`)}
            onLabel={() => buyLabel(o)}
            onShipped={(manual) => act(o.id, "shipped", manual, "Marked shipped. Customer emailed.")}
          />
        ))}
      </section>

      {data.problems.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-red-600">Delivery problems</h2>
          {data.problems.map((o) => (
            <div key={o.id} className="flex flex-wrap items-start justify-between gap-4 rounded-2xl border border-red-200 bg-white p-5">
              <div className="space-y-1">
                <p className="font-semibold">{o.label} · {o.email}</p>
                <p className="text-sm">
                  <Badge tone="bad">{o.fulfillment_status}</Badge> {o.fulfillment_note}
                </p>
                <p className="text-sm text-brand-navy/60">Key {o.key_id} · {o.carrier} {o.tracking_number}</p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <button
                  disabled={isBusy(o.id, "reship")}
                  onClick={() => {
                    const note = window.prompt("Why reship? (saved on the order)") ?? "";
                    if (window.confirm(`Lock Key ${o.key_id} and ship a new one?`)) void act(o.id, "reship", { note }, "Requeued with a new Key.");
                  }}
                  className={`${btn} bg-brand-navy text-white`}
                >
                  Lock old Key & reship
                </button>
                <a href={`mailto:${o.email}`} className="text-sm text-brand-blue hover:underline">Email customer</a>
                {notice?.id === o.id && <p className={`text-sm ${notice.bad ? "text-red-600" : "text-[#1a7a47]"}`}>{notice.text}</p>}
              </div>
            </div>
          ))}
        </section>
      )}

      <section className="rounded-2xl border border-brand-navy/10 bg-white p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-navy/55">Recently shipped</h2>
        {data.recent.length === 0 ? (
          <p className="mt-3 text-sm text-brand-navy/55">Nothing shipped yet.</p>
        ) : (
          <div className="-mx-2 mt-3 overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="text-brand-navy/55">
                <tr>
                  <th className="px-2 py-1.5 font-medium">Shipped (PT)</th>
                  <th className="px-2 py-1.5 font-medium">Customer</th>
                  <th className="px-2 py-1.5 font-medium">Key</th>
                  <th className="px-2 py-1.5 font-medium">Tracking</th>
                  <th className="px-2 py-1.5 font-medium">Status</th>
                  <th className="px-2 py-1.5" />
                </tr>
              </thead>
              <tbody>
                {data.recent.map((o) => (
                  <tr key={o.id} className="border-t border-brand-navy/5">
                    <td className="whitespace-nowrap px-2 py-1.5">{when(o.shipped_at)}</td>
                    <td className="max-w-[200px] truncate px-2 py-1.5">{o.email}</td>
                    <td className="px-2 py-1.5 font-mono text-xs">{o.key_id}</td>
                    <td className="px-2 py-1.5">
                      {o.tracking_url ? <a href={o.tracking_url} target="_blank" rel="noreferrer" className="text-brand-blue hover:underline">{o.tracking_number}</a> : o.tracking_number}
                    </td>
                    <td className="px-2 py-1.5">
                      <Badge tone={o.fulfillment_status === "delivered" ? "good" : "plain"}>{o.fulfillment_status}</Badge>
                    </td>
                    <td className="space-x-3 whitespace-nowrap px-2 py-1.5 text-right">
                      {o.fulfillment_status === "shipped" && (
                        <button disabled={isBusy(o.id, "delivered")} onClick={() => void act(o.id, "delivered", undefined, "Marked delivered.")} className="text-brand-blue hover:underline">
                          Mark delivered
                        </button>
                      )}
                      <button
                        disabled={isBusy(o.id, "reship")}
                        onClick={() => {
                          const note = window.prompt("Lost or damaged? Why reship (saved on the order)") ?? "";
                          if (note && window.confirm(`Lock Key ${o.key_id} and ship a new one?`)) void act(o.id, "reship", { note }, "Requeued with a new Key.");
                        }}
                        className="text-brand-navy/50 hover:underline"
                      >
                        Reship
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

function QueueCard({
  o,
  stock,
  shippoReady,
  notice,
  isBusy,
  btn,
  onAssign,
  onLabel,
  onShipped,
}: {
  o: Order;
  stock: { id: string; serial: string | null }[];
  shippoReady: boolean;
  notice: { text: string; bad?: boolean } | null;
  isBusy: (action: string) => boolean;
  btn: string;
  onAssign: (keyId: string) => unknown;
  onLabel: () => unknown;
  onShipped: (manual?: { carrier: string; tracking_number: string }) => unknown;
}) {
  const [keyInput, setKeyInput] = useState("");
  const [tracking, setTracking] = useState("");
  const hasLabel = o.fulfillment_status === "label_created";

  return (
    <div className={`grid gap-4 rounded-2xl border bg-white p-5 md:grid-cols-[1.2fr_1fr_1.4fr] ${o.shipping_method === "express" ? "border-brand-yellow ring-2 ring-brand-yellow/60" : "border-brand-navy/10"}`}>
      <div className="space-y-1">
        <div className="flex flex-wrap items-center gap-2">
          {o.shipping_method === "express" ? <Badge tone="hot">EXPRESS</Badge> : <Badge>Standard</Badge>}
          {o.kind === "replacement" && <Badge tone="bad">Replacement</Badge>}
          {o.shipping_method === "express" && <span className="text-xs font-semibold">Pack in a USPS Priority Mail Express Flat Rate Envelope (free at USPS)</span>}
          <span className="text-xs text-brand-navy/55">paid {when(o.paid_at)}</span>
        </div>
        <p className="font-semibold">{o.label}</p>
        <p className="truncate text-sm text-brand-navy/60">{o.email}</p>
      </div>

      <AddressBlock s={o.shipping} />

      <div className="space-y-2">
        {/* 1. Key */}
        {o.key_id ? (
          <p className="text-sm">
            Key <span className="rounded bg-brand-navy/5 px-1.5 py-0.5 font-mono font-semibold">{o.key_id}</span>
          </p>
        ) : (
          <p className="text-sm font-semibold text-red-600">No Key yet: provision drives, then assign one.</p>
        )}
        {!hasLabel && (
          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              if (keyInput.trim()) void onAssign(keyInput.trim());
            }}
          >
            <input
              list={`stock-${o.id}`}
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value)}
              placeholder={o.key_id ? "Use a different Key…" : "Key ID from the drive"}
              className="min-w-0 flex-1 rounded-full border border-brand-navy/15 px-3 py-1.5 font-mono text-xs"
            />
            <datalist id={`stock-${o.id}`}>
              {stock.map((k) => <option key={k.id} value={k.id} />)}
            </datalist>
            <button disabled={isBusy("assign") || !keyInput.trim()} className={`${btn} border border-brand-navy/15`}>Assign</button>
          </form>
        )}

        {/* 2. Label */}
        {hasLabel ? (
          <p className="text-sm">
            {o.carrier} {o.tracking_number} ·{" "}
            {o.label_url && <a href={o.label_url} target="_blank" rel="noreferrer" className="font-semibold text-brand-blue hover:underline">Print label</a>}
          </p>
        ) : (
          shippoReady && (
            <button disabled={!o.key_id || isBusy("label")} onClick={() => void onLabel()} className={`${btn} bg-brand-blue text-white`}>
              {isBusy("label") ? "Buying label…" : `Buy ${o.shipping_method === "express" ? "Express" : "Ground Advantage"} label`}
            </button>
          )
        )}

        {/* 3. Shipped */}
        {hasLabel ? (
          <button disabled={isBusy("shipped")} onClick={() => void onShipped()} className={`${btn} bg-brand-navy text-white`}>
            Mark shipped (emails tracking)
          </button>
        ) : (
          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              if (tracking.trim()) void onShipped({ carrier: "USPS", tracking_number: tracking.trim() });
            }}
          >
            <input
              value={tracking}
              onChange={(e) => setTracking(e.target.value)}
              placeholder="…or USPS tracking # (label bought elsewhere)"
              className="min-w-0 flex-1 rounded-full border border-brand-navy/15 px-3 py-1.5 text-xs"
            />
            <button disabled={!o.key_id || !tracking.trim() || isBusy("shipped")} className={`${btn} border border-brand-navy/15`}>Shipped</button>
          </form>
        )}
        {o.fulfillment_note && <p className="text-xs text-brand-navy/50">{o.fulfillment_note}</p>}
        {notice && <p className={`text-sm ${notice.bad ? "text-red-600" : "text-[#1a7a47]"}`}>{notice.text}</p>}
      </div>
    </div>
  );
}
