import { Suspense } from "react";
import { auth } from "@clerk/nextjs/server";
import FleetClient from "@/components/admin/fleet-client";

async function Fleet() {
  await auth.protect();
  return <FleetClient />;
}

export default function FleetPage() {
  return (
    <Suspense fallback={<p className="px-6 py-32 text-center text-brand-navy/60">Loading fleet…</p>}>
      <Fleet />
    </Suspense>
  );
}
