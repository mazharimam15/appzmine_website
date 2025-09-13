
'use client';

import { ServicePageClient, type ServicePageProps } from '@/components/services/service-page-client';
import TechStackSection from '@/components/shared/TechStackSection';
import { OffWhiteCardV2 } from '@/components/services/off-white-card-v2';
import { GanttChart, Link2, Server, AppWindow, ShieldCheck, Cloud, TestTube2, RadioTower, Notebook, GitBranch, Blocks, DatabaseZap, Package, Shield, Users, LineChart, Lightbulb } from 'lucide-react';
import React from 'react';
import Plasma from '@/components/ui/Plasma';
import { HoverBorderGradient } from '@/components/ui/hover-border-gradient';
import Link from 'next/link';
import { SpiderNetSection } from '@/components/about/spider-net-section';
import { buildIconSet } from '@/components/shared/buildIconSet';

// Keep the props data, as it's needed for the rest of the page
const blockchainProps: ServicePageProps = {
  hero: {
    title: 'Blockchain & Smart Contracts',
    subtitle: 'dApps, NFTs, and DeFi platforms with audited smart contracts and secure, scalable architectures.',
    image: 'https://images.pexels.com/photos/6770772/pexels-photo-6770772.jpeg',
    imageHint: 'blockchain network'
  },
  carouselServices: [
    { title: 'Smart Contracts', description: 'ERC‑20/721/1155, custom logic, audits.', icon: 'Blocks' },
    { title: 'dApp Development', description: 'Web3 frontends, wallets, on‑chain UX.', icon: 'Globe' },
    { title: 'DeFi Protocols', description: 'Lending, staking, AMMs, tokenomics.', icon: 'DatabaseZap' },
    { title: 'NFT Marketplaces', description: 'Minting, auctions, royalties.', icon: 'Package' },
    { title: 'Bridges & Oracles', description: 'Data feeds, cross‑chain flows.', icon: 'Link2' },
    { title: 'Security & Monitoring', description: 'Audits, guards, incident response.', icon: 'Shield' },
  ],
  services: [
    { title: 'Protocol Design', description: 'We design robust blockchain protocols with detailed specifications, simulations, and comprehensive security audits to ensure reliability and performance.', icon: 'GanttChart' },
    { title: 'Web3 Integration', description: 'Seamlessly connect your applications to the decentralized web with our expert Web3 integration services, including wallet connections and gas optimization.', icon: 'Link2' },
    { title: 'Backends & Indexers', description: 'Build scalable backend systems and data indexers like TheGraph subgraphs to power your dApps with fast and reliable data retrieval.', icon: 'Server' },
    { title: 'NFT & Gaming', description: 'Develop cutting-edge NFT projects and blockchain-based games with custom token standards, metadata management, and marketplace solutions.', icon: 'AppWindow' },
    { title: 'Compliance', description: 'Navigate the complex regulatory landscape with our compliance-focused solutions, including KYC/AML integration and decentralized governance models.', icon: 'ShieldCheck' },
    { title: 'Ops & Infra', description: 'We provide end-to-end operational support, including node setup, decentralized storage on IPFS/Arweave, and 24/7 monitoring and alerting.', icon: 'Cloud' },
  ],
  achievements: [
    { value: '25+', label: 'Contracts Audited' },
    { value: '99.99%', label: 'Uptime' },
    { value: '$50M+', label: 'TVL Secured' },
    { value: '0', label: 'Critical Incidents' },
  ],
  whyChooseUs: {
    title: 'Why Build Web3 with Us?',
    reasons: [
      { title: 'Security‑First', description: 'Formal reviews, battle‑tested patterns.', icon: 'Shield' },
      { title: 'User‑Centric dApps', description: 'Frictionless wallet flows and UX.', icon: 'Users' },
      { title: 'Scalable Infra', description: 'RPCs, indexing, caching, and logs.', icon: 'Cloud' },
      { title: 'Clear Tokenomics', description: 'Sustainable incentive design.', icon: 'LineChart' },
      { title: 'Transparent Launches', description: 'Staged rollouts and audits.', icon: 'ClipboardList' },
      { title: 'End‑to‑End Delivery', description: 'Smart contracts, dApp, and ops.', icon: 'GitBranch' },
    ],
  },
  process: {
    title: 'From Spec to Mainnet',
    steps: [
      { title: 'Design & Threat Model', description: 'Write specs, define invariants and risks.', icon: 'Notebook' },
      { title: 'Build & Test', description: 'Implement, fuzz, static analysis, audits.', icon: 'TestTube2' },
      { title: 'Deploy & Monitor', description: 'Guarded launches, dashboards, alerts.', icon: 'RadioTower' },
    ],
    image: 'https://images.pexels.com/photos/7681491/pexels-photo-7681491.jpeg',
    imageHint: 'smart contract audit',
    techBubbles: ['EVM', 'Solidity', 'NFT', 'DeFi', 'Web3'],
  },
  industries: [
    { title: 'Art & Media', description: 'NFTs, royalties, fan engagement.', image: 'https://images.pexels.com/photos/7772604/pexels-photo-7772604.jpeg', imageHint: 'digital art' },
    { title: 'Finance', description: 'DeFi, payments, settlements.', image: 'https://images.pexels.com/photos/4386373/pexels-photo-4386373.jpeg', imageHint: 'financial services' },
    { title: 'Gaming', description: 'In‑game economies, asset ownership.', image: 'https://images.pexels.com/photos/12977995/pexels-photo-12977995.jpeg', imageHint: 'gaming' },
    { title: 'Supply Chain', description: 'Traceability and provenance.', image: 'https://images.pexels.com/photos/1117210/pexels-photo-1117210.jpeg', imageHint: 'containers' },
    { title: 'Identity', description: 'DIDs, credentials, access control.', image: 'https://images.pexels.com/photos/265667/pexels-photo-265667.jpeg', imageHint: 'identity' },
  ],
  faqs: [
    { question: 'Which chains do you support?', answer: 'Primarily EVM (Ethereum, Polygon, BSC), and others on request.' },
    { question: 'Do you audit code?', answer: 'Yes—internal reviews and external partners for critical launches.' },
    { question: 'How do fees impact UX?', answer: 'We design flows to minimize tx count and gas, and consider L2s.' },
    { question: 'Who owns contracts?', answer: 'You do; ownership and upgrade rights are set per agreement.' },
    { question: 'How do you handle upgrades?', answer: 'Proxy patterns or migration strategies with clear governance.' },
    { question: 'Can you integrate with Web2?', answer: 'Yes—APIs, SSO, and existing backends as needed.' },
  ],
};

