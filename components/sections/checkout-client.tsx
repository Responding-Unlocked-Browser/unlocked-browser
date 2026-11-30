"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { GraduationCap, Loader2, Lock, LockKeyhole, MailCheck, Minus, Plus, Truck } from "lucide-react";
import { useAuth } from "@clerk/nextjs";
import { capture } from "@/lib/analytics";
import { api } from "@/lib/api";
import { SuperKey } from "@/components/brand/super-key";
import { clampQty, getPlan, planLabel, plans, priceFor, shippingFor, studentDiscount } from "@/lib/site";
import { cn } from "@/lib/utils";

type Props = { planId?: string; qty?: number; studentResult?: "verified" | "expired" };

export default function CheckoutClient({ planId, qty: initialQty = 1, studentResult }: Props) {
  const plan = getPlan(planId);
  const { getToken } = useAuth();
  const [qty, setQty] = useState(clampQty(plan, initialQty));

  // student discount: the server decides; this only mirrors its answer
  const [studentEmail, setStudentEmail] = useState<string | null>(null);
  const [schoolEmail, setSchoolEmail] = useState("");
  const [linkSent, setLinkSent] = useState(false);
  const [studentBusy, setStudentBusy] = useState(false);
  const [studentError, setStudentError] = useState(studentResult === "expired" ? "That link expired. Send a new one." : "");

  const [agreed, setAgreed] = useState(false);
  const [paying, setPaying] = useState(false);
  const [payError, setPayError] = useState("");

  const student = !!studentEmail;
  const fullPrice = priceFor(plan, qty);
  const total = priceFor(plan, qty, student);
  const name = planLabel(plan, qty);
  const shipping = shippingFor(plan);
  const money = (n: number) => (Number.isInteger(n) ? `$${n}` : `$${n.toFixed(2)}`);

  useEffect(() => {
    api("/student/status")
      .then((r) => r.json())
      .then((d) => d.verified && setStudentEmail(d.email))
      .catch(() => {});
  }, []);

  useEffect(() => {
    capture("checkout_viewed", { plan: plan.id });
  }, [plan.id]);

  const sendStudentLink = async (e: React.FormEvent) => {
    e.preventDefault();
    setStudentBusy(true);
    setStudentError("");
    const res = await api("/student/start", {
      method: "POST",
      body: JSON.stringify({ email: schoolEmail, next: `/checkout?plan=${plan.id}&qty=${qty}` }),
    }).catch(() => null);
    setStudentBusy(false);
    if (res?.ok) {
      setLinkSent(true);
      capture("student_link_sent");
    } else {
      setStudentError((await res?.json().catch(() => null))?.error ?? "Couldn't send the email. Try again.");
    }
  };

  const pay = async () => {
    setPaying(true);
    setPayError("");
    capture("checkout_started", { plan: plan.id, qty, student, total });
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
          <div className="flex items-center gap-6 bg-brand-navy px-6 py-6 text-white sm:px-8">
            <SuperKey className="w-36 shrink-0 sm:w-48" title="Your Unlocked Key" />
            <div>
              <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{name} of Windows</h1>
              <p className="mt-1 flex items-center gap-2 text-white/75">
                <Truck className="size-4 text-brand-yellow" aria-hidden /> {shipping ? `Key ships for ${money(shipping)}` : "Key ships free"}
              </p>
              <p className="mt-1 text-sm text-white/60">Your own Windows virtual machine in the cloud. Install your software and get to work.</p>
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

            {/* student discount */}
            <div className="rounded-2xl bg-brand-butter p-5 text-brand-navy">
              <p className="flex items-center gap-2 font-semibold">
                <GraduationCap className="size-5" aria-hidden />
                {student ? "Student discount applied: 50% off" : "Student? Get 50% off"}
              </p>
              {student ? (
                <p className="mt-1 text-sm">Verified {studentEmail}.</p>
              ) : linkSent ? (
                <p className="mt-2 flex items-start gap-2 text-sm">
                  <MailCheck className="mt-0.5 size-4 shrink-0" aria-hidden />
                  We emailed a link to {schoolEmail}. Open it on this device and you&apos;ll come back here with 50% off.
                </p>
              ) : (
                <form className="mt-3 flex gap-2" onSubmit={sendStudentLink}>
                  <input
                    type="email"
                    required
                    value={schoolEmail}
                    onChange={(e) => {
                      setSchoolEmail(e.target.value);
                      setStudentError("");
                    }}
                    placeholder="you@school.edu"
                    aria-label="School email"
                    className="h-11 min-w-0 flex-1 rounded-full border border-brand-navy/15 bg-white px-4 text-sm outline-none focus:border-brand-blue"
                  />
                  <button
                    type="submit"
                    disabled={studentBusy}
                    className="h-11 rounded-full bg-brand-navy px-5 text-sm font-semibold text-white hover:bg-brand-blue disabled:opacity-60"
                  >
                    {studentBusy ? "Sending…" : "Email me a link"}
                  </button>
                </form>
              )}
              {studentError && (
                <p role="alert" className="mt-2 text-sm text-[#E5484D]">
                  {studentError}
                </p>
              )}
            </div>

            <p className="flex items-start gap-2 rounded-2xl bg-brand-ice px-4 py-3 text-sm text-brand-navy">
              <LockKeyhole className="mt-0.5 size-4 shrink-0 text-brand-blue" aria-hidden />
              You&apos;ll set your Key password the first time you plug it in. The Key then pairs to that one laptop.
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
              <dd className="font-medium tabular-nums">${fullPrice}</dd>
            </div>
            {student && (
              <div className="flex justify-between gap-4">
                <dt>Student discount ({studentDiscount * 100}%)</dt>
                <dd className="font-medium tabular-nums">−${fullPrice - total}</dd>
              </div>
            )}
            <div className="flex justify-between gap-4">
              <dt>Unlocked Key</dt>
              <dd className="font-medium">Included</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>Standard shipping{shipping ? " (free with a week pass)" : ""}</dt>
              <dd className="font-medium tabular-nums">{shipping ? money(shipping) : "Free"}</dd>
            </div>
            <div className="flex justify-between border-t border-border pt-3 text-base">
              <dt className="font-semibold">Total today</dt>
              <dd className="font-semibold tabular-nums">{money(total + shipping)}</dd>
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
              . <strong>All sales are final: no refunds, no returns.</strong> I ask you to start right away (prepare and ship my
              Key) and understand I can&apos;t cancel once you do. The charge shows as UNLOCKEDBROWSER.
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
            <Lock className="size-3.5 shrink-0" aria-hidden /> Secure payment by Stripe. You add your shipping address there.
          </p>
        </div>
      </div>
    </section>
  );
}
