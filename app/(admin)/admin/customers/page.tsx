import { Suspense } from "react";
import { WithSummary } from "@/components/admin/summary";
import { PageHeader, Stat } from "@/components/admin/ui";
import GrantPass from "@/components/admin/grant-pass";
import CustomersTable from "@/components/admin/customers-table";

// Admin → Customers: every account with paid vs cost, activity, and granting free days (per account or by email).
export default function CustomersPage() {
  return (
    <Suspense fallback={<p className="py-24 text-center text-brand-navy/60">Loading customers…</p>}>
      <WithSummary>
        {(data) => {
          const u = data.users.ok ? data.users.data : null;
          return (
            <>
              <PageHeader title="Customers" sub="Click a customer for their activity, sessions, orders and what they cost us. Grant free days from any row." />
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                <Stat label="Accounts" value={u ? String(u.total) : "n/a"} />
                <Stat label="New today" value={u ? String(u.d1) : "n/a"} />
                <Stat label="New this week" value={u ? String(u.d7) : "n/a"} />
                <Stat label="New in 30 days" value={u ? String(u.d30) : "n/a"} sub={u ? "of the latest 100 sign-ups" : undefined} />
              </div>
              <GrantPass />
              <CustomersTable />
            </>
          );
        }}
      </WithSummary>
    </Suspense>
  );
}