const iconMap: { [key: string]: React.ElementType } = {
  GanttChart, Link2, Server, AppWindow, ShieldCheck, Cloud, TestTube2, RadioTower, Notebook
};

export default function BlockchainSmartContractsPage() {
  
    // This is a custom implementation for this page to use OffWhiteCardV2
    const ServicesSection = () => (
        <section id="services" className="py-12">
            <div className="container mx-auto px-4 md:px-8 lg:px-16">
                <div className="text-center mb-12 md:mb-16">
                    <h2 className="mb-6">Our Blockchain Expertise</h2>
                    <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                        We provide end-to-end services to design, build, and deploy secure and scalable decentralized applications.
                    </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    {(blockchainProps.services as any[]).map((service, index) => {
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
    
    // Simplified Hero component with direct Plasma integration
    const CustomHero = () => (
        <section className="relative h-screen flex items-center justify-center text-center text-white">
            <div className="absolute inset-0 z-[-1]">
                <Plasma
                    color="#8247E5"
                    speed={0.6}
                    direction="forward"
                    scale={1.1}
                    opacity={0.8}
                    mouseInteractive={true}
                />
            </div>
            <div className="relative z-10 container mx-auto px-4 md:px-8 lg:px-16">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-headline mb-6 text-shadow-lg">
                        {blockchainProps.hero.title}
                    </h1>
                    <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto mb-10 text-shadow">
                        {blockchainProps.hero.subtitle}
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <HoverBorderGradient
                            containerClassName="rounded-full"
                            as={Link}
                            href="#services"
                            className="dark:bg-black bg-white text-black dark:text-white flex items-center space-x-2 px-6 py-3"
                        >
                            <span>Explore Services</span>
                        </HoverBorderGradient>
                        <HoverBorderGradient
                            containerClassName="rounded-full"
                            as={Link}
                            href="/contact"
                            className="dark:bg-black bg-white text-black dark:text-white flex items-center space-x-2 px-6 py-3"
                        >
                            <span>Get a Quote</span>
                        </HoverBorderGradient>
                    </div>
                </div>
            </div>
        </section>
    );
    const spiderIcons = buildIconSet([]);

    // Pass the simplified hero to the ServicePageClient
    return (
        <ServicePageClient 
            {...blockchainProps}
            hero={
                <>
                    <CustomHero />
                </>
            }
            belowHeroComponent={<SpiderNetSection icons={spiderIcons} />}
            services={<ServicesSection />}
            techStackComponent={<TechStackSection includeSections={['blockchain', 'backend', 'cloud']} />} 
        />
    );
}
