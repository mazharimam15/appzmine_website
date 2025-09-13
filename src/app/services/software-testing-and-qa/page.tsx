
'use client';
import { ServicePageClient, type ServicePageProps } from '@/components/services/service-page-client';
import { Shield, Bug, Zap, Code, Smartphone, BarChart, Bot, Lock, Network, Users, Award, TestTube2, ClipboardList, Wrench, CircleSlash, Gauge } from 'lucide-react';
import TechStackSection from '@/components/shared/TechStackSection';
import { SpiderNetSection } from '@/components/about/spider-net-section';
import { buildIconSet } from '@/components/shared/buildIconSet';

const testingQaProps: ServicePageProps = {
  hero: {
    title: "Software Testing & QA",
    subtitle: "Our comprehensive testing and quality assurance services ensure your software is reliable, secure, and performs flawlessly, delivering a seamless user experience.",
    image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg",
    imageHint: "team quality checking"
  },
  carouselServices: [
    { title: "Automated Testing", description: "Develop robust automated test suites that run continuously, catching bugs early in the development cycle and ensuring long-term quality.", icon: 'Bot' },
    { title: "Security Penetration Testing", description: "Simulate real-world attacks to identify and patch security vulnerabilities before they can be exploited by malicious actors.", icon: 'Lock' },
    { title: "Performance & Load Testing", description: "Stress-test your application to ensure it can handle peak user loads without compromising speed or stability.", icon: 'Gauge' },
    { title: "API Testing", description: "Ensure your APIs are reliable, secure, and performant, verifying data accuracy and proper error handling for seamless integrations.", icon: 'Network' },
    { title: "Usability (UX) Testing", description: "Gather feedback from real users to ensure your application is intuitive, easy to navigate, and provides a delightful user experience.", icon: 'Users' },
    { title: "Compatibility Testing", description: "Verify that your application works flawlessly across different browsers, operating systems, and devices.", icon: 'Code' },
  ],
  services: [
    { title: "Manual & Automated Testing", description: "A combination of manual testing for usability and automated testing for regression and performance.", icon: 'TestTube2' },
    { title: "Performance & Load Testing", description: "We test your application under various load conditions to ensure it is scalable and responsive.", icon: 'Zap' },
    { title: "Security Testing", description: "Identifying and fixing vulnerabilities in your software to protect it from security threats.", icon: 'Shield' },
    { title: "Usability & UX Testing", description: "Ensuring your application is intuitive, user-friendly, and provides a great user experience.", icon: 'Users' },
    { title: "API Testing", description: "Verifying that your APIs work reliably, securely, and meet performance expectations.", icon: 'Network' },
    { title: "Mobile App Testing", description: "Testing on a wide range of devices and operating systems to ensure compatibility and performance.", icon: 'Smartphone' },
  ],
  achievements: [
    { value: "1000+", label: "Bugs Squashed" },
    { value: "300+", label: "Projects Tested" },
    { value: "50%", label: "Reduction in Defects" },
    { value: "99%", label: "Test Coverage" }
  ],
  whyChooseUs: {
    title: "Why Trust Our QA Services?",
    reasons: [
      { title: "Comprehensive Test Strategy", description: "We develop a tailored testing strategy that combines manual and automated approaches to ensure maximum test coverage and efficiency.", icon: 'TestTube2' },
      { title: "Shift-Left Approach", description: "By integrating QA early in the development lifecycle (shift-left), we catch defects sooner, reducing the cost and complexity of fixes.", icon: 'Bot' },
      { title: "Dedicated QA Professionals", description: "Our team of experienced QA engineers is dedicated to quality, using their expertise to uncover critical bugs and potential user experience issues.", icon: 'Users' },
      { title: "Focus on Security & Performance", description: "We go beyond functional testing, conducting rigorous security and performance tests to ensure your application is not only bug-free but also secure and scalable.", icon: 'Shield' },
      { title: "Clear & Actionable Reporting", description: "We provide detailed bug reports, test summaries, and quality metrics that give you a clear picture of your software's health and readiness.", icon: 'BarChart' },
      { title: "Wide Range of Tools", description: "We are proficient in a variety of industry-leading testing tools and frameworks, allowing us to select the best technology for your project.", icon: 'Wrench' },
    ]
  },
  process: {
    title: "Our Quality Assurance Process",
    subtitle: "A meticulous and systematic approach to ensure your software meets the highest quality standards.",
    steps: [
      { title: "Test Planning & Strategy", description: "We create a detailed test plan, defining scope, objectives, resources, and the types of testing to be performed.", icon: 'ClipboardList' },
      { title: "Test Execution & Automation", description: "Our QA engineers execute manual and automated tests, meticulously documenting any defects found in the system.", icon: 'Wrench' },
      { title: "Reporting & Re-testing", description: "We provide comprehensive reports on defects and work with developers to ensure all issues are resolved and re-tested.", icon: 'Bug' },
    ],
    image: "https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg",
    imageHint: "quality assurance testing",
    techBubbles: ["Automation", "CI/CD", "Regression", "Pen Testing", "Performance"],
  },
  industries: [
    {
      title: "Banking and Finance",
      description: "We provide rigorous testing for financial applications, ensuring data integrity, security, and compliance with industry regulations like PCI-DSS and GDPR.",
      image: "https://images.pexels.com/photos/7260887/pexels-photo-7260887.jpeg",
      imageHint: "financial district"
    },
    {
      title: "Healthcare",
      description: "Our QA services for healthcare applications ensure HIPAA compliance, data privacy, and reliability of critical systems like EHRs and patient portals.",
      image: "https://images.pexels.com/photos/3938022/pexels-photo-3938022.jpeg",
      imageHint: "medical technology"
    },
    {
      title: "E-commerce",
      description: "We test e-commerce platforms for performance, security, and user experience, ensuring a smooth and secure shopping journey for your customers, even during peak traffic.",
      image: "https://images.pexels.com/photos/3769747/pexels-photo-3769747.jpeg",
      imageHint: "online shopping"
    },
    {
      title: "Gaming",
      description: "Our game testing services cover functionality, performance, compatibility, and user experience to ensure an immersive and bug-free gaming experience for players.",
      image: "https://images.pexels.com/photos/12977995/pexels-photo-12977995.jpeg",
      imageHint: "gaming setup"
    },
    {
      title: "SaaS Platforms",
      description: "Ensure your Software-as-a-Service product is robust and ready for enterprise clients. We conduct comprehensive testing for scalability, security, and multi-tenancy to guarantee a reliable user experience.",
      image: "https://images.pexels.com/photos/5926382/pexels-photo-5926382.jpeg",
      imageHint: "data flow diagram"
    }
  ],
  faqs: [
      { question: "What is Software Quality Assurance (QA)?", answer: "Software QA is a broad process for ensuring the quality of software products. It involves activities throughout the entire development lifecycle, from planning and design to testing and deployment, to prevent defects and ensure the final product meets requirements." },
      { question: "What is the difference between QA and testing?", answer: "Testing is a subset of QA. Testing focuses on finding defects in the software (product-focused), while QA is a broader, proactive process focused on preventing defects by improving development processes (process-focused)." },
      { question: "Why is test automation important?", answer: "Test automation is crucial for efficiency and accuracy. It allows for repeated execution of test cases, especially for regression testing, freeing up manual testers to focus on more complex, exploratory, and usability testing. It also accelerates the feedback loop in CI/CD pipelines." },
      { question: "What is performance testing?", answer: "Performance testing evaluates how a system performs in terms of responsiveness and stability under a particular workload. It includes load testing (testing under expected loads) and stress testing (testing beyond normal capacity) to identify bottlenecks." },
      { question: "What is security testing?", answer: "Security testing is a type of software testing that aims to uncover vulnerabilities, threats, and risks in a software application and to protect it from malicious attacks. This often involves penetration testing (pen testing) to simulate real-world attacks." },
      { question: "What is regression testing?", answer: "Regression testing is the process of re-running functional and non-functional tests to ensure that previously developed and tested software still performs correctly after a change. It's critical for ensuring that new updates don't break existing functionality." }
  ]
};

export default function SoftwareTestingAndQAPage() {
  const spiderIcons = buildIconSet(['GitHub Actions', 'Jenkins', 'Docker', 'Kubernetes', 'Selenium', 'JMeter', 'Postman', 'Cypress', 'Playwright', 'BrowserStack']);

  return <ServicePageClient 
    {...testingQaProps} 
    belowHeroComponent={<SpiderNetSection icons={spiderIcons} />}
    techStackComponent={<TechStackSection includeSections={['cloud']} />} />;
}
