import HeroSection from "@/components/sections/hero-section";
import AppsSection from "@/components/sections/apps-section";
import HowItWorksSection from "@/components/sections/how-it-works-section";
import KeySpotlightSection from "@/components/sections/key-spotlight-section";
import StatsSection from "@/components/sections/stats-section";
import UseCasesSection from "@/components/sections/use-cases-section";
import TestimonialsSection from "@/components/sections/testimonials-section";
import PricingPreviewSection from "@/components/sections/pricing-preview-section";
import CtaSection from "@/components/sections/cta-section";

// The story, top to bottom, all about the Key:
// 1 hero (your laptop, unlocked) → 2 the apps it unlocks → 3 how the Key works →
// 4 meet the Key (Whoop-style product spotlight) → 5 numbers → 6 students using it →
// 7 what they say → 8 membership (Key included) → 9 get your Key.
export default function Home() {
  return (
    <>
      <HeroSection />
      <AppsSection />
      <HowItWorksSection />
      <KeySpotlightSection />
      <StatsSection />
      <UseCasesSection />
      <TestimonialsSection />
      <PricingPreviewSection />
      <CtaSection />
    </>
  );
}
