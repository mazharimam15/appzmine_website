
'use client';
import { ServicePageClient, type ServicePageProps } from '@/components/services/service-page-client';
import { Package, Lightbulb, Palette, Code, Zap, BarChart, Server, Cloud, Users, TestTube2, Rocket, Award, GitBranch } from 'lucide-react';
import TechStackSection from '@/components/shared/TechStackSection';
import { SpiderNetSection } from '@/components/about/spider-net-section';
import { buildIconSet } from '@/components/shared/buildIconSet';

const productDevelopmentProps: ServicePageProps = {
  hero: {
    title: "Software Product Development",
    subtitle: "We partner with you to turn your vision into a market-ready software product, from initial concept and strategy to design, development, launch, and scaling.",
    image: "https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg",
    imageHint: "team brainstorming"
  },
  carouselServices: [
    { title: "Product Discovery Workshops", description: "Collaborative workshops to refine your idea, define your target audience, and create a solid product strategy and roadmap.", icon: 'Lightbulb' },
    { title: "MVP Development", description: "Build a Minimum Viable Product quickly to test your core assumptions, gather user feedback, and secure investor interest.", icon: 'Rocket' },
    { title: "User Experience (UX) Design", description: "Craft intuitive, engaging, and user-centered designs that solve real problems and create delightful product experiences.", icon: 'Palette' },
    { title: "Agile Development Sprints", description: "Employ an agile, sprint-based approach to develop your product iteratively, ensuring flexibility and rapid progress.", icon: 'Zap' },
    { title: "Growth & Scalability Planning", description: "Design your product's architecture for scale from day one, ensuring it can handle a growing user base and evolving features.", icon: 'BarChart' },
    { title: "Market Fit Testing", description: "Continuously test and iterate on your product with real users to ensure you're building a solution that the market truly needs and wants.", icon: 'TestTube2' },
  ],
  services: [
    { title: "Product Strategy & Discovery", description: "We help you validate your idea, define your product strategy, and create a roadmap for success.", icon: 'Lightbulb' },
    { title: "UI/UX Design", description: "Creating intuitive and engaging user experiences that delight your customers and drive adoption.", icon: 'Palette' },
    { title: "Full-Cycle Development", description: "End-to-end development of your product using agile methodologies for speed and flexibility.", icon: 'Code' },
    { title: "MVP Development", description: "Build a Minimum Viable Product to quickly launch, gather user feedback, and iterate.", icon: 'Rocket' },
    { title: "Product Scaling", description: "Scaling your product's architecture and features to support a growing user base.", icon: 'BarChart' },
    { title: "Launch & Post-Launch Support", description: "Assistance with product launch, marketing, and ongoing support to ensure long-term success.", icon: 'Package' },
  ],
  achievements: [
    { value: "50+", label: "Products Launched" },
    { value: "10+", label: "Years of Expertise" },
    { value: "$100M+", label: "Client Funding Raised" },
    { value: "30+", label: "Startup Partners" }
  ],
  whyChooseUs: {
    title: "Why Build Your Product With Us?",
    reasons: [
      { title: "Startup Mindset, Enterprise Experience", description: "We combine the agility and innovation of a startup with the disciplined processes and quality standards of an enterprise, giving you the best of both worlds.", icon: 'Rocket' },
      { title: "Focus on Product-Market Fit", description: "Our process is centered around validating your ideas and ensuring the product we build meets a real market need, maximizing your chances of success.", icon: 'TestTube2' },
      { title: "End-to-End Partnership", description: "From the first discovery workshop to post-launch scaling, we act as your dedicated product development partner every step of the way.", icon: 'Users' },
      { title: "Data-Driven Decisions", description: "We help you define key metrics and use data to inform product strategy, feature prioritization, and design decisions.", icon: 'BarChart' },
      { title: "Agile & Transparent", description: "Our iterative, agile development process ensures you have full visibility and flexibility, with regular demos and opportunities for feedback.", icon: 'GitBranch' },
      { title: "Design-Led Engineering", description: "We believe great products are born from a deep understanding of the user. Our design and engineering teams work in close collaboration to create exceptional experiences.", icon: 'Palette' },
    ]
  },
  process: {
    title: "Our Product Development Process",
    subtitle: "From idea to market leader, we guide your product through a proven lifecycle for success.",
    steps: [
      { title: "Strategy & Validation", description: "We start with deep market research and discovery workshops to validate your idea and build a data-driven product roadmap.", icon: 'Lightbulb' },
      { title: "MVP Development & Launch", description: "We rapidly build and launch a Minimum Viable Product to test core assumptions and gather crucial user feedback.", icon: 'Rocket' },
      { title: "Iterate, Grow & Scale", description: "Using user feedback and analytics, we iteratively enhance the product, add features, and scale the infrastructure to support growth.", icon: 'BarChart' },
    ],
    image: "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg",
    imageHint: "product launch strategy",
    techBubbles: ["Product-Market Fit", "MVP", "Agile", "UX/UI", "Growth Hacking"],
  },
  industries: [
    {
      title: "SaaS Products",
      description: "We partner with startups and enterprises to build scalable, multi-tenant SaaS products. From architecture design to subscription management, we handle the entire product lifecycle.",
      image: "https://images.pexels.com/photos/5926382/pexels-photo-5926382.jpeg",
      imageHint: "data flow diagram"
    },
    {
      title: "Fintech",
      description: "Launch innovative fintech products with our expertise in building secure and compliant applications for payments, lending, investing, and personal finance management.",
      image: "https://images.pexels.com/photos/7260887/pexels-photo-7260887.jpeg",
      imageHint: "financial district"
    },
    {
      title: "Health & Wellness Tech",
      description: "We develop engaging health and wellness applications, from fitness trackers and nutrition planners to telehealth platforms, focusing on user experience and data privacy.",
      image: "https://images.pexels.com/photos/3938022/pexels-photo-3938022.jpeg",
      imageHint: "medical technology"
    },
    {
      title: "E-learning Platforms",
      description: "Build the next generation of online education with our custom e-learning products, featuring interactive content, progress tracking, and collaborative tools for students and teachers.",
      image: "https://images.pexels.com/photos/25651531/pexels-photo-25651531.jpeg",
      imageHint: "online learning"
    },
    {
      title: "Social & Community Platforms",
      description: "We partner with visionaries to build engaging social networks and community platforms. We focus on creating features that foster interaction, content sharing, and scalable growth from day one.",
      image: "https://images.pexels.com/photos/3184433/pexels-photo-3184433.jpeg",
      imageHint: "team collaboration"
    }
  ],
  faqs: [
      { question: "What is the difference between product development and custom software development?", answer: "While related, software product development focuses on creating a product to be sold to a market of users, involving market research, strategy, and business validation. Custom software development focuses on building a solution for a specific client's internal operational needs." },
      { question: "What is an MVP and why is it important?", answer: "A Minimum Viable Product (MVP) is the earliest version of a product with just enough features to be usable by early customers. It's crucial for gathering validated feedback quickly, testing core business assumptions, and iterating before investing heavily in a full-featured product." },
      { question: "How do you ensure you're building the right product?", answer: "We use a discovery-driven process that emphasizes user research, prototyping, and market validation. By defining a clear product strategy and continuously testing our assumptions with real users, we minimize the risk of building something nobody wants." },
      { question: "What is 'Product-Market Fit'?", answer: "Product-Market Fit means being in a good market with a product that can satisfy that market. It's the point where you've built something that users genuinely value and are willing to pay for, leading to organic growth and traction." },
      { question: "How do you handle intellectual property (IP)?", answer: "The intellectual property for the software product we develop for you belongs entirely to you. We ensure all legal agreements clearly state that you are the sole owner of the IP." },
      { question: "Can you help with launching and marketing the product?", answer: "Yes, our partnership extends beyond development. We can assist with go-to-market strategy, launch planning, and initial marketing efforts to help your product gain traction and attract its first users." }
  ]
};

export default function SoftwareProductDevelopmentPage() {
  const spiderIcons = buildIconSet(['React', 'Next.js', 'Node.js', 'MongoDB', 'PostgreSQL', 'AWS', 'Google Cloud', 'Docker', 'Figma', 'TypeScript']);

  return <ServicePageClient 
    {...productDevelopmentProps} 
    belowHeroComponent={<SpiderNetSection icons={spiderIcons} />}
    techStackComponent={<TechStackSection includeSections={['frontend', 'backend', 'databases', 'cloud']} />} />;
}
