import { Header } from "@/components/(layout)/Header";
import { HeroSection } from "@/components/(sections)/landing/HeroSection";
import { AboutSection } from "@/components/(sections)/landing/AboutSection";
import { BenefitsSection } from "@/components/(sections)/landing/BenefitsSection";
import { CTASection } from "@/components/(sections)/landing/CTASection";
import { Footer } from "@/components/(layout)/Footer";

export default function LandingPage() {
  return (
    <div>
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <BenefitsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
