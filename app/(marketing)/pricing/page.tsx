import type { Metadata } from "next";
import PricingSection from "@/components/ui/pricing-section";
import FaqSection from "@/components/sections/faq-section";

export const metadata: Metadata = {
  title: "Pricing | Responding Unlocked Browser",
  description: "A Windows PC in the cloud: $50 a day or $150 a week. No subscription.",
};

export default function PricingPage() {
  return (
    <>
      <PricingSection />
      <FaqSection />
    </>
  );
}
