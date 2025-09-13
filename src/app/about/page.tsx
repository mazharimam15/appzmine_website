
"use client";

import { AboutHeroSection } from "@/components/about/about-hero-section";
import { AboutIntroSection } from "@/components/about/about-intro-section";
import { IndustriesCarousel } from "@/components/about/industries-carousel";
import { ImageWithTextSection } from "@/components/about/image-with-text-section";
import { AchievementsSection } from "@/components/about/achievements-section";
import { TeamSection } from "@/components/about/team-section";
import { TimelineSection } from "@/components/about/timeline-section";
import { ValuesSection } from "@/components/about/values-section";
import { WhyChooseUsSection } from "@/components/about/why-choose-us-section";
import { ContactSection } from "@/components/about/contact-section";
import { CtaSection } from "@/components/about/cta-section";
import { OurValuesSection } from "@/components/about/our-values-section";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { SpiderNetSection } from "@/components/about/spider-net-section";

const visionText = `
  <p>Our vision is to be a globally recognized leader in software innovation, known for transforming businesses and shaping the future of technology. We aspire to create a world where technology seamlessly integrates with everyday life, making it more efficient, connected, and intelligent.</p>
  <p>We aim to build a diverse and inclusive workplace that attracts the best talent and fosters a culture of continuous learning and growth. By pushing the boundaries of what's possible, we want to deliver solutions that not only meet but anticipate the needs of our clients and their customers, setting new standards of excellence in the industry.</p>
`;

const missionText = `
  <p>Appzmine Tech is not just another software development company. What makes us different is our unyielding commitment to leading global software development into the future, driving change and innovation. Across borders and industries we exceed expectations with our state-of-the-art solutions.</p>
  <p>We cultivate meaningful long-term partnerships with our clients, that give us full understanding of their unique challenges, and develop personalized solutions that not only meet but exceed expectations. We work with companies of all sizes and locations, helping them thrive in the ever-evolving digital age. Our mission is to combine visionary ideas with precise execution, creating software that makes a tangible difference in people's lives and businesses worldwide.</p>
`;

export default function AboutPage() {
  return (
    <div className="bg-background text-foreground">
      <AboutHeroSection />
      <AboutIntroSection />
      <SpiderNetSection />
      <IndustriesCarousel />
      <ImageWithTextSection 
        title="Our Mission"
        text={missionText}
        imageSrc="https://picsum.photos/800/600"
        imageAlt="Team collaborating on a project"
        imageHint="team collaboration project"
        imagePosition="right"
      />
      <ImageWithTextSection 
        title="Our Vision"
        text={visionText}
        imageSrc="https://picsum.photos/800/600?random=1"
        imageAlt="Futuristic technology interface"
        imageHint="futuristic technology interface"
        imagePosition="left"
        sectionBg="bg-muted/30"
      />
      <OurValuesSection />
      <AchievementsSection />
      <TeamSection />
      <TimelineSection />
      <WhyChooseUsSection />
      <ContactSection />
    </div>
  );
}
