import { AdApps, AdFinal, AdHero, AdSteps, AdStudents, AdWhoFor } from "@/components/sections/ad-story";
import PricingPreviewSection from "@/components/sections/pricing-preview-section";
import FaqSection from "@/components/sections/faq-section";
import AboutSection from "@/components/sections/about-section";

// Told like a TV ad: one photo, one sentence per screen.
// What it is → the 3 steps → who it's for → what people run on it → student discount → price → questions → rent a machine.
export default function Home() {
  return (
    <>
      <AdHero />
      <AdSteps />
      <AdWhoFor />
      <AdApps />
      <AdStudents />
      <PricingPreviewSection />
      <FaqSection />
      <AboutSection />
      <AdFinal />
    </>
  );
}
