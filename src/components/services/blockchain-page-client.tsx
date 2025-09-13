
"use client";

import { Button } from "@/components/ui/button";
import Link from 'next/link';
import { BlockchainPlatforms } from "@/components/services/blockchain-platforms";
import { IndustriesCarousel } from "@/components/services/industries-carousel";
import { WhyChooseUs } from "@/components/services/why-choose-us";
import { OurProcess } from "@/components/services/our-process";
import { FaqSection } from "@/components/services/faq-section";
import { WallOfLove } from "@/components/services/wall-of-love";
import dynamic from 'next/dynamic';
const ServiceCarouselGsap = dynamic(() => import('./service-carousel-gsap').then(m => m.ServiceCarouselGsap), { ssr: false });
import { FieryCard } from "./fiery-card";
import Image from "next/image";
import { FileText, AppWindow, Coins, Link2, Wallet, Blocks, ShieldCheck, Gem, Layers } from 'lucide-react';
import { Card, CardContent } from "../ui/card";
import { HoverBorderGradient } from "../ui/hover-border-gradient";

const carouselServices = [
    {
        title: "Decentralized Identity Solutions",
        description: "Empower users with self-sovereign identity. We build blockchain-based systems that give individuals control over their personal data, enhancing security and privacy across digital interactions while simplifying verification processes.",
        icon: <ShieldCheck />,
    },
    {
        title: "Enterprise Blockchain Strategy",
        description: "Navigate the complexities of blockchain adoption with expert guidance. We help you identify opportunities, design pilot programs, and develop a strategic roadmap to integrate decentralized technology for maximum ROI.",
        icon: <Gem />,
    },
    {
        title: "Cross-Chain Interoperability",
        description: "Break down the silos between blockchains. Our solutions enable seamless communication and asset transfer across different networks, unlocking new possibilities for liquidity, data sharing, and multi-chain dApps.",
        icon: <Link2 />,
    },
    {
        title: "Supply Chain Provenance",
        description: "Create transparent and trustworthy supply chains. Our platforms track products from origin to consumer, providing an immutable record that verifies authenticity, prevents counterfeits, and ensures ethical sourcing.",
        icon: <Layers />,
    },
    {
        title: "DeFi Staking & Yield Farming",
        description: "Launch secure and profitable DeFi protocols. We develop custom staking and yield farming platforms that allow users to earn passive income on their digital assets, complete with robust security audits and intuitive dashboards.",
        icon: <Coins />,
    },
    {
        title: "Gaming & Metaverse Economies",
        description: "Build the next generation of play-to-earn gaming and virtual worlds. We design and implement in-game economies powered by NFTs and custom tokens, creating engaging and sustainable digital ecosystems for your users.",
        icon: <AppWindow />,
    },
];

const services = [
    {
        title: "Smart Contract Development",
        description: "Our audited smart contracts automate your business logic with maximum security and efficiency. We focus on gas optimization and flawless execution on platforms like Ethereum, ensuring your decentralized operations are both cost-effective and reliable.",
        icon: <FileText />,
        features: ["Audited & Secure Code", "Gas Fee Optimization", "Cross-Chain Compatibility"]
    },
    {
        title: "dApp Development",
        description: "We build high-performance, user-centric decentralized applications from scratch. Our full-stack development process ensures your dApp is scalable, secure, and provides a seamless experience that fosters user trust and long-term engagement.",
        icon: <AppWindow />,
        features: ["Engaging UI/UX Design", "Scalable Architectures", "Full-Stack Development"]
    },
    {
        title: "Tokenization & ICO Services",
        description: "Launch your digital asset with confidence. We provide end-to-end support for creating and launching utility tokens or security tokens, including secure smart contract development, ICO platform setup, and strategic advisory for a successful launch.",
        icon: <Coins />,
        features: ["ERC-20 & BEP-20 Tokens", "Secure Crowdsale Contracts", "Regulatory Compliance"]
    },
    {
        title: "Custom Crypto Wallet Development",
        description: "Offer your users a secure gateway to the decentralized web with a custom crypto wallet. We build intuitive and highly secure wallets for mobile and web that support multiple currencies and integrate advanced security protocols for peace of mind.",
        icon: <Wallet />,
        features: ["Multi-Currency Support", "Hardware Wallet Integration", "Enhanced Security"]
    },
    {
        title: "NFT Marketplace Development",
        description: "Create a vibrant ecosystem for digital collectibles with a bespoke NFT marketplace. We deliver platforms with custom minting, lazy minting, and royalty standards, ensuring a feature-rich environment for creators and collectors to thrive.",
        icon: <Blocks />,
        features: ["Custom Minting Engines", "Lazy Minting Support", "Royalty Standards"]
    },
    {
        title: "Blockchain Integration Services",
        description: "Enhance your existing business systems with the power of blockchain. We specialize in seamlessly integrating decentralized ledger technology with your current infrastructure to improve data integrity, security, and operational transparency.",
        icon: <Link2 />,
        features: ["Legacy System Modernization", "API-led Connectivity", "Hybrid Blockchain Solutions"]
    },
];

const achievements = [
    { value: "50+", label: "Blockchain Projects" },
    { value: "100+", label: "Smart Contracts Deployed" },
    { value: "99.9%", label: "Uptime" },
    { value: "20+", label: "Happy Clients" }
];

