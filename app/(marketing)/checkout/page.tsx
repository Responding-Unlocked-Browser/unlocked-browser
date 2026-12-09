import { Suspense } from "react";
import type { Metadata } from "next";
import CheckoutClient from "@/components/sections/checkout-client";
import { clampQty, getPlan } from "@/lib/site";

export const metadata: Metadata = {
  title: "Checkout | Responding Unlocked Browser",
  description: "Days or weeks of Windows in the cloud. No subscription.",
};

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

async function Checkout({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  const plan = getPlan(one(sp.plan));
  const qty = clampQty(plan, Number(one(sp.qty) ?? 1));
  return (
    <CheckoutClient key={plan.id} planId={plan.id} qty={qty} />
  );
}

export default function CheckoutPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <Suspense fallback={<div className="min-h-[80vh] bg-brand-ice/60" />}>
      <Checkout searchParams={searchParams} />
    </Suspense>
  );
}
