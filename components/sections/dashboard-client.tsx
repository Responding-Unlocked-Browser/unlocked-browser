"use client";

// Customer dashboard: plain and honest. Shows their real order and Key (from /me/purchase and /me/keys),
// what to do next, and lets them lock a lost Key. No demo data.

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@clerk/nextjs";
import { Check, Loader2 } from "lucide-react";
import { api } from "@/lib/api";
import { shippingDays, site } from "@/lib/site";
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

const STEPS = [
  { id: "preparing", label: "Ordered" },
  { id: "shipped", label: "On its way" },
  { id: "delivered", label: "Arrived" },
  { id: "paired", label: "Ready to use" },
] as const;

// What the customer should know / do at each stage, in one sentence.
const NEXT: Record<Key["status"], string> = {
  preparing: `We're getting your Key ready. It ships free and usually arrives in ${shippingDays}. We'll email you when it ships.`,
  shipped: "Your Key is in the mail. When it arrives, plug it into your laptop.",
  delivered: "Your Key has arrived. Plug it into your laptop and choose a password. It will only work on that laptop.",
  paired: "Your Key is set up. Plug it in, open the app on the Key, and click Connect. LockDown Browser is on the other side, in a datacenter, none the wiser.",
  locked: "This Key is locked and can't be used any more.",
};

const btn = "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors disabled:opacity-50";

function Box({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={cn("rounded-2xl border border-brand-navy/10 bg-white p-6", className)}>
      <h2 className="text-lg font-semibold">{title}</h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}

function KeyCard({ k }: { k: Key }) {
  const router = useRouter();
  const { getToken } = useAuth();
  const [confirming, setConfirming] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const locked = k.status === "locked";
  const step = STEPS.findIndex((s) => s.id === k.status);
  // Only real web links (blocks javascript: and other schemes).
  const tracking = (() => {
    try {
      const u = new URL(k.order?.tracking_url ?? "");
      return u.protocol === "https:" || u.protocol === "http:" ? u.toString() : null;
    } catch {
      return null;
    }
  })();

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
    <Box title="Your Key">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="font-mono text-lg font-semibold">{k.id}</p>
        <p className="text-sm text-brand-navy/60">
          {k.days} {k.days === 1 ? "day" : "days"} on this Key · they start when you first plug it in
        </p>
      </div>

      {!locked && (
        <ol className="mt-5 grid grid-cols-4 gap-2" aria-label="Where your Key is">
          {STEPS.map((s, i) => (
            <li key={s.id} aria-current={i === step ? "step" : undefined}>
              <div className={cn("h-1.5 rounded-full", i <= step ? "bg-brand-blue" : "bg-brand-navy/10")} />
              <p className={cn("mt-2 text-sm", i === step ? "font-semibold" : i < step ? "text-brand-navy/70" : "text-brand-navy/40")}>
                {i < step && <Check className="mr-1 inline size-3.5" aria-hidden />}
                {s.label}
              </p>
            </li>
          ))}
        </ol>
      )}

      <p className="mt-5 rounded-xl bg-brand-ice px-4 py-3">{NEXT[k.status]}</p>

      {tracking && !locked && k.status === "shipped" && (
        <p className="mt-3 text-sm">
          Tracking{k.order?.carrier ? ` (${k.order.carrier})` : ""}:{" "}
          <a href={tracking} target="_blank" rel="noreferrer" className="font-medium text-brand-blue underline">
            {k.order?.tracking_number ?? "follow your package"}
          </a>
        </p>
      )}

      {/* Lost Key */}
      <div className="mt-6 border-t border-brand-navy/10 pt-4 text-sm">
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
            <p>Order a replacement Key. Your days move to the new one, and it ships to you.</p>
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

export default function DashboardClient({
  firstName,
  email,
  purchase,
  justPaid,
  keys,
  loadError,
}: {
  firstName: string | null;
  email: string | null;
  purchase: Purchase;
  justPaid: boolean;
  keys: Key[];
  loadError: boolean;
}) {
  const active = keys.filter((k) => k.status !== "locked" || !k.replaced_by);

  return (
    <div className="mx-auto max-w-3xl space-y-5 px-5 py-10 sm:px-8">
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
        <p role="status" className="flex items-start gap-2 rounded-2xl border border-[#2FBF71]/30 bg-[#2FBF71]/10 px-4 py-3">
          <Check className="mt-0.5 size-4 shrink-0 text-[#1a7a47]" />
          <span>
            <strong>Payment received: {purchase.label}.</strong> We sent a receipt to your email.
          </span>
        </p>
      )}

      {loadError && (
        <p role="alert" className="rounded-2xl bg-brand-butter px-4 py-3">
          We couldn&apos;t load your order just now. Refresh the page in a minute.
        </p>
      )}

      {!loadError && keys.length === 0 && !purchase && (
        <Box title="You don't have any days yet">
          <p>Buy a day or a week of Windows. Your USB Key ships free, and your days start when you first plug it in.</p>
          <Link href="/pricing" className={cn(btn, "mt-4 bg-brand-navy text-white hover:bg-brand-blue")}>
            See prices
          </Link>
        </Box>
      )}

      {purchase && keys.length === 0 && (
        <Box title="Your order">
          <p>
            <strong>{purchase.label}</strong> of Windows. {purchase.status === "paid" ? "Paid. We're getting your Key ready." : "Waiting for payment to go through."}
          </p>
        </Box>
      )}

      {active.map((k) => (
        <KeyCard key={k.id} k={k} />
      ))}

      <Box title="How it works">
        <ol className="list-decimal space-y-1.5 pl-5">
          <li>Your Key arrives in the mail.</li>
          <li>Plug it into your laptop and choose a password. The Key then works only on that laptop.</li>
          <li>Open the app on the Key and click Connect. Windows opens with your apps.</li>
        </ol>
      </Box>

      <Box title="Need help?">
        <p>
          Email{" "}
          <a href={`mailto:${site.email}`} className="font-medium text-brand-blue underline">
            {site.email}
          </a>{" "}
          and we&apos;ll get back to you.
        </p>
      </Box>
    </div>
  );
}
