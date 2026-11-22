"use client";

import { SunMoonThemeToggle } from "@/components/ui/sun-moon-theme-toggle";

export default function ThemeToggle({ className }: { className?: string }) {
  return <SunMoonThemeToggle storageKey="supervm-theme" size={36} className={className} />;
}
