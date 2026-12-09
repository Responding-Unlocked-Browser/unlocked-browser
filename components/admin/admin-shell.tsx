"use client";

// Admin frame: sidebar (desktop) / scrolling tab bar (mobile) around every admin page.
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChartLine, ExternalLink, Gift, LayoutDashboard, Receipt, Server, TicketPercent, Users } from "lucide-react";

const NAV = [
  {
    group: "Business",
    items: [
      { href: "/admin", label: "Overview", icon: LayoutDashboard },
      { href: "/admin/orders", label: "Orders", icon: Receipt },
      { href: "/admin/customers", label: "Customers", icon: Users },
      { href: "/admin/coupons", label: "Coupons", icon: TicketPercent },
      { href: "/admin/referrals", label: "Referrals", icon: Gift },
    ],
  },
  {
    group: "Operations",
    items: [
      { href: "/admin/fleet", label: "Cloud PCs", icon: Server },
    ],
  },
  { group: "Insights", items: [{ href: "/admin/traffic", label: "Traffic", icon: ChartLine }] },
];

const TOOLS = [
  { label: "Stripe", href: "https://dashboard.stripe.com/payments" },
  { label: "PostHog", href: "https://us.posthog.com" },
  { label: "Clerk", href: "https://dashboard.clerk.com" },
  { label: "Supabase", href: "https://supabase.com/dashboard/project/cxqrpalmecbvbotcwwsv" },
  { label: "Vercel", href: "https://vercel.com/responding-unlocked-browser/supervm" },
  { label: "Resend", href: "https://resend.com/emails" },
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  // On admin.* the URL has no /admin prefix (proxy rewrite); normalise so both hosts match.
  const raw = usePathname() ?? "/";
  const path = raw.startsWith("/admin") ? raw : `/admin${raw === "/" ? "" : raw}`;
  const isActive = (href: string) => (href === "/admin" ? path === "/admin" : path === href || path.startsWith(`${href}/`));
  const items = NAV.flatMap((g) => g.items);

  return (
    <div className="flex min-h-screen flex-1 bg-brand-ice/50 text-brand-navy">
      {/* desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col border-r border-brand-navy/10 bg-white lg:flex">
        <Link href="/admin" className="px-5 pb-4 pt-6">
          <span className="block text-xs font-semibold uppercase tracking-wide text-brand-navy/50">Responding Unlocked Browser</span>
          <span className="text-lg font-semibold">Admin</span>
        </Link>
        <nav className="flex-1 space-y-5 overflow-y-auto px-3 pb-4" aria-label="Admin">
          {NAV.map((g) => (
            <div key={g.group}>
              <p className="px-2 pb-1 text-[11px] font-semibold uppercase tracking-wide text-brand-navy/45">{g.group}</p>
              <ul className="space-y-0.5">
                {g.items.map(({ href, label, icon: Icon }) => {
                  const on = isActive(href);
                  return (
                    <li key={href}>
                      <Link
                        href={href}
                        aria-current={on ? "page" : undefined}
                        className={`flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm font-medium transition-colors ${
                          on ? "bg-brand-blue text-white" : "text-brand-navy/80 hover:bg-brand-ice"
                        }`}
                      >
                        <Icon className="size-4" aria-hidden />
                        {label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
        <div className="border-t border-brand-navy/10 px-3 py-3">
          <p className="px-2 pb-1 text-[11px] font-semibold uppercase tracking-wide text-brand-navy/45">Tools</p>
          <div className="flex flex-wrap gap-1">
            {TOOLS.map((t) => (
              <a
                key={t.label}
                href={t.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-brand-navy/70 hover:bg-brand-ice hover:text-brand-navy"
              >
                {t.label}
                <ExternalLink className="size-3" aria-hidden />
              </a>
            ))}
          </div>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        {/* mobile tab bar */}
        <nav className="sticky top-0 z-20 flex gap-1 overflow-x-auto border-b border-brand-navy/10 bg-white px-3 py-2 lg:hidden" aria-label="Admin">
          {items.map(({ href, label, icon: Icon }) => {
            const on = isActive(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={on ? "page" : undefined}
                className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium ${on ? "bg-brand-blue text-white" : "text-brand-navy/75"}`}
              >
                <Icon className="size-4" aria-hidden />
                {label}
              </Link>
            );
          })}
        </nav>
        <main className="mx-auto max-w-7xl space-y-6 px-5 py-8 sm:px-8">{children}</main>
      </div>
    </div>
  );
}
