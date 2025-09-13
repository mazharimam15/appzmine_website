
'use client';
import { ServicePageClient, type ServicePageProps } from '@/components/services/service-page-client';
import TechStackSection from '@/components/shared/TechStackSection';
import { OffWhiteCardV2 } from '@/components/services/off-white-card-v2';
import React from 'react';
import { AppWindow, Lock, Webhook, TestTube2, Gauge, Package, Lightbulb } from 'lucide-react';
import { SpiderNetSection } from '@/components/about/spider-net-section';
import { buildIconSet } from '@/components/shared/buildIconSet';


const iconMap: { [key: string]: React.ElementType } = {
  AppWindow,
  Lock,
  Webhook,
  TestTube2,
  Gauge,
  Package
};


const mobileAppsProps: ServicePageProps = {
  hero: {
    title: 'React Native & Flutter Apps',
    subtitle: 'Launch iOS & Android apps faster with a single codebase, great UX, and native performance.',
    image: 'https://images.pexels.com/photos/6078120/pexels-photo-6078120.jpeg',
    imageHint: 'mobile team designing app'
  },
  carouselServices: [
    { title: 'React Native', description: 'Modern apps with React ecosystem.', icon: 'Smartphone' },
    { title: 'Flutter', description: 'Expressive UI, high FPS animations.', icon: 'Palette' },
    { title: 'Native Modules', description: 'Camera, GPS, biometrics, sensors.', icon: 'Cpu' },
    { title: 'Push & Offline', description: 'Notifications, caching, sync.', icon: 'RadioTower' },
    { title: 'CI/CD for Mobile', description: 'Fastlane, EAS, Play/App Store.', icon: 'Workflow' },
    { title: 'Analytics & A/B', description: 'Measure, iterate, grow.', icon: 'BarChart' },
  ],
  services: [
    { title: 'UI/UX & Prototyping', description: 'Design systems, prototypes, and usability.', icon: 'AppWindow' },
    { title: 'Secure Auth', description: 'SSO, OAuth2, biometrics, device trust.', icon: 'Lock' },
    { title: 'API Integration', description: 'REST/GraphQL, websockets, realtime.', icon: 'Webhook' },
    { title: 'Quality Engineering', description: 'Unit/UI tests, device labs, crashlytics.', icon: 'TestTube2' },
    { title: 'Performance Tuning', description: 'Profiling, memory, jank reduction.', icon: 'Gauge' },
    { title: 'App Store Ops', description: 'Signing, reviews, phased releases.', icon: 'Package' },
  ],
  achievements: [
    { value: '100+', label: 'Mobile Releases' },
    { value: '4.7★', label: 'Avg. App Rating' },
    { value: '50%', label: 'Faster Time‑to‑Market' },
    { value: '99.9%', label: 'Crash‑free Sessions' },
  ],
  whyChooseUs: {
    title: 'Why Our Mobile Team?',
    reasons: [
      { title: 'Native Experience', description: 'Bridging when needed for true native power.', icon: 'Smartphone' },
      { title: 'Design‑Led Builds', description: 'Pixel‑perfect, accessible interfaces.', icon: 'Palette' },
      { title: 'Robust Tooling', description: 'CI, QA, and monitoring baked‑in.', icon: 'Zap' },
      { title: 'Privacy by Design', description: 'Permissions, storage, encryption best practices.', icon: 'Shield' },
      { title: 'Scalable Backends', description: 'Cloud APIs that grow with your app.', icon: 'Cloud' },
      { title: 'Transparent Roadmaps', description: 'Sprint plans and measurable outcomes.', icon: 'ClipboardList' },
    ],
  },
  process: {
    title: 'Mobile Delivery Process',
    steps: [
      { title: 'Plan & Prototype', description: 'User journeys, wireframes, feasibility.', icon: 'Lightbulb' },
      { title: 'Build & Test', description: 'Features in vertical slices with QA.', icon: 'Code' },
      { title: 'Release & Grow', description: 'Store submissions, analytics, iteration.', icon: 'Package' },
    ],
    image: 'https://images.pexels.com/photos/5077047/pexels-photo-5077047.jpeg',
    imageHint: 'app release workflow',
    techBubbles: ['React Native', 'Flutter', 'APIs', 'CI/CD', 'Analytics'],
  },
  industries: [
    { title: 'Social', description: 'Messaging, feeds, notifications.', image: 'https://images.pexels.com/photos/5081913/pexels-photo-5081913.jpeg', imageHint: 'social app' },
    { title: 'Fintech', description: 'Secure banking and wallets.', image: 'https://images.pexels.com/photos/4386376/pexels-photo-4386376.jpeg', imageHint: 'finance app' },
    { title: 'Health', description: 'Telehealth, tracking, records.', image: 'https://images.pexels.com/photos/7578801/pexels-photo-7578801.jpeg', imageHint: 'health app' },
    { title: 'Commerce', description: 'Stores, loyalty, checkout.', image: 'https://images.pexels.com/photos/5632383/pexels-photo-5632383.jpeg', imageHint: 'shopping app' },
    { title: 'Education', description: 'Courses, quizzes, live classes.', image: 'https://images.pexels.com/photos/4144222/pexels-photo-4144222.jpeg', imageHint: 'education app' },
  ],
  faqs: [
    { question: 'React Native or Flutter?', answer: 'We choose per‑project. Both deliver native performance; team skills and ecosystem needs guide the pick.' },
    { question: 'How are releases handled?', answer: 'Automated pipelines with staged rollouts and monitoring for safe releases.' },
    { question: 'Do you support offline?', answer: 'Yes—strategies for caching and conflict resolution are included.' },
    { question: 'What about security?', answer: 'Secure storage, transport, code obfuscation, and review processes.' },
    { question: 'Testing approach?', answer: 'Unit/UI tests, device matrix runs, and crash analytics.' },
    { question: 'Post‑launch support?', answer: 'Yes—SLAs for maintenance and feature growth.' },
  ],
};

export default function ReactNativeFlutterPage() {
  const ServicesSection = () => (
      <section id="services" className="py-12">
          <div className="container mx-auto px-4 md:px-8 lg:px-16">
              <div className="text-center mb-12 md:mb-16">
                  <h2 className="mb-6">Our Cross-Platform App Services</h2>
                  <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                      We provide end-to-end mobile development, from UI/UX design and prototyping to secure deployment and ongoing support.
                  </p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                  {(mobileAppsProps.services as any[]).map((service, index) => {
                     const IconComponent = iconMap[service.icon] || AppWindow;
                     return (
                      <div key={index} className="flex">
                          <OffWhiteCardV2
                              title={service.title}
                              description={service.description}
                              icon={<IconComponent />}
                          />
                      </div>
                     )
                  })}
              </div>
          </div>
      </section>
  );

  const spiderIcons = buildIconSet(['React Native', 'Flutter', 'Dart', 'Swift', 'Kotlin', 'Firebase', 'Node.js', 'GraphQL', 'AWS', 'Docker']);

  return (
    <ServicePageClient 
      {...mobileAppsProps}
      belowHeroComponent={<SpiderNetSection icons={spiderIcons} />}
      services={
        <>
          <ServicesSection />
        </>
      }
      techStackComponent={<TechStackSection includeSections={['mobile', 'frontend', 'backend']} />}
    />
  );
}
