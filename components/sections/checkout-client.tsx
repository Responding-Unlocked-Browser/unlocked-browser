"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { CheckCircle2, KeyRound, LockKeyhole, Truck } from "lucide-react";
import { LiquidCheckout } from "@/components/ui/liquid-glass-checkout";
import { LogoMark } from "@/components/site/logo";
import { getPass, passes, priceForDays, shippingDays } from "@/lib/site";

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
  const name = pass ? pass.name : `${days} days`;
  const activated = pass ? pass.id : `${days}d`;

  const [address, setAddress] = useState<Record<string, string>>({});
  const [shippingError, setShippingError] = useState("");
  const [done, setDone] = useState(false);

  const missing = fields.filter((f) => !address[f.name]?.trim());

  const onPay = async () => {
    if (missing.length) {
      setShippingError(`Add your ${missing[0].label.toLowerCase()} so we can ship your key.`);
      throw new Error("Add a shipping address first.");
    }
    setShippingError("");
    await new Promise((r) => setTimeout(r, 1500));
    setDone(true);
    window.setTimeout(() => router.push(`/dashboard?activated=${activated}`), 2400);
  };

  return (
    <section className="min-h-[calc(100dvh-80px)] w-full bg-[#DCEBF5] px-4 py-16 text-[#0B132B]">
      <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)]">
        <aside className="space-y-5">
          <div className="rounded-3xl border border-white/60 bg-white/50 p-6 shadow-sm backdrop-blur">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#0B132B]/50">
              <LogoMark className="size-5 text-[#0B132B]" /> Order summary
            </div>
            <h1 className="mt-3 text-2xl font-semibold tracking-tight">{name} of Windows</h1>
            <p className="text-sm text-[#0B132B]/60">
              {days} days · ${(total / days).toFixed(2)}/day
            </p>

            <dl className="mt-6 space-y-3 text-sm">
              <div className="flex justify-between">
                <dt>Windows 11 Pro cloud PC ({days} days)</dt>
                <dd className="font-medium tabular-nums">${total}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="flex items-center gap-1.5">
                  <KeyRound className="size-4" /> SuperVM Key + shipping
                </dt>
                <dd className="font-medium">Included</dd>
              </div>
              <div className="flex justify-between border-t border-[#0B132B]/10 pt-3 text-base">
                <dt className="font-semibold">Total</dt>
                <dd className="font-semibold tabular-nums">${total}</dd>
              </div>
            </dl>

            <p className="mt-5 flex items-center gap-2 rounded-xl bg-white/70 px-3 py-2 text-sm">
              <Truck className="size-4 shrink-0" /> Your SuperVM Key ships in {shippingDays}
            </p>
            <p className="mt-2 flex items-start gap-2 rounded-xl bg-white/70 px-3 py-2 text-sm">
              <LockKeyhole className="mt-0.5 size-4 shrink-0" />
              You&apos;ll set your key password on first plug-in. The key then pairs to that one computer.
            </p>

            <div className="mt-5 text-xs text-[#0B132B]/60">
              Change length:{" "}
              {passes.map((p) => (
                <span key={p.id}>
                  <Link
                    href={`/checkout?pass=${p.id}`}
                    className={pass?.id === p.id ? "font-semibold underline" : "hover:underline"}
                  >
                    {p.name}
                  </Link>
                  {" · "}
                </span>
              ))}
              <Link href="/pricing" className="hover:underline">
                custom
              </Link>
            </div>
          </div>

          <form
            className="rounded-3xl border border-white/60 bg-white/50 p-6 shadow-sm backdrop-blur"
            onSubmit={(e: FormEvent) => e.preventDefault()}
            aria-labelledby="ship-heading"
          >
            <h2 id="ship-heading" className="text-sm font-semibold">
              Ship my key to
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {fields.map((f) => (
                <label key={f.name} className={`flex flex-col gap-1 text-xs font-medium text-[#0B132B]/70 ${"wide" in f && f.wide ? "col-span-2" : ""}`}>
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
                    className="h-10 rounded-xl border border-[#0B132B]/10 bg-white/80 px-3 text-sm text-[#0B132B] outline-none focus:border-[#00A2FF]"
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
            <p role="status" className="flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm font-medium shadow-sm">
              <CheckCircle2 className="size-4 text-emerald-600" />
              Paid — your key ships in {shippingDays}. Taking you to your dashboard…
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
