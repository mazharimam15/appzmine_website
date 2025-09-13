
'use client';
import { ServicePageClient, type ServicePageProps } from '@/components/services/service-page-client';
import TechStackSection from '@/components/shared/TechStackSection';
import { SpiderNetSection } from '@/components/about/spider-net-section';
import { buildIconSet } from '@/components/shared/buildIconSet';

const enterpriseSoftwareProps: ServicePageProps = {
  hero: {
    title: "Enterprise Software Development",
    subtitle: "We engineer robust, scalable, and secure enterprise software solutions that streamline complex operations, drive efficiency, and foster business growth.",
    image: "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg",
    imageHint: "corporate meeting"
  },
  carouselServices: [
    { title: "Custom ERP Solutions", description: "Design a bespoke Enterprise Resource Planning system that perfectly aligns with your unique operational workflows and data models.", icon: 'Building' },
    { title: "Business Intelligence (BI) Dashboards", description: "Develop interactive BI dashboards that provide actionable insights from complex datasets, enabling data-driven strategic planning.", icon: 'BarChart' },
    { title: "Intelligent Process Automation (IPA)", description: "Implement AI-driven automation to handle complex, multi-step business processes, reducing costs and human error.", icon: 'Bot' },
    { title: "Human Capital Management (HCM)", description: "Create comprehensive HCM systems to manage the entire employee lifecycle, from recruitment and onboarding to payroll and performance.", icon: 'Users' },
    { title: "Enterprise-Grade Security", description: "Build security-first enterprise applications with advanced threat detection, identity management, and data encryption.", icon: 'Shield' },
    { title: "Scalable Cloud Architecture", description: "Architect and deploy enterprise systems on the cloud, ensuring high availability, disaster recovery, and cost-effective scalability.", icon: 'Cpu' },
  ],
  services: [
    { title: "ERP & CRM Solutions", description: "Custom Enterprise Resource Planning and Customer Relationship Management systems to unify your business processes.", icon: 'Building' },
    { title: "Supply Chain Management", description: "Sophisticated software to optimize your supply chain, from inventory management to logistics.", icon: 'Layers' },
    { title: "Business Process Automation", description: "Automate your workflows to reduce manual effort, minimize errors, and increase efficiency.", icon: 'GitBranch' },
    { title: "Data Management & Analytics", description: "Powerful solutions for data warehousing, reporting, and business intelligence to drive informed decisions.", icon: 'Shield' },
    { title: "System Integration", description: "Seamlessly integrate disparate systems across your enterprise to create a unified IT ecosystem.", icon: 'Zap' },
    { title: "Legacy System Modernization", description: "Upgrade your outdated systems to modern, scalable, and maintainable technology stacks.", icon: 'Cpu' },
  ],
  achievements: [
    { value: "15+", label: "Years in Enterprise" },
    { value: "50+", label: "Large-Scale Deployments" },
    { value: "Fortune", label: "500 Clients" },
    { value: "99.9%+", label: "System Uptime" }
  ],
  whyChooseUs: {
    title: "Why Trust Us with Your Enterprise Software?",
    reasons: [
      { title: "Deep Domain Knowledge", description: "We understand the complexities of enterprise operations, from supply chain and finance to HR, allowing us to build solutions that solve real-world business problems.", icon: 'Building' },
      { title: "Built for Scale & Performance", description: "Our architectures are designed for high availability, massive data loads, and demanding performance requirements, ensuring your software scales with your business.", icon: 'Zap' },
      { title: "Security & Compliance", description: "We build security and compliance into the core of our software, addressing enterprise-grade threats and regulatory requirements from day one.", icon: 'Shield' },
      { title: "Seamless Integration", description: "We specialize in integrating with complex legacy systems, third-party applications, and diverse data sources to create a unified, efficient IT ecosystem.", icon: 'GitBranch' },
      { title: "Long-Term Partnership", description: "We provide ongoing support, maintenance, and modernization services to ensure your enterprise software remains a valuable asset for years to come.", icon: 'Users' },
      { title: "Focus on Business Outcomes", description: "Our development process is driven by your business goals, focusing on improving productivity, reducing costs, and providing a clear return on investment.", icon: 'BarChart' },
    ]
  },
  process: {
    title: "Our Enterprise Development Process",
    subtitle: "A rigorous, security-focused process for building mission-critical enterprise applications.",
    steps: [
      { title: "Requirement Analysis & Architecture", description: "We conduct in-depth analysis of your business processes to design a scalable and secure software architecture.", icon: 'Search' },
      { title: "Enterprise-Grade Development", description: "Our team develops the software, focusing on performance, data integrity, and seamless integration with your existing systems.", icon: 'Building' },
      { title: "Rigorous Testing & Deployment", description: "We perform comprehensive testing, including security and load testing, before deploying the solution and providing long-term support.", icon: 'Shield' },
    ],
    image: "https://images.pexels.com/photos/3183186/pexels-photo-3183186.jpeg",
    imageHint: "business team planning",
    techBubbles: ["ERP", "CRM", "Scalability", "Security", "Compliance"],
  },
  industries: [
    {
      title: "Manufacturing",
      description: "Develop custom ERP and SCM systems to optimize production planning, inventory control, and logistics. Our solutions provide real-time visibility into your manufacturing operations.",
      image: "https://images.pexels.com/photos/4483610/pexels-photo-4483610.jpeg",
      imageHint: "factory robotics"
    },
    {
      title: "Finance & Banking",
      description: "Build secure and compliant enterprise solutions for core banking, risk management, and financial analytics. We help financial institutions modernize their legacy systems and improve operational efficiency.",
      image: "https://images.pexels.com/photos/7260887/pexels-photo-7260887.jpeg",
      imageHint: "financial district"
    },
    {
      title: "Healthcare",
      description: "We deliver large-scale healthcare IT solutions, including hospital management systems and data warehouses, all designed for security, scalability, and regulatory compliance.",
      image: "https://images.pexels.com/photos/3938022/pexels-photo-3938022.jpeg",
      imageHint: "medical technology"
    },
    {
      title: "Retail",
      description: "Create robust enterprise systems for large retail chains, including inventory management, point-of-sale (POS) integration, and customer relationship management (CRM) solutions.",
      image: "https://images.pexels.com/photos/3769747/pexels-photo-3769747.jpeg",
      imageHint: "online shopping"
    },
    {
      title: "Telecommunications",
      description: "Engineer enterprise software for network management, billing systems (BSS/OSS), and customer care platforms. Our solutions are built to handle the massive scale and complexity of the telecom industry.",
      image: "https://images.pexels.com/photos/4245924/pexels-photo-4245924.jpeg",
      imageHint: "telecom tower"
    }
  ],
  faqs: [
      { question: "What qualifies as 'enterprise software'?", answer: "Enterprise software is designed to meet the needs of a large organization, not individual users. It handles complex, often mission-critical processes and typically involves high requirements for scalability, security, and integration with other systems. Examples include ERP, CRM, and SCM systems." },
      { question: "Why is scalability so important for enterprise applications?", answer: "Scalability is crucial because enterprise software must support a growing number of users, large volumes of data, and increasing transaction loads as the business expands. A non-scalable system would quickly become a bottleneck, hindering growth." },
      { question: "How do you handle integration with our existing legacy systems?", answer: "We use a combination of modern integration patterns, such as APIs and enterprise service buses (ESBs), to create a seamless connection between new and legacy systems. Our process begins with a thorough analysis to ensure data consistency and minimal disruption." },
      { question: "What is an ERP system?", answer: "An Enterprise Resource Planning (ERP) system is a software solution that integrates and manages a company's main business processes in real-time, such as finance, HR, manufacturing, and supply chain, into a single, unified system." },
      { question: "How do you ensure the security of enterprise software?", answer: "Security is a top priority. We follow a 'security by design' approach, incorporating measures like role-based access control, data encryption, regular security audits, and compliance with industry standards (like GDPR or HIPAA) throughout the development lifecycle." },
      { question: "What is legacy system modernization?", answer: "Legacy system modernization is the process of updating or replacing outdated software, hardware, or platforms with modern, more efficient technologies. This helps improve performance, reduce maintenance costs, enhance security, and enable new business capabilities." }
  ],
  techStackComponent: (
    <>
      <TechStackSection includeSections={['frontend','backend','databases','cloud']} />
    </>
  )
};

export default function EnterpriseSoftwareDevelopmentPage() {
  const spiderIcons = buildIconSet(['Java', 'Python', '.NET', 'Spring Boot', 'Oracle', 'PostgreSQL', 'AWS', 'Azure', 'Docker', 'Kubernetes']);

  return <ServicePageClient 
    {...enterpriseSoftwareProps}
    belowHeroComponent={<SpiderNetSection icons={spiderIcons} />}
  />;
}
