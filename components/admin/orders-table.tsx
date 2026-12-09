// Orders table (server-safe). Used by Overview and, filtered, by Orders.
import type { Order } from "./summary";
import { Pill, STATUS_TONE, usd, when } from "./ui";

export default function OrdersTable({ orders }: { orders: Order[] }) {
  if (!orders.length) return <p className="text-sm text-brand-navy/55">No orders yet.</p>;
  return (
    <div className="-mx-2 overflow-x-auto">
      <table className="w-full min-w-[620px] text-left text-sm">
        <thead className="text-brand-navy/55">
          <tr>
            <th className="px-2 py-1.5 font-medium">When (PT)</th>
            <th className="px-2 py-1.5 font-medium">Customer</th>
            <th className="px-2 py-1.5 font-medium">Plan</th>
            <th className="px-2 py-1.5 text-right font-medium">Amount</th>
            <th className="px-2 py-1.5 font-medium">Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((r) => (
            <tr key={r.id} className="border-t border-brand-navy/5">
              <td className="whitespace-nowrap px-2 py-1.5">{when(r.created_at)}</td>
              <td className="max-w-[240px] truncate px-2 py-1.5">{r.email ?? (r.user_id ? "account" : "guest")}</td>
              <td className="px-2 py-1.5">
                {r.qty} {r.plan}{r.qty > 1 ? "s" : ""}{r.student ? " · student" : ""}
                {r.amount_cents === 0 && r.status === "paid" ? " · free" : ""}
              </td>
              <td className="px-2 py-1.5 text-right tabular-nums">{usd(r.amount_cents)}</td>
              <td className="px-2 py-1.5"><Pill className={STATUS_TONE[r.status] ?? "bg-brand-navy/10"}>{r.status}</Pill></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
