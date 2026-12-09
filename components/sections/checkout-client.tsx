"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Loader2, Lock, Minus, Monitor, Plus } from "lucide-react";
import { useAuth } from "@clerk/nextjs";
import { capture } from "@/lib/analytics";
import { api } from "@/lib/api";
import { clampQty, getPlan, planLabel, plans, priceFor } from "@/lib/site";
import { cn } from "@/lib/utils";

type Props = { planId?: string; qty?: number };

export default function CheckoutClient({ planId, qty: initialQty = 1 }: Props) {
  const plan = getPlan(planId);
  const { getToken } = useAuth();
  const [qty, setQty] = useState(clampQty(plan, initialQty));
  const [agreed, setAgreed] = useState(false);
  const [paying, setPaying] = useState(false);
  const [payError, setPayError] = useState("");

  const total = priceFor(plan, qty);
  const name = planLabel(plan, qty);

  useEffect(() => {
    capture("checkout_viewed", { plan: plan.id });
  }, [plan.id]);

  const pay = async () => {
    setPaying(true);
    setPayError("");
    capture("checkout_started", { plan: plan.id, qty, total });
    const res = await api("/checkout", {
      method: "POST",
      token: await getToken().catch(() => null),
      body: JSON.stringify({ plan: plan.id, qty, accept_terms: agreed }),
    }).catch(() => null);
    const data = await res?.json().catch(() => null);
    if (res?.ok && data?.url) {
      window.location.href = data.url;
      return;
    }
    setPaying(false);
    setPayError(data?.error ?? "Couldn't open payment. Try again.");
  };

  return (
    <section className="min-h-[calc(100dvh-80px)] w-full bg-brand-ice/60 px-5 py-16 text-foreground sm:px-8 lg:py-20">
      <div className="mx-auto grid max-w-5xl items-start gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
        {/* order */}
        <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
          <div className="flex items-center gap-5 bg-brand-navy px-6 py-6 text-white sm:px-8">
            <Monitor className="size-10 shrink-0 text-brand-yellow" aria-hidden />
            <div>
              <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{name} of Windows</h1>
              <p className="mt-1 text-white/75">One Windows PC in the cloud, ready after payment.</p>
            </div>
          </div>

          <div className="space-y-6 p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              {plans.map((p) => (
                <Link
                  key={p.id}
                  href={`/checkout?plan=${p.id}`}
                  className={cn(
                    "rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors",
                    plan.id === p.id ? "border-brand-navy bg-brand-navy text-white" : "border-border hover:border-brand-blue",
                  )}
                >
                  By the {p.unit}
                </Link>
              ))}
              <div className="ml-auto flex items-center gap-1 rounded-full border border-border p-1">
                <button
                  type="button"
                  aria-label={`One less ${plan.unit}`}
                  onClick={() => setQty((q) => clampQty(plan, q - 1))}
                  disabled={paying || qty <= 1}
                  className="grid size-8 place-items-center rounded-full hover:bg-brand-ice disabled:opacity-40"
                >
                  <Minus className="size-4" />
                </button>
                <span className="w-8 text-center font-semibold tabular-nums" aria-live="polite">
                  {qty}
                </span>
                <button
                  type="button"
                  aria-label={`One more ${plan.unit}`}
                  onClick={() => setQty((q) => clampQty(plan, q + 1))}
                  disabled={paying || qty >= plan.max}
                  className="grid size-8 place-items-center rounded-full hover:bg-brand-ice disabled:opacity-40"
                >
                  <Plus className="size-4" />
                </button>
              </div>
            </div>

            <p className="rounded-2xl bg-brand-ice px-4 py-3 text-sm text-brand-navy">
              After payment, download the app from your account, sign in and click Connect. Your days start at your first
              connection.
            </p>
          </div>
        </div>

        {/* total + pay */}
        <div className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8 lg:sticky lg:top-24">
          <h2 className="text-lg font-semibold">Total</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between gap-4">
              <dt>
                {qty} × ${plan.price} a {plan.unit}
              </dt>
              <dd className="font-medium tabular-nums">${total}</dd>
            </div>
            <div className="flex justify-between border-t border-border pt-3 text-base">
              <dt className="font-semibold">Total today</dt>
              <dd className="font-semibold tabular-nums">${total}</dd>
            </div>
          </dl>

          <label className="mt-6 flex cursor-pointer items-start gap-3 rounded-2xl bg-brand-ice px-4 py-3 text-sm text-brand-navy">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-0.5 size-4 shrink-0 accent-brand-blue"
            />
            <span>
              I agree to the{" "}
              <Link href="/terms" target="_blank" className="text-brand-blue underline">
                Terms
              </Link>
              . <strong>All sales are final: no refunds.</strong> I ask you to start right away (set up my cloud PC) and
              understand I can&apos;t cancel once you do. The charge shows as UNLOCKEDBROWSER.
            </span>
          </label>

          <button
            type="button"
            onClick={pay}
            disabled={paying || !agreed}
            className="mt-4 inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-brand-yellow text-base font-semibold text-brand-navy transition-colors hover:bg-brand-amber disabled:opacity-60"
          >
            {paying && <Loader2 className="size-5 animate-spin" aria-hidden />}
            {paying ? "Opening payment…" : `Pay $${total}`}
          </button>
          {payError && (
            <p role="alert" className="mt-3 text-center text-sm text-[#E5484D]">
              {payError}
            </p>
          )}
          <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-sm text-muted-foreground">
            <Lock className="size-3.5 shrink-0" aria-hidden /> Secure payment by Stripe.
          </p>
        </div>
      </div>
    </section>
  );
}
