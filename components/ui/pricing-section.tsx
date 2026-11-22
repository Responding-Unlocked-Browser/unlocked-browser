import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Section, SectionHeading } from "@/components/brand/section-heading";
import { membershipPerks, plans, studentPrice, type Plan } from "@/lib/site";
import { cn } from "@/lib/utils";

function PlanCard({ plan }: { plan: Plan }) {
  const popular = !!plan.popular;
  return (
    <div
      className={cn(
        "flex flex-col rounded-3xl border bg-card p-8",
        popular ? "border-brand-blue ring-1 ring-brand-blue" : "border-border",
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-2xl font-semibold tracking-tight">{plan.name}</h3>
        {popular && <span className="rounded-full bg-brand-ice px-3 py-1 text-sm font-semibold text-brand-blue">Most picked</span>}
      </div>
      <p className="mt-1 text-muted-foreground">{plan.blurb}</p>

      <div className="mt-6">
        <p className="flex items-baseline gap-2">
          <span className="text-6xl font-semibold tracking-tight">${studentPrice(plan.price)}</span>
          <span className="text-lg text-muted-foreground">/ {plan.unit}</span>
        </p>
        <p className="mt-3 text-sm text-muted-foreground">
          With a school email. Without one: ${plan.price} / {plan.unit}.
        </p>
      </div>

      <Link
        href={`/checkout?plan=${plan.id}`}
        className={cn(
          "mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 font-semibold transition-colors",
          popular ? "bg-brand-yellow text-brand-navy hover:bg-brand-amber" : "bg-brand-navy text-white hover:bg-brand-blue",
        )}
      >
        Buy {plan.unit}s <ArrowRight className="size-4" />
      </Link>
    </div>
  );
}

export interface PricingSectionProps {
  id?: string;
}

export default function PricingSection({ id }: PricingSectionProps) {
  return (
    <Section id={id}>
      <SectionHeading
        eyebrow="Pricing"
        title={
          <>
            Cheaper than a Windows laptop. Also cheaper than <mark className="marker">retaking the class</mark>.
          </>
        }
        description="Student pricing, verified with a school email at checkout. The USB Key and free shipping are included. One window, one Windows 10 PC. No subscription, no auto-renewal, no “Pro” tier for the Connect button."
      />

      <div className="mx-auto mt-12 grid max-w-3xl gap-5 md:grid-cols-2">
        {plans.map((plan) => (
          <PlanCard key={plan.id} plan={plan} />
        ))}
      </div>

      <ul className="mx-auto mt-8 flex max-w-3xl flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
        {membershipPerks.map((perk) => (
          <li key={perk} className="flex items-center gap-1.5">
            <Check className="size-4 text-brand-blue" aria-hidden />
            {perk}
          </li>
        ))}
      </ul>
      <p className="mx-auto mt-6 max-w-3xl text-center text-sm text-muted-foreground">
        Your days start when you pair the Key, not when you order it. Nothing ticks while it&apos;s in the mail.
      </p>
    </Section>
  );
}

export { PricingSection };
