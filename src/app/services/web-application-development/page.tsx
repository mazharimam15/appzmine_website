
'use client';

import { ServicePageClient, type ServicePageProps } from '@/components/services/service-page-client';
import { Globe, Code, Layers, Shield, Zap, Cloud, Server, ShoppingCart, PenTool, Bot, Users, Award, GitBranch, Search, Smartphone, Lightbulb } from 'lucide-react';
import TechStackSection from '@/components/shared/TechStackSection';
import { OffWhiteCardV2 } from '@/components/services/off-white-card-v2';
import React from 'react';
import { SpiderNetSection } from '@/components/about/spider-net-section';
import { buildIconSet } from '@/components/shared/buildIconSet';

const webAppProps: ServicePageProps = {
  hero: {
    title: "Web Application Development",
    subtitle: "We build modern, responsive, and secure web applications that provide exceptional user experiences and drive business growth.",
    image: "https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg",
    imageHint: "web development on laptop"
  },
  carouselServices: [
    { title: "E-commerce & Marketplace Platforms", description: "Build scalable and secure online stores and multi-vendor marketplaces with custom features and seamless payment integrations.", icon: 'ShoppingCart' },
    { title: "Progressive Web Apps (PWAs)", description: "Develop fast, reliable, and engaging PWAs that offer a native app-like experience with offline capabilities and push notifications.", icon: 'Smartphone' },
    { title: "Content Management Systems (CMS)", description: "Create powerful, custom CMS solutions that make it easy for your team to manage and publish content without technical expertise.", icon: 'PenTool' },
    { title: "AI-Powered Web Apps", description: "Integrate artificial intelligence to create smart web applications with features like chatbots, recommendation engines, and data analysis.", icon: 'Bot' },
    { title: "Real-time Collaboration Tools", description: "Develop web-based tools that enable real-time collaboration, such as collaborative document editors, whiteboards, and project management dashboards.", icon: 'Users' },
    { title: "Cloud-Native Web Applications", description: "Architect and build applications on the cloud to ensure high availability, scalability, and performance for a global audience.", icon: 'Cloud' },
  ],
  services: [
    { title: "Custom Web Apps", description: "Tailored web applications built to your exact specifications to solve unique business challenges.", icon: 'Globe' },
    { title: "Frontend Development", description: "Engaging and interactive user interfaces using modern frameworks like React, Angular, and Vue.js.", icon: 'Code' },
    { title: "Backend Development", description: "Robust and scalable server-side applications using Node.js, Python, Java, and other technologies.", icon: 'Server' },
    { title: "E-commerce Solutions", description: "Feature-rich online stores and e-commerce platforms to help you sell your products online.", icon: 'ShoppingCart' },
    { title: "Progressive Web Apps (PWAs)", description: "Web apps that offer a native-app-like experience, with offline capabilities and push notifications.", icon: 'Smartphone' },
    { title: "Cloud Deployment & DevOps", description: "We deploy, manage, and scale your web applications on leading cloud platforms like AWS and Azure.", icon: 'Cloud' },
  ],
  achievements: [
    { value: "12+", label: "Years of Experience" },
    { value: "400+", label: "Web Apps Delivered" },
    { value: "99%", label: "Client Satisfaction" },
    { value: "150+", label: "Happy Clients" }
  ],
  whyChooseUs: {
    title: "Why Choose Us for Web Development?",
    reasons: [
      { title: "Modern Tech Stack", description: "We leverage the latest and most powerful frameworks like Next.js, React, and Node.js to build fast, scalable, and maintainable web applications.", icon: 'Code' },
      { title: "User-Centric Design", description: "Our UI/UX design process focuses on creating intuitive, engaging, and accessible experiences that delight users and drive business goals.", icon: 'Users' },
      { title: "Performance First", description: "We build for speed. Our applications are optimized for fast load times, smooth interactions, and excellent Core Web Vitals scores.", icon: 'Zap' },
      { title: "Full-Stack Capabilities", description: "From crafting pixel-perfect frontends to engineering robust backends and deploying on the cloud, we handle every aspect of your web application.", icon: 'Layers' },
      { title: "Secure & Scalable", description: "We build security into every layer of the application and design cloud architectures that can scale seamlessly to handle traffic growth.", icon: 'Shield' },
      { title: "Proven Development Process", description: "Our agile development process ensures transparency, flexibility, and consistent delivery of high-quality code, keeping your project on track.", icon: 'GitBranch' },
    ]
  },
  process: {
    title: "Our Web Development Process",
    subtitle: "We follow an agile, transparent process to deliver high-quality web applications on time and on budget.",
    steps: [
      { title: "Discovery & UI/UX Design", description: "We start by understanding your needs, then create wireframes and mockups for a user-centric design.", icon: 'Search' },
      { title: "Full-Stack Development", description: "Our developers bring the design to life with clean, efficient code for both the frontend and backend.", icon: 'Code' },
      { title: "Deployment & Optimization", description: "We deploy your application to the cloud and continuously monitor and optimize it for performance and security.", icon: 'Cloud' },
    ],
    image: "https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg",
    imageHint: "web development code on screen",
    techBubbles: ["React", "Next.js", "PWA", "Headless CMS", "Node.js"],
  },
  industries: [
    {
      title: "E-commerce & Retail",
      description: "We build high-performance e-commerce websites and marketplaces that drive sales and provide a seamless shopping experience for your customers.",
      image: "https://images.pexels.com/photos/3769747/pexels-photo-3769747.jpeg",
      imageHint: "online shopping"
    },
    {
      title: "SaaS Platforms",
      description: "Launch your Software-as-a-Service idea with our expertise in building scalable, multi-tenant web applications with subscription management and robust features.",
      image: "https://images.pexels.com/photos/5926382/pexels-photo-5926382.jpeg",
      imageHint: "data flow diagram"
    },
    {
      title: "Fintech",
      description: "We develop secure and compliant web applications for the finance industry, including online banking portals, investment platforms, and personal finance tools.",
      image: "https://images.pexels.com/photos/7260887/pexels-photo-7260887.jpeg",
      imageHint: "financial district"
    },
    {
      title: "Social & Community Platforms",
      description: "Build engaging online communities and social networks with our custom web application development services, focusing on user interaction and scalability.",
      image: "https://images.pexels.com/photos/3184433/pexels-photo-3184433.jpeg",
      imageHint: "team collaboration"
    },
    {
      title: "Healthcare Portals",
      description: "Create secure, HIPAA-compliant web portals for patients and healthcare providers. We build applications for appointment scheduling, telehealth consultations, and managing medical records with a focus on data privacy.",
      image: "https://images.pexels.com/photos/3938022/pexels-photo-3938022.jpeg",
      imageHint: "medical technology"
    }
  ],
  faqs: [
      { question: "What is a web application?", answer: "A web application is a client-server computer program that runs in a web browser, as opposed to a native application that runs directly on an operating system. Examples include online banking portals, e-commerce sites, and social media platforms." },
      { question: "What is the difference between a website and a web application?", answer: "A website is typically static and informational, delivering content to the user. A web application is dynamic and interactive, allowing users to perform tasks, manipulate data, and collaborate. A blog is a website; a project management tool like Trello is a web application." },
      { question: "What is a Progressive Web App (PWA)?", answer: "A PWA is an advanced type of web application that offers features traditionally associated with native mobile apps, such as the ability to work offline, receive push notifications, and be installed on a device's home screen." },
      { question: "What do 'frontend' and 'backend' mean?", answer: "The 'frontend' is the part of the application the user interacts with directly (the user interface). The 'backend' is the server-side part that handles business logic, database interactions, and authentication." },
      { question: "Why is mobile responsiveness important?", answer: "Mobile responsiveness ensures that your web application looks and functions correctly on all devices, from desktops to tablets and smartphones. With a majority of web traffic coming from mobile devices, it's essential for user experience and SEO." },
      { question: "What is a Headless CMS?", answer: "A Headless CMS is a content management system that provides a backend for managing content but does not have a built-in frontend or presentation layer. This allows developers to use any modern frontend framework (like React or Next.js) to build a faster, more flexible user experience." }
  ]
};

const iconMap: { [key: string]: React.ElementType } = {
  Globe, Code, Layers, Shield, Zap, Cloud, Server, ShoppingCart, PenTool, Bot, Users, Award, GitBranch, Search, Smartphone
};

export default function WebApplicationDevelopmentPage() {
    const ServicesSection = () => (
      <section id="services" className="py-12">
          <div className="container mx-auto px-4 md:px-8 lg:px-16">
              <div className="text-center mb-12 md:mb-16">
                  <h2 className="mb-6">Our Web Application Services</h2>
                  <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                      We offer a comprehensive range of web development services to build modern, responsive, and high-performance applications.
                  </p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                  {(webAppProps.services as any[]).map((service, index) => {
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

  const spiderIcons = buildIconSet(['React', 'Next.js', 'Angular', 'Vue.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'MongoDB', 'TailwindCSS', 'Docker']);

  return <ServicePageClient 
    {...webAppProps} 
    belowHeroComponent={<SpiderNetSection icons={spiderIcons} />}
    services={
      <>
        <ServicesSection />
      </>
    }
    techStackComponent={<TechStackSection includeSections={['frontend', 'backend', 'databases', 'cloud']} />} 
  />;
}
