
'use client';
import { ServicePageClient, type ServicePageProps } from '@/components/services/service-page-client';
import TechStackSection from '@/components/shared/TechStackSection';
import { SpiderNetSection } from '@/components/about/spider-net-section';
import { buildIconSet } from '@/components/shared/buildIconSet';

const softwareIntegrationProps: ServicePageProps = {
  hero: {
    title: "Software Integration",
    subtitle: "We connect your disparate software systems and applications, creating a unified, efficient, and automated IT ecosystem that drives productivity and data consistency.",
    image: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg",
    imageHint: "team connecting puzzle pieces"
  },
  carouselServices: [
    { title: "Workflow Automation", description: "Design and implement automated workflows that connect your apps and services, eliminating manual tasks and accelerating business processes.", icon: 'Workflow' },
    { title: "iPaaS Solutions (Integration Platform as a Service)", description: "Leverage cloud-based iPaaS platforms to rapidly build, deploy, and manage integrations across your entire organization.", icon: 'Cloud' },
    { title: "Real-time Data Synchronization", description: "Ensure your data is always up-to-date across all systems with real-time synchronization, from CRM and ERP to e-commerce platforms.", icon: 'Database' },
    { title: "B2B & EDI Integration", description: "Automate business-to-business transactions and data exchange with partners using robust EDI and modern API-based solutions.", icon: 'GitBranch' },
    { title: "AI-Powered Integration", description: "Utilize AI and machine learning to create intelligent integrations that can adapt, learn, and make decisions to optimize data flows.", icon: 'Bot' },
    { title: "Integration Analytics", description: "Gain visibility into your integrated ecosystem with powerful analytics and monitoring to track performance and identify bottlenecks.", icon: 'BarChart' },
  ],
  services: [
    { title: "API-led Connectivity", description: "Design and implement API-based integrations for flexible and scalable system connectivity.", icon: 'Link2' },
    { title: "Enterprise Service Bus (ESB)", description: "Implement ESB architecture for centralized management of integrations and services.", icon: 'GitBranch' },
    { title: "Data Integration & Migration", description: "Synchronize and migrate data between various databases, applications, and cloud services.", icon: 'Database' },
    { title: "Cloud-to-Cloud Integration", description: "Connect your cloud applications (SaaS) to create seamless workflows and data sharing.", icon: 'Cloud' },
    { title: "On-Premise to Cloud Integration", description: "Bridge the gap between your legacy on-premise systems and modern cloud applications.", icon: 'Zap' },
    { title: "Secure Integration Solutions", description: "Ensure your integrations are secure, compliant, and protected against threats.", icon: 'Shield' },
  ],
  achievements: [
    { value: "8+", label: "Years of Integration" },
    { value: "150+", label: "Systems Integrated" },
    { value: "50%", label: "Avg. Process Automation" },
    { value: "60+", label: "Satisfied Clients" }
  ],
  whyChooseUs: {
    title: "Why Choose Us for Software Integration?",
    reasons: [
      { title: "Holistic Approach", description: "We look at the big picture, designing integration strategies that align with your overall business objectives and create a truly unified IT landscape.", icon: 'GitBranch' },
      { title: "Future-Proof Solutions", description: "We use modern, API-led connectivity and scalable architectures like iPaaS to ensure your integrations can adapt to future growth and technological change.", icon: 'Zap' },
      { title: "Data Consistency Guaranteed", description: "Our robust data synchronization and migration processes ensure data integrity and consistency across all connected systems, providing a single source of truth.", icon: 'Database' },
      { title: "Security and Reliability", description: "We implement secure integration patterns, robust error handling, and comprehensive monitoring to ensure your connected ecosystem is both safe and reliable.", icon: 'Shield' },
      { title: "Process Automation Experts", description: "We excel at automating complex workflows, eliminating manual data entry, reducing errors, and freeing up your team to focus on high-value tasks.", icon: 'Workflow' },
      { title: "Vendor-Agnostic", description: "We have expertise across a wide range of integration platforms and technologies, allowing us to recommend and implement the best-fit solution for your specific needs.", icon: 'Settings' },
    ]
  },
  process: {
    title: "Our Software Integration Process",
    subtitle: "We follow a meticulous process to ensure your software systems communicate flawlessly and efficiently.",
    steps: [
      { title: "Discovery & Mapping", description: "We analyze your existing systems, data flows, and business processes to design a comprehensive integration strategy.", icon: 'Workflow' },
      { title: "Development & Configuration", description: "Our team develops custom connectors and configures integration platforms to link your applications securely.", icon: 'Link2' },
      { title: "Testing & Deployment", description: "We rigorously test the integrated system to ensure data accuracy and reliability before deploying it to your live environment.", icon: 'Cloud' },
    ],
    image: "https://images.pexels.com/photos/5926382/pexels-photo-5926382.jpeg",
    imageHint: "data flow diagram",
    techBubbles: ["iPaaS", "API-led", "ETL", "ESB", "Real-time Sync"],
  },
  industries: [
    {
      title: "Finance and Banking",
      description: "Integrate core banking systems, payment gateways, and third-party financial data providers to create a unified view of customer data and streamline financial operations.",
      image: "https://images.pexels.com/photos/7260887/pexels-photo-7260887.jpeg",
      imageHint: "financial district"
    },
    {
      title: "Healthcare",
      description: "Connect disparate healthcare systems like EMR/EHR, billing, and lab systems to ensure seamless data flow, improve patient care, and maintain HIPAA compliance.",
      image: "https://images.pexels.com/photos/3938022/pexels-photo-3938022.jpeg",
      imageHint: "medical technology"
    },
    {
      title: "Retail and E-commerce",
      description: "Unify your online and offline retail operations by integrating POS systems, e-commerce platforms, inventory management, and CRM systems for a seamless omnichannel experience.",
      image: "https://images.pexels.com/photos/3769747/pexels-photo-3769747.jpeg",
      imageHint: "online shopping"
    },
    {
      title: "Manufacturing",
      description: "Create a connected factory by integrating MES, ERP, and supply chain management systems. Gain real-time visibility into your production processes and optimize your operations.",
      image: "https://images.pexels.com/photos/4483610/pexels-photo-4483610.jpeg",
      imageHint: "factory robotics"
    },
    {
      title: "Human Resources",
      description: "Connect your HRIS, payroll, benefits administration, and applicant tracking systems (ATS). Automate the employee lifecycle from onboarding to offboarding for a seamless HR experience.",
      image: "https://images.pexels.com/photos/3184460/pexels-photo-3184460.jpeg",
      imageHint: "human resources meeting"
    }
  ],
  faqs: [
      { question: "What is software integration?", answer: "Software integration is the process of bringing together various types of software subsystems so that they create a unified single system. It allows for the seamless flow of data and functionality between different applications, eliminating data silos." },
      { question: "What are the main benefits of software integration?", answer: "The key benefits include improved operational efficiency, better data consistency and accuracy, reduced manual effort, enhanced collaboration between departments, and a more holistic, real-time view of business operations." },
      { question: "What is the difference between data integration and application integration?", answer: "Data integration focuses on combining data from different sources into a single, unified view. Application integration is broader and focuses on making independently designed applications work together, which includes data sharing but also process automation and functional connectivity." },
      { question: "What is an Enterprise Service Bus (ESB)?", answer: "An ESB is a middleware tool used to distribute work among connected components of an application. It acts as a central hub for routing, transforming, and managing communications between different applications in a service-oriented architecture (SOA)." },
      { question: "What is API-led connectivity?", answer: "API-led connectivity is a modern approach to integration where APIs are used as the primary means of connecting data, applications, and systems. It promotes creating reusable and purposeful APIs, which increases agility and scalability compared to traditional point-to-point integrations." },
      { question: "How do you handle data migration during an integration project?", answer: "We follow a structured data migration process that includes data assessment, cleansing, mapping, validation, and testing. Our goal is to ensure a secure and seamless transfer of data with zero downtime and complete data integrity." }
  ],
  techStackComponent: (
    <>
      <TechStackSection includeSections={['backend','databases','cloud']} />
    </>
  )
};

export default function SoftwareIntegrationPage() {
  const spiderIcons = buildIconSet(['Node.js', 'Java', 'Python', '.NET', 'Go', 'MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'AWS']);

  return <ServicePageClient 
    {...softwareIntegrationProps}
    belowHeroComponent={<SpiderNetSection icons={spiderIcons} />}
  />;
}
