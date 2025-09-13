
'use client';
import { ServicePageClient, type ServicePageProps } from '@/components/services/service-page-client';
import TechStackSection from '@/components/shared/TechStackSection';
import { OffWhiteCardV2 } from '@/components/services/off-white-card-v2';
import React from 'react';
import { Search, Database, Notebook, Webhook, Lock, RefreshCw, Lightbulb } from 'lucide-react';
import { SpiderNetSection } from '@/components/about/spider-net-section';
import { buildIconSet } from '@/components/shared/buildIconSet';

const iconMap: { [key: string]: React.ElementType } = {
  Search,
  Database,
  Notebook,
  Webhook,
  Lock,
  RefreshCw,
};

const llmProps: ServicePageProps = {
  pageType: 'ai-development',
  hero: {
    title: 'Custom LLM Integration',
    subtitle: 'Integrate, augment, and fine‑tune LLMs to power chat, search, and automation with your private data.',
    image: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg',
    imageHint: 'developer prototyping ai'
  },
  carouselServices: [
    { title: 'RAG Systems', description: 'Ground outputs on your knowledge base.', icon: 'BookOpen' },
    { title: 'Fine‑Tuning', description: 'Specialize models for your domain.', icon: 'Milestone' },
    { title: 'Conversational AI', description: 'Chatbots, copilots, assistants.', icon: 'Bot' },
    { title: 'Safety & Policies', description: 'Content filters, PII, rate limits.', icon: 'ShieldCheck' },
    { title: 'Observability', description: 'Tracing, evals, cost control.', icon: 'Gauge' },
    { title: 'Deployment', description: 'APIs, scaling, and SLAs.', icon: 'Server' },
  ],
  services: [
    { title: 'Use‑case Discovery', description: 'Prioritize LLM use‑cases with measurable ROI.', icon: 'Search' },
    { title: 'Data Prep', description: 'Chunking, embeddings, vector stores.', icon: 'Database' },
    { title: 'Prompt Engineering', description: 'Templates, tools, guardrails, evals.', icon: 'Notebook' },
    { title: 'Integration', description: 'Apps, agents, and workflow automation.', icon: 'Webhook' },
    { title: 'Compliance', description: 'Access controls, audit trails, retention.', icon: 'Lock' },
    { title: 'Ops & Maintenance', description: 'Feedback loops and continuous improvement.', icon: 'RefreshCw' },
  ],
  achievements: [
    { value: '20+', label: 'LLM Apps Shipped' },
    { value: '70%', label: 'Deflection in Support' },
    { value: '3x', label: 'Faster Content Workflows' },
    { value: '100%', label: 'Data Ownership' },
  ],
  whyChooseUs: {
    title: 'Why Our LLM Practice?',
    reasons: [
      { title: 'Data Privacy First', description: 'Your data stays yours; strict boundaries.', icon: 'Shield' },
      { title: 'Measurable Quality', description: 'Offline/online evals and red‑team tests.', icon: 'TestTube2' },
      { title: 'Production Ready', description: 'Latency, token limits, caching handled.', icon: 'Cloud' },
      { title: 'Tooling Expertise', description: 'Embeddings, vector DBs, and pipelines.', icon: 'DatabaseZap' },
      { title: 'Cost Efficiency', description: 'Caching, routing, model selection.', icon: 'Gauge' },
      { title: 'Transparent Delivery', description: 'Milestones, demos, and reporting.', icon: 'ClipboardList' },
    ],
  },
  process: {
    title: 'LLM Delivery Flow',
    steps: [
      { title: 'Plan & Prepare', description: 'Define goals, evaluate data, design architecture.', icon: 'Lightbulb' },
      { title: 'Build & Evaluate', description: 'Implement RAG/fine‑tuning with automated evals.', icon: 'TestTube2' },
      { title: 'Deploy & Improve', description: 'Ship, monitor, collect feedback, iterate.', icon: 'RefreshCw' },
    ],
    image: 'https://images.pexels.com/photos/3861952/pexels-photo-3861952.jpeg',
    imageHint: 'ai delivery process',
    techBubbles: ['RAG', 'LLM', 'Embeddings', 'Evals', 'Ops'],
  },
  industries: [
    { title: 'Legal', description: 'Clause extraction, drafting, summarization.', image: 'https://images.pexels.com/photos/4427432/pexels-photo-4427432.jpeg', imageHint: 'legal docs' },
    { title: 'Support', description: 'Copilots, knowledge search, routing.', image: 'https://images.pexels.com/photos/8867431/pexels-photo-8867431.jpeg', imageHint: 'support team' },
    { title: 'Sales', description: 'Sequencing, proposals, call notes.', image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg', imageHint: 'sales meeting' },
    { title: 'HR', description: 'Policy Q&A, resume screening, onboarding.', image: 'https://images.pexels.com/photos/3184460/pexels-photo-3184460.jpeg', imageHint: 'hr meeting' },
    { title: 'Marketing', description: 'Content generation, SEO, briefs.', image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg', imageHint: 'marketing team' },
  ],
  faqs: [
    { question: 'What is fine‑tuning vs RAG?', answer: 'RAG retrieves facts from your data; fine‑tuning specializes behavior. Often combined.' },
    { question: 'Can we keep costs low?', answer: 'Yes—cache prompts/embeddings, route by complexity, and batch requests.' },
    { question: 'Which models?', answer: 'We are vendor‑agnostic; we pick the best model for your use‑case and budget.' },
    { question: 'Data security?', answer: 'VPCs, encryption, access control, and strict retention policies.' },
    { question: 'How do you evaluate quality?', answer: 'Reference sets, heuristics, LLM‑as‑judge with safety gates.' },
    { question: 'Ongoing support?', answer: 'We offer SLAs for model and app maintenance.' },
  ],
};

export default function CustomLlmPage() {
  const ServicesSection = () => (
      <section id="services" className="py-12">
          <div className="container mx-auto px-4 md:px-8 lg:px-16">
              <div className="text-center mb-12 md:mb-16">
                  <h2 className="mb-6">Our Custom LLM Integration Services</h2>
                  <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                      We offer a complete suite of services to integrate Large Language Models into your business, from discovery to deployment and maintenance.
                  </p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                  {(llmProps.services as any[]).map((service, index) => {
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

  const spiderIcons = buildIconSet(['Python', 'LangChain', 'Hugging Face', 'OpenAI', 'TensorFlow', 'PyTorch', 'Docker', 'Kubernetes', 'AWS', 'Google Cloud']);

  return (
    <ServicePageClient 
      {...llmProps}
      belowHeroComponent={<SpiderNetSection icons={spiderIcons} />}
      services={
        <>
          <ServicesSection />
        </>
      }
      techStackComponent={<TechStackSection includeSections={['ai', 'backend']} />} 
    />
  );
}
