import type { Metadata } from "next";
import SiteHeader from "@/components/site/site-header";

export const metadata: Metadata = { title: "Your account | Responding Unlocked Browser", robots: { index: false } };

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 bg-brand-ice/50 text-brand-navy">{children}</main>
    </>
  );
}
