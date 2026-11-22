import { Suspense } from "react";
import type { Metadata } from "next";
import DashboardClient from "@/components/sections/dashboard-client";
import { clampQty, getPlan, planLabel } from "@/lib/site";
import { api } from "@/lib/api";
import { auth } from "@clerk/nextjs/server";

export const metadata: Metadata = { title: "Dashboard — Responding Unlocked Browser" };

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

async function Dashboard({ searchParams }: { searchParams: SearchParams }) {
  const { getToken } = await auth.protect();
  const params = await searchParams;
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

  // Back from Stripe (?session_id=…) or their latest paid order, from the backend.
  const sessionId = one(params.session_id);
  let purchase: { label: string; days: number } | null = null;
  const res = await api(`/me/purchase${sessionId ? `?session_id=${encodeURIComponent(sessionId)}` : ""}`, {
    token: await getToken(),
    cache: "no-store",
  }).catch(() => null);
  if (res?.ok) purchase = (await res.json()).purchase ?? null;

  // Demo links: ?plan=<day|week>&qty=N
  const planId = one(params.plan);
  if (!purchase && planId) {
    const plan = getPlan(planId);
    const qty = clampQty(plan, Number(one(params.qty) ?? 1));
    purchase = { label: planLabel(plan, qty), days: qty * plan.days };
  }
  return <DashboardClient purchase={purchase} />;
}

export default function DashboardPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-brand-navy" />}>
      <Dashboard searchParams={searchParams} />
    </Suspense>
  );
}
