import Link from "next/link";
import { referral } from "@/lib/referral";

/** Home page: one line about the referral program (launch offer). */
export default function ReferralBand() {
  return (
    <section className="bg-brand-navy px-5 py-16 text-white sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6">
        <div>
          <p className="text-sm font-semibold text-brand-yellow">Launch offer</p>
          <h2 className="mt-2 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Bring friends. Earn up to <span className="text-brand-yellow">20%</span> of what they buy.
          </h2>
          <p className="mt-2 text-white/70">They get {referral.friendDiscountPct}% off their first order. You get paid in cash.</p>
        </div>
        <Link
          href="/referrals"
          className="inline-flex h-12 items-center rounded-full bg-brand-yellow px-6 font-semibold text-brand-navy transition-colors hover:bg-brand-amber"
        >
          How referrals work
        </Link>
      </div>
    </section>
  );
}
