
"use client"

import * as React from "react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel"
import { Button } from "@/components/ui/button"
import Image from 'next/image';
import { cn } from "@/lib/utils";

const defaultIndustries = [
    {
      title: "Oil & Gas Blockchain Solutions",
      description: "In the energy sector, our blockchain solutions enhance transparency and efficiency. We develop systems for immutable asset tracking from exploration to distribution, automate royalty payments with secure smart contracts, and manage joint ventures to reduce fraud and operational disputes. Our expertise in blockchain development for oil and gas ensures secure and streamlined operations, providing a competitive edge in a complex industry. We focus on creating robust platforms that integrate with existing ERP systems, providing real-time data and analytics for better decision-making.",
      image: "https://images.pexels.com/photos/794089/pexels-photo-794089.jpeg",
      imageHint: "oil rigs diesel"
    },
    {
      title: "Healthcare & HIPAA-Compliant Software",
      description: "We empower patients and providers with secure, interoperable health records on the blockchain. Our HIPAA-compliant software ensures data integrity for clinical trials, prevents counterfeit pharmaceuticals, and streamlines insurance claims. By giving patients control over their data, we enhance privacy and security, fostering trust and improving healthcare outcomes. Our solutions are designed to meet the rigorous standards of the medical industry, supporting everything from telehealth platforms to secure data exchange networks.",
      image: "https://images.pexels.com/photos/3938022/pexels-photo-3938022.jpeg",
      imageHint: "medical technology"
    },
    {
      title: "Supply Chain & Logistics Management",
      description: "Achieve end-to-end transparency with our supply chain solutions. Our platforms provide a verifiable, immutable record from origin to consumer, verifying authenticity, preventing counterfeits, and ensuring ethical sourcing. By creating a fully auditable supply chain, we help build customer trust and enhance brand reputation. Our logistics management tools optimize routes, reduce costs, and improve delivery times, ensuring a seamless flow of goods from manufacturer to final destination.",
      image: "https://images.pexels.com/photos/11133381/pexels-photo-11133381.jpeg",
      imageHint: "global logistics"
    },
   {
    title: "Fintech & DeFi Platform Development",
    description: "Launch your custom DeFi platform with our expert development services. We build secure, decentralized solutions for lending, trading, and asset management that offer faster, more accessible, and transparent financial services. Our expertise ensures your platform is scalable, compliant, and ready for the future of finance. We focus on user-centric design to drive adoption and provide a seamless experience for your customers, integrating advanced security protocols to protect user assets.",
    image: "https://images.pexels.com/photos/7260887/pexels-photo-7260887.jpeg",
    imageHint: "financial district"
  },
   {
    title: "Real Estate Tokenization & PropTech",
    description: "Modernize the property market with our PropTech and real estate tokenization services. We digitize property titles into immutable records, enable fractional ownership to open new investment avenues, and automate property management with secure smart contracts. Our solutions reduce transaction costs, increase liquidity, and make real estate investment more accessible to a global audience. We provide the tools to innovate and lead in the evolving property market.",
    image: "https://images.pexels.com/photos/27467329/pexels-photo-27467329.jpeg",
    imageHint: "modern architecture"
  },
   {
    title: "Gaming, Metaverse & NFT Marketplace",
    description: "Build the next generation of interactive entertainment. We develop play-to-earn (P2E) games, design sustainable in-game economies with NFTs, and launch custom NFT marketplaces for digital collectibles. Our expertise in creating engaging and profitable virtual worlds ensures a vibrant ecosystem for your users. We focus on creating immersive experiences that drive user retention and community growth in the rapidly expanding metaverse, from initial concept to full-scale deployment and live ops.",
    image: "https://images.pexels.com/photos/12977995/pexels-photo-12977995.jpeg",
    imageHint: "gaming setup"
  }
];

interface Industry {
  title: string;
  description: string;
  image: string;
  imageHint: string;
}

interface IndustriesCarouselProps {
  industries?: Industry[];
}


export function IndustriesCarousel({ industries = defaultIndustries }: IndustriesCarouselProps) {
  const [api, setApi] = React.useState<CarouselApi>()
  const [current, setCurrent] = React.useState(0)
  const [scrollSnaps, setScrollSnaps] = React.useState<number[]>([])

  const scrollTo = React.useCallback(
    (index: number) => api && api.scrollTo(index),
    [api]
  )

  React.useEffect(() => {
    if (!api) {
      return
    }

    setScrollSnaps(api.scrollSnapList())
    setCurrent(api.selectedScrollSnap())

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap())
    })
  }, [api])

  if (!industries || industries.length === 0) {
    return null;
  }

  return (
    <section className="py-12">
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        <Carousel setApi={setApi} className="w-full">
            <div className="flex flex-col md:flex-row justify-between md:items-center mb-8 gap-4">
                <div>
                    <h2 className="text-3xl md:text-4xl font-bold font-headline">Industries we serve</h2>
                </div>
                <div className="flex gap-4 items-center">
                    <CarouselPrevious className="static translate-y-0 w-12 h-12" />
                    <CarouselNext className="static translate-y-0 w-12 h-12" />
                </div>
            </div>

          <CarouselContent>
            {industries.map((industry, index) => (
              <CarouselItem key={index}>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
                   <div className="relative h-96 rounded-lg overflow-hidden order-1 lg:order-2 group">
                        <Image 
                            src={industry.image} 
                            alt={industry.title} 
                            fill
                            className="object-cover rounded-lg transition-transform duration-300 group-hover:scale-105"
                            data-ai-hint={industry.imageHint}
                        />
                    </div>
                    <div className="bg-card p-8 rounded-lg shadow-xl order-2 lg:order-1 flex flex-col">
                        <div className="flex-grow flex flex-col">
                            <h3 className="text-xl md:text-2xl font-bold font-headline mb-4">{industry.title}</h3>
                            <p className="text-muted-foreground mb-6 flex-grow">{industry.description}</p>
                        </div>
                        <div className="mt-auto">
                           <Button variant="secondary" size="lg">Let's talk</Button>
                        </div>
                    </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="embla__dots">
            {scrollSnaps.map((_, index) => (
              <button
                key={index}
                onClick={() => scrollTo(index)}
                className={cn("embla__dot", { "embla__dot--selected": index === current })}
              />
            ))}
          </div>
        </Carousel>
      </div>
    </section>
  )
}
