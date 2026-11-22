"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { CheckCircle2, GraduationCap, LockKeyhole, Minus, Plus, Truck } from "lucide-react";
import { LiquidCheckout } from "@/components/ui/liquid-glass-checkout";
import { SuperKey } from "@/components/brand/super-key";
import { clampQty, getPlan, planLabel, plans, priceFor, shippingDays, studentDiscount } from "@/lib/site";
import { cn } from "@/lib/utils";

type Props = { planId?: string; qty?: number };

// Demo check: a real build would email a verification link. School domains vary by country.
const looksLikeSchoolEmail = (email: string) => /@[^@\s]+\.(edu|ac\.[a-z]{2}|edu\.[a-z]{2}|k12\.[a-z]{2}\.us)$/i.test(email.trim());

const fields = [
  { name: "name", label: "Full name", autoComplete: "name", wide: true },
  { name: "address", label: "Street address", autoComplete: "street-address", wide: true },
  { name: "city", label: "City", autoComplete: "address-level2" },
  { name: "zip", label: "ZIP / Postcode", autoComplete: "postal-code" },
  { name: "country", label: "Country", autoComplete: "country-name", wide: true },
] as const;

export default function CheckoutClient({ planId, qty: initialQty = 1 }: Props) {
  const router = useRouter();
  const plan = getPlan(planId);
  const [qty, setQty] = useState(clampQty(plan, initialQty));
  const [schoolEmail, setSchoolEmail] = useState("");
  const [student, setStudent] = useState(false);
  const [studentError, setStudentError] = useState("");
  const fullPrice = priceFor(plan, qty);
  const total = priceFor(plan, qty, student);
  const days = qty * plan.days;
  const name = planLabel(plan, qty);

  const verifyStudent = () => {
    if (looksLikeSchoolEmail(schoolEmail)) {
      setStudent(true);
      setStudentError("");
    } else {
      setStudentError("Use your school email, like name@school.edu.");
    }
  };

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
    window.setTimeout(() => router.push(`/dashboard?plan=${plan.id}&qty=${qty}`), 2400);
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
              <span className="relative text-xs font-semibold text-brand-yellow">Order summary</span>
              <SuperKey float className="relative mx-auto mt-4 max-w-[260px]" title="Your SuperVM Key" />
              <p className="relative mt-3 flex items-center justify-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium">
                <Truck className="size-4 shrink-0 text-brand-yellow" />
                Your Key ships free in {shippingDays}
              </p>
            </div>

            <div className="p-6">
              <h1 className="text-2xl font-semibold tracking-tight">{name} of Windows</h1>
              <p className="text-sm text-muted-foreground">
                {days} {days === 1 ? "day" : "days"} on your cloud Windows PC
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2">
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
                    disabled={done || qty <= 1}
                    className="grid size-8 place-items-center rounded-full hover:bg-brand-ice disabled:opacity-40"
                  >
                    <Minus className="size-4" />
                  </button>
                  <span className="w-8 text-center font-semibold tabular-nums" aria-live="polite">{qty}</span>
                  <button
                    type="button"
                    aria-label={`One more ${plan.unit}`}
                    onClick={() => setQty((q) => clampQty(plan, q + 1))}
                    disabled={done || qty >= plan.max}
                    className="grid size-8 place-items-center rounded-full hover:bg-brand-ice disabled:opacity-40"
                  >
                    <Plus className="size-4" />
                  </button>
                </div>
              </div>

              {/* student discount */}
              <div className="mt-5 rounded-2xl bg-brand-butter p-4 text-brand-navy">
                <p className="flex items-center gap-2 font-semibold">
                  <GraduationCap className="size-5" aria-hidden />
                  {student ? "Student discount applied: 50% off" : "Student? Get 50% off"}
                </p>
                {!student && (
                  <form
                    className="mt-3 flex gap-2"
                    onSubmit={(e) => {
                      e.preventDefault();
                      verifyStudent();
                    }}
                  >
                    <input
                      type="email"
                      value={schoolEmail}
                      onChange={(e) => {
                        setSchoolEmail(e.target.value);
                        setStudentError("");
                      }}
                      placeholder="you@school.edu"
                      aria-label="School email"
                      className="h-10 min-w-0 flex-1 rounded-full border border-brand-navy/15 bg-white px-4 text-sm outline-none focus:border-brand-blue"
                    />
                    <button type="submit" className="h-10 rounded-full bg-brand-navy px-4 text-sm font-semibold text-white hover:bg-brand-blue">
                      Verify
                    </button>
                  </form>
                )}
                {student && <p className="mt-1 text-sm">Verified {schoolEmail}.</p>}
                {studentError && (
                  <p role="alert" className="mt-2 text-sm text-[#E5484D]">
                    {studentError}
                  </p>
                )}
              </div>

              <dl className="mt-6 space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <dt>
                    {qty} × ${plan.price} a {plan.unit}
                  </dt>
                  <dd className="font-medium tabular-nums">${fullPrice}</dd>
                </div>
                {student && (
                  <div className="flex justify-between gap-4">
                    <dt>Student discount ({studentDiscount * 100}%)</dt>
                    <dd className="font-medium tabular-nums">−${fullPrice - total}</dd>
                  </div>
                )}
                <div className="flex justify-between gap-4">
                  <dt>SuperVM Key</dt>
                  <dd className="font-medium">Included</dd>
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
            key={`${plan.id}-${total}`}
            amount={total}
            currency="USD"
            merchant="SuperVM"
            note="Test mode · no real charge"
            resetAfter={0}
            layout="form"
            style={{ flexDirection: "column", gap: 28 }}
            onPay={onPay}
          />
          {done && (
            <p role="status" className="flex items-center gap-2 rounded-full bg-card px-4 py-2 text-sm font-medium shadow-sm ring-1 ring-border">
              <CheckCircle2 className="size-4 text-brand-blue" />
              Payment done. Your Key ships in {shippingDays}. Opening your dashboard…
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
