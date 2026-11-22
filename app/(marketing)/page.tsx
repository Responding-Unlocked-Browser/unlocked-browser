import { AdApps, AdFinal, AdHero, AdSteps } from "@/components/sections/ad-story";
import PricingPreviewSection from "@/components/sections/pricing-preview-section";
import FaqSection from "@/components/sections/faq-section";

// Told like a TV ad: one photo, one sentence per screen.
// What it is → the 3 steps → the apps → price → questions → get your Key.
export default function Home() {
  return (
    <>
      <AdHero />
      <AdSteps />
      <AdApps />
      <PricingPreviewSection />
      <FaqSection />
      <AdFinal />
    </>
  );
}
