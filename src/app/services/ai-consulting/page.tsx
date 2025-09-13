'use client';
import { ServicePageClient, type ServicePageProps } from '@/components/services/service-page-client';
import TechStackSection from '@/components/shared/TechStackSection';
import { SpiderNetSection } from '@/components/about/spider-net-section';
import { buildIconSet } from '@/components/shared/buildIconSet';

const consultingServicesData = [
    {
        id: 'strategy-architecture',
        name: 'AI Strategy and Architecture Development',
        icon: 'GitBranch',
        statusIcon: 'Check',
        leftDescription: "Craft a comprehensive AI strategy and robust architecture that aligns with your business goals, ensuring a clear path to value and innovation.",
        rightTitle: 'Blueprint for Intelligence',
        rightDescription: 'We design scalable and future-proof AI architectures, from data pipelines to model deployment, tailored to your enterprise needs.'
    },
    {
        id: 'opportunity-mapping',
        name: 'AI Opportunity Mapping',
        icon: 'Search',
        statusIcon: 'Check',
        leftDescription: "Identify and prioritize the most impactful AI use cases for your business, uncovering opportunities for growth, efficiency, and competitive advantage.",
        rightTitle: 'Discover Your AI Edge',
        rightDescription: 'Our consultants analyze your operations to pinpoint where AI can deliver the highest ROI, providing a clear and actionable roadmap.'
    },
    {
        id: 'domain-specific-models',
        name: 'Domain-specific Model Development',
        icon: 'BrainCircuit',
        statusIcon: 'Check',
        leftDescription: "Go beyond generic models. We guide the development of custom AI models trained on your data to solve unique, industry-specific challenges.",
        rightTitle: 'Tailored Intelligence',
        rightDescription: 'Leverage our expertise to build bespoke models that understand the nuances of your domain, delivering superior accuracy and performance.'
    },
    {
        id: 'generative-ai-solutions',
        name: 'Generative AI Solutions Development',
        icon: 'Sparkles',
        statusIcon: 'Check',
        leftDescription: "Harness the power of generative AI. We help you conceptualize and develop solutions for content creation, code generation, and more.",
        rightTitle: 'Create with AI',
        rightDescription: 'From strategy to implementation, we guide you in building innovative generative AI applications that can transform your creative and operational workflows.'
    },
    {
        id: 'data-engineering',
        name: 'Data Engineering',
        icon: 'Database',
        statusIcon: 'Check',
        leftDescription: "A solid AI strategy starts with a solid data foundation. We help you design and implement robust data pipelines and warehousing solutions.",
        rightTitle: 'Fuel Your AI Engine',
        rightDescription: 'Ensure your data is clean, accessible, and ready for AI. We architect scalable data systems that power your machine learning initiatives.'
    },
    {
        id: 'ai-integration',
        name: 'AI Integration',
        icon: 'Puzzle',
        statusIcon: 'Check',
        leftDescription: "Seamlessly embed AI capabilities into your existing products and workflows. We provide the expertise to ensure smooth and effective integration.",
        rightTitle: 'Intelligent Enhancement',
        rightDescription: 'We help you integrate AI models and services via APIs, ensuring your current systems are enhanced with intelligent features without disruption.'
    },
    {
        id: 'enterprise-intelligence',
        name: 'Enterprise Intelligence and Analytics',
        icon: 'BarChart',
        statusIcon: 'Check',
        leftDescription: "Turn data into your most valuable asset. We help you build BI and analytics platforms that provide deep insights for strategic decision-making.",
        rightTitle: 'Data-Driven Decisions',
        rightDescription: 'Leverage AI-powered analytics to uncover trends, predict outcomes, and provide your leadership with actionable intelligence.'
    },
    {
        id: 'solution-design',
        name: 'AI Solution Design and Development',
        icon: 'Code',
        statusIcon: 'Check',
        leftDescription: "From concept to code, we guide the entire lifecycle of AI solution development, ensuring the final product meets your strategic objectives.",
        rightTitle: 'End-to-End Guidance',
        rightDescription: 'Our consulting oversees the design, development, and deployment process to ensure quality, scalability, and alignment with your business goals.'
    },
    {
        id: 'feasibility-study',
        name: 'AI/ML Solution Feasibility Study',
        icon: 'TestTube2',
        statusIcon: 'Check',
        leftDescription: "Validate your AI ideas before committing significant resources. We conduct thorough feasibility studies to assess technical viability and potential ROI.",
        rightTitle: "Validate Before You Build",
        rightDescription: "Our studies provide a clear 'go/no-go' recommendation, backed by data and technical analysis, de-risking your AI investments."
    },
    {
        id: 'ai-validation',
        name: 'AI Validation',
        icon: 'ShieldCheck',
        statusIcon: 'Check',
        leftDescription: "Ensure your AI models are fair, transparent, and reliable. We provide independent validation services to test for bias, accuracy, and robustness.",
        rightTitle: 'Trust and Transparency',
        rightDescription: 'Build stakeholder confidence with rigorous, independent validation of your AI systems against ethical and performance benchmarks.'
    },
    {
        id: 'continuous-improvement',
        name: 'Continuous Improvement & Support',
        icon: 'Settings',
        statusIcon: 'Check',
        leftDescription: "AI is not a one-time project. We help you establish MLOps practices for ongoing monitoring, retraining, and improvement of your AI models.",
        rightTitle: 'Evolving Intelligence',
        rightDescription: 'We provide strategic support to ensure your AI solutions adapt and improve over time, delivering sustained value to your business.'
    },
    {
        id: 'education-training',
        name: 'AI Education & Training',
        icon: 'BookOpen',
        statusIcon: 'Check',
        leftDescription: "Empower your team with the knowledge to succeed with AI. We offer tailored training programs to upskill your workforce.",
        rightTitle: 'Build Your In-House AI Capability',
        rightDescription: 'From executive briefings to hands-on workshops for technical teams, we equip your organization with the skills for an AI-driven future.'
    }
];

