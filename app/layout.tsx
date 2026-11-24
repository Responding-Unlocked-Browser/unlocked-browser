import { ClerkProvider } from "@clerk/nextjs";
import { shadcn } from "@clerk/ui/themes";
import { Suspense } from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ConsentBanner from "@/components/site/consent-banner";
import VisitReporter from "@/components/site/visit-reporter";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Responding Unlocked Browser | Windows for LockDown Browser",
  description:
    "A real Windows 11 PC in a datacenter, unlocked by a USB Key. LockDown Browser runs there and locks that PC down instead of your laptop. It has no idea about the other tabs. Also Canvas, Minecraft and Adobe.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ClerkProvider appearance={{ theme: shadcn, variables: { colorPrimary: "#1F4FE0", fontFamily: "var(--font-sans)" } }}>
          {children}
          <Suspense fallback={null}>
            <VisitReporter />
          </Suspense>
          <ConsentBanner />
        </ClerkProvider>
      </body>
    </html>
  );
}
