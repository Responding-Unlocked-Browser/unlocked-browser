import { Suspense } from "react";
import { WithSummary, errorOf } from "@/components/admin/summary";
import { Card, Missing, PageHeader, Stat, when } from "@/components/admin/ui";
import GrantPass from "@/components/admin/grant-pass";

// Admin → Customers: sign-ups, newest accounts, and granting free days.
export default function CustomersPage() {
  return (
    <Suspense fallback={<p className="py-24 text-center text-brand-navy/60">Loading customers…</p>}>
      <WithSummary>
        {(data) => {
          const u = data.users.ok ? data.users.data : null;
          return (
            <>
              <PageHeader title="Customers" sub="Accounts come from Clerk. Grant free days to anyone with an account." />
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                <Stat label="Accounts" value={u ? String(u.total) : "n/a"} />
                <Stat label="New today" value={u ? String(u.d1) : "n/a"} />
                <Stat label="New this week" value={u ? String(u.d7) : "n/a"} />
                <Stat label="New in 30 days" value={u ? String(u.d30) : "n/a"} sub={u ? "of the latest 100 sign-ups" : undefined} />
              </div>
              <GrantPass />
              <Card title="Newest accounts">
                {u?.recent.length ? (
                  <div className="-mx-2 overflow-x-auto">
                    <table className="w-full min-w-[560px] text-left text-sm">
                      <thead className="text-brand-navy/55">
                        <tr>
                          <th className="px-2 py-1.5 font-medium">Name</th>
                          <th className="px-2 py-1.5 font-medium">Email</th>
                          <th className="px-2 py-1.5 font-medium">Signed up (PT)</th>
                          <th className="px-2 py-1.5 font-medium">Last sign-in (PT)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {u.recent.map((r) => (
                          <tr key={r.id} className="border-t border-brand-navy/5">
                            <td className="px-2 py-1.5">{r.name ?? <span className="text-brand-navy/40">—</span>}</td>
                            <td className="max-w-[260px] truncate px-2 py-1.5">{r.email}</td>
                            <td className="whitespace-nowrap px-2 py-1.5">{when(r.createdAt)}</td>
                            <td className="whitespace-nowrap px-2 py-1.5">{r.lastSignInAt ? when(r.lastSignInAt) : <span className="text-brand-navy/40">never</span>}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <Missing what="Clerk" error={errorOf(data.users)} />
                )}
              </Card>
            </>
          );
        }}
      </WithSummary>
    </Suspense>
  );
}
