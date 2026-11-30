import type { Metadata } from "next";
import PricingSection from "@/components/ui/pricing-section";
import FaqSection from "@/components/sections/faq-section";

export const metadata: Metadata = {
  title: "Pricing | Responding Unlocked Browser",
  description: "Rent a Windows virtual machine by the week: $300 a week or $100 for a single day, half price for students. Your USB Key ships free with a week pass.",
};

export default function PricingPage() {
  return (
    <>
      <PricingSection />
      <FaqSection />
    </>
  );
}
