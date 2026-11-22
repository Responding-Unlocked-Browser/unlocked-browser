"use client";

import { Navbar } from "@/components/ui/syntra-hero";
import ThemeToggle from "@/components/site/theme-toggle";
import { site } from "@/lib/site";

export default function SiteHeader() {
  return (
    <Navbar
      brand={site.name}
      links={site.nav.map(({ label, href }) => ({ label, href }))}
      loginHref="/login"
      ctaLabel="Get your key"
      ctaHref="/pricing"
      actions={<ThemeToggle />}
    />
  );
}
