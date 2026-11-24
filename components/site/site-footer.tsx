import Link from "next/link";
import { Logo } from "@/components/site/logo";
import { site } from "@/lib/site";

// Plain footer (pattern: 21st.dev meschacirung/footer-2): brand, three link columns, legal line.
const columns = [
  {
    title: "Responding Unlocked Browser",
    links: [
      { label: "How it works", href: "/#how-it-works" },
      { label: "Exams", href: "/#exams" },
      { label: "Pricing", href: "/pricing" },
      { label: "FAQ", href: "/#faq" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Log in", href: "/login" },
      { label: "Create account", href: "/signup" },
      { label: "Dashboard", href: "/dashboard" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: site.email, href: `mailto:${site.email}` },
      { label: "Lost your Key?", href: "/dashboard#key" },
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "Legal notice", href: "/legal" },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background px-5 py-14 sm:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.5fr_repeat(3,1fr)]">
        <div className="flex flex-col gap-3">
          <Link href="/" aria-label={`${site.name} home`} className="w-fit">
            <Logo markClassName="size-8" className="text-lg" />
          </Link>
          <p className="max-w-xs text-sm text-muted-foreground">
            {site.tagline} A real Windows 11 PC in a datacenter, unlocked by one USB Key. The computer is real. LockDown
            Browser is welcome to think it is yours. The USB Key is finally useful.
          </p>
        </div>
        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title} className="flex flex-col gap-3 text-sm">
            <p className="font-semibold">{col.title}</p>
            {col.links.map((l) => (
              <Link key={l.label} href={l.href} className="text-muted-foreground transition-colors hover:text-foreground">
                {l.label}
              </Link>
            ))}
          </nav>
        ))}
      </div>
      <p className="mx-auto mt-12 max-w-6xl border-t border-border pt-6 text-sm text-muted-foreground">
        © {site.name}. Windows is a trademark of Microsoft. LockDown Browser belongs to Respondus, Inc. We are not
        affiliated. We are just the computer it is running on. App names belong to their owners.
      </p>
    </footer>
  );
}
