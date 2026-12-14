import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { LiveWeatherPreview } from "@/components/LiveWeatherPreview";
import { UspSection } from "@/components/UspSection";
import { AppShowcase } from "@/components/AppShowcase";
import { HowItWorks } from "@/components/HowItWorks";
import { CtaAndBrand } from "@/components/CtaAndBrand";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0C1710] text-[#F4F6EE]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <LiveWeatherPreview />
        <UspSection />
        <AppShowcase />
        <HowItWorks />
        <CtaAndBrand />
      </main>
      <Footer />
    </div>
  );
}
