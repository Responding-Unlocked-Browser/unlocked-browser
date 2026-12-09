import { Suspense } from "react";
import { auth } from "@clerk/nextjs/server";
import CustomerDetail from "@/components/admin/customer-detail";

// Admin → one customer: /admin/customer?id=<clerk user id>. (A query param, not /customers/[id]: the admin
// sidebar reads the pathname, which a dynamic segment would force outside the prerendered shell.)
async function Customer({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  await auth.protect();
  const { id } = await searchParams;
  if (!id) return <p className="py-24 text-center text-brand-navy/60">No customer picked.</p>;
  return <CustomerDetail id={id} />;
}

export default function CustomerPage({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  return (
    <Suspense fallback={<p className="py-24 text-center text-brand-navy/60">Loading account…</p>}>
      <Customer searchParams={searchParams} />
    </Suspense>
  );
}
