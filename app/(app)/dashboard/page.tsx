import { Suspense } from "react";
import type { Metadata } from "next";
import DashboardClient from "@/components/sections/dashboard-client";
import { getPass, maxDays, minDays } from "@/lib/site";

export const metadata: Metadata = { title: "Dashboard — SuperVM" };

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

async function Dashboard({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  const activated = one(params.activated);
  // Checkout sends either ?activated=<passId> or ?activated=<N>d for a custom length; ?days=N also works.
  const customDays = activated?.match(/^(\d+)d$/)?.[1];
  const daysParam = Number(customDays ?? one(params.days));

  let purchase: { label: string; days: number } | null = null;
  if (Number.isFinite(daysParam) && daysParam > 0) {
    const days = Math.round(Math.min(maxDays, Math.max(minDays, daysParam)));
    purchase = { label: `${days}-day membership`, days };
  } else if (activated) {
    const pass = getPass(activated);
    purchase = { label: `${pass.name} membership`, days: pass.days };
  }

  return <DashboardClient purchase={purchase} />;
}

export default function DashboardPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <Suspense fallback={<DashboardClient purchase={null} />}>
      <Dashboard searchParams={searchParams} />
    </Suspense>
  );
}
