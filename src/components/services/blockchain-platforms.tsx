
"use client";

import React, { useRef, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from 'next/link';
import { ArrowRight, Hexagon, Globe, Circle, Star, Atom, Hash, Coins } from 'lucide-react';
import { cn } from '@/lib/utils';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEthereum, faHornbill, faStellar, faWpforms } from '@fortawesome/free-brands-svg-icons';
import Image from 'next/image';


const platforms = [
  {
    name: "Ethereum",
    icon: <FontAwesomeIcon icon={faEthereum} className="text-gray-400" />,
    description: "The most popular blockchain platform, supporting a wide range of decentralized applications. Ethereum offers smart contract functionality, tokenization, and a vibrant developer community.",
  },
  {
    name: "Hyperledger",
    icon: <FontAwesomeIcon icon={faHornbill} className="text-blue-700" />,
    description: "A family of open-source blockchain technologies designed for enterprise use. Hyperledger offers flexibility, customization, and privacy features for various industries.",
  },
  {
    name: "Stellar",
    icon: <FontAwesomeIcon icon={faStellar} className="text-cyan-400" />,
    description: "A decentralized platform designed for payments and remittances. Stellar offers fast, reliable, and highly affordable transactions, making it a popular choice for cross-border payments and financial services.",
  },
  {
    name: "Cardano",
    icon: <Hexagon className="text-blue-400" />,
    description: "A proof-of-stake blockchain platform with a focus on sustainability, scalability, and security. Cardano aims to provide a more balanced and sustainable ecosystem for decentralized applications.",
  },
  {
    name: "Solana",
    icon: <Globe className="text-purple-500" />,
    description: "A high-performance blockchain known for its speed and low transaction costs. Solana is designed to enable scalable, user-friendly applications for developers and users alike.",
  },
  {
    name: "Polkadot",
    icon: <Circle className="text-pink-500" />,
    description: "A multi-chain platform that enables different blockchains to interoperate and share information. Polkadot's unique architecture allows for parallel processing, improving scalability and enabling new use cases.",
  },
  {
    name: "TRON",
    icon: <Star className="text-red-500" />,
    description: "A decentralized platform focused on content sharing and entertainment. TRON aims to create a decentralized internet where users can freely publish, store, and own data.",
  },
  {
    name: "Hedera",
    icon: <FontAwesomeIcon icon={faWpforms} className="text-gray-500" />,
    description: "A fast, fair, and secure public ledger for decentralized applications. Hedera uses a unique hashgraph consensus mechanism to achieve high throughput and low latency.",
  },
  {
    name: "Cosmos",
    icon: <Atom className="text-blue-300" />,
    description: "An ecosystem of interconnected blockchains, designed to enable sovereignty and interoperability. Cosmos allows developers to build their own custom blockchains and connect them to a wider network.",
  },
  {
    name: "Tezos",
    icon: <Hash className="text-teal-400" />,
    description: "A self-amending blockchain platform that can evolve and upgrade itself over time. Tezos offers a secure and future-proof foundation for smart contracts and decentralized applications.",
  },
  {
    name: "Binance Smart Chain",
    icon: <Coins className="text-yellow-500" />,
    description: "A high-performance blockchain with a focus on trading and decentralized finance. BSC offers fast transactions, low fees, and compatibility with Ethereum's tools.",
  },
  {
    name: "EOS",
    icon: <Hexagon className="text-gray-600" />,
    description: "A blockchain platform designed for high-performance decentralized applications. EOS offers fast transaction speeds, low fees, and a flexible development environment.",
  },
];

const PlatformCard = ({ platform }: { platform: typeof platforms[0] }) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const [style, setStyle] = useState({});

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;

        const { left, top, width, height } = cardRef.current.getBoundingClientRect();
        const x = e.clientX - left - width / 2;
        const y = e.clientY - top - height / 2;

        const rotateY = (x / width) * 10;
        const rotateX = -(y / height) * 10;

        setStyle({
            transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`,
            transition: 'transform 0.1s ease-out'
        });
    };

    const handleMouseLeave = () => {
        setStyle({
            transform: 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)',
            transition: 'transform 0.6s ease-in-out'
        });
    };
  
  return (
      <Card
        ref={cardRef}
        style={style}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="glass-card glass-blue rounded-xl p-6 transition-all duration-300 h-full flex flex-col"
      >
        <CardHeader className="p-0 mb-4 flex-row items-center gap-4">
            <div className={cn("text-primary text-2xl w-6 h-6 flex items-center justify-center")}>{platform.icon}</div>
            <CardTitle className="text-lg md:text-xl">{platform.name}</CardTitle>
        </CardHeader>
        <CardContent className="p-0 flex-grow flex flex-col">
            <p className="text-muted-foreground flex-grow">{platform.description}</p>
            <Link href="#" className={cn("flex items-center gap-2 font-semibold mt-4 hover:underline text-golden-gradient")}>
                Read more <ArrowRight className="w-4 h-4" />
            </Link>
        </CardContent>
      </Card>
  )
}

export function BlockchainPlatforms() {
  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        <div className="text-center mb-12">
          <h2>Blockchain platforms we work with</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 w-full">
          {platforms.map((platform) => (
            <PlatformCard platform={platform} key={platform.name} />
          ))}
        </div>
      </div>
    </section>
  );
}
