import type { Metadata } from "next";
import PricingSection from "@/components/ui/pricing-section";
import FaqSection from "@/components/sections/faq-section";

export const metadata: Metadata = {
  title: "Pricing | Responding Unlocked Browser",
  description: "LockDown Browser by the day: $100 a day or $300 a week, half price for students. The Unlocked Key ships free. The computer is real.",
};

export default function PricingPage() {
  return (
    <>
      <PricingSection />
      <FaqSection />
    </>
  );
}
