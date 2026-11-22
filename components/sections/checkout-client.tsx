"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { CheckCircle2, LockKeyhole, Truck } from "lucide-react";
import { LiquidCheckout } from "@/components/ui/liquid-glass-checkout";
import { SuperKey } from "@/components/brand/super-key";
import { getPass, passes, priceForDays, shippingDays } from "@/lib/site";
import { cn } from "@/lib/utils";

type Props = { passId?: string; days?: number };

const fields = [
  { name: "name", label: "Full name", autoComplete: "name", wide: true },
  { name: "address", label: "Street address", autoComplete: "street-address", wide: true },
  { name: "city", label: "City", autoComplete: "address-level2" },
  { name: "zip", label: "ZIP / Postcode", autoComplete: "postal-code" },
  { name: "country", label: "Country", autoComplete: "country-name", wide: true },
] as const;

export default function CheckoutClient({ passId, days: customDays }: Props) {
  const router = useRouter();
  const pass = customDays ? null : getPass(passId);
  const days = pass ? pass.days : customDays!;
  const total = pass ? pass.price : priceForDays(days);
  const name = pass ? `${pass.name} membership` : `${days}-day membership`;
  const activated = pass ? pass.id : `${days}d`;

  const [address, setAddress] = useState<Record<string, string>>({});
  const [shippingError, setShippingError] = useState("");
  const [done, setDone] = useState(false);

  const missing = fields.filter((f) => !address[f.name]?.trim());

  const onPay = async () => {
    if (missing.length) {
      setShippingError(`Add your ${missing[0].label.toLowerCase()} so we can ship your Key.`);
      throw new Error("Add a shipping address first.");
    }
    setShippingError("");
    await new Promise((r) => setTimeout(r, 1500));
    setDone(true);
    window.setTimeout(() => router.push(`/dashboard?activated=${activated}`), 2400);
  };

  return (
    <section className="min-h-[calc(100dvh-80px)] w-full bg-brand-ice/60 px-5 py-16 text-foreground sm:px-8 lg:py-20">
      <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-[minmax(0,400px)_minmax(0,1fr)]">
        <aside className="space-y-5">
          {/* order summary — the Key is the product */}
          <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
            <div className="relative bg-brand-navy px-6 pb-5 pt-6 text-white">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_50%_45%,rgba(108,149,255,0.35),transparent_70%)]"
              />
              <span className="relative text-xs font-semibold uppercase tracking-[0.18em] text-brand-yellow">Order summary</span>
              <SuperKey float className="relative mx-auto mt-4 max-w-[260px]" title="Your SuperVM Key" />
              <p className="relative mt-3 flex items-center justify-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium">
                <Truck className="size-4 shrink-0 text-brand-yellow" />
                Your Key ships free in {shippingDays}
              </p>
            </div>

            <div className="p-6">
              <h1 className="text-2xl font-semibold tracking-tight">{name}</h1>
              <p className="text-sm text-muted-foreground">
                {days} days of Windows 11 Pro · ${(total / days).toFixed(2)}/day
              </p>

              <dl className="mt-6 space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <dt>{name}</dt>
                  <dd className="font-medium tabular-nums">${total}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt>SuperVM Key</dt>
                  <dd className="rounded-full bg-brand-butter px-2 py-0.5 text-xs font-semibold text-brand-navy">Included</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt>Shipping</dt>
                  <dd className="font-medium">Free</dd>
                </div>
                <div className="flex justify-between border-t border-border pt-3 text-base">
                  <dt className="font-semibold">Total today</dt>
                  <dd className="font-semibold tabular-nums">${total}</dd>
                </div>
              </dl>

              <p className="mt-5 flex items-start gap-2 rounded-2xl bg-brand-ice px-3 py-2.5 text-sm text-brand-navy">
                <LockKeyhole className="mt-0.5 size-4 shrink-0 text-brand-blue" />
                You&apos;ll set your Key password the first time you plug it in. The Key then pairs to that one laptop.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
                <span className="mr-1">Change membership:</span>
                {passes.map((p) => (
                  <Link
                    key={p.id}
                    href={`/checkout?pass=${p.id}`}
                    className={cn(
                      "rounded-full border px-2.5 py-1 font-medium transition-colors",
                      pass?.id === p.id
                        ? "border-brand-yellow bg-brand-yellow text-brand-navy"
                        : "border-border hover:border-brand-blue hover:text-brand-blue",
                    )}
                  >
                    {p.name}
                  </Link>
                ))}
                <Link
                  href="/pricing#custom-days"
                  className={cn(
                    "rounded-full border px-2.5 py-1 font-medium transition-colors",
                    !pass ? "border-brand-yellow bg-brand-yellow text-brand-navy" : "border-border hover:border-brand-blue hover:text-brand-blue",
                  )}
                >
                  Custom
                </Link>
              </div>
            </div>
          </div>

          <form
            className="rounded-3xl border border-border bg-card p-6 shadow-sm"
            onSubmit={(e: FormEvent) => e.preventDefault()}
            aria-labelledby="ship-heading"
          >
            <h2 id="ship-heading" className="text-sm font-semibold">
              Ship my Key to
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {fields.map((f) => (
                <label
                  key={f.name}
                  className={cn("flex flex-col gap-1 text-xs font-medium text-muted-foreground", "wide" in f && f.wide && "col-span-2")}
                >
                  {f.label}
                  <input
                    name={f.name}
                    autoComplete={`shipping ${f.autoComplete}`}
                    value={address[f.name] ?? ""}
                    onChange={(e) => {
                      setAddress((a) => ({ ...a, [f.name]: e.target.value }));
                      setShippingError("");
                    }}
                    disabled={done}
                    className="h-11 rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none transition-colors focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                  />
                </label>
              ))}
            </div>
            {shippingError && (
              <p role="alert" className="mt-3 text-sm text-[#E5484D]">
                {shippingError}
              </p>
            )}
          </form>
        </aside>

        <div className="flex flex-col items-center gap-6 lg:sticky lg:top-24">
          <LiquidCheckout
            key={`${activated}-${total}`}
            amount={total}
            currency="USD"
            merchant="SuperVM"
            note="Test mode · no real charge"
            resetAfter={0}
            onPay={onPay}
          />
          {done && (
            <p role="status" className="flex items-center gap-2 rounded-full bg-card px-4 py-2 text-sm font-medium shadow-sm ring-1 ring-border">
              <CheckCircle2 className="size-4 text-brand-blue" />
              You&apos;re in — your Key ships in {shippingDays}. Taking you to your dashboard…
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
