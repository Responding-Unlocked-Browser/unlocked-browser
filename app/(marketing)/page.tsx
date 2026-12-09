import { AdApps, AdFinal, AdHero, AdSteps } from "@/components/sections/ad-story";
import PricingPreviewSection from "@/components/sections/pricing-preview-section";
import FaqSection from "@/components/sections/faq-section";
import AboutSection from "@/components/sections/about-section";

// What it is → the 3 steps → the apps → price → questions → about → call to action.
export default function Home() {
  return (
    <>
      <AdHero />
      <AdSteps />
      <AdApps />
      <PricingPreviewSection />
      <FaqSection />
      <AboutSection />
      <AdFinal />
    </>
  );
}
