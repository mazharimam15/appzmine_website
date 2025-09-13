
'use client';

import { ServicePageClient, type ServicePageProps } from '@/components/services/service-page-client';
import TechStackSection from '@/components/shared/TechStackSection';
import { OffWhiteCardV2 } from '@/components/services/off-white-card-v2';
import React from 'react';
import { BrainCircuit, Bot, Cpu, Database, Layers, Shield, Lightbulb } from 'lucide-react';
import { SpiderNetSection } from '@/components/about/spider-net-section';
import { buildIconSet } from '@/components/shared/buildIconSet';

const iconMap: { [key: string]: React.ElementType } = {
  BrainCircuit,
  Bot,
  Cpu,
  Database,
  Layers,
  Shield,
};

const aiServiceProps: ServicePageProps = {
    pageType: 'ai-development',
    hero: {
      title: "AI Development Services",
      subtitle: "Revolutionize your business with our cutting-edge AI solutions, including custom models, generative AI, and intelligent automation for better performance.",
      image: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg",
      imageHint: "abstract AI neural network"
    },
    carouselServices: [
      { title: "Generative AI Solutions", description: "Harness the power of generative models to create unique content, from text and images to code, revolutionizing your creative and development processes.", icon: 'Sparkles' },
      { title: "Predictive Analytics", description: "Leverage machine learning to forecast trends, anticipate customer behavior, and make data-driven decisions that give you a competitive edge.", icon: 'LineChart' },
      { title: "Natural Language Processing (NLP)", description: "Build applications that understand and process human language, enabling sophisticated chatbots, sentiment analysis, and text summarization.", icon: 'Milestone' },
      { title: "Computer Vision", description: "Develop systems that can 'see' and interpret visual information from images and videos, enabling applications in object detection, facial recognition, and quality control.", icon: 'Camera' },
      { title: "MLOps & Deployment", description: "Streamline your machine learning lifecycle with our MLOps expertise, ensuring efficient model training, deployment, and monitoring for scalable and reliable AI.", icon: 'GitBranch' },
      { title: "AI Strategy Consulting", description: "Navigate the complexities of AI adoption with our strategic guidance. We help you identify opportunities, define a roadmap, and build a business case for AI integration.", icon: 'Wand2' },
    ],
    services: [
      { title: "Custom AI Model Development", description: "We build bespoke AI and machine learning models tailored to your unique data and business challenges, delivering high-accuracy and targeted solutions.", icon: 'BrainCircuit' },
      { title: "AI Chatbot Development", description: "Create intelligent, responsive, and human-like chatbots that enhance customer engagement, automate support, and drive sales 24/7.", icon: 'Bot' },
      { title: "Intelligent Process Automation", description: "Implement AI-driven automation to streamline repetitive tasks, reduce operational costs, and free up your team to focus on high-value work.", icon: 'Cpu' },
      { title: "Data Mining & Analysis", description: "Unlock valuable insights hidden in your data. Our AI-powered analysis helps you understand customer trends, identify opportunities, and optimize strategies.", icon: 'Database' },
      { title: "Sentiment Analysis", description: "Gauge public opinion and customer feedback with our sentiment analysis tools, providing you with a deeper understanding of your brand perception.", icon: 'Layers' },
      { title: "Future Volatility Prediction", description: "Utilize predictive AI models to analyze market data and forecast potential volatility, enabling more informed and strategic business planning.", icon: 'Shield' },
    ],
    achievements: [
      { value: "30+", label: "AI Models Deployed" },
      { value: "50+", label: "Automation Projects" },
      { value: "95%", label: "Prediction Accuracy" },
      { value: "25+", label: "Happy Clients" }
    ],
    whyChooseUs: {
      title: "Why Partner with Us for AI Development?",
      reasons: [
        { title: "Deep AI Expertise", description: "Our team consists of data scientists, ML engineers, and AI specialists with proven experience in delivering complex AI solutions across various industries.", icon: 'BrainCircuit' },
        { title: "End-to-End Solutions", description: "From initial strategy and data analysis to model deployment and MLOps, we provide comprehensive services for the entire AI lifecycle.", icon: 'Settings' },
        { title: "Custom-Fit Models", description: "We don't use a one-size-fits-all approach. We build and fine-tune AI models that are specifically tailored to your unique data and business objectives.", icon: 'Wand2' },
        { title: "Focus on ROI", description: "Our primary goal is to build AI solutions that deliver measurable business value, whether it's through cost savings, revenue growth, or enhanced efficiency.", icon: 'BarChart' },
        { title: "Ethical & Responsible AI", description: "We are committed to developing AI systems that are fair, transparent, and secure, helping you build trust with your users and stakeholders.", icon: 'ShieldCheck' },
        { title: "Proven Track Record", description: "We have a portfolio of successful AI projects and satisfied clients who have transformed their businesses with our intelligent solutions.", icon: 'Award' }
      ]
    },
    process: {
      title: "Our AI Development Process",
      subtitle: "We follow a structured, agile approach to deliver high-impact AI solutions that align with your business goals.",
      steps: [
        { title: "AI Strategy & Discovery", description: "We collaborate to define the business problem, assess data readiness, and create a strategic roadmap for your AI initiative.", icon: 'Search' },
        { title: "Data Preparation & Modeling", description: "Our data scientists clean, preprocess, and engineer features from your data to train and validate robust machine learning models.", icon: 'Cpu' },
        { title: "Deployment & Integration", description: "We deploy the trained models into your production environment, integrating them seamlessly with your existing applications and workflows using MLOps best practices.", icon: 'GitBranch' },
        { title: "Monitoring & Improvement", description: "Post-deployment, we continuously monitor model performance, retrain as needed, and provide ongoing support to ensure sustained value.", icon: 'BarChart' }
      ],
      image: "https://images.pexels.com/photos/5940721/pexels-photo-5940721.jpeg",
      imageHint: "AI data analysis",
      techBubbles: ["MLOps", "Generative AI", "Data Science", "Python", "Automation"],
    },
    industries: [
      {
        title: "AI in Healthcare",
        description: "From predictive diagnostics to personalized treatment plans, we develop AI solutions that improve patient outcomes, streamline hospital operations, and accelerate medical research. Our systems handle sensitive data with the utmost security and compliance.",
        image: "https://images.pexels.com/photos/3938022/pexels-photo-3938022.jpeg",
        imageHint: "medical technology"
      },
      {
        title: "AI for Finance & Fintech",
        description: "Empower your financial services with AI-driven fraud detection, algorithmic trading, credit scoring, and personalized financial advice. We build secure and compliant AI systems that enhance accuracy and efficiency in the financial sector.",
        image: "https://images.pexels.com/photos/7260887/pexels-photo-7260887.jpeg",
        imageHint: "financial district"
      },
      {
        title: "AI in Retail & E-commerce",
        description: "Transform the customer experience with AI-powered recommendation engines, demand forecasting, personalized marketing, and intelligent inventory management. Our solutions help retailers optimize operations and drive sales.",
        image: "https://images.pexels.com/photos/3769747/pexels-photo-3769747.jpeg",
        imageHint: "online shopping"
      },
      {
        title: "AI for Manufacturing",
        description: "Optimize your production lines with AI-driven predictive maintenance, quality control automation, and supply chain optimization. We help manufacturers reduce downtime, improve product quality, and increase overall efficiency.",
        image: "https://images.pexels.com/photos/4483610/pexels-photo-4483610.jpeg",
        imageHint: "factory robotics"
      },
      {
        title: "AI in Media & Entertainment",
        description: "Revolutionize content creation and distribution with AI. We develop systems for automated content tagging, personalized recommendations, generative media, and audience behavior analysis to boost engagement and monetization.",
        image: "https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg",
        imageHint: "media concert crowd"
      }
    ],
    faqs: [
      { question: "What is Artificial Intelligence (AI)?", answer: "AI is a broad field of computer science focused on creating systems that can perform tasks that typically require human intelligence, such as learning, reasoning, problem-solving, perception, and language understanding." },
      { question: "How can AI benefit my business?", answer: "AI can benefit your business by automating processes to increase efficiency, providing deep data insights for better decision-making, enhancing customer experiences through personalization and chatbots, and creating new products and services." },
      { question: "What is the difference between AI and Machine Learning (ML)?", answer: "Artificial Intelligence is the broader concept of creating intelligent machines. Machine Learning is a subset of AI where systems are trained on large datasets to learn patterns and make predictions or decisions without being explicitly programmed for the task." },
      { question: "How long does it take to develop a custom AI solution?", answer: "The timeline for developing a custom AI solution varies greatly depending on the complexity of the problem, the availability and quality of data, and the specific requirements of the project. A pilot or MVP project can take a few months, while a full-scale enterprise solution can take longer." },
      { question: "What kind of data do I need for an AI project?", answer: "The type and amount of data required depend on the problem you're trying to solve. Generally, high-quality, relevant, and well-labeled data is crucial for training effective machine learning models. We can help you with data strategy, collection, and preparation." },
      { question: "What is Generative AI?", answer: "Generative AI is a type of artificial intelligence that can create new and original content, such as text, images, music, and code. It learns patterns from existing data and uses that knowledge to generate new outputs, enabling a wide range of creative and innovative applications." }
    ]
  };

export default function AiDevelopmentPage() {
  
  const ServicesSection = () => (
      <section id="services" className="py-12">
          <div className="container mx-auto px-4 md:px-8 lg:px-16">
              <div className="text-center mb-12 md:mb-16">
                  <h2 className="mb-6">Our AI Development Services</h2>
                  <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                      We provide a complete suite of services to integrate AI into your business, from custom models to intelligent automation.
                  </p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                  {(aiServiceProps.services as any[]).map((service, index) => {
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

  const spiderIcons = buildIconSet(['Python', 'Java', 'TensorFlow', 'PyTorch', 'OpenCV', 'Scikit-learn', 'Pandas', 'AWS', 'Google Cloud', 'Docker']);

  return <ServicePageClient 
    {...aiServiceProps} 
    belowHeroComponent={<SpiderNetSection icons={spiderIcons} />}
    services={
      <>
        <ServicesSection />
      </>
    }
    techStackComponent={<TechStackSection includeSections={['ai','backend','databases','cloud']} />} 
  />;
}
