
"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { AnimatedContent } from "../ui/animated-content";
import { HoverBorderGradient } from "../ui/hover-border-gradient";

const BackgroundShapes = () => (
    <div className="absolute bottom-0 left-0 w-full h-[250px] pointer-events-none overflow-hidden">
        <svg
            width="100%"
            height="100%"
            viewBox="0 0 1440 250"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <defs>
                <radialGradient id="glowGradient" cx="50%" cy="100%" r="100%" fx="50%" fy="100%">
                    <stop offset="0%" stopColor="hsl(var(--primary) / 0.3)" />
                    <stop offset="100%" stopColor="hsl(var(--primary) / 0)" />
                </radialGradient>
            </defs>

            <g style={{ animation: 'sway 12s ease-in-out infinite alternate' }}>
                <path
                    d="M -200,250 Q 720,50 1640,250 Z"
                    fill="url(#glowGradient)"
                    opacity="0.5"
                />
            </g>
            <g style={{ animation: 'sway 10s ease-in-out infinite alternate -2s' }}>
                <path
                    d="M -200,250 Q 720,100 1640,250 Z"
                    fill="url(#glowGradient)"
                    opacity="0.7"
                />
            </g>
            <style>
                {`
                @keyframes sway {
                    0% {
                        transform: translateX(-50px) scale(1.05);
                    }
                    100% {
                        transform: translateX(50px) scale(1);
                    }
                }
                `}
            </style>
        </svg>
    </div>
);


export function AboutHeroSection() {
  return (
    <section className="relative py-24 md:py-40 text-center overflow-hidden bg-background">
      <BackgroundShapes />
      <div className="container mx-auto px-4 md:px-8 lg:px-16 relative z-10">
        <AnimatedContent>
          <h1 className="text-4xl md:text-6xl font-bold font-headline mb-6 text-shadow-lg">
            Building Future-Ready Software with Innovation and Trust
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            We deliver scalable AI, Blockchain, and Web/Mobile solutions that empower your business for tomorrow.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <HoverBorderGradient
              containerClassName="rounded-full"
              as={Link}
              href="#contact"
              className="dark:bg-black bg-white text-black dark:text-white flex items-center space-x-2 px-4 py-2 text-sm md:px-6 md:py-3 md:text-base"
            >
              <span>Get a Quote</span>
            </HoverBorderGradient>
            <HoverBorderGradient
              containerClassName="rounded-full"
              as={Link}
              href="/services"
              className="dark:bg-black bg-white text-black dark:text-white flex items-center space-x-2 px-4 py-2 text-sm md:px-6 md:py-3 md:text-base"
            >
              <span>Explore Services</span>
            </HoverBorderGradient>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
}
