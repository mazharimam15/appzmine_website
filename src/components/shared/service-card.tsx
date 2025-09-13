
"use client";

import React, { useRef, useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Briefcase, Server, Code, Shield, Cloud, Search, Bot, ArrowRight, Blocks, Globe, Puzzle, Link2, Package, Wrench, BrainCircuit, Lightbulb, Building, TestTube2, Webhook, FileText, AppWindow, Coins, Wallet, Milestone, Database, Smartphone } from 'lucide-react';
import { Button } from '../ui/button';

interface ServiceCardProps {
  title: string;
  description: string;
  href: string;
  features: string[];
  icon: string;
}

const iconMap: { [key: string]: React.ElementType } = {
  Briefcase,
  Server,
  Code,
  Shield,
  Cloud,
  Search,
  Bot,
  Blocks,
  Globe,
  TestTube2,
  Puzzle,
  Link2,
  Package,
  Wrench,
  BrainCircuit,
  Lightbulb,
  Building,
  Webhook,
  FileText,
  AppWindow,
  Coins,
  Wallet,
  Milestone,
  Database,
  Smartphone,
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
    <Card
        ref={cardRef}
        style={style}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="group relative flex flex-col h-full w-full overflow-hidden rounded-lg text-card-foreground p-4 transition-all duration-300 ease-in-out bg-card/80"
    >
        <CardContent className="relative z-10 p-0 flex flex-col h-full">
        <div className="flex flex-col items-start gap-3 mb-3">
            <div className={cn("relative flex-shrink-0 h-12 w-12")}>
                 <div className="absolute inset-0 bg-primary rounded-full blur-xl opacity-50 transition-opacity duration-300"></div>
                 <div className={cn("relative glass-icon h-12 w-12 rounded-full flex items-center justify-center text-primary text-2xl transition-colors duration-300 group-hover:text-primary-foreground group-hover:bg-primary")}>
                    <IconComponent />
                </div>
            </div>
            <h3 className="font-headline text-xl font-semibold text-left">{title}</h3>
        </div>

        <p className="text-muted-foreground mb-4 flex-grow text-left text-sm">{description}</p>
        
        <div className="flex flex-col items-start gap-2 mb-4">
            {features.slice(0, 6).map((feature) => (
            <div key={feature} className="text-sm text-foreground/80 rounded-full px-2.5 py-0.5 bg-gradient-to-r from-accent/10 to-transparent dark:from-white/5 dark:to-transparent">
                <span>{feature}</span>
            </div>
            ))}
        </div>

        <div className="mt-auto flex justify-start">
            <Button asChild variant="link" className="p-0 h-auto text-primary">
                <Link href={href}>
                    Read more <ArrowRight className="h-4 w-4 ml-2 transition-transform group-hover:translate-x-1" />
                </Link>
            </Button>
        </div>
        </CardContent>
    </Card>
  );
}
