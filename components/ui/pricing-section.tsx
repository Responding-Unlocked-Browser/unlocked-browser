"use client";

import Link from "next/link";
import NumberFlow from "@number-flow/react";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { TimelineContent } from "@/components/ui/timeline-animation";
import { SuperKey } from "@/components/brand/super-key";
import { Section, SectionHeading } from "@/components/brand/section-heading";
import {
  maxDays,
  membershipPerks,
  minDays,
  passes,
  priceForDays,
  pricePerDay,
  shippingDays,
  type Pass,
} from "@/lib/site";
import { cn } from "@/lib/utils";

const reveal = {
  visible: (i: number) => ({ y: 0, opacity: 1, filter: "blur(0px)", transition: { delay: i * 0.12, duration: 0.5 } }),
  hidden: { y: 16, opacity: 0, filter: "blur(6px)" },
};

const lengthLabel: Record<Pass["id"], string> = {
  month: "30 days",
  semester: "About 4 months",
  year: "12 months",
};

/* ---------- the product shot ---------- */

function MembershipCard({ pass }: { pass: Pass }) {
  const popular = !!pass.popular;
  return (
    <div
      className={cn(
        "relative flex h-full flex-col rounded-3xl border bg-card p-7",
        popular ? "border-transparent ring-2 ring-brand-yellow shadow-[0_24px_60px_-30px_rgba(10,22,51,0.45)] lg:-translate-y-3" : "border-border",
      )}
    >
      {popular && (
        <span className="absolute -top-3 left-7 rounded-full bg-brand-yellow px-3 py-1 text-xs font-semibold text-brand-navy shadow-sm">
          Most popular
        </span>
      )}

      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-2xl font-semibold tracking-tight text-foreground">{pass.name}</h3>
          <p className="mt-1 text-sm font-medium text-brand-blue">{lengthLabel[pass.id]}</p>
        </div>
        <SuperKey
          className="w-20 shrink-0 -rotate-6"
          colorway={popular ? "sun" : "midnight"}
          shadow={false}
          live={false}
          title="SuperVM Key included"
        />
      </div>

      <p className="mt-4 text-sm text-muted-foreground">{pass.blurb}</p>

      <div className="mt-6 flex items-baseline gap-1.5">
        <span className="text-5xl font-semibold tracking-tight text-foreground tabular-nums">${pass.price}</span>
        <span className="text-sm text-muted-foreground">/ {pass.days} days</span>
      </div>
      <p className="mt-1 text-sm text-muted-foreground">
        <span className="font-semibold text-foreground">${pricePerDay(pass)}</span> a day · Key ships free
      </p>

      <Link
        href={`/checkout?pass=${pass.id}`}
        className={cn(
          "mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue",
          popular
            ? "bg-brand-yellow text-brand-navy hover:bg-brand-amber"
            : "bg-brand-navy text-white hover:bg-brand-blue",
        )}
      >
        Join — Key included <ArrowRight className="size-4" />
      </Link>

      <ul className="mt-7 space-y-3 border-t border-border pt-6">
        {pass.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-sm text-foreground">
            <span className="mt-0.5 grid size-5 shrink-0 place-content-center rounded-full bg-brand-ice text-brand-blue">
              <Check className="size-3.5" strokeWidth={3} />
            </span>
            {feature}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- custom length ---------- */
function CustomLength() {
  const [unit, setUnit] = useState<"days" | "weeks">("weeks");
  const [days, setDays] = useState(14);
  const amount = unit === "weeks" ? Math.max(1, Math.round(days / 7)) : days;
  const min = unit === "weeks" ? Math.ceil(minDays / 7) : minDays;
  const max = unit === "weeks" ? Math.floor(maxDays / 7) : maxDays;
  const setAmount = (n: number) => {
    const clamped = Math.max(min, Math.min(max, Number.isFinite(n) ? n : min));
    setDays(unit === "weeks" ? clamped * 7 : clamped);
  };
  const price = priceForDays(days);

  return (
    <div className="mx-auto mt-6 max-w-2xl rounded-3xl border border-border bg-card p-6 sm:p-8">
      <div className="flex flex-col gap-1">
        <h3 className="text-xl font-semibold tracking-tight text-foreground">Pick your own length</h3>
        <p className="text-sm text-muted-foreground">
          Between {minDays} and {maxDays} days. Your SuperVM Key still ships free in {shippingDays}.
        </p>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex rounded-full border border-border bg-background p-1 text-sm" role="group" aria-label="Unit">
          {(["days", "weeks"] as const).map((u) => (
            <button
              key={u}
              type="button"
              aria-pressed={unit === u}
              onClick={() => {
                setUnit(u);
                if (u === "weeks") setDays(Math.max(7, Math.round(days / 7) * 7));
              }}
              className={cn(
                "rounded-full px-4 py-1.5 font-medium capitalize transition-colors",
                unit === u ? "bg-brand-navy text-white" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {u}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-sm text-muted-foreground">
          <input
            type="number"
            min={min}
            max={max}
            value={amount}
            onChange={(e) => setAmount(parseInt(e.target.value, 10))}
            className="w-20 rounded-xl border border-border bg-background px-2 py-1.5 text-right text-base font-semibold text-foreground tabular-nums outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
            aria-label={`Number of ${unit}`}
          />
          {unit}
        </label>
      </div>

      <input
        type="range"
        min={min}
        max={max}
        value={amount}
        onChange={(e) => setAmount(parseInt(e.target.value, 10))}
        className="mt-5 w-full accent-brand-blue"
        aria-label={`Number of ${unit}`}
      />

      <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-4xl font-semibold tracking-tight text-foreground tabular-nums">
              $<NumberFlow value={price} />
            </span>
            <span className="text-sm text-muted-foreground">/ {days} days</span>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">${(price / days).toFixed(2)} a day · Key included</p>
        </div>
        <Link
          href={`/checkout?days=${days}`}
          className="inline-flex h-12 items-center gap-2 rounded-full bg-brand-yellow px-6 text-sm font-semibold text-brand-navy transition-colors hover:bg-brand-amber focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
        >
          Join for {days} days <ArrowRight className="size-4" />
        </Link>
      </div>
    </div>
  );
}

export interface PricingSectionProps {
  /** Landing-page embed: tighter, links to /pricing instead of the custom picker. */
  compact?: boolean;
  id?: string;
}

export default function PricingSection({ compact = false, id }: PricingSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [custom, setCustom] = useState(false);

  // Deep link (/pricing#custom-days, e.g. from checkout) opens the picker.
  useEffect(() => {
    if (compact) return;
    const sync = () => {
      if (window.location.hash === "#custom-days") setCustom(true);
    };
    const raf = requestAnimationFrame(sync);
    window.addEventListener("hashchange", sync);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("hashchange", sync);
    };
  }, [compact]);

  return (
    <Section id={id} className="overflow-hidden">
      <div ref={ref}>
        <TimelineContent as="div" animationNum={0} timelineRef={ref} customVariants={reveal}>
          <SectionHeading
            eyebrow="Pricing"
            title={<>Pick how long you need <mark className="marker">Windows</mark>.</>}
            description="Every membership includes the USB Key, free shipping and your cloud Windows PC."
          />
        </TimelineContent>

        {/* memberships */}
        <div className="mt-16 grid gap-6 md:grid-cols-3 lg:mt-20">
          {passes.map((pass, i) => (
            <TimelineContent key={pass.id} as="div" animationNum={2 + i} timelineRef={ref} customVariants={reveal}>
              <MembershipCard pass={pass} />
            </TimelineContent>
          ))}
        </div>

        {/* everything included */}
        <TimelineContent
          as="div"
          animationNum={5}
          timelineRef={ref}
          customVariants={reveal}
          className="mt-10 rounded-3xl bg-brand-ice p-6 sm:p-8"
        >
          <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-blue">Everything included</h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {membershipPerks.map((perk) => (
              <li key={perk} className="flex items-start gap-2.5 text-sm font-medium text-brand-navy">
                <span className="mt-0.5 grid size-5 shrink-0 place-content-center rounded-full bg-brand-yellow text-brand-navy">
                  <Check className="size-3.5" strokeWidth={3} />
                </span>
                {perk}
              </li>
            ))}
          </ul>
        </TimelineContent>

        {/* custom length */}
        <div id="custom-days" className="mt-10 scroll-mt-28 text-center">
          {compact ? (
            <Link
              href="/pricing#custom-days"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue hover:underline"
            >
              Need a specific number of days? <ArrowRight className="size-4" />
            </Link>
          ) : (
            <>
              <button
                type="button"
                aria-expanded={custom}
                aria-controls="custom-days-panel"
                onClick={() => setCustom((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-brand-blue hover:text-brand-blue"
              >
                Need a specific number of days?
                <ChevronDown className={cn("size-4 transition-transform", custom && "rotate-180")} />
              </button>
              <AnimatePresence initial={false}>
                {custom && (
                  <motion.div
                    id="custom-days-panel"
                    key="custom"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="overflow-hidden text-left"
                  >
                    <CustomLength />
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          )}
        </div>
      </div>
    </Section>
  );
}

export { PricingSection };
