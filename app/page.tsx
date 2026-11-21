import Contact from "@/components/Contact";
import Faq from "@/components/Faq";
import Features from "@/components/Features";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Pricing from "@/components/Pricing";
import Solution from "@/components/Solution";
import Steps from "@/components/Steps";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Solution />
        <Features />
        <Steps />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
