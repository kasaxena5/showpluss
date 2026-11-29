import AboutSection from "@/components/sections/AboutSection";
import ContactSection from "@/components/sections/ContactSection";
import DesignProjectsSection from "@/components/sections/DesignProjectsSection";
import HeroSection from "@/components/sections/HeroSection";
import OverviewSection from "@/components/sections/OverviewSection";
import ServicesSection from "@/components/sections/ServicesSection";
import TravelSection from "@/components/sections/TravelSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <OverviewSection />
      <div className="about-services">
        <AboutSection />
        <ServicesSection />
      </div>
      <DesignProjectsSection />
      <TravelSection />
      <ContactSection />
    </>
  );
}
