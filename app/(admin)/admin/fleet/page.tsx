import { Suspense } from "react";
import { auth } from "@clerk/nextjs/server";
import FleetClient from "@/components/admin/fleet-client";

async function Fleet() {
  await auth.protect();
  return <FleetClient />;
}

export default function FleetPage() {
  return (
    <Suspense fallback={<p className="py-24 text-center text-brand-navy/60">Loading cloud PCs…</p>}>
      <Fleet />
    </Suspense>
  );
}
