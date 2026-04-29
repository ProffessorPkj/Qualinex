import HeroSection from '../sections/HeroSection';
import AboutMeSection from '../sections/AboutMeSection';
import CoreExpertiseSection from '../sections/CoreExpertiseSection';
import ServicesSection from '../sections/ServicesSection';
import PricingSection from '../sections/PricingSection';
import ProjectsSection from '../sections/ProjectsSection';
import FAQSection from '../sections/FAQSection';
import ContactSection from '../sections/ContactSection';

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col bg-gradient-to-b from-[#0f1729] via-[#1e293b] to-[#0d1b2f] scroll-smooth">
      <HeroSection />
      <AboutMeSection />
      <ProjectsSection />
      <CoreExpertiseSection />
      <ServicesSection />
      <PricingSection />
      <FAQSection />
      <ContactSection />
    </main>
  );
}
