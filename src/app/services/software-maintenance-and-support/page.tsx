
'use client';
import { ServicePageClient, type ServicePageProps } from '@/components/services/service-page-client';
import TechStackSection from '@/components/shared/TechStackSection';
import { SpiderNetSection } from '@/components/about/spider-net-section';
import { buildIconSet } from '@/components/shared/buildIconSet';

const maintenanceSupportProps: ServicePageProps = {
  hero: {
    title: "Software Maintenance & Support",
    subtitle: "We provide proactive and reliable maintenance and support services to ensure your software remains secure, up-to-date, and performs optimally at all times.",
    image: "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg",
    imageHint: "team at work"
  },
  carouselServices: [
    { title: "DevOps & CI/CD", description: "Streamline your development lifecycle with our continuous integration and deployment services, enabling faster and more reliable software releases.", icon: 'GitPullRequest' },
    { title: "Cloud Cost Optimization", description: "Analyze and optimize your cloud spending to reduce costs without sacrificing performance or scalability.", icon: 'AreaChart' },
    { title: "24/7 Proactive Monitoring", description: "Implement round-the-clock monitoring and alerting to detect and resolve issues before they impact your users or business operations.", icon: 'Zap' },
    { title: "AI-Powered Predictive Maintenance", description: "Use machine learning models to predict potential system failures and address them proactively, minimizing downtime and disruption.", icon: 'Bot' },
    { title: "Comprehensive Security Audits", description: "Conduct regular, in-depth security audits and penetration testing to identify and remediate vulnerabilities in your software.", icon: 'Shield' },
    { title: "Technical Debt Management", description: "Systematically refactor and improve your codebase to manage technical debt, enhancing long-term maintainability and performance.", icon: 'Code' },
  ],
  services: [
    { title: "Proactive Monitoring", description: "24/7 monitoring to detect and address potential issues before they impact your users.", icon: 'Zap' },
    { title: "Bug Fixes & Patching", description: "Rapid identification and resolution of bugs, along with timely application of security patches.", icon: 'Bug' },
    { title: "Performance Optimization", description: "Continuous optimization of your software to ensure speed, scalability, and reliability.", icon: 'Wrench' },
    { title: "Security Updates", description: "Regular security audits and updates to protect your application from emerging threats.", icon: 'Shield' },
    { title: "Feature Enhancements", description: "Implementation of new features and improvements to keep your software competitive.", icon: 'Code' },
    { title: "Cloud & Server Management", description: "Management of your cloud infrastructure to ensure high availability and cost-efficiency.", icon: 'Cloud' },
  ],
  achievements: [
    { value: "99.9%+", label: "Uptime Guaranteed" },
    { value: "<1hr", label: "Avg. Response Time" },
    { value: "24/7", label: "Support Available" },
    { value: "100+", label: "Apps Supported" }
  ],
  whyChooseUs: {
    title: "Why Choose Our Maintenance Services?",
    reasons: [
      { title: "Proactive Approach", description: "We don't just wait for things to break. Our 24/7 monitoring and predictive maintenance strategies help us identify and resolve issues before they impact your business.", icon: 'Zap' },
      { title: "Rapid Response & Resolution", description: "With guaranteed response times and a dedicated support team, we ensure that any issues are addressed quickly and efficiently, minimizing downtime.", icon: 'Bug' },
      { title: "Security is Paramount", description: "We keep your application secure with regular security audits, timely patching, and constant vigilance against emerging threats.", icon: 'Shield' },
      { title: "Continuous Optimization", description: "We go beyond just fixing bugs. We continuously optimize your software for performance, scalability, and cost-efficiency to maximize its value.", icon: 'Wrench' },
      { title: "Full-Spectrum Support", description: "From managing your cloud infrastructure and CI/CD pipelines to enhancing features and managing technical debt, we offer comprehensive support.", icon: 'Code' },
      { title: "A True Partnership", description: "We act as an extension of your team, providing transparent reporting and strategic advice to ensure your software continues to meet your business needs.", icon: 'Users' },
    ]
  },
  process: {
    title: "Our Maintenance & Support Process",
    subtitle: "A proactive and systematic approach to ensure your software's long-term health and performance.",
    steps: [
      { title: "Monitoring & Reporting", description: "We establish 24/7 automated monitoring and provide regular health reports to keep you informed.", icon: 'ClipboardList' },
      { title: "Issue Triage & Resolution", description: "Our support team receives alerts, triages issues based on severity, and implements fixes to minimize impact.", icon: 'Bug' },
      { title: "Proactive Maintenance", description: "We perform regular updates, security patching, and performance tuning to prevent future problems.", icon: 'Wrench' },
    ],
    image: "https://images.pexels.com/photos/5474028/pexels-photo-5474028.jpeg",
    imageHint: "server room monitoring",
    techBubbles: ["24/7 Support", "SLA", "Proactive", "Security Patching", "Optimization"],
  },
  industries: [
    {
      title: "SaaS Platforms",
      description: "We provide comprehensive maintenance for SaaS products, ensuring high availability, performance, and security for your customers, allowing you to focus on growth.",
      image: "https://images.pexels.com/photos/5926382/pexels-photo-5926382.jpeg",
      imageHint: "data flow diagram"
    },
    {
      title: "E-commerce Websites",
      description: "Keep your online store running smoothly with our e-commerce maintenance services. We handle everything from security patches to performance optimization to ensure a seamless shopping experience.",
      image: "https://images.pexels.com/photos/3769747/pexels-photo-3769747.jpeg",
      imageHint: "online shopping"
    },
    {
      title: "Financial Applications",
      description: "Our support services for fintech applications prioritize security and reliability. We ensure your systems are always up-to-date with the latest security protocols and regulatory requirements.",
      image: "https://images.pexels.com/photos/7260887/pexels-photo-7260887.jpeg",
      imageHint: "financial district"
    },
    {
      title: "Healthcare Systems",
      description: "We offer specialized maintenance and support for healthcare applications, ensuring HIPAA compliance, data security, and system reliability for critical healthcare operations.",
      image: "https://images.pexels.com/photos/3938022/pexels-photo-3938022.jpeg",
      imageHint: "medical technology"
    },
    {
      title: "Mission-Critical Enterprise Apps",
      description: "Ensure the long-term stability and performance of your core business applications. We provide dedicated support for complex enterprise systems, minimizing downtime and protecting your investment.",
      image: "https://images.pexels.com/photos/3183186/pexels-photo-3183186.jpeg",
      imageHint: "business team planning"
    }
  ],
  faqs: [
      { question: "Why is ongoing software maintenance so important?", answer: "Software isn't a 'set it and forget it' asset. Continuous maintenance is crucial to ensure security against new threats, fix bugs, maintain compatibility with new operating systems and browsers, and optimize performance as user load grows." },
      { question: "What are the different types of software maintenance?", answer: "The main types are: Corrective (fixing bugs as they're discovered), Adaptive (updating the software to work in new environments), Perfective (implementing new features or enhancing existing ones based on user feedback), and Preventive (making changes to prevent future problems)." },
      { question: "What is a Service Level Agreement (SLA)?", answer: "An SLA is a contract that defines the level of service you can expect from us. It typically includes metrics for response times, issue resolution times, and system uptime guarantees, providing clear, measurable commitments." },
      { question: "How do you handle security patches and updates?", answer: "We continuously monitor for security vulnerabilities and apply necessary patches promptly to protect your application. We follow a structured process to test patches in a staging environment before deploying them to production to avoid disruptions." },
      { question: "Can you help reduce our cloud hosting costs?", answer: "Yes. A key part of our service is cloud infrastructure management, which includes continuous monitoring of your resource usage. We identify and eliminate waste, implement auto-scaling, and use reserved instances to optimize your cloud spend without impacting performance." },
      { question: "What happens if a critical issue occurs outside of business hours?", answer: "We offer 24/7 support plans for mission-critical applications. Our proactive monitoring systems often detect issues before they impact users, and our on-call engineers are available to address any critical incidents immediately, day or night." }
  ],
  techStackComponent: (
    <>
      <TechStackSection includeSections={['frontend','backend','databases','cloud']} />
    </>
  )
};

export default function SoftwareMaintenanceAndSupportPage() {
  const spiderIcons = buildIconSet(['GitHub Actions', 'Jenkins', 'Docker', 'Kubernetes', 'AWS', 'Azure', 'Google Cloud', 'Terraform', 'Node.js', 'Java']);

  return <ServicePageClient 
    {...maintenanceSupportProps} 
    belowHeroComponent={<SpiderNetSection icons={spiderIcons} />}
  />;
}