const aiConsultingProps: ServicePageProps = {
  pageType: 'ai-consulting',
  hero: {
    title: "Strategic AI Consulting",
    subtitle: "Navigate the complexities of AI adoption. We partner with you to develop and implement AI strategies that drive business growth, efficiency, and innovation.",
    image: "https://picsum.photos/1200/800",
    imageHint: "abstract AI network"
  },
  carouselServices: [
    { title: "AI Strategy & Roadmap", description: "Define your AI vision and create a clear, actionable plan for successful implementation and long-term growth.", icon: 'GitBranch' },
    { title: "Data Readiness Assessment", description: "Evaluate your data infrastructure and quality to ensure a solid foundation for impactful AI initiatives.", icon: 'Database' },
    { title: "AI Use Case Discovery", description: "Identify high-impact AI opportunities tailored to your specific business challenges and goals.", icon: 'Search' },
    { title: "Vendor & Tech Selection", description: "Receive expert guidance on choosing the right AI tools, platforms, and partners for your unique needs.", icon: 'Settings' },
    { title: "ROI & Business Case Analysis", description: "Build a compelling business case for AI investment with detailed ROI projections and value mapping.", icon: 'BarChart' },
    { title: "Ethical AI & Governance", description: "Develop a robust framework for responsible AI to ensure fairness, transparency, and compliance.", icon: 'ShieldCheck' },
  ],
  services: [
    { title: "AI Strategy Development", description: "We help you craft a comprehensive AI strategy that aligns with your business goals, ensuring a clear path to value.", icon: 'Lightbulb' },
    { title: "Feasibility Studies", description: "Assess the technical and business viability of potential AI projects before committing significant resources.", icon: 'Search' },
    { title: "Proof of Concept (PoC) Development", description: "Validate your AI ideas with a functional PoC to demonstrate potential and secure stakeholder buy-in.", icon: 'BrainCircuit' },
    { title: "AI Implementation Support", description: "Get expert guidance throughout the implementation process to ensure your AI projects are delivered successfully.", icon: 'Users' },
    { title: "Performance & ROI Measurement", description: "Establish key performance indicators (KPIs) and frameworks to measure the true impact and ROI of your AI investments.", icon: 'BarChart' },
    { title: "Team Training & Upskilling", description: "Equip your team with the knowledge and skills they need to effectively leverage AI tools and strategies.", icon: 'Award' },
  ],
  achievements: [
    { value: "50+", label: "AI Strategies Delivered" },
    { value: "30+", label: "POCs Developed" },
    { value: "40%", label: "Avg. Efficiency Gain" },
    { value: "20+", label: "Enterprises Advised" }
  ],
  whyChooseUs: {
    title: "Why Choose Our AI Consulting?",
    reasons: [
      { title: "Strategic Focus", description: "We go beyond technology to focus on how AI can solve your core business challenges and create a sustainable competitive advantage.", icon: 'Lightbulb' },
      { title: "Vendor-Agnostic", description: "Our recommendations are unbiased and tailored to your best interests, ensuring you select the right technologies and partners, not just the most hyped.", icon: 'Users' },
      { title: "Actionable Roadmaps", description: "We deliver clear, practical, and phased roadmaps that guide you from initial planning and data preparation to full-scale implementation and value realization.", icon: 'GitBranch' },
      { title: "Holistic Approach", description: "We consider all aspects of AI adoption, including data strategy, technology, people, processes, and ethical implications, for a comprehensive solution.", icon: 'BrainCircuit' },
      { title: "Measurable ROI", description: "Our consulting is centered on delivering tangible business outcomes. We work with you to define KPIs and measure the ROI of your AI initiatives.", icon: 'BarChart' },
      { title: "Experienced Team", description: "Our consultants are seasoned AI strategists, data scientists, and industry experts with a proven track record of driving successful AI transformations.", icon: 'Award' },
    ]
  },
  process: {
    title: "Our Consulting Process",
    subtitle: "We follow a collaborative, four-step process to ensure your AI strategy delivers tangible results and aligns with your business goals.",
    steps: [
      { title: "Discovery & Assessment", description: "We start by deeply understanding your business, assessing your data maturity, and identifying high-potential AI opportunities.", icon: 'Search' },
      { title: "Strategy & Roadmap Design", description: "We collaborate with your stakeholders to build a tailored AI strategy and a phased, actionable roadmap for implementation.", icon: 'GitBranch' },
      { title: "Guidance & Execution Support", description: "We guide you through pilot projects, vendor selection, and implementation, providing expert oversight to ensure success and mitigate risks.", icon: 'Users' },
      { title: "Value Realization & Scaling", description: "We help you measure the impact of your AI initiatives and identify opportunities to scale successful solutions across the organization.", icon: 'BarChart' },
    ],
    image: "https://picsum.photos/600/800",
    imageHint: "team planning on whiteboard",
    techBubbles: ["Strategy", "Roadmap", "Data-Driven", "ROI", "Governance"],
  },
  industries: [
    {
      title: "Manufacturing",
      description: "We advise on implementing AI for predictive maintenance, supply chain optimization, and quality control, helping you create a smarter, more efficient factory floor.",
      image: "https://picsum.photos/800/600",
      imageHint: "factory robotics"
    },
    {
      title: "Finance & Banking",
      description: "Our consulting helps financial institutions leverage AI for fraud detection, risk management, and personalized customer experiences, while navigating regulatory complexities.",
      image: "https://picsum.photos/800/600",
      imageHint: "financial district"
    },
    {
      title: "Healthcare",
      description: "We guide healthcare organizations in using AI to improve diagnostics, optimize hospital operations, and personalize patient care, all while ensuring data privacy and compliance.",
      image: "https://picsum.photos/800/600",
      imageHint: "medical technology"
    },
    {
      title: "Retail & E-commerce",
      description: "We help retailers develop strategies for AI-powered demand forecasting, inventory management, and hyper-personalized marketing to boost sales and customer loyalty.",
      image: "https://picsum.photos/800/600",
      imageHint: "online shopping"
    },
    {
      title: "Energy & Utilities",
      description: "Our experts provide strategic guidance on using AI for grid management, predictive asset maintenance, and optimizing energy consumption for a more sustainable future.",
      image: "https://picsum.photos/800/600",
      imageHint: "wind turbines energy"
    }
  ],
  faqs: [
    { question: "What is AI consulting?", answer: "AI consulting is a service that helps organizations understand and implement artificial intelligence. Consultants provide strategic advice on identifying AI opportunities, developing a roadmap, choosing the right technology, and managing implementation to achieve business goals like increased efficiency, cost savings, and innovation." },
    { question: "How is AI consulting different from AI development?", answer: "AI consulting focuses on strategy, planning, and guidance—the 'why' and 'how'. AI development is the hands-on process of building, coding, and deploying the AI models and applications themselves. We offer both, but consulting is the first step to ensure development efforts are well-directed and impactful." },
    { question: "My company has no data science team. Can we still use AI?", answer: "Absolutely. A key part of our consulting is assessing your current state. We can help you build a data strategy from the ground up, identify what data you need to collect, and recommend a path forward that might start with simpler AI solutions or third-party tools before building a dedicated team." },
    { question: "How do you measure the ROI of an AI project?", answer: "We work with you to establish clear KPIs before a project begins. ROI can be measured through cost savings from automation, revenue growth from improved sales or new products, increased customer satisfaction scores, or enhanced operational efficiency metrics. We help you build the framework to track these outcomes." },
    { question: "What is 'Responsible AI' and why is it important?", answer: "Responsible AI is a framework for developing and operating AI systems in a way that is safe, fair, transparent, and accountable. It's crucial for building trust with customers, mitigating legal and reputational risks, and ensuring your AI solutions have a positive impact on society." },
    { question: "How long does an AI consulting engagement typically last?", answer: "The duration varies based on scope. A specific use-case discovery and roadmap project might take 4-8 weeks. A more comprehensive, organization-wide AI transformation strategy could be a multi-month engagement. We tailor the timeline to your specific needs and goals." }
  ],
  consultingServicesData: consultingServicesData.map(s => ({...s, statusIcon: 'Check'}))
};

export default function AiConsultingPage() {
  const spiderIcons = buildIconSet(['Python', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'Pandas', 'AWS', 'Google Cloud', 'Azure', 'Docker', 'PostgreSQL']);

  return (
    <ServicePageClient 
      {...aiConsultingProps}
      belowHeroComponent={<SpiderNetSection icons={spiderIcons} />}
      services={
        <>
          {aiConsultingProps.services as React.ReactNode}
        </>
      }
      techStackComponent={<TechStackSection includeSections={['ai','backend','databases','cloud']} />}
    />
  );
}
