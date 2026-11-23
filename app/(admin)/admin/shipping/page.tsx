import { Suspense } from "react";
import { auth } from "@clerk/nextjs/server";
import ShippingClient from "@/components/admin/shipping-client";

async function Shipping() {
  await auth.protect();
  return <ShippingClient />;
}

export default function ShippingPage() {
  return (
    <Suspense fallback={<p className="px-6 py-32 text-center text-brand-navy/60">Loading shipping…</p>}>
      <Shipping />
    </Suspense>
  );
}
