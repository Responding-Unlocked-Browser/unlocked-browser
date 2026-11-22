import type { Metadata } from "next";
import PricingSection from "@/components/ui/pricing-section";
import FaqSection from "@/components/sections/faq-section";

export const metadata: Metadata = {
  title: "Pricing — SuperVM",
  description: "A cloud Windows PC plus a USB Key. Pick a month, a semester or a school year. The Key is included.",
};

export default function PricingPage() {
  return (
    <>
      <PricingSection />
      <FaqSection />
    </>
  );
}
