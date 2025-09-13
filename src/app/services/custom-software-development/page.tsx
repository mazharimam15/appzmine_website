
'use client';

import { ServicePageClient, type ServicePageProps } from '@/components/services/service-page-client';
import TechStackSection from '@/components/shared/TechStackSection';
import { OffWhiteCardV2 } from '@/components/services/off-white-card-v2';
import React from 'react';
import { Globe, Smartphone, Building, Cloud, Puzzle, TestTube2, Lightbulb } from 'lucide-react';
import { SpiderNetSection } from '@/components/about/spider-net-section';
import { buildIconSet } from '@/components/shared/buildIconSet';

const iconMap: { [key: string]: React.ElementType } = {
  Globe,
  Smartphone,
  Building,
  Cloud,
  Puzzle,
  TestTube2,
};

const customSoftwareProps: ServicePageProps = {
  hero: {
    title: "Custom Software Development",
    subtitle: "We build bespoke software solutions tailored to your unique business needs, driving efficiency, growth, and competitive advantage with precision and scalability.",
    image: "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg",
    imageHint: "developer team working"
  },
  carouselServices: [
    { title: "AI-Powered Automation", description: "Integrate custom AI and machine learning models to automate complex workflows, analyze data, and drive intelligent decision-making.", icon: 'Bot' },
    { title: "Industry-Specific Solutions", description: "Develop specialized software for niche markets, from fintech and healthcare to logistics, ensuring compliance and addressing unique industry challenges.", icon: 'Briefcase' },
    { title: "IoT & Embedded Systems", description: "Build software for Internet of Things devices and embedded systems, creating connected experiences and unlocking new data streams.", icon: 'Cpu' },
    { title: "Legacy System Modernization", description: "Revitalize outdated software by migrating it to modern, scalable, and secure technology stacks without disrupting business operations.", icon: 'Puzzle' },
    { title: "Cross-Platform Desktop Apps", description: "Create powerful and consistent desktop applications for Windows, macOS, and Linux from a single codebase for maximum reach.", icon: 'Layers' },
    { title: "Secure SaaS Platforms", description: "Engineer multi-tenant, secure, and scalable Software-as-a-Service (SaaS) platforms ready for commercial success and user growth.", icon: 'Shield' },
  ],
  services: [
    { title: "Web Application Development", description: "Dynamic and responsive web applications built with the latest technologies to engage your users.", icon: 'Globe' },
    { title: "Mobile Application Development", description: "Intuitive and high-performance mobile apps for iOS and Android to reach your customers on the go.", icon: 'Smartphone' },
    { title: "Enterprise Software", description: "Scalable and robust software solutions to streamline your business processes and improve productivity.", icon: 'Building' },
    { title: "Cloud-Based Solutions", description: "Leverage the power of the cloud with our secure, scalable, and cost-effective software solutions.", icon: 'Cloud' },
    { title: "System Integration", description: "Seamlessly connect your various software systems to ensure data consistency and improve operational efficiency.", icon: 'Puzzle' },
    { title: "Quality Assurance & Testing", description: "Rigorous testing to ensure your custom software is bug-free, reliable, and performs flawlessly.", icon: 'TestTube2' },
  ],
  achievements: [
    { value: "10+", label: "Years of Experience" },
    { value: "250+", label: "Projects Delivered" },
    { value: "100+", label: "Happy Clients" },
    { value: "98%", label: "Client Satisfaction" }
  ],
  whyChooseUs: {
    title: "Why Choose Us For Custom Development?",
    reasons: [
      { title: "Tailored to Your Needs", description: "We don't just build software; we craft solutions that are precisely aligned with your unique business processes, challenges, and goals.", icon: 'Wand2' },
      { title: "Scalable & Future-Proof", description: "Our solutions are architected for growth, ensuring they can scale with your business and adapt to future technology trends and market demands.", icon: 'GitBranch' },
      { title: "User-Centric Design", description: "We place your users at the heart of our design process, creating intuitive, engaging, and easy-to-use software that boosts adoption and satisfaction.", icon: 'Users' },
      { title: "Full-Stack Expertise", description: "Our team possesses deep expertise across a wide range of technologies, from front-end frameworks to back-end systems and cloud infrastructure.", icon: 'Layers' },
      { title: "Quality & Security", description: "We integrate rigorous quality assurance and security protocols throughout the development lifecycle to deliver reliable, robust, and secure software.", icon: 'Shield' },
      { title: "Proven Delivery Record", description: "With a decade of experience and hundreds of successful projects, we have a proven track record of delivering high-quality custom software on time and within budget.", icon: 'Award' },
    ]
  },
  process: {
    title: "Our Custom Development Process",
    subtitle: "We follow an agile and collaborative process to build software that perfectly fits your business needs.",
    steps: [
      { title: "Discovery & Planning", description: "We work closely with you to understand your goals, define project scope, and create a detailed development roadmap.", icon: 'Search' },
      { title: "Agile Development & QA", description: "Our team develops your software in iterative sprints, with continuous testing to ensure quality and alignment with your vision.", icon: 'Code' },
      { title: "Deployment & Support", description: "We handle the deployment to your chosen infrastructure and provide ongoing support to ensure your software runs smoothly.", icon: 'Server' },
    ],
    image: "https://images.pexels.com/photos/3184454/pexels-photo-3184454.jpeg",
    imageHint: "team planning on whiteboard",
    techBubbles: ["Agile", "Scrum", "CI/CD", "DevOps", "Full-Stack"],
  },
  industries: [
    {
      title: "Fintech Solutions",
      description: "We build custom fintech applications, including payment gateways, trading platforms, and personal finance management tools, with a strong focus on security and regulatory compliance.",
      image: "https://images.pexels.com/photos/7260887/pexels-photo-7260887.jpeg",
      imageHint: "financial district"
    },
    {
      title: "Healthcare Software",
      description: "From custom EHR/EMR systems to telehealth platforms and patient engagement applications, we develop HIPAA-compliant software that improves efficiency and patient care.",
      image: "https://images.pexels.com/photos/3938022/pexels-photo-3938022.jpeg",
      imageHint: "medical technology"
    },
    {
      title: "Education Technology (EdTech)",
      description: "We create innovative e-learning platforms, student information systems, and collaborative learning tools to enhance the educational experience for students and educators.",
      image: "https://images.pexels.com/photos/25651531/pexels-photo-25651531.jpeg",
      imageHint: "online learning"
    },
    {
      title: "Real Estate Tech",
      description: "Develop custom property management software, CRM systems for real estate agents, and online marketplaces for property listings and transactions.",
      image: "https://images.pexels.com/photos/27467329/pexels-photo-27467329.jpeg",
      imageHint: "modern architecture"
    },
    {
      title: "Logistics and Supply Chain",
      description: "Build custom software for warehouse management, transportation logistics, and real-time tracking to optimize your supply chain, reduce costs, and improve visibility from end to end.",
      image: "https://images.pexels.com/photos/11133381/pexels-photo-11133381.jpeg",
      imageHint: "global logistics"
    }
  ],
  faqs: [
      { question: "What is custom software development?", answer: "Custom software development is the process of designing, creating, deploying, and maintaining software for a specific set of users, functions, or organizations. Unlike off-the-shelf software, it is tailored to meet specific business needs precisely." },
      { question: "Why should I choose custom software over off-the-shelf solutions?", answer: "Custom software offers greater flexibility, scalability, and a competitive advantage by perfectly aligning with your unique workflows. It eliminates unnecessary features and provides the exact functionality you need, leading to improved efficiency and productivity." },
      { question: "What is your development process like?", answer: "We follow an agile development methodology, which involves iterative cycles of planning, development, and testing. This approach allows for flexibility, transparency, and regular feedback, ensuring the final product meets your expectations." },
      { question: "How long does it take to build custom software?", answer: "The timeline for custom software development varies greatly depending on the complexity, features, and scope of the project. A simple project might take a few months, while a more complex enterprise-level solution could take a year or more." },
      { question: "How much does custom software development cost?", answer: "The cost is determined by the project's scope, complexity, and the technologies involved. We provide a detailed proposal and cost estimate after an initial discovery and planning phase to ensure full transparency." },
      { question: "Do you provide support and maintenance after the software is launched?", answer: "Yes, we offer comprehensive maintenance and support plans to ensure your software remains up-to-date, secure, and performs optimally. This includes bug fixes, performance monitoring, and feature enhancements." }
  ],
};

export default function CustomSoftwareDevelopmentPage() {
  const ServicesSection = () => (
      <section id="services" className="py-12">
          <div className="container mx-auto px-4 md:px-8 lg:px-16">
              <div className="text-center mb-12 md:mb-16">
                  <h2 className="mb-6">Our Custom Software Services</h2>
                  <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                      We offer a complete suite of services to build custom software tailored to your specific business requirements.
                  </p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                  {(customSoftwareProps.services as any[]).map((service, index) => {
                     const IconComponent = iconMap[service.icon] || Lightbulb;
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

  const spiderIcons = buildIconSet(['JavaScript', 'TypeScript', 'Python', 'Java', 'Go', '.NET', 'React', 'Angular', 'Vue.js', 'Node.js']);

  return <ServicePageClient 
    {...customSoftwareProps} 
    belowHeroComponent={<SpiderNetSection icons={spiderIcons} />}
    services={
      <>
        <ServicesSection />
      </>
    }
    techStackComponent={<TechStackSection includeSections={['frontend','backend','databases','cloud']} />} 
  />;
}
