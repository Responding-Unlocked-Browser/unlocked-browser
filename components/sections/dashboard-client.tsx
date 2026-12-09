"use client";

// Customer dashboard. Real data only (from /me/purchase, /me/keys, /me/orders):
// the pass (days, countdown), the app downloads, order history.
// ponytail: the backend still stores a pass as a "key" row; the UI never names it.

import Link from "next/link";
import { useEffect, useState } from "react";
import { Check, Download, Package, Power } from "lucide-react";
import { downloads, site } from "@/lib/site";
import { OsLogo } from "@/components/site/os-logos";
import InviteFriends from "@/components/sections/invite-friends";
import { cn } from "@/lib/utils";

export type Purchase = { label: string; days: number; status: string } | null;

export type Key = {
  id: string;
  days: number;
  status: "preparing" | "shipped" | "delivered" | "paired" | "locked";
  created_at: string;
};

export type Order = {
  ref: string;
  label: string;
  days: number;
  amountCents: number;
  paidAt: string | null;
};

const btn = "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors disabled:opacity-50";

const fmt = (t: string | null) => (t ? new Date(t).toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric" }) : null);
const usd = (cents: number) => (cents === 0 ? "Free" : `$${(cents / 100).toFixed(cents % 100 ? 2 : 0)}`);

function Box({ title, icon, children, className }: { title: string; icon?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <section className={cn("rounded-3xl border border-brand-navy/10 bg-white p-6 sm:p-7", className)}>
      <h2 className="flex items-center gap-2 text-lg font-semibold">
        {icon}
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

// ── Download the app ─────────────────────────────────────────────────────────────────────────────

const STEPS = ["Download and open the app.", "Sign in with this account.", "Click Connect. Windows opens in a window."];

function GetTheApp() {
  const [os, setOs] = useState<"mac" | "windows">("mac");
  useEffect(() => {
    const t = setTimeout(() => setOs(/Win/.test(navigator.userAgent) ? "windows" : "mac"), 0);
    return () => clearTimeout(t);
  }, []);
  const other = os === "mac" ? "windows" : "mac";
  const label = { mac: "Mac", windows: "Windows" } as const;
  const Logo = OsLogo[os];

  return (
    <Box title="Connect to Windows" icon={<Download className="size-5 text-brand-blue" aria-hidden />}>
      <ol className="space-y-2">
        {STEPS.map((s, i) => (
          <li key={s} className="flex items-center gap-3">
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand-ice text-sm font-semibold text-brand-blue">{i + 1}</span>
            {s}
          </li>
        ))}
      </ol>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <a href={downloads[os]} download className={cn(btn, "bg-brand-yellow text-brand-navy hover:bg-brand-amber")}>
          <Logo className="size-4" /> Download for {label[os]}
        </a>
        <a href={downloads[other]} download className="text-sm font-medium text-brand-blue underline">
          Download for {label[other]}
        </a>
      </div>
    </Box>
  );
}

// ── Pass summary ─────────────────────────────────────────────────────────────────────────────────

function PassSummary({ days, activated }: { days: number; activated: boolean }) {
  const stats = [
    { label: "Your days", value: String(days), note: days === 1 ? "day of Windows" : "days of Windows" },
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
      <Link href="/pricing" className={cn(btn, "mt-4 w-full bg-brand-navy text-white hover:bg-brand-blue")}>
        Add more days
      </Link>
    </Box>
  );
}

// ── Order history ────────────────────────────────────────────────────────────────────────────────

function OrderHistory({ orders }: { orders: Order[] }) {
  return (
    <Box title="Order history" icon={<Package className="size-5 text-brand-blue" aria-hidden />}>
      <div className="-mx-2 overflow-x-auto">
        <table className="w-full min-w-[420px] text-left text-sm">
          <thead className="text-brand-navy/50">
            <tr>
              <th className="px-2 py-2 font-medium">Date</th>
              <th className="px-2 py-2 font-medium">Order</th>
              <th className="px-2 py-2 font-medium">Item</th>
              <th className="px-2 py-2 font-medium">Paid</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.ref} className="border-t border-brand-navy/5">
                <td className="whitespace-nowrap px-2 py-2.5">{fmt(o.paidAt) ?? "n/a"}</td>
                <td className="px-2 py-2.5 font-mono text-xs">#{o.ref}</td>
                <td className="px-2 py-2.5">{o.label}</td>
                <td className="px-2 py-2.5 tabular-nums">{usd(o.amountCents)}</td>
              </tr>
            ))}
          </tbody>
        </table>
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
  const days = current?.days ?? orders[0]?.days ?? 0;
  const hasPass = !!current || orders.length > 0 || !!purchase;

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
            <strong>Order confirmed: {purchase.label}.</strong> We sent a receipt to your email. Download the app below to connect.
          </span>
        </p>
      )}

      {loadError && (
        <p role="alert" className="rounded-2xl bg-brand-butter px-4 py-3">
          We couldn&apos;t load everything just now. Refresh the page in a minute.
        </p>
      )}

      {!loadError && !hasPass && (
        <Box title="You don't have any days yet">
          <p>Buy a day or a week of Windows. Your days start the first time you connect.</p>
          <Link href="/pricing" className={cn(btn, "mt-4 bg-brand-navy text-white hover:bg-brand-blue")}>
            See prices
          </Link>
        </Box>
      )}

      {/* The download is always shown, whatever the account state. */}
      <div className={cn("grid gap-5", hasPass && "lg:grid-cols-[1.5fr_1fr]")}>
        <GetTheApp />
        {hasPass && <PassSummary days={days} activated={current?.status === "paired"} />}
      </div>

      <InviteFriends />

      {orders.length > 0 && <OrderHistory orders={orders} />}

      <Box title="Need help?">
        <p>
          Email{" "}
          <a href={`mailto:${site.email}`} className="font-medium text-brand-blue underline">
            {site.email}
          </a>{" "}
          and we&apos;ll get back to you. Include your order number.
        </p>
      </Box>
    </div>
  );
}
