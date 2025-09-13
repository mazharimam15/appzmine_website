
import { ServiceCard } from "@/components/shared/service-card";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";
import Link from "next/link";

const services = [
  {
    title: "AI Development",
    description: "Revolutionize your business with our cutting-edge AI solutions, including custom models, generative AI, and intelligent automation for better performance, ensuring you stay ahead of the curve.",
    href: "/services/ai-development",
    features: ["Custom AI Models", "Generative AI", "Intelligent Automation", "Predictive Analytics"],
    icon: "BrainCircuit",
  },
  {
    title: "AI Consulting",
    description: "Navigate the complexities of AI adoption and implementation with our expert guidance. We develop and implement AI strategies that drive business growth, efficiency, and innovation.",
    href: "/services/ai-consulting",
    features: ["AI Strategy", "Roadmap Development", "Feasibility Studies", "ROI Analysis"],
    icon: "Lightbulb",
  },
  {
    title: "Custom Software Development",
    description: "We specialise in creating software solutions that are tailored to your specific business requirements. Our custom software development services ensure that your unique needs are met with precision, providing flexibility, scalability, and efficiency to enhance your business operations.",
    href: "/services/custom-software-development",
    features: ["Tailored Solutions", "Seamless Integration", "Enhanced Efficiency", "Flexible for growth"],
    icon: "Code",
  },
  {
    title: "Enterprise Software Development",
    description: "Our enterprise software development services focus on building robust and scalable solutions for large organisations. We simplify complex processes, integrate various systems, and ensure that your enterprise software enhances productivity and efficiency across all departments.",
    href: "/services/enterprise-software-development",
    features: ["Robust Solutions", "Simplify Processes", "Enhanced Productivity", "Scalable & Efficient"],
    icon: "Building",
  },
  {
    title: "Web Application Development",
    description: "We create responsive and dynamic web applications that enhance your digital presence. Our team uses the latest technologies to develop web apps that are user-friendly, secure, and optimised for performance, ensuring a seamless experience for your users.",
    href: "/services/web-application-development",
    features: ["User-friendly Interfaces", "Responsive and Dynamic designs", "High-security Standards", "Optimised Performance"],
    icon: "Globe",
  },
  {
    title: "Software Testing and QA",
    description: "Our comprehensive software testing and QA services ensure that your software is bug-free and performs optimally. We conduct rigorous testing to identify and resolve issues, ensuring that your software meets the highest quality standards.",
    href: "/services/software-testing-and-qa",
    features: ["Usability Testing", "Performance Testing", "Bug Tracking", "Compatibility Testing"],
    icon: "TestTube2",
  },
  {
    title: "Software Integration",
    description: "Our software integration services ensure that different systems within your organisation work together efficiently. We integrate various software applications, databases, and tools to create a cohesive IT ecosystem that enhances productivity and streamlines operational flows.",
    href: "/services/software-integration",
    features: ["Efficient System Integration", "Unified IT Ecosystem", "Reduced operational silos", "Seamless Data Migration"],
    icon: "Puzzle",
  },
  {
    title: "API Development and Integration",
    description: "Our API development and integration services enhance the functionality of your software by allowing it to communicate with other systems and applications. We develop reliable APIs that facilitate seamless integration and ensure that your software works harmoniously with other tools.",
    href: "/services/api-development-and-integration",
    features: ["Robust APIs", "Enhanced Functionality", "Custom API Design", "Third-Party Integration"],
    icon: "Webhook",
  },
  {
    title: "Software Product Development",
    description: "We turn your software product ideas into reality with our comprehensive development services. From concept to launch, we handle every aspect of product development, ensuring that your software product is innovative, functional, and market-ready.",
    href: "/services/software-product-development",
    features: ["Innovative product ideas", "Functional and market-ready", "Agile Development", "Regulatory Compliance"],
    icon: "Package",
  },
  {
    title: "Blockchain Development",
    description: "Create secure, transparent blockchain solutions for your business. From cryptocurrency platforms to decentralized applications, we build innovative blockchain systems that ensure data integrity.",
    href: "/services/blockchain-development",
    features: ["Smart contract development", "DeFi platform creation", "Crypto wallet development", "NFT marketplaces"],
    icon: "Blocks",
  },
  {
    title: "Software Maintenance & Support",
    description: "Continuous maintenance and support to keep your software up-to-date, secure, and running smoothly.",
    href: "/services/software-maintenance-and-support",
    features: ["Proactive Monitoring", "Bug Fixes & Patching", "Performance Optimization", "Security Updates"],
    icon: "Wrench",
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen font-body">
      {/* Hero Section */}
      <section className="py-12 relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-8 lg:px-16 text-center relative z-10">
          <div className="max-w-5xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold font-headline mb-8">
              Our Services
            </h1>
            <p className="text-sm md:text-base text-muted-foreground max-w-4xl mx-auto mb-12 leading-relaxed">
              We deliver a comprehensive suite of digital services designed for excellence and growth.
              From custom software development to enterprise solutions, we have the expertise to bring your vision to life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <HoverBorderGradient
                containerClassName="rounded-full"
                as={Link}
                href="#services-grid"
                className="dark:bg-black bg-white text-black dark:text-white flex items-center space-x-2 px-6 py-3"
              >
                <span>Explore Our Services</span>
              </HoverBorderGradient>
              <HoverBorderGradient
                containerClassName="rounded-full"
                as={Link}
                href="/contact"
                className="dark:bg-black bg-white text-black dark:text-white flex items-center space-x-2 px-6 py-3"
              >
                <span>Get Started</span>
              </HoverBorderGradient>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="services-grid" className="py-12">
        <div className="container mx-auto px-4 md:px-8 lg:px-16">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="mb-6">
              What We Offer
            </h2>
            <p className="text-sm md:text-base text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Our specialized services are designed to meet your unique business needs and drive digital transformation across industries.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} icon={service.icon} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-12 relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-8 lg:px-16 text-center relative z-10">
          <div className="max-w-4xl mx-auto">
            <h2 className="mb-8">
              Ready to Get Started?
            </h2>
            <p className="text-sm md:text-base text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed">
              Let's discuss your project requirements and how we can help bring your ideas to life with our expert development team and cutting-edge technologies.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <HoverBorderGradient
                containerClassName="rounded-full"
                as={Link}
                href="/contact"
                className="dark:bg-black bg-white text-black dark:text-white flex items-center space-x-2 px-6 py-3"
              >
                <span>Get a Quote</span>
              </HoverBorderGradient>
              <HoverBorderGradient
                containerClassName="rounded-full"
                as={Link}
                href="/blog/new"
                className="dark:bg-black bg-white text-black dark:text-white flex items-center space-x-2 px-6 py-3"
              >
                <span>View Our Blog</span>
              </HoverBorderGradient>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
