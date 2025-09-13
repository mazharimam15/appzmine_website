
'use client';

import React from 'react';
import { ServicePageClient, type ServicePageProps } from '@/components/services/service-page-client';
import { ServiceCard } from '@/components/shared/service-card';
import { Code, Layers, Server, Database, Shield, Cloud, AppWindow, Webhook, GitBranch, TestTube2, Zap, Award, Users, Cpu, BarChart, Search, Rocket, Palette } from 'lucide-react';
import type { ElementType } from 'react';
import TechStackSection from '@/components/shared/TechStackSection';
import { MernMeanStackSection } from '@/components/shared/mern-mean-stack-section';
import { buildIconSet } from '@/components/shared/buildIconSet';
import { SpiderNetSection } from '@/components/about/spider-net-section';
import { NeutralHero } from '@/components/shared/neutral-hero';


const iconMap: { [key: string]: ElementType } = {
    Code, Layers, Server, Database, Shield, Cloud, AppWindow, Webhook, GitBranch, TestTube2, Zap, Award, Users, Cpu, BarChart, Search, Rocket, Palette
};

const mernMeanProps: ServicePageProps = {
  pageType: 'web-development',
  hero: {
    title: 'Professional MERN & MEAN Stack Development Services',
    subtitle: 'Transform your business ideas into powerful web applications with our expert full-stack JavaScript development team. We specialize in building scalable, secure, and high-performance solutions using modern technology stacks.',
    image: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg',
    imageHint: 'MERN stack development team coding React application'
  },
  carouselServices: [
    { 
        title: 'Expert ReactJS Development Services', 
        description: 'Build dynamic, responsive user interfaces with our specialized React development team. We create lightning-fast single-page applications (SPAs) that deliver exceptional user experiences across all devices.', 
        icon: 'Code'
    },
    { 
        title: 'Professional Angular Development Solutions', 
        description: "Develop enterprise-grade applications with Angular's robust framework. Our certified Angular developers build scalable, maintainable applications that grow with your business needs.", 
        icon: 'Layers' 
    },
    { 
        title: 'Scalable Node.js API Development', 
        description: 'Create powerful backend solutions with Node.js for high-performance applications. We build RESTful APIs and GraphQL endpoints that handle millions of requests efficiently.', 
        icon: 'Server' 
    },
    { 
        title: 'MongoDB Database Solutions', 
        description: 'Design and implement flexible, scalable database solutions with MongoDB. Our database experts ensure optimal performance and data integrity for your applications.', 
        icon: 'Database' 
    },
    { 
        title: 'Robust Security Implementation', 
        description: 'Protect your applications with industry-standard security measures. We implement comprehensive authentication systems and security protocols to safeguard your data.', 
        icon: 'Shield' 
    },
    { 
        title: 'Cloud Deployment & Performance Optimization', 
        description: 'Deploy your applications on leading cloud platforms with optimized performance configurations. We ensure your apps run fast, scale automatically, and remain highly available.', 
        icon: 'Cloud' 
    },
  ],
  services: [
    { 
      title: 'Modern Single-Page Applications with Server-Side Rendering', 
      description: 'Build lightning-fast, SEO-friendly applications that deliver exceptional user experiences across all devices. Our SPA development combines the best of client-side interactivity with server-side rendering benefits.', 
      icon: 'AppWindow',
      features: ["React SPA with Next.js SSR implementation", "Angular Universal for server-side rendering", "Progressive Web App (PWA) capabilities", "Code splitting & lazy loading optimization", "SEO-friendly routing and meta tag management", "Offline functionality with service workers", "Real-time data synchronization"]
    },
    { 
      title: 'RESTful & GraphQL API Development with Comprehensive Documentation', 
      description: 'Create robust, scalable APIs that serve as the backbone of your applications. Our API development follows industry best practices with thorough documentation for seamless integration.', 
      icon: 'Webhook',
      features: ["RESTful API design with proper HTTP methods", "GraphQL APIs for flexible data querying", "OpenAPI/Swagger documentation", "Postman collections for easy testing", "Rate limiting and throttling implementation", "API versioning strategies", "Authentication and authorization layers", "Real-time API monitoring and analytics"]
    },
    { 
      title: 'Scalable Database Design & System Architecture', 
      description: 'Design robust data models and system architectures that grow with your business. Our architects ensure optimal performance, data integrity, and scalability from day one.', 
      icon: 'Database',
      features: ["MongoDB schema design and optimization", "Relational database integration (PostgreSQL, MySQL)", "Data migration and ETL processes", "Caching strategies with Redis", "Database indexing and query optimization", "Backup and disaster recovery planning", "Multi-tenant architecture design", "Data privacy and compliance (GDPR, CCPA)"]
    },
    { 
      title: 'Microservices Architecture for Enterprise Scalability', 
      description: 'Transform your monolithic applications into flexible, maintainable microservices. Our microservices approach enables independent deployment, scaling, and technology choices for different service components.', 
      icon: 'GitBranch',
      features: ["Domain-driven design (DDD) implementation", "Container orchestration with Docker & Kubernetes", "Service mesh configuration", "Inter-service communication patterns", "Circuit breaker and retry mechanisms", "Distributed logging and monitoring", "API gateway setup and configuration", "Event-driven architecture implementation"]
    },
    { 
      title: 'Comprehensive Quality Assurance & Automated Testing', 
      description: 'Ensure your applications are reliable, secure, and bug-free with our multi-layered testing approach. We implement automated testing pipelines that catch issues early and maintain code quality.', 
      icon: 'TestTube2',
      features: ["Unit testing with Jest, Mocha, and Jasmine", "Integration testing for API endpoints", "End-to-end testing with Cypress and Selenium", "Performance testing and load testing", "Security vulnerability assessments", "Cross-browser and device compatibility testing", "Automated regression testing", "Continuous integration testing pipelines"]
    },
    { 
      title: 'Scalable Cloud Infrastructure & DevOps Implementation', 
      description: 'Deploy your applications on leading cloud platforms with auto-scaling, high availability, and optimized performance. Our cloud experts handle everything from initial setup to ongoing optimization.', 
      icon: 'Cloud',
      features: ["AWS, Azure, Google Cloud deployment", "Container orchestration (Docker, Kubernetes)", "Auto-scaling and load balancing setup", "Content Delivery Network (CDN) configuration", "SSL/TLS certificate management", "Database backup and disaster recovery", "Monitoring and alerting systems", "Cost optimization and resource management", "CI/CD pipeline implementation", "Infrastructure as Code (IaC) with Terraform"]
    },
  ],
  achievements: [
    { value: '150+', label: 'Projects Delivered' },
    { value: '10+ yrs', label: 'Full-stack Experience' },
    { value: '99%', label: 'Client Satisfaction' },
    { value: '24/7', label: 'Support' },
  ],
  whyChooseUs: {
    title: 'Why Choose Our MERN/MEAN Team?',
    reasons: [
      { title: 'End-to-End Development', description: 'Complete full-stack development services from database design to user interface implementation, ensuring seamless integration across all layers.', icon: 'Layers' },
      { title: 'Scalable by Design', description: 'Our applications are built with scalability in mind, using best practices and modern architectures that grow with your business.', icon: 'Cpu' },
      { title: 'Quick Turnaround', description: 'Agile development methodology ensures faster delivery without compromising on code quality or application performance.', icon: 'Zap' },
      { title: 'Knowledge Sharing', description: 'We believe in transparent communication and knowledge transfer, keeping you informed throughout the development process.', icon: 'Users' },
      { title: 'Competitive Pricing', description: 'Cost-effective solutions that deliver maximum value for your investment, with transparent pricing and no hidden costs.', icon: 'Award' },
      { title: 'Client-First Focus', description: 'Your success is our priority. We work closely with you to understand your requirements and deliver solutions that exceed expectations.', icon: 'BarChart' },
    ],
  },
  process: {
    title: 'Our Development Process',
    steps: [
      { title: 'Discovery & Planning', description: 'We start by thoroughly understanding your business requirements, target audience, and project goals to create a comprehensive development strategy.', icon: 'Search' },
      { title: 'Architecture & Design', description: 'Our architects design scalable system architectures and create detailed technical specifications that guide the development process.', icon: 'GitBranch' },
      { title: 'Development & QA', description: 'Our experienced developers write clean, maintainable code following industry best practices, with continuous testing throughout the development cycle.', icon: 'Code' },
      { title: 'Launch & Support', description: 'We handle deployment, performance optimization, and provide ongoing support to ensure your application runs smoothly in production.', icon: 'Rocket' },
    ],
    image: 'https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg',
    imageHint: 'architecture planning board',
    techBubbles: ['React', 'Angular', 'Node.js', 'MongoDB', 'CI/CD'],
  },
  industries: [
    { title: 'E-commerce Solutions', description: 'Build scalable online stores with our MERN/MEAN stack expertise, featuring secure payment gateways, real-time inventory management, and personalized shopping experiences.', image: 'https://images.pexels.com/photos/3945658/pexels-photo-3945658.jpeg', imageHint: 'online shopping checkout' },
    { title: 'Healthcare Applications', description: 'Develop HIPAA-compliant healthcare solutions, including patient management systems, telemedicine platforms, and secure medical record databases that ensure data privacy and accessibility.', image: 'https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg', imageHint: 'medical technology' },
    { title: 'Financial Technology', description: 'Create secure fintech applications with real-time data processing, advanced encryption, and robust compliance features for banking, investment, and insurance platforms.', image: 'https://images.pexels.com/photos/4386326/pexels-photo-4386326.jpeg', imageHint: 'financial graphs' },
    { title: 'Education Platforms', description: 'Build interactive e-learning platforms, online course marketplaces, and virtual classroom solutions that facilitate engaging and collaborative educational experiences.', image: 'https://images.pexels.com/photos/4144222/pexels-photo-4144222.jpeg', imageHint: 'online learning' },
    { title: 'Supply Chain Management', description: 'Streamline your logistics with our supply chain solutions, offering real-time tracking, inventory management, and automated workflows to improve efficiency and reduce operational costs.', image: 'https://images.pexels.com/photos/11133381/pexels-photo-11133381.jpeg', imageHint: 'logistics containers' },
  ],
  faqs: [
    { question: 'How do you ensure quality?', answer: 'We follow strict coding standards, implement comprehensive testing strategies, and conduct thorough code reviews to ensure high-quality deliverables.' },
    { question: 'What about post-launch support?', answer: 'We provide ongoing maintenance, security updates, and technical support to ensure your application continues to perform optimally.' },
    { question: 'Can you work with existing systems?', answer: 'Yes, we specialize in API integration and can seamlessly connect your new application with existing business systems and third-party services.' },
    { question: 'Do you provide mobile app development?', answer: 'We develop responsive web applications and can also create mobile apps using React Native and Ionic frameworks.' },
  ],
};


