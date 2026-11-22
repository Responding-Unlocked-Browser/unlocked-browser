"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { TimelineContent } from "@/components/ui/timeline-animation";
import NumberFlow from "@number-flow/react";
import {
  Calendar,
  CheckCheck,
  Cpu,
  HardDrive,
  History,
  KeyRound,
  LifeBuoy,
  MonitorSmartphone,
} from "lucide-react";
import { motion } from "motion/react";
import { useRef, useState, type ReactNode } from "react";
import { maxDays, minDays, passes, priceForDays, pricePerDay, shippingDays } from "@/lib/site";

function featureIcon(text: string): ReactNode {
  const t = text.toLowerCase();
  if (t.includes("days of access")) return <Calendar size={20} />;
  if (t.includes("key")) return <KeyRound size={20} />;
  if (t.includes("storage")) return <HardDrive size={20} />;
  if (t.includes("support")) return <LifeBuoy size={20} />;
  if (t.includes("snapshot") || t.includes("backup")) return <History size={20} />;
  if (t.includes("gpu") || t.includes("windows")) return <Cpu size={20} />;
  return <MonitorSmartphone size={20} />;
}

const INCLUDES = [
  "Every pass includes:",
  "A new SuperVM Key, shipped free",
  "Pairs to one computer — can't be cloned",
  "One click into Windows 11 Pro",
];

type Mode = "passes" | "custom";

const ModeSwitch = ({ onSwitch }: { onSwitch: (mode: Mode) => void }) => {
  const [selected, setSelected] = useState<Mode>("passes");

  const handleSwitch = (value: Mode) => {
    setSelected(value);
    onSwitch(value);
  };

  const pill = (value: Mode, label: ReactNode) => (
    <button
      type="button"
      onClick={() => handleSwitch(value)}
      aria-pressed={selected === value}
      className={`relative z-10 w-fit sm:h-12 h-10 flex-shrink-0 rounded-full sm:px-6 px-3 sm:py-2 py-1 font-medium transition-colors ${
        selected === value ? "text-white" : "text-muted-foreground hover:text-black"
      }`}
    >
      {selected === value && (
        <motion.span
          layoutId={"mode-switch"}
          className="absolute top-0 left-0 sm:h-12 h-10 w-full rounded-full border-4 shadow-sm shadow-blue-600 border-blue-600 bg-gradient-to-t from-blue-500 via-blue-400 to-blue-600"
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        />
      )}
      {label}
    </button>
  );

  return (
    <div className="flex justify-center">
      <div className="relative z-50 mx-auto flex w-fit rounded-full bg-neutral-50 border border-gray-200 p-1">
        {pill("passes", <span className="relative">Passes</span>)}
        {pill(
          "custom",
          <span className="relative flex items-center gap-2">
            Custom length
            <span className="rounded-full bg-blue-50 px-2 py-0.5 text-xs font-medium text-black">
              {minDays}–{maxDays} days
            </span>
          </span>,
        )}
      </div>
    </div>
  );
};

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
    <Card className="mx-auto max-w-xl border-neutral-200 bg-white ring-2 ring-blue-500">
      <CardHeader className="text-left">
        <h3 className="text-2xl font-semibold text-gray-900">Choose your own length</h3>
        <p className="text-sm text-gray-600">
          Need Windows for an odd number of days? Pick exactly how long. Your SuperVM Key ships
          loaded with that many days — key and shipping included.
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div className="inline-flex rounded-full border border-gray-200 bg-neutral-50 p-1 text-sm">
            {(["days", "weeks"] as const).map((u) => (
              <button
                key={u}
                type="button"
                aria-pressed={unit === u}
                onClick={() => {
                  setUnit(u);
                  if (u === "weeks") setDays(Math.max(7, Math.round(days / 7) * 7));
                }}
                className={`rounded-full px-4 py-1.5 font-medium capitalize transition-colors ${
                  unit === u ? "bg-blue-600 text-white" : "text-gray-600 hover:text-black"
                }`}
              >
                {u}
              </button>
            ))}
          </div>
          <label className="flex items-center gap-2 text-sm text-gray-600">
            <input
              type="number"
              min={min}
              max={max}
              value={amount}
              onChange={(e) => setAmount(parseInt(e.target.value, 10))}
              className="w-20 rounded-lg border border-gray-300 bg-white px-2 py-1.5 text-right text-base font-semibold text-gray-900 tabular-nums"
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
          className="w-full accent-blue-600"
          aria-label={`Number of ${unit}`}
        />
        <div className="flex items-end justify-between">
          <div>
            <span className="text-4xl font-semibold text-gray-900">
              $<NumberFlow value={price} className="text-4xl font-semibold" />
            </span>
            <span className="ml-1 text-gray-600">/{days} days</span>
            <p className="text-xs text-gray-500">${(price / days).toFixed(2)}/day · key ships in {shippingDays}</p>
          </div>
          <Link
            href={`/checkout?days=${days}`}
            className="rounded-xl border border-blue-400 bg-gradient-to-t from-blue-500 to-blue-600 px-6 py-3 text-lg text-white shadow-lg shadow-blue-500"
          >
            Buy {days} days
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}

export interface PricingSectionProps {
  /** Smaller top padding and no full-screen height, for embedding on the landing page. */
  compact?: boolean;
  /** Override the heading text before the highlighted word. */
  heading?: string;
  /** Highlighted word at the end of the heading. */
  highlight?: string;
  /** Sub-heading under the title. */
  subheading?: string;
  id?: string;
}

