
import { ServiceCard } from "@/components/shared/service-card";
import ScrollReveal from "../ui/ScrollReveal";

const services = [
  {
    title: "MERN & MEAN Stack Development",
    description: "Build robust, scalable web applications using modern JavaScript frameworks. Our developers create responsive websites and web apps that deliver exceptional user experiences across all devices.",
    href: "/services/mern-mean-stack-development",
    features: ["Custom React.js front-end", "Node.js backend architecture", "MongoDB & Express.js", "Angular applications"],
    icon: "Code",
  },
  {
    title: "AI/ML Solutions & Computer Vision",
    description: "Harness the power of artificial intelligence to automate processes and gain valuable insights. We develop custom machine learning models, NLP systems, and computer vision applications.",
    href: "/services/ai-ml-solutions",
    features: ["Custom ML model development", "OpenCV computer vision", "Natural language processing", "Predictive analytics"],
    icon: "BrainCircuit",
  },
  {
    title: "Blockchain Development & Smart Contracts",
    description: "Create secure, transparent blockchain solutions for your business. From cryptocurrency platforms to decentralized applications, we build innovative blockchain systems that ensure data integrity.",
    href: "/services/blockchain-smart-contracts",
    features: ["Smart contract development", "DeFi platform creation", "Crypto wallet development", "NFT marketplaces"],
    icon: "Blocks",
  },
  {
    title: "React Native & Flutter Apps",
    description: "Develop cross-platform mobile applications that work seamlessly on both iOS and Android. Our mobile development expertise ensures your app delivers native performance with faster time-to-market.",
    href: "/services/react-native-flutter-apps",
    features: ["Cross-platform mobile development", "Native iOS & Android apps", "Flutter application development", "React Native expertise"],
    icon: "Smartphone",
  },
  {
    title: "Advanced Agentic AI Systems",
    description: "Implement sophisticated AI agents that can perform complex tasks autonomously. Our agentic AI solutions help businesses automate decision-making processes and improve operational efficiency.",
    href: "/services/agentic-ai-systems",
    features: ["Autonomous AI agent development", "Multi-agent system architecture", "Intelligent automation", "AI workflow optimization"],
    icon: "Bot",
  },
  {
    title: "Custom LLM Integration",
    description: "Integrate and customize large language models for your specific business needs. We develop AI-powered applications that understand and generate human-like text for various use cases.",
    href: "/services/custom-llm-integration",
    features: ["Custom LLM fine-tuning", "ChatGPT integration services", "AI content generation", "Conversational AI"],
    icon: "Milestone",
  },
  {
    title: "Scalable Database Architecture",
    description: "Design and implement robust database solutions that grow with your business. We work with both SQL and NoSQL databases to ensure optimal data storage and retrieval performance.",
    href: "/services/database-architecture",
    features: ["MongoDB database design", "MySQL/PostgreSQL optimization", "Database migration services", "Cloud database deployment"],
    icon: "Database",
  },
  {
    title: "RESTful API & Microservices",
    description: "Build secure, scalable APIs that power your applications and enable seamless integration with third-party services. Our API development ensures reliable data exchange and system interoperability.",
    href: "/services/api-microservices",
    features: ["RESTful API development", "GraphQL implementation", "Microservices architecture", "API security implementation"],
    icon: "Webhook",
  },
  {
    title: "Cloud Deployment & DevOps",
    description: "Streamline your development workflow with professional DevOps practices and cloud infrastructure setup. We ensure your applications are deployed securely and scale automatically.",
    href: "/services/cloud-devops",
    features: ["AWS/Azure cloud deployment", "CI/CD pipeline setup", "Container orchestration", "Infrastructure automation"],
    icon: "Cloud",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-12">
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        <div className="text-center mb-12">
          <ScrollReveal>
            Our Expert Development Services
          </ScrollReveal>
          <p className="text-sm md:text-base text-muted-foreground mt-4 max-w-3xl mx-auto">
            We specialize in full-stack development and emerging technologies that help businesses scale efficiently. Our team delivers custom solutions tailored to your specific requirements.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} icon={service.icon} />
          ))}
        </div>
      </div>
    </section>
  );
}
