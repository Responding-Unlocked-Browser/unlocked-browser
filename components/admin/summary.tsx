// Loads GET /admin/summary for the admin pages that read it (Overview, Orders, Customers, Traffic).
// Server-only: each page renders <WithSummary> inside a Suspense boundary.
import { auth } from "@clerk/nextjs/server";
import { api } from "@/lib/api";
import type { ReferralData } from "./referrals-client";

type Result<T> = { ok: true; data: T | null } | { ok: false; error: string };
export type Row = { label: string; n: number };

export type Order = {
  id: string;
  created_at: string;
  paid_at?: string | null;
  status: string;
  plan: string;
  qty: number;
  amount_cents: number;
  student: boolean;
  email: string | null;
  user_id: string | null;
};

export type Summary = {
  generatedAt: string;
  orders: Result<{
    revenue: { today: number; d7: number; d30: number; all: number; paidCount: number; paid30: number; avgOrder: number; studentShare: number };
    checkouts30: number;
    checkoutConversion30: number;
    byDay: { date: string; cents: number }[];
    recent: Order[];
    keyStatus: Record<string, number>;
  }>;
  users: Result<{
    total: number;
    d1: number;
    d7: number;
    d30: number;
    recent: { id: string; name: string | null; email: string | null; createdAt: number; lastSignInAt: number | null }[];
  }>;
  balance: Result<{ available: number; pending: number; live: boolean }>;
  referrals?: Result<ReferralData>;
  analytics: Result<{
    daily: { date: string; visitors: number; views: number }[];
    pages: Row[];
    referrers: Row[];
    countries: Row[];
    devices: Row[];
    funnel: Row[];
  }>;
};

export const errorOf = (r: Result<unknown>) => (r.ok ? undefined : r.error);

export async function WithSummary({ children }: { children: (s: Summary) => React.ReactNode }) {
  const { getToken } = await auth.protect();
  const res = await api("/admin/summary", { token: await getToken(), cache: "no-store" }).catch(() => null);
  if (!res?.ok) {
    const msg = res?.status === 403 ? "This account isn't an admin." : "Couldn't load the admin data. Refresh to try again.";
    return <p className="py-24 text-center text-lg font-semibold">{msg}</p>;
  }
  return <>{children((await res.json()) as Summary)}</>;
}
