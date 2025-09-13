'use client';
import { ServicePageClient, type ServicePageProps } from '@/components/services/service-page-client';
import TechStackSection from '@/components/shared/TechStackSection';
import { OffWhiteCardV2 } from '@/components/services/off-white-card-v2';
import React from 'react';
import dynamic from 'next/dynamic';
import {
  Lightbulb, Search, Database, Cpu, Milestone, TestTube2, RadioTower, BrainCircuit, Camera,
  Notebook, Workflow, Server, ShieldCheck, BarChart, Users, Lock, Cloud, ClipboardList, RefreshCw, GitBranch, BookOpen
} from 'lucide-react';
const SpiderNetSection = dynamic(() => import('@/components/about/spider-net-section').then(m => ({ default: m.SpiderNetSection })), { ssr: false });
import { buildIconSet } from '@/components/shared/buildIconSet';


const iconMap: { [key: string]: React.ElementType } = {
  Lightbulb,
  Search,
  Database,
  Cpu,
  Milestone,
  TestTube2,
  RadioTower,
  BrainCircuit,
  Camera,
  Notebook,
  Workflow,
  Server,
  ShieldCheck,
  BarChart,
  Users,
  Lock,
  Cloud,
  ClipboardList,
  RefreshCw,
  GitBranch,
  BookOpen,
};


const aiMlProps: ServicePageProps = {
  pageType: 'ai-development',
  hero: {
    title: 'AI/ML Solutions & Computer Vision',
    subtitle: 'From predictive analytics and NLP to computer vision—design, train, and deploy AI that creates measurable impact.',
    image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg',
    imageHint: 'abstract ai visualization'
  },
  carouselServices: [
    { title: 'Custom ML Models', description: 'Supervised/unsupervised models built on your data.', icon: 'BrainCircuit' },
    { title: 'Computer Vision', description: 'Detection, OCR, segmentation, tracking.', icon: 'Camera' },
    { title: 'Natural Language', description: 'Chatbots, RAG, classification, summarization.', icon: 'Notebook' },
    { title: 'MLOps & Pipelines', description: 'Data versioning, CI for models, monitoring.', icon: 'Workflow' },
    { title: 'Model Serving', description: 'Low‑latency APIs, scaling, canary deploys.', icon: 'Server' },
    { title: 'Responsible AI', description: 'Governance, fairness, model validation.', icon: 'ShieldCheck' },
  ],
  services: [
    { title: 'Opportunity Mapping', description: 'Identify high‑ROI use‑cases aligned to business goals.', icon: 'Search' },
    { title: 'Data Engineering', description: 'Ingestion, cleaning, feature stores, quality checks.', icon: 'Database' },
    { title: 'Model Development', description: 'Classical ML, deep learning, CV/NLP, time‑series.', icon: 'Cpu' },
    { title: 'LLM Integration', description: 'RAG, fine‑tuning, prompt engineering.', icon: 'Milestone' },
    { title: 'Validation & A/B Tests', description: 'Bias checks, accuracy, and controlled rollouts.', icon: 'TestTube2' },
    { title: 'Monitoring & Drift', description: 'Data drift, model decay, alerting and retraining.', icon: 'RadioTower' },
  ],
  achievements: [
    { value: '30+', label: 'Models in Production' },
    { value: '99%+', label: 'Vision Accuracy' },
    { value: '40%', label: 'Avg. Efficiency Gain' },
    { value: '2x', label: 'Faster Decisions' },
  ],
  whyChooseUs: {
    title: 'Why Our AI/ML Practice?',
    reasons: [
      { title: 'Business Impact First', description: 'We optimize for outcomes, not just metrics.', icon: 'BarChart' },
      { title: 'Full‑Stack AI', description: 'From data to prod serving and governance.', icon: 'GitBranch' },
      { title: 'Human‑in‑the‑Loop', description: 'Active learning, review workflows, dashboards.', icon: 'Users' },
      { title: 'Secure by Default', description: 'PII handling, encryption, access controls.', icon: 'Lock' },
      { title: 'Cloud‑Native', description: 'GPU workloads, autoscale, cost controls.', icon: 'Cloud' },
      { title: 'Transparent Delivery', description: 'Clear milestones, demos, and reports.', icon: 'ClipboardList' },
    ],
  },
  process: {
    title: 'From Idea to Impact',
    steps: [
      { title: 'Discovery & Data Readiness', description: 'Align on goals, assess data maturity, define success.', icon: 'Search' },
      { title: 'Modeling & Validation', description: 'Feature engineering, training, evaluation, approvals.', icon: 'TestTube2' },
      { title: 'Deploy & Operate', description: 'Serve, monitor, retrain, and iterate.', icon: 'RefreshCw' },
    ],
    image: 'https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg',
    imageHint: 'data science workflow',
    techBubbles: ['Vision', 'NLP', 'MLOps', 'LLM', 'RAG'],
  },
  industries: [
    { title: 'Manufacturing', description: 'Vision QC, predictive maintenance, planning.', image: 'https://images.pexels.com/photos/4483610/pexels-photo-4483610.jpeg', imageHint: 'factory robotics' },
    { title: 'Finance', description: 'Fraud detection, risk scoring, forecasting.', image: 'https://images.pexels.com/photos/7260887/pexels-photo-7260887.jpeg', imageHint: 'financial district' },
    { title: 'Healthcare', description: 'Triage, imaging support, care personalization.', image: 'https://images.pexels.com/photos/3938022/pexels-photo-3938022.jpeg', imageHint: 'medical technology' },
    { title: 'Retail', description: 'Demand planning, personalization, search.', image: 'https://images.pexels.com/photos/3769747/pexels-photo-3769747.jpeg', imageHint: 'online shopping' },
    { title: 'Logistics', description: 'Routing, ETA, capacity planning.', image: 'https://images.pexels.com/photos/11133381/pexels-photo-11133381.jpeg', imageHint: 'global logistics' },
  ],
  faqs: [
    { question: 'What data is needed?', answer: 'Depends on the use‑case; we help assess and prepare labeled, representative datasets with privacy in mind.' },
    { question: 'How long does it take?', answer: 'PoCs: weeks; production rollouts: months depending on scope and compliance.' },
    { question: 'Do you fine‑tune LLMs?', answer: 'Yes—when needed. We often start with RAG for faster ROI and move to fine‑tuning later.' },
    { question: 'How do you ensure fairness?', answer: 'We include governance gates, bias testing, and explainability as part of validation.' },
    { question: 'Who owns the IP?', answer: 'You do. Models and artifacts delivered are under agreed terms with full ownership.' },
    { question: 'Can you work with our stack?', answer: 'Yes—cloud of choice, ML frameworks, and CI/CD tools you already use.' },
  ],
};


export default function AiMlSolutionsPage() {
    const ServicesSection = () => (
        <section id="services" className="py-12">
            <div className="container mx-auto px-4 md:px-8 lg:px-16">
                <div className="text-center mb-12 md:mb-16">
                    <h2 className="mb-6">Our AI/ML & Computer Vision Services</h2>
                    <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                        We provide end-to-end services to design, build, and deploy secure and scalable AI solutions.
                    </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    {(aiMlProps.services as any[]).map((service, index) => {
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

    const spiderIcons = buildIconSet(['TensorFlow','PyTorch','OpenCV','Scikit-learn','NumPy','Pandas']);

    return <ServicePageClient
                {...aiMlProps}
                services={<ServicesSection />}
                belowHeroComponent={<SpiderNetSection icons={spiderIcons} />}
                techStackComponent={<TechStackSection includeSections={['ai', 'backend', 'databases', 'cloud']} />}
            />;
}
