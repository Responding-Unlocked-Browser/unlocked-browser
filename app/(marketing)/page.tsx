import HeroSection from "@/components/sections/hero-section";
import HowItWorksSection from "@/components/sections/how-it-works-section";
import StatsSection from "@/components/sections/stats-section";
import FeaturesSection from "@/components/sections/features-section";
import FoldersSection from "@/components/sections/folders-section";
import UseCasesSection from "@/components/sections/use-cases-section";
import CorridorSection from "@/components/sections/corridor-section";
import TestimonialsSection from "@/components/sections/testimonials-section";
import PricingPreviewSection from "@/components/sections/pricing-preview-section";
import CtaSection from "@/components/sections/cta-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <HowItWorksSection />
      <StatsSection />
      <FeaturesSection />
      <FoldersSection />
      <UseCasesSection />
      <CorridorSection />
      <TestimonialsSection />
      <PricingPreviewSection />
      <CtaSection />
    </>
  );
}