const faqs = [
    {
      question: "What is blockchain development?",
      answer: "Blockchain development is the process of creating applications and systems that leverage blockchain technology. It involves building decentralized, secure, and transparent networks for various purposes, such as cryptocurrency transactions, smart contracts, supply chain management, and decentralized finance (DeFi). Blockchain developers utilize programming languages like Solidity, Rust, and Python to design and implement blockchain-based solutions. They focus on creating robust, scalable, and efficient systems that adhere to the principles of decentralization, immutability, and consensus mechanisms."
    },
    {
      question: "How do you integrate blockchain in your business?",
      answer: "Blockchain can be integrated into businesses in numerous ways. For example, in supply chain management, it can track product provenance, reduce counterfeits, and improve efficiency. In financial services, it's used for cryptocurrencies, smart contracts, and tokenization. In healthcare, it can secure electronic health records, track medical supplies, and streamline clinical trials. Other applications include identity verification, intellectual property protection, voting systems, and energy trading. By leveraging blockchain technology, businesses can enhance security, transparency, and efficiency across various industries."
    },
    {
      question: "What is an NFT marketplace?",
      answer: "An NFT marketplace is an online platform where users can buy, sell, and trade non-fungible tokens (NFTs). NFTs are unique digital assets that represent ownership of something, such as digital art, music, collectibles, or even virtual real estate. Think of an NFT marketplace like an online art gallery, but instead of physical paintings, you're buying and selling digital items. These marketplaces provide a platform for creators to showcase their work and for collectors to discover and acquire unique pieces."
    },
    {
      question: "What is dApp?",
      answer: "A dApp, or decentralized application, is a type of application that runs on a blockchain network. Unlike traditional apps, which rely on a central server, dApps are distributed across a network of computers, making them resistant to censorship and downtime. Key characteristics of dApps include decentralization, open-source nature, censorship resistance, and security. Common examples of dApps include decentralized exchanges. gaming platforms, social media platforms, supply chain management tools. DApps are revolutionizing various industries by offering new possibilities for transparency, security, and user empowerment."
    },
    {
      question: "How much does it cost to develop a Blockchain app?",
      answer: "The cost of developing a blockchain app can vary significantly depending on several factors: Complexity of the app, Blockchain platform, Development team, Features and functionalities, Design and user experience. While it's difficult to provide an exact figure without knowing the specifics of your project, you can expect costs to range from tens of thousands to hundreds of thousands of dollars."
    },
    {
      question: "How to use blockchain technology?",
      answer: "Using blockchain technology involves several key steps: Identify a use case, Choose a suitable blockchain platform, Design your blockchain solution, Develop and test your application, Deploy your application, and Maintain and update. It's important to note that using blockchain technology can be complex and requires technical expertise."
    },
];

export function BlockchainPageClient() {
  return (
    <div className="font-body relative bg-background text-foreground">
        <div className="relative z-10">
            {/* Hero Section */}
            <section className="relative text-white py-20 lg:py-32 text-center overflow-hidden">
                <div className="absolute inset-0 bg-black/40 z-10" />
                <Image src="https://images.pexels.com/photos/12977995/pexels-photo-12977995.jpeg" alt="Blockchain" fill priority sizes="100vw" className="object-cover" data-ai-hint="abstract blockchain illustration" />
                <div className="container mx-auto px-4 md:px-8 lg:px-16 relative z-20">
                    <div className="max-w-5xl mx-auto">
                    <h1 className="mb-6 text-shadow-lg leading-tight">Expert Blockchain Development</h1>
                    <p className="text-xl text-white/90 max-w-4xl mx-auto mb-10 text-shadow">We build robust, scalable, and secure blockchain solutions to power your decentralized future.</p>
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
                          href="#contact"
                          className="dark:bg-black bg-white text-black dark:text-white flex items-center space-x-2 px-6 py-3"
                        >
                          <span>Get a Quote</span>
                        </HoverBorderGradient>
                    </div>
                    </div>
                </div>
            </section>
            
            <ServiceCarouselGsap services={carouselServices} fadeOutOnSelector="#services" />

             {/* Services Section */}
            <section id="services" className="py-12">
                <div className="container mx-auto px-4 md:px-8 lg:px-16">
                    <div className="text-center mb-12 md:mb-16">
                        <h2 className="mb-6">Our Blockchain Services</h2>
                        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">From smart contracts to dApps, we provide end-to-end blockchain development services to bring your vision to life.</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                        {services.map((service, index) => (
                           <div key={index} className="flex justify-center">
                             <FieryCard
                                icon={service.icon}
                                title={service.title}
                                description={service.description}
                                features={service.features}
                             />
                           </div>
                        ))}
                    </div>
                </div>
            </section>

             {/* Achievements Section */}
            <section className="py-12">
                <div className="container mx-auto px-4 md:px-8 lg:px-16">
                    <div className="text-center mb-12 md:mb-16">
                    <h2 className="mb-4">Proven Track Record</h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Our expertise and dedication have delivered exceptional results for clients worldwide</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center max-w-5xl mx-auto">
                    {achievements.map((achievement, index) => (
                        <div
                          key={index}
                          className="group relative bg-card/80 border border-border rounded-xl p-6 flex flex-col items-center justify-center gap-3 transition-all duration-300 hover:scale-105 hover:shadow-xl dark:shadow-2xl dark:shadow-black/40 backdrop-blur-lg min-h-[130px]"
                        >
                            <p className="text-4xl md:text-5xl font-bold font-headline text-primary dark:text-golden-gradient">{achievement.value}</p>
                            <p className="font-medium text-muted-foreground">{achievement.label}</p>
                        </div>
                    ))}
                    </div>
                </div>
            </section>

            <div className="space-y-12">
                <WhyChooseUs />

                <OurProcess />
                
                <BlockchainPlatforms />

                <IndustriesCarousel />

                <WallOfLove />

                <FaqSection faqs={faqs} />
            </div>

        </div>
    </div>
  );
}
