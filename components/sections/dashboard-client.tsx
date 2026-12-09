"use client";

// Customer dashboard. Real data only (from /me/purchase, /me/keys, /me/orders):
// the order tracker (made to order → shipped → delivered → activated), how to activate the Key,
// the pass, order history and Key settings (lock a lost Key, order a replacement).

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@clerk/nextjs";
import { AlertTriangle, Check, Copy, ExternalLink, KeyRound, Loader2, Package, PackageCheck, Plug, Power, Truck, Wrench } from "lucide-react";
import { api } from "@/lib/api";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export type Purchase = {
  label: string;
  days: number;
  status: string;
  shipsKey?: boolean;
  shipping?: { status: string | null; carrier: string | null; trackingNumber: string | null; trackingUrl: string | null } | null;
} | null;

export type Key = {
  id: string;
  days: number;
  status: "preparing" | "shipped" | "delivered" | "paired" | "locked";
  created_at: string;
  locked_at: string | null;
  replaced_by: string | null;
  order: { fulfillment_status: string | null; carrier: string | null; tracking_number: string | null; tracking_url: string | null } | null;
};

export type Order = {
  ref: string;
  label: string;
  kind: "pass" | "replacement";
  days: number;
  amountCents: number;
  shippingCents: number;
  paidAt: string | null;
  shipsKey: boolean;
  method: "standard" | "express" | null;
  status: string | null;
  carrier: string | null;
  trackingNumber: string | null;
  trackingUrl: string | null;
  shippedAt: string | null;
  deliveredAt: string | null;
  shipTo: { name: string | null; line1: string; line2: string | null; city: string; state: string; zip: string } | null;
  key: { id: string; status: string; readyAt: string | null } | null;
};

const btn = "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors disabled:opacity-50";

const fmt = (t: string | null, withTime = false) =>
  t
    ? new Date(t).toLocaleString("en-US", { month: "short", day: "numeric", ...(withTime ? { hour: "numeric", minute: "2-digit" } : {}) })
    : null;
const usd = (cents: number) => (cents === 0 ? "Free" : `$${(cents / 100).toFixed(cents % 100 ? 2 : 0)}`);

/** Only real web links (blocks javascript: and other schemes). */
const safeUrl = (u: string | null) => {
  try {
    const url = new URL(u ?? "");
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : null;
  } catch {
    return null;
  }
};

function Box({ title, icon, aside, children, className }: { title: string; icon?: React.ReactNode; aside?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <section className={cn("rounded-3xl border border-brand-navy/10 bg-white p-6 sm:p-7", className)}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-lg font-semibold">
          {icon}
          {title}
        </h2>
        {aside}
      </div>
      <div className="mt-4">{children}</div>
    </section>
  );
}

// ── Order tracker ────────────────────────────────────────────────────────────────────────────────

const TRACK = [
  { label: "Ordered", icon: Package },
  { label: "Building your Key", icon: Wrench },
  { label: "Shipped", icon: Truck },
  { label: "Delivered", icon: PackageCheck },
  { label: "Activated", icon: Power },
] as const;

/** Where a Key-shipping order is: 0 ordered … 4 activated. */
function stepOf(o: Order) {
  if (o.key?.status === "paired") return 4;
  if (o.deliveredAt || o.status === "delivered") return 3;
  if (o.shippedAt || o.status === "shipped") return 2;
  if (o.key || o.status === "label_created") return 1;
  return 0;
}

const STEP_TEXT = [
  "Order received. Every Key is made to order: we build it, test it and register it to you, then it ships. We'll email you the tracking number.",
  "Your Key is built and tested. It goes in the mail next, and you'll get the tracking number by email.",
  "Your Key is in the mail. Follow it with the tracking link below.",
  "Your Key has arrived. Follow the activation steps below to set it up.",
  "All set. Plug your Key in and click Connect whenever you need Windows.",
];

