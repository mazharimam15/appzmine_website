
"use client"

import * as React from "react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const industries = [
  {
    title: "Game Development",
    description: "We build immersive virtual worlds that fascinate players and offer captivating experiences that entice viewers to return for more. Our expertise in game development covers mobile, console, and PC platforms.",
    image: "https://picsum.photos/600/400?random=1",
    imageHint: "game development"
  },
  {
    title: "Healthcare",
    description: "Our healthcare solutions improve patient care and clinical workflows. We develop secure, user-friendly applications that improve communication between providers and patients, which leads to better health outcomes.",
    image: "https://picsum.photos/600/400?random=2",
    imageHint: "medical technology"
  },
  {
    title: "Finance & Banking",
    description: "We develop secure fintech products that transform banking. Our apps give consumers and financial institutions user-friendly interfaces, enhance fraud detection, and guarantee seamless transactions.",
    image: "https://picsum.photos/600/400?random=3",
    imageHint: "finance banking"
  },
  {
    title: "Logistic & Supply Chain",
    description: "We create robust logistics and supply chain solutions that enhance visibility, streamline operations, and improve efficiency from warehouse to final delivery.",
    image: "https://picsum.photos/600/400?random=4",
    imageHint: "logistics supply chain"
  },
  {
    title: "Construction & Real Estate",
    description: "Our software solutions for construction and real estate simplify project management, property sales, and client interactions, bringing efficiency to the industry.",
    image: "https://picsum.photos/600/400?random=5",
    imageHint: "construction real estate"
  },
  {
    title: "Retail & Ecommerce",
    description: "We build powerful e-commerce platforms and retail solutions that drive sales, manage inventory, and provide a seamless shopping experience for your customers.",
    image: "https://picsum.photos/600/400?random=6",
    imageHint: "retail ecommerce"
  },
];

export function IndustriesCarousel() {

  return (
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        <Carousel className="w-full" opts={{ align: "start", loop: true }}>
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl md:text-4xl">We work in various industries</h2>
                <div className="hidden md:flex items-center gap-4">
                    <CarouselPrevious className="relative translate-y-0 left-0 right-0 top-0 w-12 h-12 glass-icon hover:bg-accent/50 transition-colors" />
                    <CarouselNext className="relative translate-y-0 left-0 right-0 top-0 w-12 h-12 glass-icon hover:bg-accent/50 transition-colors" />
                </div>
            </div>
            <CarouselContent className="-ml-4">
            {industries.map((industry, index) => (
                <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                    <div className="p-1 h-full">
                        <Card className="overflow-hidden group h-full flex flex-col transition-all duration-300 border-border/50 bg-card/80">
                            <CardContent className="p-0 flex flex-col flex-grow">
                                <div className="relative h-56 w-full overflow-hidden">
                                    <Image
                                        src={industry.image}
                                        alt={industry.title}
                                        fill
                                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                                        data-ai-hint={industry.imageHint}
                                        sizes="(max-width: 768px) 50vw, 33vw"
                                    />
                                </div>
                                <div className="p-6 flex-grow flex flex-col">
                                    <h3 className="font-headline text-xl mb-2">{industry.title}</h3>
                                    <p className="text-muted-foreground text-sm flex-grow">{industry.description}</p>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </CarouselItem>
            ))}
            </CarouselContent>
             <div className="flex md:hidden items-center justify-end gap-4 mt-8">
                <CarouselPrevious className="relative translate-y-0 left-0 right-0 top-0 w-12 h-12 glass-icon hover:bg-accent/50 transition-colors" />
                <CarouselNext className="relative translate-y-0 left-0 right-0 top-0 w-12 h-12 glass-icon hover:bg-accent/50 transition-colors" />
            </div>
        </Carousel>
      </div>
    </section>
  );
}
