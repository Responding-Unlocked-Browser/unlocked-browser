import { Suspense } from "react";
import type { Metadata } from "next";
import CheckoutClient from "@/components/sections/checkout-client";
import { getPass, maxDays, minDays, passes } from "@/lib/site";

export const metadata: Metadata = {
  title: "Checkout — SuperVM",
  description: "Choose your days and we ship your SuperVM Key.",
};

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

async function Checkout({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const rawDays = typeof sp.days === "string" ? parseInt(sp.days, 10) : NaN;
  const passId = typeof sp.pass === "string" ? sp.pass : undefined;

  // ?days=N (custom length) wins over ?pass=<id>; falls back to the popular pass.
  if (Number.isFinite(rawDays) && !passes.some((p) => p.id === passId)) {
    const days = Math.max(minDays, Math.min(maxDays, rawDays));
    return <CheckoutClient days={days} />;
  }
  return <CheckoutClient passId={getPass(passId).id} />;
}

export default function CheckoutPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <Suspense fallback={<div className="min-h-[80vh]" />}>
      <Checkout searchParams={searchParams} />
    </Suspense>
  );
}
