import { AdApps, AdExam, AdFinal, AdHero, AdSteps, AdStudents } from "@/components/sections/ad-story";
import PricingPreviewSection from "@/components/sections/pricing-preview-section";
import FaqSection from "@/components/sections/faq-section";
import AboutSection from "@/components/sections/about-section";

// Told like a TV ad: one photo, one sentence per screen.
// What it is → the 3 steps → the exam app → the apps → student discount → price → questions → get your Key.
export default function Home() {
  return (
    <>
      <AdHero />
      <AdSteps />
      <AdExam />
      <AdApps />
      <AdStudents />
      <PricingPreviewSection />
      <FaqSection />
      <AboutSection />
      <AdFinal />
    </>
  );
}
