"use client";

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { allIcons, type TechIcon } from '@/components/shared/TechIcons';
import { HoverBorderGradient } from '../ui/hover-border-gradient';
import ScrollReveal from '../ui/ScrollReveal';

const technologies = allIcons.filter(icon => ['React', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'Java', 'PostgreSQL', 'MongoDB', 'Docker', 'Kubernetes', 'AWS', 'Google Cloud', 'Azure', 'TensorFlow', 'PyTorch', 'Ethereum', 'Solidity', 'Go', 'Vue.js', 'Angular'].includes(icon.name));

const row1 = technologies.slice(0, 7);
const row2 = technologies.slice(7, 14);
const row3 = technologies.slice(14, 21);

const Scroller = ({ items, direction }: { items: TechIcon[], direction: 'left' | 'right' }) => (
  <div className="scroller" data-direction={direction}>
    <div className="scroller__inner">
      {items.map((item) => {
        const Logo = item.icon as any;
        if (!Logo || (typeof Logo !== 'function' && typeof Logo !== 'object')) {
          return null;
        }
        return (
          <Card 
            key={item.name} 
            className="group relative flex items-center justify-center p-4 h-20 min-w-[200px] md:min-w-[220px] overflow-hidden"
          >
            <CardContent className="flex items-center justify-center gap-4 p-0">
              <div className="relative h-10 w-10">
                  <div 
                    className="absolute inset-0 rounded-full blur-lg opacity-0 group-hover:opacity-50 transition-opacity duration-300"
                    style={{ backgroundColor: item.color }}
                  ></div>
                  <div 
                    className="relative h-10 w-10 rounded-lg glass-icon flex items-center justify-center text-2xl"
                    style={{ color: item.color }}
                  >
                    <Logo />
                  </div>
              </div>
              <span className="font-medium text-foreground">{item.name}</span>
            </CardContent>
          </Card>
        );
      })}
       {items.map((item) => {
        const Logo = item.icon;
        if (!Logo) {
            return null;
        }
        return (
          <Card key={`${item.name}-clone`} aria-hidden="true" className="group relative flex items-center justify-center p-4 h-20 min-w-[200px] md:min-w-[220px] overflow-hidden">
            <CardContent className="flex items-center justify-center gap-4 p-0">
              <div className="relative h-10 w-10">
                  <div 
                    className="absolute inset-0 rounded-full blur-lg opacity-0 group-hover:opacity-50 transition-opacity duration-300"
                    style={{ backgroundColor: item.color }}
                  ></div>
                  <div 
                    className="relative h-10 w-10 rounded-lg glass-icon flex items-center justify-center text-2xl"
                    style={{ color: item.color }}
                  >
                    <Logo />
                  </div>
              </div>
              <span className="font-medium text-foreground">{item.name}</span>
            </CardContent>
          </Card>
        );
       })}
    </div>
  </div>
);

export function TechnologyStack() {
  return (
    <>
      <style jsx global>{`
        .scroller {
          max-width: 100%;
          overflow: hidden;
          -webkit-mask: linear-gradient(90deg, transparent, white 20%, white 80%, transparent);
          mask: linear-gradient(90deg, transparent, white 20%, white 80%, transparent);
        }
        .scroller__inner {
          display: flex;
          gap: 1rem;
          width: max-content;
          animation: scroll 40s linear infinite;
        }
        .scroller[data-direction="right"] .scroller__inner {
          animation-direction: reverse;
        }

        @keyframes scroll {
          to {
            transform: translate(calc(-50% - 0.5rem));
          }
        }
      `}</style>
      <section className="py-12 overflow-x-clip">
        <div className="container mx-auto px-4 md:px-8 lg:px-16">
          <div className="text-center mb-12">
            <ScrollReveal>
                Technologies We Master
            </ScrollReveal>
            <p className="text-sm md:text-base text-muted-foreground mt-4 max-w-3xl mx-auto">
              We stay current with the latest development technologies and frameworks to deliver cutting-edge solutions that give your business a competitive advantage.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <Scroller items={row1} direction="left" />
            <Scroller items={row2} direction="right" />
            <Scroller items={row3} direction="left" />
          </div>

          <div className="flex justify-center mt-12">
            <HoverBorderGradient
              containerClassName="rounded-full"
              as="button"
              className="dark:bg-black bg-white text-black dark:text-white flex items-center space-x-2"
            >
              <span>Book a FREE Consultation</span>
              <ArrowRight className="h-5 w-5" />
            </HoverBorderGradient>
          </div>

        </div>
      </section>
    </>
  );
}
