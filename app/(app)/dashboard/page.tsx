import { Suspense } from "react";
import type { Metadata } from "next";
import { auth, currentUser } from "@clerk/nextjs/server";
import DashboardClient, { type Key, type Order, type Purchase } from "@/components/sections/dashboard-client";
import { api } from "@/lib/api";

export const metadata: Metadata = { title: "Your account | Responding Unlocked Browser" };

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

async function Dashboard({ searchParams }: { searchParams: SearchParams }) {
  const { getToken } = await auth.protect();
  const params = await searchParams;
  const sessionId = typeof params.session_id === "string" ? params.session_id : undefined;
  const token = await getToken();

  // Back from Stripe (?session_id=…) the purchase is that order; otherwise their latest paid order.
  const [purchaseRes, keysRes, ordersRes, user] = await Promise.all([
    api(`/me/purchase${sessionId ? `?session_id=${encodeURIComponent(sessionId)}` : ""}`, { token, cache: "no-store" }).catch(() => null),
    api("/me/keys", { token, cache: "no-store" }).catch(() => null),
    api("/me/orders", { token, cache: "no-store" }).catch(() => null),
    currentUser(),
  ]);
  const purchase: Purchase = purchaseRes?.ok ? ((await purchaseRes.json()).purchase ?? null) : null;
  const keys: Key[] = keysRes?.ok ? ((await keysRes.json()).keys ?? []) : [];
  const orders: Order[] = ordersRes?.ok ? ((await ordersRes.json()).orders ?? []) : [];

  return (
    <DashboardClient
      firstName={user?.firstName ?? null}
      email={user?.primaryEmailAddress?.emailAddress ?? null}
      purchase={purchase}
      justPaid={!!sessionId && purchase?.status === "paid"}
      keys={keys}
      orders={orders}
      loadError={!purchaseRes?.ok || !keysRes?.ok || !ordersRes?.ok}
    />
  );
}

export default function DashboardPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <Suspense fallback={<p className="px-6 py-32 text-center text-brand-navy/60">Loading your account…</p>}>
      <Dashboard searchParams={searchParams} />
    </Suspense>
  );
}
