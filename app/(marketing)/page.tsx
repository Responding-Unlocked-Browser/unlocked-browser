import { AdApps, AdFinal, AdHero, AdSteps } from "@/components/sections/ad-story";
import PricingPreviewSection from "@/components/sections/pricing-preview-section";
import FaqSection from "@/components/sections/faq-section";
import AboutSection from "@/components/sections/about-section";
import DownloadSection from "@/components/sections/download-section";
import ReferralBand from "@/components/sections/referral-band";

// What it is → the 3 steps → the apps → price → download → referrals → questions → about → call to action.
export default function Home() {
  return (
    <>
      <AdHero />
      <AdSteps />
      <AdApps />
      <PricingPreviewSection />
      <DownloadSection />
      <ReferralBand />
      <FaqSection />
      <AboutSection />
      <AdFinal />
    </>
  );
}
