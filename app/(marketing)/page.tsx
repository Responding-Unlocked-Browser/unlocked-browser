import HeroSection from "@/components/sections/hero-section";
import AppsSection from "@/components/sections/apps-section";
import StepsSection from "@/components/sections/steps-section";
import FaqSection from "@/components/sections/faq-section";
import PricingPreviewSection from "@/components/sections/pricing-preview-section";
import AboutSection from "@/components/sections/about-section";

// Four blocks, in the order a student asks the questions:
// what is it → is it for me → how does it work → what does it cost.
// The page ends on the offer; the questions sit just before it.
export default function Home() {
  return (
    <>
      <HeroSection />
      <AppsSection />
      <StepsSection />
      <FaqSection />
      {/* What the app is + how sign-in data is used: required by Google's OAuth branding review. */}
      <AboutSection />
      <PricingPreviewSection />
    </>
  );
}
