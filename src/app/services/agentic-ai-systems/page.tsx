
'use client';

import { ServicePageClient, type ServicePageProps } from '@/components/services/service-page-client';
import TechStackSection from '@/components/shared/TechStackSection';
import { OffWhiteCardV2 } from '@/components/services/off-white-card-v2';
import React from 'react';
import { Lightbulb, Cpu, Webhook, Users, TestTube2, RadioTower } from 'lucide-react';
import { SpiderNetSection } from '@/components/about/spider-net-section';
import { buildIconSet } from '@/components/shared/buildIconSet';
import { StreamlineHero } from '@/components/shared/streamline-hero';


const iconMap: { [key: string]: React.ElementType } = {
  Lightbulb,
  Cpu,
  Webhook,
  Users,
  TestTube2,
  RadioTower,
};


const agenticProps: ServicePageProps = {
  pageType: 'ai-development',
  hero: <StreamlineHero />,
  carouselServices: [
    { title: 'Autonomous Agents', description: 'Goal‑oriented planners with memory.', icon: 'Bot' },
    { title: 'Multi‑Agent Systems', description: 'Collaborating agents for complex tasks.', icon: 'GitBranch' },
    { title: 'Tool Use', description: 'Browsers, APIs, DBs, SaaS integrations.', icon: 'Link2' },
    { title: 'Workflows & Orchestration', description: 'State machines, retries, fallbacks.', icon: 'Workflow' },
    { title: 'Observability', description: 'Tracing, tokens, cost, and results.', icon: 'Gauge' },
    { title: 'Safety & Guardrails', description: 'Constraints, policies, validations.', icon: 'ShieldCheck' },
  ],
  services: [
    { title: 'Use‑case Design', description: 'Define tasks, guardrails, KPIs, and ROI.', icon: 'Lightbulb' },
    { title: 'Agent Frameworks', description: 'Choose and implement the right stack.', icon: 'Cpu' },
    { title: 'Integration Adapters', description: 'APIs, RPA, data access, and auth.', icon: 'Webhook' },
    { title: 'Human‑in‑the‑Loop', description: 'Approval steps and feedback loops.', icon: 'Users' },
    { title: 'Testing & Replay', description: 'Datasets, deterministic runs, analytics.', icon: 'TestTube2' },
    { title: 'Operations', description: 'Runbooks, dashboards, scaling.', icon: 'RadioTower' },
  ],
  achievements: [
    { value: '80%+', label: 'Time Saved' },
    { value: '10x', label: 'Throughput Gains' },
    { value: '100+', label: 'Tools Integrated' },
    { value: '24/7', label: 'Agent Uptime' },
  ],
  whyChooseUs: {
    title: 'Why Our Agentic AI?',
    reasons: [
      { title: 'Outcome‑Driven', description: 'Tie agent goals to measurable KPIs.', icon: 'BarChart' },
      { title: 'Safety Built‑in', description: 'Guardrails and reviews prevent mishaps.', icon: 'Shield' },
      { title: 'Enterprise‑Ready', description: 'SSO, audit trails, compliance.', icon: 'Building' },
      { title: 'Composable', description: 'Reusable skills/tools across agents.', icon: 'Box' },
      { title: 'Transparent', description: 'Traces and costs visible to teams.', icon: 'ClipboardList' },
      { title: 'Scalable', description: 'Horizontal scaling and queuing.', icon: 'Cloud' },
    ],
  },
  process: {
    title: 'Agent Lifecycle',
    steps: [
      { title: 'Problem Framing', description: 'Scope tasks and design KPI‑aligned plans.', icon: 'Notebook' },
      { title: 'Prototype & Evaluate', description: 'Datasets, harnesses, and test runs.', icon: 'TestTube2' },
      { title: 'Run & Improve', description: 'Monitor, collect feedback, iterate.', icon: 'RefreshCw' },
    ],
    image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg',
    imageHint: 'planning board',
    techBubbles: ['Agents', 'Tools', 'HITL', 'Tracing', 'Guardrails'],
  },
  industries: [
    { title: 'Research', description: 'Web research, summarization, sourcing.', image: 'https://images.pexels.com/photos/6476585/pexels-photo-6476585.jpeg', imageHint: 'research desk' },
    { title: 'Support', description: 'Tier‑1 triage, ticket workflows.', image: 'https://images.pexels.com/photos/8867431/pexels-photo-8867431.jpeg', imageHint: 'support team' },
    { title: 'Operations', description: 'Back‑office automations and RPA.', image: 'https://images.pexels.com/photos/8867439/pexels-photo-8867439.jpeg', imageHint: 'operations dashboard' },
    { title: 'Marketing', description: 'Content, SEO, campaign execution.', image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg', imageHint: 'marketing' },
    { title: 'Engineering', description: 'Docs, code maintenance, checks.', image: 'https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg', imageHint: 'engineering' },
  ],
  faqs: [
    { question: 'How safe are agents?', answer: 'We add guardrails, approval steps, and sandboxing; risky actions require consent.' },
    { question: 'Do agents replace staff?', answer: 'They augment teams by removing repetitive tasks while keeping humans in control.' },
    { question: 'Which frameworks?', answer: 'We select per‑use‑case (LangChain, custom, etc.) and integrate with your stack.' },
    { question: 'How do you measure success?', answer: 'Define KPIs at kickoff and track them via dashboards and traces.' },
    { question: 'What about privacy?', answer: 'We comply with your data policies, never training foundation models on your data.' },
    { question: 'Can we start small?', answer: 'Yes—start with one workflow, then scale to many.' },
  ],
};

export default function AgenticAiPage() {

    const ServicesSection = () => (
        <section id="services" className="py-12">
            <div className="container mx-auto px-4 md:px-8 lg:px-16">
                <div className="text-center mb-12 md:mb-16">
                    <h2 className="mb-6">Our Agentic AI Services</h2>
                    <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                        We provide end-to-end services for designing, building, and deploying autonomous AI systems.
                    </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    {(agenticProps.services as any[]).map((service, index) => {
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

    const spiderIcons = buildIconSet(['Python', 'Go', 'Docker', 'Kubernetes', 'TensorFlow', 'PyTorch', 'LangChain', 'OpenAI', 'Hugging Face', 'AWS']);

    return <ServicePageClient 
            {...agenticProps} 
            belowHeroComponent={<SpiderNetSection icons={spiderIcons} />}
            services={<ServicesSection />}
            techStackComponent={<TechStackSection includeSections={['ai', 'backend', 'cloud']} />} 
        />;
}
