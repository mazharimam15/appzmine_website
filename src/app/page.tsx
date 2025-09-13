import { HeroSection } from "@/components/home/hero-section";
import { ServicesSection } from "@/components/home/services-section";
import { StatsSection } from "@/components/home/stats-section";
import { TechnologyStack } from "@/components/home/technology-stack";
import { WhyChooseUsSection } from "@/components/home/why-choose-us-section";
import { ProcessSection } from "@/components/home/process-section";
import { AssistanceSection } from "@/components/home/assistance-section";
import { FaqSection } from "@/components/services/faq-section";
import { HiringSection } from "@/components/home/hiring-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <div id="services-section">
        <ServicesSection />
      </div>
      <StatsSection />
      <TechnologyStack />
      <WhyChooseUsSection />
      <HiringSection />
      <ProcessSection />
      <AssistanceSection />
      <FaqSection />
    </>
  );
}
