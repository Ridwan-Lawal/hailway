import { HomeMotion } from "@/features/home/home-motion";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ContactSection } from "@/features/home/contact-section";
import { HeroSection } from "@/features/home/hero-section";
import { HowItWorks } from "@/features/home/how-it-works";
import { JourneyComparison } from "@/features/home/journey-comparison";
import { ServiceExperience } from "@/features/home/service-experience";

export default function Home() {
  return (
    <HomeMotion>
      <SiteHeader />
      <main
        id="main"
        tabIndex={-1}
        className="@container scroll-mt-3 focus-visible:-outline-offset-4"
      >
        <div className="frame @container">
          <JourneyComparison>
            <HeroSection />
          </JourneyComparison>
          <HowItWorks />
        </div>
        <ServiceExperience />
        <ContactSection />
      </main>
      <SiteFooter />
    </HomeMotion>
  );
}
