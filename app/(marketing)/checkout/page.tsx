import { Suspense } from "react";
import type { Metadata } from "next";
import CheckoutClient from "@/components/sections/checkout-client";
import { clampQty, getPlan } from "@/lib/site";

export const metadata: Metadata = {
  title: "Checkout | Responding Unlocked Browser",
  description: "Days of Windows in the cloud, unlocked by a USB Key that ships free with a week pass. Students get 50% off. LockDown Browser is welcome.",
};

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

async function Checkout({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  const plan = getPlan(one(sp.plan));
  const qty = clampQty(plan, Number(one(sp.qty) ?? 1));
  const student = one(sp.student);
  return (
    <CheckoutClient
      key={plan.id}
      planId={plan.id}
      qty={qty}
      studentResult={student === "verified" || student === "expired" ? student : undefined}
    />
  );
}

export default function CheckoutPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <Suspense fallback={<div className="min-h-[80vh] bg-brand-ice/60" />}>
      <Checkout searchParams={searchParams} />
    </Suspense>
  );
}
