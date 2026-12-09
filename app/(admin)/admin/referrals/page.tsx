import { Suspense } from "react";
import { auth } from "@clerk/nextjs/server";
import ReferralsClient from "@/components/admin/referrals-client";

async function Referrals() {
  await auth.protect();
  return <ReferralsClient />;
}

export default function ReferralsPage() {
  return (
    <Suspense fallback={<p className="py-24 text-center text-brand-navy/60">Loading referrals…</p>}>
      <Referrals />
    </Suspense>
  );
}
