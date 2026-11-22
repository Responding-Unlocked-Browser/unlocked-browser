import type { Metadata } from "next";
import PricingSection from "@/components/ui/pricing-section";
import FaqSection from "@/components/sections/faq-section";

export const metadata: Metadata = {
  title: "Pricing — Responding Unlocked Browser",
  description: "$100 a day or $200 a week for a cloud Windows PC and a USB Key. Students get 50% off.",
};

export default function PricingPage() {
  return (
    <>
      <PricingSection />
      <FaqSection />
    </>
  );
}
