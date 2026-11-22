"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { UserButton, useAuth } from "@clerk/nextjs";
import { LogoMark } from "@/components/site/logo";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const CTA = { label: "Get your Key", href: "/#pricing" };

export default function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { isSignedIn } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const isActive = (href: string) => !href.includes("#") && pathname === href;
  const solid = scrolled || open;

  return (
    <header className="sticky top-0 z-50 w-full">
      <div
        className={cn(
          "border-b transition-[background-color,border-color,box-shadow] duration-300",
          solid
            ? "border-border bg-background/80 shadow-[0_8px_30px_-20px_rgb(10_22_51/0.35)] backdrop-blur-xl"
            : "border-transparent bg-transparent",
        )}
      >
        <nav aria-label="Primary" className="mx-auto flex h-16 max-w-360 items-center justify-between gap-4 px-5 sm:px-8 lg:h-20 lg:px-14">
          <Link
            href="/"
            aria-label={`${site.name} home`}
            className="flex items-center gap-2 rounded-full text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:gap-2.5"
            onClick={() => setOpen(false)}
          >
            <LogoMark className="size-9 sm:size-10" title={site.name} />
            <span className="flex flex-col leading-none">
              <span className="text-[7px] font-semibold uppercase tracking-[0.2em] text-brand-blue sm:text-[9px]">{site.wordmark.top}</span>
              <span className="mt-0.5 whitespace-nowrap text-[13px] font-semibold tracking-[-0.035em] sm:text-[17px] lg:text-[20px]">{site.wordmark.bottom}</span>
            </span>
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {site.nav.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={isActive(href) ? "page" : undefined}
                  className={cn(
                    "inline-flex h-10 items-center rounded-full px-4 text-[15px] font-medium transition-colors",
                    "text-foreground/80 hover:bg-brand-ice hover:text-brand-blue",
                    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                    "aria-[current=page]:text-brand-blue",
                  )}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2 sm:gap-3">
            {isSignedIn ? (
              <>
                <Link
                  href="/dashboard"
                  className="hidden h-10 items-center rounded-full px-4 text-[15px] font-medium text-foreground/80 transition-colors hover:text-brand-blue sm:inline-flex"
                >
                  Dashboard
                </Link>
                <UserButton />
              </>
            ) : (
              <Link
                href="/login"
                className="hidden h-10 items-center rounded-full px-4 text-[15px] font-medium text-foreground/80 transition-colors hover:text-brand-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:inline-flex"
              >
                Log in
              </Link>
            )}
            <Link
              href={CTA.href}
              className="group hidden h-10 items-center gap-2 rounded-full bg-brand-yellow px-5 text-[15px] font-semibold text-brand-navy shadow-[0_8px_24px_-12px_rgb(242_183_5/0.8)] transition-colors hover:bg-brand-amber focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring min-[480px]:inline-flex lg:h-11"
            >
              {CTA.label}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2} aria-hidden />
            </Link>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="site-mobile-menu"
              onClick={() => setOpen((v) => !v)}
              className="grid size-10 place-items-center rounded-full border border-border text-foreground transition-colors hover:bg-brand-ice focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring lg:hidden"
            >
              {open ? <X className="size-5" strokeWidth={1.8} /> : <Menu className="size-5" strokeWidth={1.8} />}
            </button>
          </div>
        </nav>

        <div
          id="site-mobile-menu"
          hidden={!open}
          className="mx-auto max-w-360 px-5 pb-6 sm:px-8 lg:hidden"
        >
          <ul className="flex flex-col border-t border-border pt-2">
            {[...site.nav, isSignedIn ? { label: "Dashboard", href: "/dashboard" } : { label: "Log in", href: "/login" }].map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(href) ? "page" : undefined}
                  className="flex h-12 items-center rounded-xl px-2 text-[16px] font-medium text-foreground transition-colors hover:bg-brand-ice hover:text-brand-blue aria-[current=page]:text-brand-blue"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={CTA.href}
            onClick={() => setOpen(false)}
            className="mt-4 flex h-12 items-center justify-center gap-2 rounded-full bg-brand-yellow text-[16px] font-semibold text-brand-navy transition-colors hover:bg-brand-amber"
          >
            {CTA.label}
            <ArrowRight className="size-4" strokeWidth={2} aria-hidden />
          </Link>
        </div>
      </div>
    </header>
  );
}
