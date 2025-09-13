
"use client";

import dynamic from 'next/dynamic';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { AnimatedContent } from '../ui/animated-content';
import { HoverBorderGradient } from '../ui/hover-border-gradient';

const CtaShape = dynamic(() => import('./cta-shape').then(m => m.CtaShape), {
  ssr: false,
  loading: () => <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[250px] md:h-[350px]" />,
});

export function CtaSection() {
  return (
    <section className="relative py-20 lg:py-32 bg-[#111] overflow-hidden">
      <div className="absolute inset-0 bg-dot-pattern opacity-5" />
      <div className="container mx-auto px-4 md:px-8 lg:px-16 text-center relative z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1200px] h-[250px] md:h-[350px]">
          <CtaShape />
        </div>
        
        <div className="relative pt-12 md:pt-24">
            <AnimatedContent>
              <h2 className="text-3xl md:text-5xl font-bold text-white max-w-4xl mx-auto mb-8 leading-tight">
                Grow Your Career with Our Collaborative Team. Join Us Now!
              </h2>
            </AnimatedContent>

            <AnimatedContent delay={0.4}>
               <HoverBorderGradient
                containerClassName="rounded-full"
                as={Link}
                href="#"
                className="dark:bg-green-400 bg-green-500 text-black flex items-center space-x-2 px-6 py-3"
              >
                <span>Let's talk</span>
              </HoverBorderGradient>
            </AnimatedContent>
        </div>
      </div>
    </section>
  );
}
