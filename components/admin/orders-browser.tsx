"use client";

// Orders page list: search by email and filter by status, over the latest orders from /admin/summary.
import { useMemo, useState } from "react";
import type { Order } from "./summary";
import OrdersTable from "./orders-table";

const FILTERS = ["all", "paid", "pending", "canceled"] as const;

export default function OrdersBrowser({ orders }: { orders: Order[] }) {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<(typeof FILTERS)[number]>("all");
  const count = (s: string) => (s === "all" ? orders.length : orders.filter((o) => o.status === s).length);
  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return orders.filter((o) => (status === "all" || o.status === status) && (!needle || (o.email ?? "").toLowerCase().includes(needle)));
  }, [orders, q, status]);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex rounded-full border border-brand-navy/15 bg-white p-0.5" role="tablist" aria-label="Status">
          {FILTERS.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={status === f}
              onClick={() => setStatus(f)}
              className={`rounded-full px-3 py-1 text-sm font-medium capitalize ${status === f ? "bg-brand-navy text-white" : "text-brand-navy/70 hover:text-brand-navy"}`}
            >
              {f} <span className="tabular-nums opacity-60">{count(f)}</span>
            </button>
          ))}
        </div>
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search email…"
          aria-label="Search orders by email"
          className="min-w-[200px] flex-1 rounded-full border border-brand-navy/15 bg-white px-3 py-1.5 text-sm outline-none focus:border-brand-blue sm:flex-none"
        />
      </div>
      <OrdersTable orders={shown} />
    </div>
  );
}
