import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin — Responding Unlocked Browser",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <div className="flex-1 bg-brand-ice/50 text-brand-navy">{children}</div>;
}
