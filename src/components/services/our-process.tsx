
"use client";

import React from 'react';
import { cn } from '@/lib/utils';
import { ProcessCard } from './process-card';
import { Search, ClipboardList, Wrench } from 'lucide-react';
import Image from 'next/image';

const defaultProcessSteps = [
    {
        title: "Discover and Define",
        description: "We start by analyzing your website's current performance, identifying technical issues.",
        icon: React.createElement(Search)
    },
    {
        title: "Planning and Design",
        description: "Based on your goal and audit results, we build custom SEO roadmaps from keyword.",
        icon: React.createElement(ClipboardList)
    },
    {
        title: "Build and Development",
        description: "Strategies, and report transparent ensuring you see real improvements in ranking traffic.",
        icon: React.createElement(Wrench)
    }
];

const defaultTechBubbles = ["Solidity", "Web3", "Smart Contracts", "DeFi", "NFT"];

const TechBubble = ({ name, className }: { name: string, className?: string }) => (
    <div className={cn("absolute bg-card/50 backdrop-blur-sm rounded-full py-2 px-4 text-foreground text-sm shadow-lg border border-border", className)}>
        {name}
    </div>
);

interface ProcessStep {
    title: string;
    description: string;
    icon: React.ReactNode;
}

interface OurProcessProps {
    title?: string;
    subtitle?: string;
    steps?: ProcessStep[];
    image?: string;
    imageHint?: string;
    techBubbles?: string[];
}

export function OurProcess({
    title = "Our Process Your Solution",
    subtitle,
    steps = defaultProcessSteps,
    image = "https://images.pexels.com/photos/12899191/pexels-photo-12899191.jpeg",
    imageHint = "software development teamwork",
    techBubbles = defaultTechBubbles,
}: OurProcessProps) {
  return (
    <section className="py-12 text-foreground overflow-hidden">
        <div className="container mx-auto px-4 md:px-8 lg:px-16">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
                
                {/* Left Content */}
                <div className="space-y-8">
                    <div className="flex items-center gap-3 bg-secondary border border-border rounded-full px-4 py-1.5 w-fit">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary dark:text-golden-gradient"><path d="m12 14 4-4"></path><path d="M3.34 19a10 10 0 1 1 17.32 0"></path></svg>
                        <p className="font-semibold text-xs tracking-wider text-muted-foreground">BUILT TO WORK FOR YOU</p>
                    </div>
                    <h2 className="text-3xl md:text-4xl" dangerouslySetInnerHTML={{ __html: title.replace(/<span/g, '<span class="text-primary dark:text-golden-gradient"') }}>
                    </h2>
                    {subtitle && <p className="text-sm md:text-base text-muted-foreground">{subtitle}</p>}
                    
                    <div className="space-y-4">
                        {steps.map((step, index) => (
                             <div key={index} className={cn("flex items-center gap-4", { 'ml-0 md:ml-8': index === 1, 'ml-0 md:ml-2': index === 2 })}>
                                <ProcessCard 
                                  title={step.title}
                                  description={step.description}
                                  icon={step.icon}
                                />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Content */}
                <div className="relative flex justify-center h-[500px] pt-24 lg:pt-24 hidden lg:flex">
                    {/* Background decoration */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="absolute w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl"></div>
                        <div className="absolute w-[300px] h-[300px] border-2 border-dashed border-primary/30 rounded-full animate-spin" style={{ animationDuration: '20s' }}></div>
                    </div>
                    
                    {/* Process Image */}
                    <div className="relative w-[300px] h-[400px] rounded-2xl -rotate-12 overflow-hidden shadow-2xl border border-border/50">
                        <Image
                            src={image}
                            alt={imageHint}
                            fill
                            className="object-cover"
                            data-ai-hint={imageHint}
                        />
                        <div className="absolute inset-0 bg-primary/10 backdrop-blur-[0.5px]"></div>
                    </div>

                    {/* Floating Tech Bubbles */}
                    {techBubbles.map((bubble, index) => {
                        const positions = [
                            "bottom-[15%] right-[10%]",
                            "bottom-[25%] right-[2%]",
                            "bottom-[35%] right-[12%]",
                            "top-[30%] right-[5%]",
                            "top-[20%] right-[18%]",
                        ];
                        return <TechBubble key={index} name={bubble} className={positions[index % positions.length]} />
                    })}
                </div>
            </div>
        </div>
    </section>
  );
}
