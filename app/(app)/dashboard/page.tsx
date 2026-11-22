import { Suspense } from "react";
import type { Metadata } from "next";
import DashboardClient from "@/components/sections/dashboard-client";
import { clampQty, getPlan, planLabel } from "@/lib/site";

export const metadata: Metadata = { title: "Dashboard — SuperVM" };

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

async function Dashboard({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  // Checkout sends ?plan=<day|week>&qty=N after a (simulated) payment.
  const planId = one(params.plan);
  let purchase: { label: string; days: number } | null = null;
  if (planId) {
    const plan = getPlan(planId);
    const qty = clampQty(plan, Number(one(params.qty) ?? 1));
    purchase = { label: planLabel(plan, qty), days: qty * plan.days };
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