export default function PricingSection({
  compact = false,
  heading = "Pick how many days you",
  highlight = "need",
  subheading = "Choose how many days or weeks you need. We ship your SuperVM Key, you plug it in, and you\u2019re one click from Windows. Key and shipping included.",
  id,
}: PricingSectionProps) {
  const [mode, setMode] = useState<Mode>("passes");
  const pricingRef = useRef<HTMLDivElement>(null);

  const revealVariants = {
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      transition: { delay: i * 0.25, duration: 0.5 },
    }),
    hidden: { filter: "blur(10px)", y: -20, opacity: 0 },
  };

  return (
    <section
      id={id}
      className={`px-4 ${compact ? "py-20" : "pt-20 pb-16 min-h-screen"} mx-auto relative overflow-hidden bg-neutral-100`}
      ref={pricingRef}
    >
      <div
        className="pointer-events-none absolute top-0 left-[10%] right-[10%] w-[80%] h-full z-0"
        style={{
          backgroundImage: `radial-gradient(circle at center, #206ce8 0%, transparent 70%)`,
          opacity: 0.6,
          mixBlendMode: "multiply",
        }}
      />

      <div className="relative text-center mb-6 max-w-3xl mx-auto">
        <TimelineContent
          as="h2"
          animationNum={0}
          timelineRef={pricingRef}
          customVariants={revealVariants}
          className="md:text-6xl sm:text-4xl text-3xl font-medium text-gray-900 mb-4"
        >
          {heading}{" "}
          <TimelineContent
            as="span"
            animationNum={1}
            timelineRef={pricingRef}
            customVariants={revealVariants}
            className="border border-dashed border-blue-500 px-2 py-1 rounded-xl bg-blue-100 inline-block"
          >
            {highlight}
          </TimelineContent>
        </TimelineContent>

        <TimelineContent
          as="p"
          animationNum={2}
          timelineRef={pricingRef}
          customVariants={revealVariants}
          className="sm:text-base text-sm text-gray-600 sm:w-[70%] w-[85%] mx-auto"
        >
          {subheading}
        </TimelineContent>
      </div>

      <TimelineContent
        as="div"
        animationNum={3}
        timelineRef={pricingRef}
        customVariants={revealVariants}
        className="relative"
      >
        <ModeSwitch onSwitch={setMode} />
      </TimelineContent>

      {mode === "custom" ? (
        <div className="relative py-6">
          <CustomLength />
        </div>
      ) : (
      <div className="relative grid md:grid-cols-2 xl:grid-cols-4 max-w-7xl gap-4 py-6 mx-auto">
        {passes.map((pass, index) => {
          const total = pass.price;
          const href = `/checkout?pass=${pass.id}`;
          return (
            <TimelineContent
              key={pass.id}
              as="div"
              animationNum={4 + index}
              timelineRef={pricingRef}
              customVariants={revealVariants}
            >
              <Card
                className={`relative h-full border-neutral-200 ${
                  pass.popular ? "ring-2 ring-blue-500 bg-blue-50" : "bg-white"
                }`}
              >
                <CardHeader className="text-left">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-2xl font-semibold text-gray-900 mb-2">{pass.name}</h3>
                    {pass.popular ? (
                      <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-medium whitespace-nowrap">
                        Popular
                      </span>
                    ) : (
                      <span className="bg-emerald-50 border border-emerald-300 text-emerald-700 px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap">
                        Key included
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mb-4">{pass.blurb}</p>
                  <div className="flex items-baseline">
                    <span className="text-4xl font-semibold text-gray-900">
                      $<NumberFlow value={total} className="text-4xl font-semibold" />
                    </span>
                    <span className="text-gray-600 ml-1">/{pass.days} days</span>
                  </div>
                  <p className="text-xs text-gray-500">
                    ${pricePerDay(pass)}/day · key ships in {shippingDays}
                  </p>
                </CardHeader>

                <CardContent className="pt-0">
                  <Link
                    href={href}
                    className={`block w-full text-center mb-6 p-4 text-lg rounded-xl text-white ${
                      pass.popular
                        ? "bg-gradient-to-t from-blue-500 to-blue-600 shadow-lg shadow-blue-500 border border-blue-400"
                        : "bg-gradient-to-t from-neutral-900 to-neutral-600 shadow-lg shadow-neutral-900 border border-neutral-700"
                    }`}
                  >
                    Get {pass.days} days
                  </Link>
                  <ul className="space-y-2 font-semibold py-5">
                    {pass.features.map((feature) => (
                      <li key={feature} className="flex items-center">
                        <span className="text-neutral-800 grid place-content-center mt-0.5 mr-3">
                          {featureIcon(feature)}
                        </span>
                        <span className="text-sm text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {!compact && (
                    <div className="space-y-3 pt-4 border-t border-neutral-200">
                      <h4 className="font-medium text-base text-gray-900 mb-3">{INCLUDES[0]}</h4>
                      <ul className="space-y-2 font-semibold">
                        {INCLUDES.slice(1).map((feature) => (
                          <li key={feature} className="flex items-center">
                            <span className="h-6 w-6 bg-green-50 border border-blue-500 rounded-full grid place-content-center mt-0.5 mr-3">
                              <CheckCheck className="h-4 w-4 text-blue-500" />
                            </span>
                            <span className="text-sm text-gray-600">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TimelineContent>
          );
        })}
      </div>
      )}
    </section>
  );
}

export { PricingSection };
