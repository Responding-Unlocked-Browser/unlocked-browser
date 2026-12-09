import type { Metadata } from "next";
import Link from "next/link";
import { referral } from "@/lib/referral";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Referral program | Responding Unlocked Browser",
  description: "Invite friends: they get 10% off their first order, you earn up to 20% of what they buy. Launch offer.",
};

const STEPS = [
  { title: "Get your code", body: "Sign in and open your account. Your code and your link are there." },
  { title: "Share it", body: `Friends who buy with it get ${referral.friendDiscountPct}% off their first order.` },
  { title: "Earn cash", body: "You earn a share of everything they buy, for as long as the launch offer runs." },
];

const RULES = [
  "A person counts once they pay. Signing up alone doesn't count.",
  "Your rate depends on how many paying people you have brought so far. When you reach 51 people, all your referral sales from then on earn 15%; past 100 people, 20%.",
  "You earn on what your friends actually pay, after their discount, before Stripe fees. Each friend stays yours: their later orders count too.",
  "Friends must be signed in to use a code, and only on their first order. You can't use your own code, or create extra accounts to use it.",
  "If an order is refunded or disputed (chargeback), its commission is cancelled.",
  "We pay what you've earned in cash, by hand: we email you to arrange it. We may ask for the details needed to pay you and for tax reporting before paying.",
  "Fake accounts, spam and misleading ads void the commissions they bring.",
  "This is a launch offer. We can change or end it at any time; commission already earned is still paid.",
];

export default function ReferralsPage() {
  return (
    <div className="bg-white">
      <section className="bg-brand-navy px-5 py-24 text-white sm:px-8 lg:py-28">
        <div className="mx-auto max-w-5xl">
          <p className="text-sm font-semibold text-brand-yellow">Referral program · launch offer</p>
          <h1 className="mt-4 max-w-3xl text-balance text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl">
            Bring friends. Earn up to <span className="text-brand-yellow">20%.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/75">
            Your friends get {referral.friendDiscountPct}% off their first order. You get a share of everything they buy, paid in cash.
          </p>
          <Link
            href="/dashboard"
            className="mt-8 inline-flex h-12 items-center rounded-full bg-brand-yellow px-6 font-semibold text-brand-navy transition-colors hover:bg-brand-amber"
          >
            Get your code
          </Link>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8">
        <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-3">
          {referral.tiers.map((t) => (
            <div key={t.people} className="rounded-3xl border border-brand-navy/10 p-7">
              <p className="text-brand-navy/60">{t.people}</p>
              <p className="mt-2 text-5xl font-semibold tracking-tight">{t.pct}%</p>
              <p className="mt-2 text-sm text-brand-navy/60">of their purchases</p>
            </div>
          ))}
        </div>

        <ol className="mx-auto mt-16 grid max-w-5xl gap-6 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <span className="grid size-9 place-items-center rounded-full bg-brand-ice font-semibold text-brand-blue">{i + 1}</span>
              <p className="mt-3 text-xl font-semibold">{s.title}</p>
              <p className="mt-1 text-brand-navy/70">{s.body}</p>
            </li>
          ))}
        </ol>

        <div className="mx-auto mt-16 max-w-3xl">
          <h2 className="text-2xl font-semibold tracking-tight">The rules</h2>
          <ul className="mt-4 list-disc space-y-2 pl-6 leading-relaxed text-brand-navy/80">
            {RULES.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
          <p className="mt-6 text-brand-navy/70">
            Questions? Email{" "}
            <a href={`mailto:${site.email}`} className="font-medium text-brand-blue underline">
              {site.email}
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
