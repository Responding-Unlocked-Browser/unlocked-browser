import { Suspense } from "react";
import type { Metadata } from "next";
import DashboardClient from "@/components/sections/dashboard-client";
import { clampQty, getPlan, planLabel } from "@/lib/site";
import { db } from "@/lib/server/supabase";
import { auth } from "@clerk/nextjs/server";

export const metadata: Metadata = { title: "Dashboard — SuperVM" };

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

async function Dashboard({ searchParams }: { searchParams: SearchParams }) {
  const { userId } = await auth.protect();
  const params = await searchParams;
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  let purchase: { label: string; days: number } | null = null;

  // Back from Stripe: ?session_id=cs_… → look the order up.
  const sessionId = one(params.session_id);
  const supa = db();
  if (sessionId && supa) {
    const { data } = await supa.from("orders").select("plan, qty, days").eq("stripe_session_id", sessionId).maybeSingle();
    if (data) purchase = { label: planLabel(getPlan(data.plan), data.qty), days: data.days };
  }

  // Signed in: their latest paid order.
  if (!purchase && supa) {
    {
      const { data } = await supa
        .from("orders")
        .select("plan, qty, days")
        .eq("user_id", userId)
        .eq("status", "paid")
        .order("paid_at", { ascending: false })
        .limit(1)
        .maybeSingle();
      if (data) purchase = { label: planLabel(getPlan(data.plan), data.qty), days: data.days };
    }
  }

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
