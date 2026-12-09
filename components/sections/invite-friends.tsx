"use client";

// Dashboard → Invite friends. Data: GET /me/referral (code is created on first load).
import Link from "next/link";
import { useEffect, useState } from "react";
import { Check, Copy, Gift } from "lucide-react";
import { useAuth } from "@clerk/nextjs";
import { api } from "@/lib/api";
import { referral } from "@/lib/referral";
import { cn } from "@/lib/utils";

type Data = {
  code: string;
  link: string;
  people: number;
  sales: number;
  rate: number;
  next: { at: number; rate: number } | null;
  earnedCents: number;
  paidCents: number;
  owedCents: number;
};

const usd = (cents: number) => `$${(cents / 100).toFixed(cents % 100 ? 2 : 0)}`;
const pct = (r: number) => `${Math.round(r * 100)}%`;

export default function InviteFriends() {
  const { getToken } = useAuth();
  const [data, setData] = useState<Data | null>(null);
  const [failed, setFailed] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let live = true;
    (async () => {
      const res = await api("/me/referral", { token: await getToken().catch(() => null) }).catch(() => null);
      const json = res?.ok ? ((await res.json().catch(() => null)) as Data | null) : null;
      if (!live) return;
      if (json) setData(json);
      else setFailed(true);
    })();
    return () => {
      live = false;
    };
  }, [getToken]);

  const copy = async () => {
    if (!data) return;
    await navigator.clipboard.writeText(data.link).catch(() => null);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="rounded-3xl border border-brand-navy/10 bg-white p-6 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h2 className="flex items-center gap-2 text-lg font-semibold">
          <Gift className="size-5 text-brand-blue" aria-hidden />
          Invite friends, earn cash
        </h2>
        <span className="rounded-full bg-brand-butter px-3 py-1 text-xs font-semibold">Launch offer</span>
      </div>
      <p className="mt-2 text-brand-navy/70">
        Friends get {referral.friendDiscountPct}% off their first order with your code. You earn up to 20% of everything they buy.{" "}
        <Link href="/referrals" className="font-medium text-brand-blue underline">
          How it works
        </Link>
      </p>

      {failed && <p className="mt-4 text-sm text-brand-navy/60">We couldn&apos;t load your code just now. Refresh in a minute.</p>}
      {!data && !failed && <p className="mt-4 text-sm text-brand-navy/60">Loading your code…</p>}

      {data && (
        <>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <span className="rounded-xl bg-brand-ice px-4 py-2.5 font-mono text-lg font-semibold tracking-widest">{data.code}</span>
            <button
              type="button"
              onClick={copy}
              className="inline-flex items-center gap-2 rounded-full bg-brand-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-blue"
            >
              {copied ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
              {copied ? "Link copied" : "Copy your link"}
            </button>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: "People brought", value: String(data.people) },
              { label: "Your rate now", value: pct(data.rate) },
              { label: "Earned", value: usd(data.earnedCents) },
              { label: "To be paid", value: usd(data.owedCents) },
            ].map((s) => (
              <div key={s.label} className="rounded-2xl bg-brand-ice p-4">
                <p className="text-xs font-semibold text-brand-navy/55">{s.label}</p>
                <p className="mt-1 text-xl font-semibold tabular-nums">{s.value}</p>
              </div>
            ))}
          </div>

          {data.next && (
            <div className="mt-4">
              <div className="h-2 overflow-hidden rounded-full bg-brand-ice">
                <div className={cn("h-full rounded-full bg-brand-blue")} style={{ width: `${Math.min(100, (data.people / (data.next.at - 1)) * 100)}%` }} />
              </div>
              <p className="mt-1.5 text-sm text-brand-navy/60">
                {data.next.at - data.people} more paying {data.next.at - data.people === 1 ? "person" : "people"} and all your referral sales earn{" "}
                {pct(data.next.rate)}.
              </p>
            </div>
          )}
          {data.paidCents > 0 && <p className="mt-2 text-sm text-brand-navy/60">Paid to you so far: {usd(data.paidCents)}.</p>}
        </>
      )}
    </section>
  );
}
