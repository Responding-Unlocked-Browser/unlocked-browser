import { Suspense } from "react";
import { auth } from "@clerk/nextjs/server";
import CouponsClient from "@/components/admin/coupons-client";

async function Coupons() {
  await auth.protect();
  return <CouponsClient />;
}

export default function CouponsPage() {
  return (
    <Suspense fallback={<p className="py-24 text-center text-brand-navy/60">Loading coupons…</p>}>
      <Coupons />
    </Suspense>
  );
}
