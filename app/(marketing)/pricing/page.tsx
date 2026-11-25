import type { Metadata } from "next";
import PricingSection from "@/components/ui/pricing-section";
import FaqSection from "@/components/sections/faq-section";

export const metadata: Metadata = {
  title: "Pricing | Responding Unlocked Browser",
  description: "A Windows virtual machine by the day: $100 a day or $300 a week, half price for students. The Unlocked Key ships free with a week pass. LockDown Browser is welcome.",
};

export default function PricingPage() {
  return (
    <>
      <PricingSection />
      <FaqSection />
    </>
  );
}
