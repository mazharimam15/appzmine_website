
"use client";

import Link from "next/link";
import React from 'react';
import dynamic from 'next/dynamic';
import { useTheme } from "../theme-provider";
import { HoverBorderGradient } from "../ui/hover-border-gradient";
import { CheckCircle } from "lucide-react";
import { GradualSpacing } from "../ui/gradual-spacing";

const Iridescence = dynamic(() => import('../ui/Iridescence'), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-[hsl(var(--hero-background))] -z-10" />
});

const trustIndicators = [
    { text: "200+ Projects Delivered" },
    { text: "98% Client Satisfaction" },
    { text: "24/7 Technical Support" },
    { text: "10+ Years Industry Experience" },
];

export function HeroSection() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div className="relative w-full bg-transparent flex flex-col items-center justify-center h-screen">
      <Iridescence
        color={isDark ? [0.1, 0.2, 0.9] : [0.9, 0.9, 1.0]}
        speed={0.8}
        amplitude={0.2}
        mouseReact={false}
        intensity={isDark ? 0.7 : 1.2}
      />
      <div className="absolute inset-0 z-0 bg-black/35 pointer-events-none" />
      <div className="relative z-10 flex flex-col items-center justify-center text-center text-white px-4 pt-20">
          <GradualSpacing
            className="font-headline text-3xl md:text-5xl lg:text-6xl mb-4 text-shadow-lg leading-tight max-w-4xl"
            text="Empowering Businesses with Web, Mobile, AI & Blockchain"
          />
          <p className="text-sm md:text-base text-white/80 max-w-3xl mx-auto mb-6 text-shadow">
            We build scalable web applications, intelligent AI systems, and cutting-edge blockchain solutions that drive real business growth. From MERN stack development to advanced machine learning models, we turn your vision into powerful digital reality.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
             <HoverBorderGradient
              containerClassName="rounded-full"
              as={Link}
              href="#"
              className="dark:bg-black bg-white text-black dark:text-white flex items-center space-x-2 px-4 py-2 text-sm md:px-6 md:py-3 md:text-base"
            >
              <span>Start Your Project Today</span>
            </HoverBorderGradient>
             <HoverBorderGradient
              containerClassName="rounded-full"
              as={Link}
              href="#"
              className="dark:bg-black bg-white text-black dark:text-white flex items-center space-x-2 px-4 py-2 text-sm md:px-6 md:py-3 md:text-base"
            >
              <span>View Our Portfolio</span>
            </HoverBorderGradient>
          </div>
          <div className="mt-8 hidden md:flex flex-wrap justify-center items-center gap-x-6 gap-y-2">
            {trustIndicators.map((indicator, index) => {
              return (
                <div key={index} className="flex items-center gap-2 text-sm text-white/80">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  <span>{indicator.text}</span>
                </div>
              )
            })}
          </div>
      </div>
    </div>
  );
}
