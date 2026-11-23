import { Suspense } from "react";
import { auth } from "@clerk/nextjs/server";
import { api } from "@/lib/api";
import AdminDashboard, { type Summary } from "@/components/admin/admin-dashboard";

async function Admin() {
  const { getToken } = await auth.protect();
  const res = await api("/admin/summary", { token: await getToken(), cache: "no-store" }).catch(() => null);

  if (!res?.ok) {
    const msg = res?.status === 403 ? "This account isn't an admin." : "Couldn't load the admin data. Refresh to try again.";
    return <p className="mx-auto max-w-xl px-6 py-32 text-center text-lg font-semibold">{msg}</p>;
  }
  return <AdminDashboard data={(await res.json()) as Summary} />;
}

export default function AdminPage() {
  return (
    <Suspense fallback={<p className="px-6 py-32 text-center text-brand-navy/60">Loading admin…</p>}>
      <Admin />
    </Suspense>
  );
}
