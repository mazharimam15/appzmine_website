'use client';
import { ServicePageClient, type ServicePageProps } from '@/components/services/service-page-client';
import { Zap, Link2, Server, Cpu, Code, Hexagon, GitBranch, Shield, ArrowRightLeft, RadioTower, DatabaseZap, Settings, Award, Webhook } from 'lucide-react';
import TechStackSection from '@/components/shared/TechStackSection';
import { SpiderNetSection } from '@/components/about/spider-net-section';
import { buildIconSet } from '@/components/shared/buildIconSet';

const apiServiceProps: ServicePageProps = {
  hero: {
    title: "API Development & Integration",
    subtitle: "We build robust, scalable, and secure APIs that power seamless integration between your applications and third-party services, enhancing functionality and user experience.",
    image: "https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg",
    imageHint: "code on screen"
  },
  carouselServices: [
    { title: "Microservices Architecture", description: "Design and build scalable applications with independent, deployable microservices that improve agility and fault isolation.", icon: 'GitBranch' },
    { title: "Real-time Data Streaming APIs", description: "Develop high-throughput APIs using technologies like WebSockets and Kafka for instant data delivery and event-driven architectures.", icon: 'RadioTower' },
    { title: "Third-Party API Mastery", description: "Seamlessly integrate and manage external APIs from providers like Stripe, Twilio, or Google Maps to extend your application's capabilities.", icon: 'Link2' },
    { title: "GraphQL Gateway Implementation", description: "Create a unified data graph with a GraphQL gateway that simplifies data fetching and aggregates multiple backend services efficiently.", icon: 'Hexagon' },
    { title: "API-driven Data Synchronization", description: "Ensure data consistency across your ecosystem with robust APIs that handle complex data synchronization and replication tasks.", icon: 'DatabaseZap' },
    { title: "Headless CMS & Commerce APIs", description: "Build decoupled, API-first architectures for content management and e-commerce, enabling flexible frontend experiences.", icon: 'ArrowRightLeft' },
  ],
  services: [
    { title: "Custom API Development", description: "Bespoke APIs tailored to your specific business needs, ensuring optimal performance and security.", icon: 'Webhook' },
    { title: "API Integration", description: "Seamless integration of third-party APIs to extend the functionality of your existing applications.", icon: 'Link2' },
    { title: "RESTful & GraphQL APIs", description: "Development of both RESTful and GraphQL APIs, providing flexibility for your project architecture.", icon: 'Server' },
    { title: "API Gateway & Management", description: "Secure and manage your APIs with robust gateway solutions for traffic control, authentication, and monitoring.", icon: 'GitBranch' },
    { title: "API Security", description: "Implementation of best practices for API security, including OAuth, JWT, and encryption, to protect your data.", icon: 'Shield' },
    { title: "API Documentation", description: "Clear and comprehensive API documentation to ensure ease of use for developers.", icon: 'Code' },
  ],
  achievements: [
    { value: "200+", label: "APIs Developed" },
    { value: "100+", label: "Successful Integrations" },
    { value: "99.9%", label: "API Uptime" },
    { value: "40+", label: "Happy Clients" }
  ],
  whyChooseUs: {
    title: "Why Choose Our API Services?",
    reasons: [
      { title: "Scalable Architectures", description: "We design APIs that grow with your business, handling increasing traffic and complexity with robust, microservices and cloud-native principles.", icon: 'GitBranch' },
      { title: "Security First", description: "Our development process prioritizes security, implementing best practices like OAuth 2.0, JWT, and encryption to protect your data and prevent unauthorized access.", icon: 'Shield' },
      { title: "Integration Expertise", description: "We have extensive experience integrating a wide range of third-party services, ensuring seamless connectivity and extending your application's capabilities.", icon: 'Link2' },
      { title: "Performance-Driven", description: "We build high-performance APIs optimized for speed and efficiency, ensuring low latency and a smooth user experience for your applications.", icon: 'Zap' },
      { title: "Clear Documentation", description: "We provide comprehensive, easy-to-understand API documentation (e.g., Swagger/OpenAPI) that empowers developers and accelerates adoption.", icon: 'Code' },
      { title: "Full Lifecycle Management", description: "From design and development to deployment, monitoring, and versioning, we manage the entire API lifecycle to ensure long-term reliability.", icon: 'Settings' },
    ]
  },
  process: {
    title: "Our API Development Lifecycle",
    subtitle: "A systematic approach to building and integrating robust, secure, and well-documented APIs that power your applications.",
    steps: [
        { title: "API Design & Strategy", description: "We define API requirements, choose the right architecture (REST, GraphQL), and design a clear, consistent contract for your endpoints.", icon: 'Hexagon' },
        { title: "Secure Development", description: "Our developers build the API endpoints, implementing business logic and security best practices like authentication and data validation.", icon: 'Shield' },
        { title: "Testing & Deployment", description: "We rigorously test for functionality, performance, and security before deploying the API to a scalable cloud environment.", icon: 'Server' },
    ],
    image: "https://images.pexels.com/photos/416405/pexels-photo-416405.jpeg",
    imageHint: "connecting systems",
    techBubbles: ["REST", "GraphQL", "Swagger", "Postman", "OAuth 2.0"],
  },
  industries: [
    {
      title: "Fintech & Banking",
      description: "Securely connect financial platforms with our APIs for payment processing, data aggregation, and compliance. We enable open banking solutions and seamless integration with third-party financial services.",
      image: "https://images.pexels.com/photos/7260887/pexels-photo-7260887.jpeg",
      imageHint: "financial district"
    },
    {
      title: "Healthcare",
      description: "Facilitate secure and compliant data exchange between EHRs, patient portals, and medical devices. Our HIPAA-compliant APIs ensure interoperability while protecting sensitive patient information.",
      image: "https://images.pexels.com/photos/3938022/pexels-photo-3938022.jpeg",
      imageHint: "medical technology"
    },
    {
      title: "Retail & E-commerce",
      description: "Integrate your e-commerce platform with inventory management, shipping carriers, and payment gateways. Our APIs create a seamless omnichannel experience for your customers.",
      image: "https://images.pexels.com/photos/3769747/pexels-photo-3769747.jpeg",
      imageHint: "online shopping"
    },
    {
      title: "Logistics & Supply Chain",
      description: "Enable real-time tracking, inventory management, and partner communication with our robust logistics APIs. We help you build a connected and efficient supply chain ecosystem.",
      image: "https://images.pexels.com/photos/11133381/pexels-photo-11133381.jpeg",
      imageHint: "global logistics"
    },
    {
      title: "SaaS Platforms",
      description: "Empower your SaaS product by providing a robust public API for your customers. Enable integrations with other tools and platforms, creating a powerful, interconnected ecosystem around your service.",
      image: "https://images.pexels.com/photos/5926382/pexels-photo-5926382.jpeg",
      imageHint: "data flow diagram"
    }
  ],
  faqs: [
      { question: "What is an API?", answer: "An API (Application Programming Interface) is a set of rules and protocols that allows different software applications to communicate with each other. It defines the methods and data formats that applications can use to request and exchange information." },
      { question: "What is the difference between REST and GraphQL APIs?", answer: "REST is an architectural style that uses a set of constraints for creating web services, often returning fixed data structures. GraphQL is a query language for APIs that allows clients to request exactly the data they need, making it more flexible and efficient for complex applications." },
      { question: "Why is API security important?", answer: "API security is crucial because APIs often handle sensitive data and provide access to core application functionality. Proper security measures, like authentication and encryption, protect against data breaches, unauthorized access, and other cyber threats." },
      { question: "What is an API gateway?", answer: "An API gateway is a management tool that sits between a client and a collection of backend services. It acts as a single entry point for all API requests, handling tasks like traffic management, authentication, monitoring, and rate limiting." },
      { question: "How do you ensure good API documentation?", answer: "We create clear, comprehensive, and interactive API documentation using standards like OpenAPI (Swagger). This includes detailed descriptions of endpoints, parameters, request/response examples, and authentication methods to ensure developers can easily understand and use the API." },
      { question: "What are microservices and how do they relate to APIs?", answer: "Microservices is an architectural style that structures an application as a collection of small, independent services. APIs are the primary way these microservices communicate with each other, enabling a modular, scalable, and resilient system." }
  ]
};

export default function ApiDevelopmentAndIntegrationPage() {
  const spiderIcons = buildIconSet(['Node.js', 'Python', 'Java', 'Go', 'PHP', 'Ruby', 'PostgreSQL', 'MySQL', 'Docker', 'AWS']);

  return <ServicePageClient {...apiServiceProps} 
    belowHeroComponent={<SpiderNetSection icons={spiderIcons} />}
    techStackComponent={<TechStackSection includeSections={['backend','databases','cloud']} />} />;
}
