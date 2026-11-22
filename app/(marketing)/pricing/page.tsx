import type { Metadata } from "next";
import PricingSection from "@/components/ui/pricing-section";
import FaqSection from "@/components/sections/faq-section";

export const metadata: Metadata = {
  title: "Pricing | Unlocked Browser",
  description: "$50 a day or $100 a week with a school email. A real Windows 10 PC in a window, a USB Key in the mail and one-click Connect. Key and shipping included.",
};

export default function PricingPage() {
  return (
    <>
      <PricingSection />
      <FaqSection />
    </>
  );
}
