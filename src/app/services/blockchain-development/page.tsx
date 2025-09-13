
'use client';

import { ServicePageClient, type ServicePageProps } from '@/components/services/service-page-client';
import TechStackSection from '@/components/shared/TechStackSection';
import { OffWhiteCardV2 } from '@/components/services/off-white-card-v2';
import React from 'react';
import { FileText, AppWindow, Coins, Link2, Wallet, Blocks, Lightbulb } from 'lucide-react';
import { SpiderNetSection } from '@/components/about/spider-net-section';
import { buildIconSet } from '@/components/shared/buildIconSet';

const iconMap: { [key: string]: React.ElementType } = {
  FileText,
  AppWindow,
  Coins,
  Link2,
  Wallet,
  Blocks,
};

const blockchainServiceProps: ServicePageProps = {
  hero: {
    title: "Blockchain Development",
    subtitle: "We build robust, scalable, and secure blockchain solutions to power your decentralized future, from custom dApps and smart contracts to enterprise-grade platforms.",
    image: "https://images.pexels.com/photos/12977995/pexels-photo-12977995.jpeg",
    imageHint: "abstract blockchain illustration"
  },
  carouselServices: [
    { title: "Decentralized Identity", description: "Empower users with self-sovereign identity solutions that enhance security and privacy across digital interactions.", icon: 'ShieldCheck' },
    { title: "Enterprise Blockchain", description: "Develop private or hybrid blockchain solutions to streamline supply chains, improve traceability, and enhance data security.", icon: 'Building' },
    { title: "Cross-Chain Solutions", description: "Enable seamless communication and asset transfer between different blockchain networks to unlock new possibilities.", icon: 'GitBranch' },
    { title: "DeFi Platforms", description: "Launch secure and profitable DeFi protocols for lending, staking, and yield farming, complete with robust security audits.", icon: 'LineChart' },
    { title: "Gaming & Metaverse", description: "Build the next generation of play-to-earn games and virtual worlds with NFT-powered economies.", icon: 'Globe' },
    { title: "Tokenization Platforms", description: "Transform real-world assets into tradable digital tokens, opening up new avenues for investment and liquidity.", icon: 'Award' },
  ],
  services: [
    { title: "Smart Contract Development", description: "Audited smart contracts to automate your business logic with maximum security and efficiency.", icon: 'FileText' },
    { title: "dApp Development", description: "High-performance, user-centric decentralized applications built from scratch for scalability and security.", icon: 'AppWindow' },
    { title: "Tokenization & ICO Services", description: "End-to-end support for creating and launching utility or security tokens, including ICO platform setup.", icon: 'Coins' },
    { title: "Custom Crypto Wallet", description: "Secure and intuitive wallets for mobile and web, supporting multiple currencies and advanced security.", icon: 'Wallet' },
    { title: "NFT Marketplace Development", description: "Bespoke NFT marketplaces with custom minting, lazy minting, and royalty standards.", icon: 'Blocks' },
    { title: "Blockchain Integration", description: "Seamlessly integrate decentralized ledger technology with your existing systems to improve data integrity.", icon: 'Link2' },
  ],
  achievements: [
    { value: "50+", label: "Blockchain Projects" },
    { value: "100+", label: "Smart Contracts Deployed" },
    { value: "99.9%", label: "Uptime" },
    { value: "20+", label: "Happy Clients" }
  ],
  whyChooseUs: {
    title: "Why Choose Our Blockchain Services?",
    reasons: [
      { title: "Deep Expertise", description: "Our team of seasoned blockchain developers possesses in-depth knowledge of multiple platforms like Ethereum, Solana, and Polkadot.", icon: 'BrainCircuit' },
      { title: "Security First", description: "We prioritize security at every stage, conducting rigorous audits and implementing best practices to protect your assets and data.", icon: 'Shield' },
      { title: "Scalable Architectures", description: "We design our blockchain solutions for growth, ensuring they can handle increasing transaction volumes and user loads.", icon: 'GitBranch' },
      { title: "User-Centric dApps", description: "We focus on creating intuitive and engaging user experiences that drive adoption and make decentralized technology accessible to everyone.", icon: 'Users' },
      { title: "End-to-End Development", description: "From initial concept and strategy to deployment and maintenance, we provide a complete, end-to-end development service.", icon: 'Wrench' },
      { title: "Proven Track Record", description: "We have a history of successfully launching complex blockchain projects, from DeFi platforms to enterprise solutions.", icon: 'Award' },
    ]
  },
  process: {
    title: "Our Blockchain Development Process",
    subtitle: "We follow a structured and agile process to deliver high-quality, secure, and scalable blockchain solutions.",
    steps: [
      { title: "Discovery & Strategy", description: "We start by understanding your vision and goals to create a strategic roadmap for your blockchain project.", icon: 'Search' },
      { title: "Design & Prototyping", description: "We design the system architecture and create interactive prototypes to visualize the final product.", icon: 'Palette' },
      { title: "Development & Testing", description: "Our team develops the core components, smart contracts, and dApps, with continuous testing to ensure quality.", icon: 'Code' },
      { title: "Deployment & Support", description: "We handle the deployment to the chosen network and provide ongoing support to ensure your solution runs smoothly.", icon: 'Rocket' },
    ],
    image: "https://images.pexels.com/photos/12899191/pexels-photo-12899191.jpeg",
    imageHint: "software development teamwork",
    techBubbles: ["Solidity", "Web3", "Smart Contracts", "DeFi", "NFT"],
  },
  industries: [
    {
      title: "Finance & DeFi",
      description: "Custom DeFi solutions for lending, trading, and asset management that operate without traditional intermediaries.",
      image: "https://images.pexels.com/photos/7260887/pexels-photo-7260887.jpeg",
      imageHint: "financial district"
    },
    {
      title: "Healthcare",
      description: "Secure, interoperable health records on the blockchain, enhancing data integrity for clinical trials and pharmaceutical supply chains.",
      image: "https://images.pexels.com/photos/3938022/pexels-photo-3938022.jpeg",
      imageHint: "medical technology"
    },
    {
      title: "Supply Chain",
      description: "Create an unbreakable chain of trust from producer to consumer with end-to-end visibility and verification of authenticity.",
      image: "https://images.pexels.com/photos/11133381/pexels-photo-11133381.jpeg",
      imageHint: "global logistics"
    },
    {
      title: "Real Estate",
      description: "Digitize property titles into immutable, easily transferable records, enabling fractional ownership and automated property management.",
      image: "https://images.pexels.com/photos/27467329/pexels-photo-27467329.jpeg",
      imageHint: "modern architecture"
    },
    {
      title: "Gaming & Collectibles",
      description: "Revolutionize gaming with true digital ownership, enabling unique in-game assets as NFTs and player-driven economies.",
      image: "https://images.pexels.com/photos/12977995/pexels-photo-12977995.jpeg",
      imageHint: "gaming setup"
    }
  ],
  faqs: [
    { question: "What is blockchain technology?", answer: "Blockchain is a decentralized, distributed, and immutable digital ledger that records transactions in a secure and transparent manner. It consists of a chain of blocks, where each block contains a list of transactions, a timestamp, and a cryptographic hash of the previous block, linking them together." },
    { question: "What is a smart contract?", answer: "A smart contract is a self-executing contract with the terms of the agreement directly written into code. It automatically executes and enforces the terms of the contract when predetermined conditions are met, eliminating the need for intermediaries and reducing transaction costs." },
    { question: "What is a dApp (decentralized application)?", answer: "A dApp is an application that runs on a decentralized network, such as a blockchain. Unlike traditional applications that rely on a central server, dApps are censorship-resistant, transparent, and operate without a single point of failure, providing users with greater control over their data." },
    { question: "How can blockchain benefit my business?", answer: "Blockchain can enhance security, transparency, and efficiency in your business operations. It can be used for supply chain management, secure data storage, identity verification, and creating new business models through tokenization and decentralized finance (DeFi)." },
    { question: "What is an NFT (Non-Fungible Token)?", answer: "An NFT is a unique digital asset that represents ownership of a specific item or piece of content, such as art, music, or collectibles. Unlike cryptocurrencies, which are fungible, NFTs are one-of-a-kind and cannot be replaced with another identical token." },
    { question: "How much does it cost to develop a blockchain application?", answer: "The cost of developing a blockchain app varies depending on factors such as the complexity of the project, the choice of blockchain platform, and the features required. We provide custom quotes based on your specific needs to ensure a cost-effective solution." }
  ]
};

export default function BlockchainDevelopmentPage() {
    const ServicesSection = () => (
      <section id="services" className="py-12">
          <div className="container mx-auto px-4 md:px-8 lg:px-16">
              <div className="text-center mb-12 md:mb-16">
                  <h2 className="mb-6">Our Blockchain Services</h2>
                  <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                    We provide a complete suite of services to integrate blockchain technology into your business, from smart contracts to full dApp development.
                  </p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                  {(blockchainServiceProps.services as any[]).map((service, index) => {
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

  const spiderIcons = buildIconSet(['Ethereum', 'Solana', 'Solidity', 'Polygon', 'Chainlink', 'Binance', 'Polkadot', 'Node.js', 'Go', 'Docker']);

  return <ServicePageClient 
    {...blockchainServiceProps} 
    belowHeroComponent={<SpiderNetSection icons={spiderIcons} />}
    services={
      <>
        <ServicesSection />
      </>
    }
    techStackComponent={<TechStackSection includeSections={['blockchain','backend','cloud']} />} 
  />;
}
