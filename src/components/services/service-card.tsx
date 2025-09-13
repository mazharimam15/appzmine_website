"use client";

'use client';

import React, { useRef, useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Briefcase, Server, Code, Shield, Cloud, Search, Bot, ArrowRight, Milestone, Webhook } from 'lucide-react';


interface ServiceCardProps {
  title: string;
  description: string;
  href: string;
  features: string[];
  icon: string;
}

const iconMap: { [key: string]: React.ElementType } = {
  Briefcase: Briefcase,
  Server: Server,
  Milestone: Milestone,
  Code: Code,
  Shield: Shield,
  Cloud: Cloud,
  Webhook: Webhook,
  Search: Search,
  Bot: Bot
};

export function ServiceCard({ title, description, href, features, icon }: ServiceCardProps) {
  const IconComponent = iconMap[icon] || Code;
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
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`,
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
    <Link href={href} passHref className="flex">
      <Card
        ref={cardRef}
        className="group relative flex flex-col h-full w-full overflow-hidden rounded-lg glass-card glass-purple text-card-foreground p-6 transition-all duration-300 ease-in-out"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={style}
      >
        <CardContent className="relative z-10 p-0 flex flex-col h-full">
          <div className="flex flex-col items-start gap-4 mb-4">
            <div className={cn("flex-shrink-0 h-12 w-12 rounded-lg glass-icon bg-primary/10 flex items-center justify-center text-primary text-2xl")}>
              <IconComponent />
            </div>
            <h3 className="font-headline text-xl font-semibold text-left">{title}</h3>
          </div>

          <p className="text-muted-foreground mb-6 flex-grow text-left text-sm">{description}</p>
          
          <div className="flex flex-col items-start gap-2 mb-6">
            {features.map((feature) => (
              <div key={feature} className="text-sm text-foreground/80 rounded-full px-3 py-1 bg-gradient-to-r from-accent/10 to-transparent dark:from-white/5 dark:to-transparent">
                 <span>{feature}</span>
              </div>
            ))}
          </div>

          <div className="mt-auto flex justify-end">
             <div className="flex items-center justify-center h-10 w-10 rounded-full glass-icon border border-border group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-accent-foreground" />
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