// This is a custom implementation for this page as it needs a different card type
export default function MernMeanStackPage() {
  
  const mernStackIcons = buildIconSet(['React', 'Angular', 'Node.js', 'Express', 'MongoDB', 'MySQL', 'Firebase', 'Docker', 'Redis', 'Kubernetes']);


  return (
    <ServicePageClient 
        {...mernMeanProps}
        hero={<NeutralHero />} // Pass the modified hero prop
        belowHeroComponent={<SpiderNetSection 
          title="MERN & MEAN Stack"
          description="We leverage the power of MERN (MongoDB, Express, React, Node.js) and MEAN (MongoDB, Express, Angular, Node.js) stacks to build robust, scalable, and high-performance web applications. This component showcases the core technologies we use."
          icons={mernStackIcons}
        />}
        services={[]} // Pass empty array to prevent default rendering
        techStackComponent={
            <>
            <section id="services" className="py-12">
                <div className="container mx-auto px-4 md:px-8 lg:px-16">
                    <div className="text-center mb-12 md:mb-16">
                        <h2 className="mb-6">Our Development Services</h2>
                        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                            We provide end-to-end development services using MERN and MEAN stacks to build powerful and scalable applications.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                        {(mernMeanProps.services as any[]).map((service, index) => (
                            <ServiceCard
                                key={index}
                                title={service.title}
                                description={service.description}
                                href="#"
                                icon={service.icon}
                                features={service.features || []}
                            />
                        ))}
                    </div>
                </div>
            </section>
            <TechStackSection includeSections={['frontend', 'backend', 'databases', 'cloud']} />
            </>
        }
    />
  );
}