function OrderTracker({ o }: { o: Order }) {
  const step = stepOf(o);
  const problem = o.status === "returned" || o.status === "failed";
  const pct = Math.round(((step + 1) / TRACK.length) * 100);
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setShown(pct), 120); // fill the bar on load
    return () => clearTimeout(t);
  }, [pct]);
  const times = [fmt(o.paidAt, true), fmt(o.key?.readyAt ?? null), fmt(o.shippedAt, true), fmt(o.deliveredAt, true), null];
  const tracking = safeUrl(o.trackingUrl);

  return (
    <section className="overflow-hidden rounded-3xl border border-brand-navy/10 bg-white">
      <div className="bg-brand-navy px-6 py-5 text-white sm:px-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/60">Order #{o.ref}</p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight">{problem ? "Delivery problem" : TRACK[step].label}</h2>
          </div>
          <div className="text-right">
            <p className="text-3xl font-semibold tabular-nums text-brand-yellow">{pct}%</p>
            <p className="text-xs text-white/60">{o.label} · {o.method === "express" ? "Express" : "Standard"} shipping</p>
          </div>
        </div>
        {/* Progress bar */}
        <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-white/15" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Order progress">
          <div className="h-full rounded-full bg-brand-yellow transition-[width] duration-1000 ease-out" style={{ width: `${shown}%` }} />
        </div>
      </div>

      <div className="p-6 sm:p-7">
        {/* Steps */}
        <ol className="grid grid-cols-5 gap-1 sm:gap-3">
          {TRACK.map((s, i) => {
            const done = i < step || (i === step && step === TRACK.length - 1);
            const current = i === step && !done;
            const Icon = s.icon;
            return (
              <li key={s.label} aria-current={current ? "step" : undefined} className="flex flex-col items-center text-center">
                <span
                  className={cn(
                    "relative grid size-10 place-items-center rounded-full border-2 transition-colors sm:size-12",
                    done && "border-brand-blue bg-brand-blue text-white",
                    current && "border-brand-blue bg-brand-ice text-brand-blue",
                    !done && !current && "border-brand-navy/10 bg-white text-brand-navy/30",
                  )}
                >
                  {current && <span className="absolute inset-0 animate-ping rounded-full border-2 border-brand-blue/40" aria-hidden />}
                  {done ? <Check className="size-5" aria-hidden /> : <Icon className="size-5" aria-hidden />}
                </span>
                <span className={cn("mt-2 text-[11px] leading-tight sm:text-sm", current ? "font-semibold" : done ? "text-brand-navy/80" : "text-brand-navy/40")}>{s.label}</span>
                {times[i] && i <= step && <span className="mt-0.5 hidden text-xs text-brand-navy/50 sm:block">{times[i]}</span>}
              </li>
            );
          })}
        </ol>

        {problem ? (
          <p className="mt-6 flex items-start gap-2 rounded-2xl bg-brand-butter px-4 py-3">
            <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden />
            <span>
              USPS couldn&apos;t deliver your Key. We&apos;re on it and will email you. Questions?{" "}
              <a href={`mailto:${site.email}`} className="font-medium text-brand-blue underline">{site.email}</a>
            </span>
          </p>
        ) : (
          <p className="mt-6 rounded-2xl bg-brand-ice px-4 py-3">{STEP_TEXT[step]}</p>
        )}

        {/* Details */}
        <dl className="mt-6 grid gap-5 border-t border-brand-navy/10 pt-5 text-sm sm:grid-cols-3">
          <div>
            <dt className="font-semibold text-brand-navy/50">Ships to</dt>
            <dd className="mt-1 leading-5">
              {o.shipTo ? (
                <>
                  {o.shipTo.name && <>{o.shipTo.name}<br /></>}
                  {o.shipTo.line1}
                  {o.shipTo.line2 ? `, ${o.shipTo.line2}` : ""}
                  <br />
                  {o.shipTo.city}, {o.shipTo.state} {o.shipTo.zip}
                </>
              ) : (
                "n/a"
              )}
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-brand-navy/50">Tracking</dt>
            <dd className="mt-1">
              {o.trackingNumber ? (
                tracking ? (
                  <a href={tracking} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-medium text-brand-blue underline">
                    {o.carrier ?? "USPS"} {o.trackingNumber} <ExternalLink className="size-3.5" aria-hidden />
                  </a>
                ) : (
                  `${o.carrier ?? "USPS"} ${o.trackingNumber}`
                )
              ) : (
                <span className="text-brand-navy/60">Emailed to you when your Key ships</span>
              )}
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-brand-navy/50">Your Key</dt>
            <dd className="mt-1">
              {o.key ? <span className="font-mono font-semibold">{o.key.id}</span> : <span className="text-brand-navy/60">Assigned when it&apos;s built</span>}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

// ── Activation guide ─────────────────────────────────────────────────────────────────────────────

type OS = "windows" | "mac" | "chromebook";
const OS_LABEL: Record<OS, string> = { windows: "Windows", mac: "Mac", chromebook: "Chromebook" };
const FIND_DRIVE: Record<OS, string> = {
  windows: "Open File Explorer. Your Key shows up under This PC as a USB drive.",
  mac: "Open Finder. Your Key shows up in the sidebar under Locations.",
  chromebook: "Open the Files app. Your Key shows up in the sidebar.",
};
const PORT: Record<OS, string> = {
  windows: "Use any USB port. If your laptop only has USB-C, a small USB-C adapter does the job.",
  mac: "Most Macs only have USB-C: plug the Key in with a USB-C adapter.",
  chromebook: "Use any USB port, or a USB-C adapter if that's all you have.",
};

const ACTIVATE = [
  { icon: Plug, title: "Plug in your Key", body: (os: OS) => `${PORT[os]} Use the laptop you plan to use: the Key pairs to the first laptop it's plugged into.` },
  { icon: KeyRound, title: "Open the app on the Key", body: (os: OS) => `${FIND_DRIVE[os]} Open it and launch Responding Unlocked Browser. Nothing to install.` },
  {
    icon: Check,
    title: "Choose your Key password",
    body: () => "Pick a password only you know. It pairs the Key to this laptop for good, so a lost Key is useless to anyone else. We never see it.",
  },
  { icon: Power, title: "Click Connect", body: () => "Windows opens in a window on your laptop. Your days start counting from this first connection." },
];

const CHECK_KEY = "rub-activation-steps";

function ActivationGuide({ ready, activated }: { ready: boolean; activated: boolean }) {
  const [os, setOs] = useState<OS>("windows");
  const [done, setDone] = useState<number[]>([]);

  // Guess their OS, and remember ticked steps on this device (a convenience only).
  useEffect(() => {
    const ua = navigator.userAgent;
    const guess: OS = /CrOS/.test(ua) ? "chromebook" : /Mac/.test(ua) ? "mac" : "windows";
    let saved: number[] = [];
    try {
      saved = JSON.parse(localStorage.getItem(CHECK_KEY) ?? "[]");
    } catch {}
    const t = setTimeout(() => {
      setOs(guess);
      if (Array.isArray(saved)) setDone(saved.filter((n) => typeof n === "number"));
    }, 0);
    return () => clearTimeout(t);
  }, []);

  const toggle = (i: number) => {
    const next = done.includes(i) ? done.filter((n) => n !== i) : [...done, i];
    setDone(next);
    try {
      localStorage.setItem(CHECK_KEY, JSON.stringify(next));
    } catch {}
  };
  const all = activated ? ACTIVATE.map((_, i) => i) : done;

  return (
    <Box
      title="Activate your Key"
      icon={<KeyRound className="size-5 text-brand-blue" aria-hidden />}
      aside={
        <div className="flex rounded-full bg-brand-ice p-1 text-xs font-semibold" role="tablist" aria-label="Your laptop">
          {(Object.keys(OS_LABEL) as OS[]).map((k) => (
            <button
              key={k}
              role="tab"
              aria-selected={os === k}
              onClick={() => setOs(k)}
              className={cn("rounded-full px-3 py-1.5 transition-colors", os === k ? "bg-white text-brand-navy shadow-sm" : "text-brand-navy/60 hover:text-brand-navy")}
            >
              {OS_LABEL[k]}
            </button>
          ))}
        </div>
      }
    >
      {!ready && !activated && (
        <p className="mb-4 rounded-2xl bg-brand-butter px-4 py-3 text-sm">Your Key isn&apos;t here yet. Here&apos;s what you&apos;ll do when it arrives. It takes a couple of minutes.</p>
      )}
      <ol className="space-y-3">
        {ACTIVATE.map((s, i) => {
          const isDone = all.includes(i);
          const Icon = s.icon;
          return (
            <li key={s.title} className={cn("flex gap-4 rounded-2xl border p-4 transition-colors", isDone ? "border-brand-blue/30 bg-brand-ice/60" : "border-brand-navy/10")}>
              <button
                type="button"
                onClick={() => toggle(i)}
                disabled={activated}
                aria-pressed={isDone}
                aria-label={`${isDone ? "Untick" : "Tick"} step ${i + 1}: ${s.title}`}
                className={cn(
                  "grid size-9 shrink-0 place-items-center rounded-full border-2 text-sm font-semibold transition-colors",
                  isDone ? "border-brand-blue bg-brand-blue text-white" : "border-brand-navy/15 text-brand-navy/60 hover:border-brand-blue",
                )}
              >
                {isDone ? <Check className="size-4" aria-hidden /> : i + 1}
              </button>
              <div>
                <p className="flex items-center gap-2 font-semibold">
                  <Icon className="size-4 text-brand-blue" aria-hidden /> {s.title}
                </p>
                <p className="mt-1 text-sm text-brand-navy/70">{s.body(os)}</p>
              </div>
            </li>
          );
        })}
      </ol>
      <p className="mt-4 text-sm text-brand-navy/60">
        Stuck? Email <a href={`mailto:${site.email}`} className="font-medium text-brand-blue underline">{site.email}</a> with your Key ID.
      </p>
    </Box>
  );
}

// ── Pass summary ─────────────────────────────────────────────────────────────────────────────────

/** Download the desktop app: always shown, any account state. */
function DownloadBox() {
  const [os, setOs] = useState<OS>("windows");
  useEffect(() => {
    const ua = navigator.userAgent;
    setOs(/CrOS/.test(ua) ? "chromebook" : /Mac/.test(ua) ? "mac" : "windows");
  }, []);
  return (
    <Box title="Download the app">
      {os === "mac" || os === "windows" ? (
        <p className="text-sm">
          Rather install the app on your {os === "mac" ? "Mac" : "PC"}?{" "}
          <a
            href={os === "mac" ? "/downloads/Responding-Unlocked-Browser-0.3.0.dmg" : "/downloads/Responding-Unlocked-Browser-0.3.0-windows.zip"}
            download
            className="font-medium text-brand-blue underline"
          >
            Download the {os === "mac" ? "Mac app" : "Windows app"}
          </a>{" "}
          — the same app that ships on the Key. You&apos;ll still need your Key to connect.
        </p>
      ) : (
        <p className="text-sm">The app runs straight from your Key — nothing to install on a Chromebook.</p>
      )}
    </Box>
  );
}


function PassSummary({ days, keyId, activated }: { days: number; keyId: string | null; activated: boolean }) {
  const [copied, setCopied] = useState(false);
  const stats = [
    { label: "Days on your Key", value: String(days), note: days === 1 ? "day of Windows" : "days of Windows" },
    { label: "Countdown", value: activated ? "Running" : "Paused", note: activated ? "since your first connection" : "starts at your first connection" },
  ];
  return (
    <Box title="Your pass" icon={<Power className="size-5 text-brand-blue" aria-hidden />}>
      <div className="grid grid-cols-2 gap-3">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl bg-brand-ice p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-brand-navy/50">{s.label}</p>
            <p className="mt-1 text-xl font-semibold tracking-tight sm:text-2xl">{s.value}</p>
            <p className="text-xs text-brand-navy/60">{s.note}</p>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between gap-3 rounded-2xl border border-brand-navy/10 px-4 py-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-navy/50">Key ID</p>
          <p className={cn("truncate text-sm font-semibold", keyId ? "font-mono" : "text-brand-navy/60")}>{keyId ?? "Assigned when your Key is built"}</p>
        </div>
        {keyId && (
          <button
            type="button"
            onClick={() => void navigator.clipboard.writeText(keyId).then(() => setCopied(true))}
            className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-brand-blue hover:underline"
          >
            {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />} {copied ? "Copied" : "Copy"}
          </button>
        )}
      </div>
      <Link href="/pricing" className={cn(btn, "mt-4 w-full bg-brand-yellow text-brand-navy hover:bg-brand-amber")}>
        Add more days
      </Link>
    </Box>
  );
}

// ── Order history ────────────────────────────────────────────────────────────────────────────────

const STATUS_LABEL: Record<string, string> = {
  awaiting_shipment: "Being built",
  label_created: "Ready to ship",
  shipped: "Shipped",
  delivered: "Delivered",
  returned: "Returned",
  failed: "Delivery problem",
  not_needed: "Added to Key",
};

function OrderHistory({ orders }: { orders: Order[] }) {
  return (
    <Box title="Order history" icon={<Package className="size-5 text-brand-blue" aria-hidden />}>
      <div className="-mx-2 overflow-x-auto">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="text-brand-navy/50">
            <tr>
              <th className="px-2 py-2 font-medium">Date</th>
              <th className="px-2 py-2 font-medium">Order</th>
              <th className="px-2 py-2 font-medium">Item</th>
              <th className="px-2 py-2 font-medium">Paid</th>
              <th className="px-2 py-2 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => {
              const status = o.key?.status === "paired" && o.shipsKey ? "Activated" : (STATUS_LABEL[o.status ?? ""] ?? (o.shipsKey ? "Processing" : "Added to Key"));
              const tracking = safeUrl(o.trackingUrl);
              return (
                <tr key={o.ref} className="border-t border-brand-navy/5">
                  <td className="whitespace-nowrap px-2 py-2.5">{fmt(o.paidAt) ?? "n/a"}</td>
                  <td className="px-2 py-2.5 font-mono text-xs">#{o.ref}</td>
                  <td className="px-2 py-2.5">
                    {o.label}
                    {o.shipsKey && <span className="text-brand-navy/50"> + Key{o.method === "express" ? " (express)" : ""}</span>}
                  </td>
                  <td className="px-2 py-2.5 tabular-nums">{usd(o.amountCents + o.shippingCents)}</td>
                  <td className="px-2 py-2.5">
                    <span className={cn("rounded-full px-2 py-0.5 text-xs font-semibold", status === "Delivery problem" || status === "Returned" ? "bg-brand-butter" : "bg-brand-ice text-brand-blue")}>{status}</span>
                    {tracking && o.status === "shipped" && (
                      <a href={tracking} target="_blank" rel="noreferrer" className="ml-2 text-xs text-brand-blue underline">Track</a>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Box>
  );
}

// ── Key settings: lock a lost Key, order a replacement ───────────────────────────────────────────

function KeySettings({ k }: { k: Key }) {
  const router = useRouter();
  const { getToken } = useAuth();
  const [confirming, setConfirming] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const locked = k.status === "locked";

  const call = async (path: string, body?: object) => {
    setBusy(true);
    setError("");
    const res = await api(path, { method: "POST", token: await getToken().catch(() => null), body: JSON.stringify(body ?? {}) }).catch(() => null);
    const data = await res?.json().catch(() => null);
    setBusy(false);
    if (!res?.ok) {
      setError(data?.error ?? "Something went wrong. Try again.");
      return null;
    }
    return data;
  };
  const lock = async () => {
    if (await call(`/me/keys/${k.id}/lock`)) {
      setConfirming(false);
      router.refresh();
    }
  };
  const replace = async () => {
    const data = await call(`/me/keys/${k.id}/replace`, { accept_terms: true });
    if (data?.url) window.location.href = data.url;
  };

  return (
    <Box title={locked ? "Locked Key" : "Key settings"} icon={<KeyRound className="size-5 text-brand-blue" aria-hidden />}>
      <p className="font-mono text-sm font-semibold">{k.id}</p>
      <div className="mt-3 text-sm">
        {!locked && !confirming && (
          <button type="button" onClick={() => setConfirming(true)} className="text-brand-navy/70 underline hover:text-brand-blue">
            Lost your Key? Lock it
          </button>
        )}
        {!locked && confirming && (
          <div className="space-y-3">
            <p>
              Locking turns this Key off for good, so nobody else can use it. You can then order a replacement and your days move to it. This
              can&apos;t be undone.
            </p>
            <div className="flex gap-2">
              <button type="button" onClick={() => setConfirming(false)} className={cn(btn, "border border-brand-navy/15 hover:border-brand-blue")}>
                Cancel
              </button>
              <button type="button" onClick={lock} disabled={busy} className={cn(btn, "bg-brand-navy text-white hover:bg-brand-blue")}>
                {busy && <Loader2 className="size-4 animate-spin" />} Lock my Key
              </button>
            </div>
          </div>
        )}
        {locked && !k.replaced_by && (
          <div className="space-y-3">
            <p>This Key is locked. Order a replacement: your {k.days} {k.days === 1 ? "day moves" : "days move"} to the new one, and it ships to you.</p>
            <label className="flex items-start gap-2">
              <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-1 accent-brand-blue" />
              <span>
                I agree to the{" "}
                <Link href="/terms" target="_blank" className="text-brand-blue underline">
                  Terms
                </Link>
                . All sales are final.
              </span>
            </label>
            <button type="button" onClick={replace} disabled={busy || !agreed} className={cn(btn, "bg-brand-yellow text-brand-navy hover:bg-brand-amber")}>
              {busy && <Loader2 className="size-4 animate-spin" />} Order a replacement
            </button>
          </div>
        )}
        {locked && k.replaced_by && <p className="text-brand-navy/60">Replaced by Key {k.replaced_by}.</p>}
        {error && (
          <p role="alert" className="mt-2 text-[#E5484D]">
            {error}
          </p>
        )}
      </div>
    </Box>
  );
}

// ── Page ─────────────────────────────────────────────────────────────────────────────────────────

export default function DashboardClient({
  firstName,
  email,
  purchase,
  justPaid,
  keys,
  orders,
  loadError,
}: {
  firstName: string | null;
  email: string | null;
  purchase: Purchase;
  justPaid: boolean;
  keys: Key[];
  orders: Order[];
  loadError: boolean;
}) {
  const current = keys.find((k) => k.status !== "locked") ?? null;
  const lockedKeys = keys.filter((k) => k.status === "locked" && !k.replaced_by);
  // The order to track: the newest one that ships a Key and isn't activated yet, else the newest Key order.
  const keyOrders = orders.filter((o) => o.shipsKey);
  const tracked = keyOrders.find((o) => stepOf(o) < 4) ?? keyOrders[0] ?? null;
  const activated = current?.status === "paired";
  const keyHere = !!current && ["delivered", "paired"].includes(current.status);
  const days = current?.days ?? tracked?.days ?? 0;
  const hasAnything = keys.length > 0 || orders.length > 0 || !!purchase;

  return (
    <div className="mx-auto max-w-5xl space-y-5 px-5 py-10 sm:px-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">{firstName ? `Hi ${firstName}` : "Your account"}</h1>
          {email && <p className="text-sm text-brand-navy/60">Signed in as {email}</p>}
        </div>
        <Link href="/pricing" className={cn(btn, "bg-brand-yellow text-brand-navy hover:bg-brand-amber")}>
          Buy more days
        </Link>
      </header>

      {justPaid && purchase && (
        <p role="status" className="flex items-start gap-2 rounded-2xl border border-brand-blue/20 bg-brand-ice px-4 py-3">
          <Check className="mt-0.5 size-4 shrink-0 text-brand-blue" />
          <span>
            <strong>Order confirmed: {purchase.label}.</strong> We sent a receipt to your email.
            {purchase.shipsKey ? " Follow your Key's progress below." : " The days are on your Key."}
          </span>
        </p>
      )}

      {loadError && (
        <p role="alert" className="rounded-2xl bg-brand-butter px-4 py-3">
          We couldn&apos;t load everything just now. Refresh the page in a minute.
        </p>
      )}

      {!loadError && !hasAnything && (
        <Box title="You don't have any days yet">
          <p>Buy a day or a week of Windows. Your USB Key ships free with a week pass, and your days start the first time you connect.</p>
          <Link href="/pricing" className={cn(btn, "mt-4 bg-brand-navy text-white hover:bg-brand-blue")}>
            See prices
          </Link>
        </Box>
      )}

      {tracked && <OrderTracker o={tracked} />}

      {/* Older accounts with a Key but no order row we can show: still say where the Key is. */}
      {!tracked && current && (
        <Box title="Your Key">
          <p className="font-mono font-semibold">{current.id}</p>
        </Box>
      )}

      {(tracked || current) && (
        <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
          <ActivationGuide ready={keyHere} activated={activated} />
          <div className="space-y-5">
            <PassSummary days={days} keyId={current?.id ?? tracked?.key?.id ?? null} activated={activated} />
            {current && <KeySettings k={current} />}
          </div>
        </div>
      )}

      {lockedKeys.map((k) => (
        <KeySettings key={k.id} k={k} />
      ))}

      {orders.length > 0 && <OrderHistory orders={orders} />}

      <DownloadBox />

      <Box title="Need help?">
        <p>
          Email{" "}
          <a href={`mailto:${site.email}`} className="font-medium text-brand-blue underline">
            {site.email}
          </a>{" "}
          and we&apos;ll get back to you. Include your order number or Key ID.
        </p>
      </Box>
    </div>
  );
}
