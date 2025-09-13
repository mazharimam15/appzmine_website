
'use client';
import { ServicePageClient, type ServicePageProps } from '@/components/services/service-page-client';
import TechStackSection from '@/components/shared/TechStackSection';
import { SpiderNetSection } from '@/components/about/spider-net-section';
import { buildIconSet } from '@/components/shared/buildIconSet';

const dbProps: ServicePageProps = {
  hero: {
    title: 'Scalable Database Architecture',
    subtitle: 'Design, optimize, and operate reliable data platforms for high performance and growth.',
    image: 'https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg',
    imageHint: 'server racks'
  },
  carouselServices: [
    { title: 'Relational (SQL)', description: 'PostgreSQL/MySQL with ACID guarantees.', icon: 'Database' },
    { title: 'NoSQL Systems', description: 'MongoDB, key‑value, wide‑column stores.', icon: 'DatabaseZap' },
    { title: 'Performance Tuning', description: 'Indexes, caching, query plans.', icon: 'Gauge' },
    { title: 'High Availability', description: 'Replication, failover, backups.', icon: 'Shield' },
    { title: 'Migrations', description: 'Cutover planning, data integrity.', icon: 'RefreshCw' },
    { title: 'Observability', description: 'Dashboards, slow query analysis.', icon: 'BarChart' },
  ],
  services: [
    { title: 'Schema & Modeling', description: 'Normalize where needed, design for scale.', icon: 'Notebook', features: ["Relational & NoSQL", "Data Warehousing", "Normalization"] },
    { title: 'Sharding & Partitioning', description: 'Horizontal strategies for growth.', icon: 'GitBranch', features: ["Horizontal/Vertical", "Geo-distribution", "Load Balancing"] },
    { title: 'Security & Compliance', description: 'Encryption, roles, audits, retention.', icon: 'Lock', features: ["Encryption at Rest", "Role-Based Access", "Audit Logging"] },
    { title: 'ETL/ELT Pipelines', description: 'Batch/stream ingestion to warehouses.', icon: 'Workflow', features: ["Batch & Stream", "Data Transformation", "Data Quality"] },
    { title: 'Disaster Recovery', description: 'Backups, PITR, tested restore plans.', icon: 'ShieldCheck', features: ["Automated Backups", "Point-in-Time Recovery", "Failover Drills"] },
    { title: 'Cloud Platforms', description: 'RDS, Atlas, managed services.', icon: 'Cloud', features: ["AWS RDS/DynamoDB", "Azure SQL/CosmosDB", "Google Cloud SQL"] },
  ],
  achievements: [
    { value: '10x', label: 'Query Speedups' },
    { value: '99.99%', label: 'Availability Targets' },
    { value: 'TBs+', label: 'Data Managed' },
    { value: '0', label: 'Data Loss Incidents' },
  ],
  whyChooseUs: {
    title: 'Why Our Data Architecture?',
    reasons: [
      { title: 'Experience at Scale', description: 'Designs proven under heavy load.', icon: 'Cpu' },
      { title: 'Safety First', description: 'Backups, access control, audits.', icon: 'Shield' },
      { title: 'Performance Obsessed', description: 'Indexing, partitioning, caching.', icon: 'Gauge' },
      { title: 'Clear Documentation', description: 'Runbooks and knowledge transfer.', icon: 'ClipboardList' },
      { title: 'Cost Control', description: 'Right‑sizing and storage optimization.', icon: 'LineChart' },
      { title: 'Cloud‑Native', description: 'Managed services and automation.', icon: 'Cloud' },
    ],
  },
  process: {
    title: 'Data Platform Lifecycle',
    steps: [
      { title: 'Assess & Plan', description: 'Workload analysis, SLAs, and targets.', icon: 'Search' },
      { title: 'Implement & Tune', description: 'Build schemas and optimize queries.', icon: 'Code' },
      { title: 'Operate & Improve', description: 'Backups, monitoring, iteration.', icon: 'RefreshCw' },
    ],
    image: 'https://images.pexels.com/photos/325153/pexels-photo-325153.jpeg',
    imageHint: 'database planning',
    techBubbles: ['SQL', 'NoSQL', 'HA', 'ETL', 'DR'],
  },
  industries: [
    { title: 'SaaS', description: 'We design robust, multi‑tenant database architectures that ensure data isolation and security for your SaaS platform. Our solutions are built for scalability, accommodating a growing user base while maintaining high performance and reliability. We implement efficient data models that support complex features and analytics.', image: 'https://images.pexels.com/photos/3184631/pexels-photo-3184631.jpeg', imageHint: 'saas dashboard' },
    { title: 'E‑commerce', description: 'For e-commerce, we create high-availability database systems that handle fluctuating traffic and transaction volumes without downtime. Our expertise includes designing optimized schemas for product catalogs, customer data, and order management, ensuring fast query responses and a seamless shopping experience for your customers, even during peak sales events.', image: 'https://images.pexels.com/photos/3945658/pexels-photo-3945658.jpeg', imageHint: 'checkout' },
    { title: 'Finance', description: 'We build secure and compliant database solutions for the fintech industry, focusing on data integrity and transactional consistency (ACID). Our architectures support ledgers, reporting systems, and real-time analytics, with robust security controls and audit trails to meet strict regulatory requirements. We ensure your financial data is both safe and readily accessible for critical operations.', image: 'https://images.pexels.com/photos/4386326/pexels-photo-4386326.jpeg', imageHint: 'finance data' },
    { title: 'Healthcare', description: 'In healthcare, we specialize in creating HIPAA-compliant database architectures that protect sensitive patient information. Our solutions ensure data integrity and high availability for electronic health records (EHR), medical imaging archives (PACS), and telehealth platforms. We focus on building resilient systems that support critical healthcare workflows and data exchange.', image: 'https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg', imageHint: 'health data' },
    { title: 'Gaming', description: 'We develop highly scalable database systems for the gaming industry, designed to manage massive amounts of player data, game state, and real-time telemetry. Our architectures support low-latency read/write operations, ensuring a smooth and responsive gaming experience for millions of concurrent users. We also handle leaderboards, achievements, and player inventories with high efficiency.', image: 'https://images.pexels.com/photos/12977995/pexels-photo-12977995.jpeg', imageHint: 'gaming graphs' },
  ],
  faqs: [
    { question: 'SQL vs NoSQL—how to pick?', answer: 'Choose based on consistency needs and access patterns; we design hybrid stacks when useful.' },
    { question: 'Do you handle migrations?', answer: 'Yes—plans with rehearsal, cutover windows, and contingency.' },
    { question: 'What about observability?', answer: 'We include slow query dashboards, alerts, and error budgets.' },
    { question: 'Cloud vs self‑hosted?', answer: 'We recommend managed where possible; we also support self‑managed clusters.' },
    { question: 'Backups and DR?', answer: 'We implement policies with regular restore drills.' },
    { question: 'Who owns the data?', answer: 'You do; access is least‑privileged by design.' },
  ],
  techStackComponent: (
    <>
      <TechStackSection includeSections={['databases', 'backend', 'cloud']} />
    </>
  )
};

export default function DatabaseArchitecturePage() {
  const spiderIcons = buildIconSet(['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Oracle', 'Firebase', 'AWS', 'Google Cloud', 'Azure', 'Docker']);

  return <ServicePageClient 
    {...dbProps}
    belowHeroComponent={<SpiderNetSection icons={spiderIcons} />}
  />;
}
