import { Suspense } from "react";
import { auth } from "@clerk/nextjs/server";
import CustomerDetail from "@/components/admin/customer-detail";

async function Customer({ params }: { params: Promise<{ id: string }> }) {
  await auth.protect();
  const { id } = await params;
  return <CustomerDetail id={id} />;
}

export default function CustomerPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<p className="py-24 text-center text-brand-navy/60">Loading account…</p>}>
      <Customer params={params} />
    </Suspense>
  );
}
