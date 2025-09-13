
'use client';

import { ServicePageClient, type ServicePageProps } from '@/components/services/service-page-client';
import TechStackSection from '@/components/shared/TechStackSection';
import { OffWhiteCardV2 } from '@/components/services/off-white-card-v2';
import React from 'react';
import { Notebook, Zap, ShieldCheck, Lock, Globe, ClipboardList, Lightbulb } from 'lucide-react';
import { SpiderNetSection } from '@/components/about/spider-net-section';
import { buildIconSet } from '@/components/shared/buildIconSet';


const iconMap: { [key: string]: React.ElementType } = {
  Notebook,
  Zap,
  ShieldCheck,
  Lock,
  Globe,
  ClipboardList,
};


const devopsProps: ServicePageProps = {
  hero: {
    title: 'Cloud Deployment & DevOps',
    subtitle: 'Automate delivery, improve reliability, and scale cost‑effectively on your cloud of choice.',
    image: 'https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg',
    imageHint: 'cloud servers'
  },
  carouselServices: [
    { title: 'IaC Foundations', description: 'Terraform modules, reusable patterns.', icon: 'Box' },
    { title: 'Containers & Orchestration', description: 'Docker/K8s with autoscaling.', icon: 'Cpu' },
    { title: 'CI/CD Pipelines', description: 'Build, test, deploy—fully automated.', icon: 'Workflow' },
    { title: 'Security & Compliance', description: 'Policies, IAM, secrets, audits.', icon: 'Shield' },
    { title: 'Observability', description: 'Metrics, logs, traces, SLOs.', icon: 'Gauge' },
    { title: 'Cost Optimization', description: 'Right‑size, autoscale, spot usage.', icon: 'LineChart' },
  ],
  services: [
    { title: 'Environment Blueprints', description: 'VPC, networking, IAM, storage.', icon: 'Notebook' },
    { title: 'Delivery Automation', description: 'Branch‑based pipelines and previews.', icon: 'Zap' },
    { title: 'Resiliency Patterns', description: 'Multi‑AZ, backups, disaster recovery.', icon: 'ShieldCheck' },
    { title: 'Policy as Code', description: 'Guardrails with automated checks.', icon: 'Lock' },
    { title: 'Runtime Efficiency', description: 'Caching, CDNs, and edge.', icon: 'Globe' },
    { title: 'Runbooks & Training', description: 'Docs and enablement for teams.', icon: 'ClipboardList' },
  ],
  achievements: [
    { value: '90%', label: 'Faster Releases' },
    { value: '99.99%', label: 'Uptime Targets' },
    { value: '40%', label: 'Lower Cloud Spend' },
    { value: '0', label: 'Rollback Downtime' },
  ],
  whyChooseUs: {
    title: 'Why Our DevOps Practice?',
    reasons: [
      { title: 'Secure by Default', description: 'Baselines that pass audits.', icon: 'Shield' },
      { title: 'Repeatable Delivery', description: 'Templates and golden paths.', icon: 'Layers' },
      { title: 'Actionable Telemetry', description: 'Dashboards that matter.', icon: 'BarChart' },
      { title: 'Cloud Agnostic', description: 'AWS/Azure with portable designs.', icon: 'Cloud' },
      { title: 'Ops Maturity', description: 'Runbooks and incident drills.', icon: 'RadioTower' },
      { title: 'Partner Mindset', description: 'We work as an extension of your team.', icon: 'Users' },
    ],
  },
  process: {
    title: 'From Code to Cloud',
    steps: [
      { title: 'Assess & Plan', description: 'Targets, SLAs, budgets, and risks.', icon: 'Search' },
      { title: 'Automate & Secure', description: 'Pipelines, IaC, policy, and tests.', icon: 'Workflow' },
      { title: 'Operate & Optimize', description: 'SLOs, incident response, and costs.', icon: 'LineChart' },
    ],
    image: 'https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg',
    imageHint: 'cloud infrastructure',
    techBubbles: ['IaC', 'CI/CD', 'Kubernetes', 'SLOs', 'Security'],
  },
  industries: [
    { title: 'SaaS', description: 'Multi‑tenant architectures and SLAs.', image: 'https://images.pexels.com/photos/3184631/pexels-photo-3184631.jpeg', imageHint: 'saas dashboard' },
    { title: 'E‑commerce', description: 'Zero‑downtime releases and spikes.', image: 'https://images.pexels.com/photos/3945658/pexels-photo-3945658.jpeg', imageHint: 'checkout' },
    { title: 'Media', description: 'CDNs and edge for global audiences.', image: 'https://images.pexels.com/photos/1305360/pexels-photo-1305360.jpeg', imageHint: 'media' },
    { title: 'Finance', description: 'Controls and audit trails.', image: 'https://images.pexels.com/photos/4386326/pexels-photo-4386326.jpeg', imageHint: 'finance' },
    { title: 'Gaming', description: 'Autoscaling for unpredictable loads.', image: 'https://images.pexels.com/photos/12977995/pexels-photo-12977995.jpeg', imageHint: 'gaming' },
  ],
  faqs: [
    { question: 'Do you support multi‑cloud?', answer: 'Yes—portable patterns and IaC abstractions help avoid lock‑in.' },
    { question: 'Is security integrated?', answer: 'Security gates exist across pipelines and IaC; secrets are managed safely.' },
    { question: 'How are rollbacks handled?', answer: 'Automated rollbacks and progressive delivery techniques.' },
    { question: 'Do you train teams?', answer: 'Yes—enablement sessions and documentation are part of delivery.' },
    { question: 'Do you manage costs?', answer: 'Budgets, alerts, and reserved/spot capacity planning are included.' },
    { question: 'SLA options?', answer: 'We offer different SLAs tailored to your needs.' },
  ],
};

export default function CloudDevopsPage() {
    const ServicesSection = () => (
        <section id="services" className="py-12">
            <div className="container mx-auto px-4 md:px-8 lg:px-16">
                <div className="text-center mb-12 md:mb-16">
                    <h2 className="mb-6">Our Cloud & DevOps Services</h2>
                    <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                        We provide a full range of cloud and DevOps services to automate your infrastructure, streamline delivery, and enhance reliability.
                    </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    {(devopsProps.services as any[]).map((service, index) => {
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
    const spiderIcons = buildIconSet(['AWS', 'Google Cloud', 'Microsoft Azure', 'Docker', 'Kubernetes', 'Terraform', 'Jenkins', 'GitHub Actions', 'Node.js', 'Python']);

  return <ServicePageClient 
            {...devopsProps} 
            belowHeroComponent={<SpiderNetSection icons={spiderIcons} />}
            services={
              <>
                <ServicesSection />
              </>
            }
            techStackComponent={<TechStackSection includeSections={['cloud', 'backend']} />} 
        />;
}
