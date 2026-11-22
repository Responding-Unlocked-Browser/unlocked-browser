import type { Metadata } from "next";

export const metadata: Metadata = { title: "Dashboard — SuperVM" };

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return <div className="dark relative flex-1 bg-[#05060f] text-foreground">{children}</div>;
}
