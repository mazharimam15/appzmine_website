"use client";

'use client';

import React, { useRef, useState, useEffect } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { FileText, AppWindow, Coins, Link2, Wallet, Blocks } from 'lucide-react';
import { cn } from '@/lib/utils';

// Map string names to actual icon components
const iconMap: { [key: string]: React.ElementType } = {
  FileText: FileText,
  AppWindow: AppWindow,
  Coins: Coins,
  Link2: Link2,
  Wallet: Wallet,
  Blocks: Blocks,
};

interface ServiceCard3DProps {
  title: string;
  description: string;
  icon: string;
}

export function ServiceCard3D({ title, description, icon }: ServiceCard3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState({});
  const Icon = iconMap[icon] || FileText;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const { left, top, width, height } = cardRef.current.getBoundingClientRect();
    const x = e.clientX - left - width / 2;
    const y = e.clientY - top - height / 2;

    const rotateY = (x / width) * 15;
    const rotateX = -(y / height) * 15;

    setStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`,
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
    <div className="flex group">
      <Card
        ref={cardRef}
        style={style}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="w-full glass-card glass-blue rounded-2xl overflow-hidden transition-all duration-300 hover:border-primary/50 p-6"
      >
        <div className="flex flex-col h-full">
            <div className="flex-shrink-0 w-12 h-12 rounded-lg glass-icon bg-primary/10 flex items-center justify-center mb-4">
              <Icon className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-grow">
                <h3 className="font-headline text-xl text-card-foreground mb-2">{title}</h3>
                <p className="text-muted-foreground text-sm">{description}</p>
            </div>
        </div>
      </Card>
    </div>
  );
}
