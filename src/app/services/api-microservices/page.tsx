
'use client';

import { ServicePageClient, type ServicePageProps } from '@/components/services/service-page-client';
import TechStackSection from '@/components/shared/TechStackSection';
import { OffWhiteCardV2 } from '@/components/services/off-white-card-v2';
import React from 'react';
import { ClipboardList, RadioTower, Workflow, ShieldCheck, Zap, Lightbulb, Layers, Lock, BarChart, Users, Shield, GanttChart, TestTube2, RefreshCw, GitBranch } from 'lucide-react';
import { SpiderNetSection } from '@/components/about/spider-net-section';
import { buildIconSet } from '@/components/shared/buildIconSet';

const iconMap: { [key: string]: React.ElementType } = {
  ClipboardList,
  RadioTower,
  Workflow,
  ShieldCheck,
  Zap,
  Lightbulb,
  Layers,
  Lock,
  BarChart,
  Users,
  Shield,
  GanttChart,
  TestTube2,
  RefreshCw,
  GitBranch
};

const apiMicroProps: ServicePageProps = {
  hero: {
    title: 'RESTful API & Microservices',
    subtitle: 'Design and operate reliable APIs and microservices with security, observability, and speed.',
    image: 'https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg',
    imageHint: 'code on screen'
  },
  carouselServices: [
    { title: 'API Design', description: 'OpenAPI, versioning, consistency.', icon: 'Webhook' },
    { title: 'Microservices', description: 'Service boundaries and contracts.', icon: 'GitBranch' },
    { title: 'Gateways & Auth', description: 'Rate limits, OAuth2, JWT.', icon: 'Lock' },
    { title: 'Observability', description: 'Tracing, logs, metrics, SLIs.', icon: 'Gauge' },
    { title: 'Resilience', description: 'Retries, circuit breakers, timeouts.', icon: 'Shield' },
    { title: 'Docs & Portals', description: 'Developer‑friendly onboarding.', icon: 'Notebook' },
  ],
  services: [
    { title: 'Contract‑First APIs', description: 'Design with OpenAPI and generate clients.', icon: 'ClipboardList' },
    { title: 'Event‑Driven Systems', description: 'Messaging, streaming, eventual consistency.', icon: 'RadioTower' },
    { title: 'CI/CD Pipelines', description: 'Automated tests, scans, deployments.', icon: 'Workflow' },
    { title: 'Security Hardening', description: 'Threat models, scopes, secrets, WAF.', icon: 'ShieldCheck' },
    { title: 'Runtime Efficiency', description: 'Caching, connection pools, tuning.', icon: 'Zap' },
    { title: 'Developer Experience', description: 'Sandboxes, examples, quickstarts.', icon: 'Lightbulb' },
  ],
  achievements: [
    { value: '500+', label: 'API Endpoints' },
    { value: '99.99%', label: 'Availability' },
    { value: 'mins', label: 'Pipeline Lead Times' },
    { value: '0', label: 'P1 Incidents (12m)' },
  ],
  whyChooseUs: {
    title: 'Why Our Platform Engineering?',
    reasons: [
      { title: 'Standards‑Driven', description: 'Consistency that scales across teams.', icon: 'Layers' },
      { title: 'Security by Default', description: 'Least privilege and zero‑trust patterns.', icon: 'Lock' },
      { title: 'Deep Observability', description: 'SLIs/SLOs and actionable alerts.', icon: 'BarChart' },
      { title: 'Developer Empowerment', description: 'Self‑service tooling for speed.', icon: 'Users' },
      { title: 'Resilient by Design', description: 'Chaos testing and incident drills.', icon: 'Shield' },
      { title: 'Clear Governance', description: 'APIs cataloged and discoverable.', icon: 'Notebook' },
    ],
  },
  process: {
    title: 'API/Microservices Lifecycle',
    steps: [
      { title: 'Design & Contract', description: 'APIs modeled and reviewed up‑front.', icon: 'GanttChart' },
      { title: 'Build & Validate', description: 'Automated tests and security checks.', icon: 'TestTube2' },
      { title: 'Operate & Evolve', description: 'Versioning, deprecations, migrations.', icon: 'RefreshCw' },
    ],
    image: 'https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg',
    imageHint: 'api lifecycle',
    techBubbles: ['OpenAPI', 'Auth', 'CI/CD', 'SLOs', 'DX'],
  },
  industries: [
    { title: 'Banking', description: 'Secure APIs and event systems.', image: 'https://images.pexels.com/photos/4386373/pexels-photo-4386373.jpeg', imageHint: 'banking' },
    { title: 'SaaS', description: 'Tenant‑aware APIs and portals.', image: 'https://images.pexels.com/photos/3184631/pexels-photo-3184631.jpeg', imageHint: 'saas' },
    { title: 'Retail', description: 'Orders, catalog, search, payments.', image: 'https://images.pexels.com/photos/3945658/pexels-photo-3945658.jpeg', imageHint: 'retail' },
    { title: 'Telecom', description: 'High‑throughput event streams.', image: 'https://images.pexels.com/photos/6078120/pexels-photo-6078120.jpeg', imageHint: 'telecom' },
    { title: 'Public Sector', description: 'Standards and security compliance.', image: 'https://images.pexels.com/photos/3184460/pexels-photo-3184460.jpeg', imageHint: 'public sector' },
  ],
  faqs: [
    { question: 'REST vs GraphQL?', answer: 'We choose per domain; hybrid architectures are common.' },
    { question: 'How do you version APIs?', answer: 'Semantic versioning, deprecation policies, and communication plans.' },
    { question: 'What about discovery?', answer: 'Catalogs and portals with examples and SDKs.' },
    { question: 'Do you support zero‑downtime deploys?', answer: 'Yes—blue/green, canary, and migrations designed accordingly.' },
    { question: 'Security posture?', answer: 'Threat modeling, secure defaults, and ongoing scans.' },
    { question: 'SLA options?', answer: 'Yes—custom SLAs for uptime and response times.' },
  ],
};

export default function ApiMicroservicesPage() {
    const ServicesSection = () => (
        <section id="services" className="py-12">
            <div className="container mx-auto px-4 md:px-8 lg:px-16">
                <div className="text-center mb-12 md:mb-16">
                    <h2 className="mb-6">Our API & Microservices Expertise</h2>
                    <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                        We provide end-to-end services to design, build, and deploy secure and scalable APIs and microservices.
                    </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    {(apiMicroProps.services as any[]).map((service, index) => {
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

    const spiderIcons = buildIconSet(['Node.js', 'Go', 'Python', 'Java', 'Docker', 'Kubernetes', 'PostgreSQL', 'Redis', 'AWS', 'Google Cloud']);
    
    return (
        <ServicePageClient 
            {...apiMicroProps} 
            belowHeroComponent={<SpiderNetSection icons={spiderIcons} />}
            services={
              <>
                <ServicesSection />
              </>
            }
            techStackComponent={<TechStackSection includeSections={['backend', 'databases', 'cloud']} />} 
        />
    );
}
