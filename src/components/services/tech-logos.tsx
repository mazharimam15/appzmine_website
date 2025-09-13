
"use client";

import React from 'react';
import { cn } from '@/lib/utils';
import { Bot, Code, Cpu, Database, Server, Shield } from 'lucide-react';

const logos = [
  { name: 'AI Platform', component: Bot },
  { name: 'TensorFlow', component: Cpu },
  { name: 'PyTorch', component: Code },
  { name: 'Scikit-learn', component: Server },
  { name: 'LangChain', component: Shield },
  { name: 'Google AI', component: Database },
];

export function TechLogos() {
  return (
    <>
      <style jsx>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none; /* IE and Edge */
          scrollbar-width: none; /* Firefox */
        }
      `}</style>
      <section className="bg-background py-8">
        <div className="container mx-auto px-4 md:px-8 lg:px-16">
            {/* Mobile: Scrollable */}
            <div className="md:hidden flex items-center gap-x-10 overflow-x-auto hide-scrollbar">
              {logos.map((logo, index) => (
                  <div key={`${logo.name}-${index}`} className="flex-none flex flex-col items-center gap-2 w-28 text-center">
                    <logo.component
                      className="h-8 w-auto text-muted-foreground transition hover:text-foreground"
                    />
                    <span className="text-xs text-muted-foreground">{logo.name}</span>
                  </div>
              ))}
            </div>

            {/* Desktop: Static Grid */}
            <div className="hidden md:flex justify-center items-center gap-x-10 lg:gap-x-16">
              {logos.map((logo, index) => (
                 <div key={`${logo.name}-${index}-desktop`} className="flex-none flex flex-col items-center gap-2 w-28 text-center">
                    <logo.component
                      className="h-8 w-auto text-muted-foreground transition hover:text-foreground"
                    />
                    <span className="text-xs text-muted-foreground">{logo.name}</span>
                  </div>
              ))}
            </div>
        </div>
      </section>
    </>
  );
}
