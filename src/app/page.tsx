import { HomeMotion } from "@/features/home/home-motion";
import { ContactSection } from "@/features/home/contact-section";
import { HeroSection } from "@/features/home/hero-section";
import { HowItWorks } from "@/features/home/how-it-works";
import { Fleet } from "@/features/pricing/fleet";
import { ServiceExperience } from "@/features/home/service-experience";

export default function Home() {
  return (
    <HomeMotion>
      <div className="frame @container">
        <HeroSection />
        <Fleet />
        <HowItWorks />
      </div>
      <ServiceExperience />
      <ContactSection />
    </HomeMotion>
  );
}
