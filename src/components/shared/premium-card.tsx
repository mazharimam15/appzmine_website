"use client";

import React, { useRef, useState } from 'react';
import { Button } from "@/components/ui/button";
import { Mail, Users, HardDrive, Check, Shield, Globe } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Feature {
  icon: React.ElementType;
  text: string;
}

interface PremiumCardProps {
  icon?: React.ReactNode;
  title: string;
  subtitle: string;
  ctaTitle: string;
  ctaButtonText: string;
  features: Feature[];
  variant?: 'dark' | 'blue' | 'purple' | 'teal';
  className?: string;
  onCtaClick?: () => void;
}

const variantStyles = {
  dark: {
    bg: 'bg-gradient-to-br from-gray-900/95 to-black/98',
    border: 'border-gray-800/30',
    angleColor: 'text-gray-500/15'
  },
  blue: {
    bg: 'bg-gradient-to-br from-slate-800/95 to-blue-950/98',
    border: 'border-blue-800/30',
    angleColor: 'text-blue-400/15'
  },
  purple: {
    bg: 'bg-gradient-to-br from-slate-800/95 to-purple-950/98',
    border: 'border-purple-800/30',
    angleColor: 'text-purple-400/15'
  },
  teal: {
    bg: 'bg-gradient-to-br from-slate-800/95 to-teal-950/98',
    border: 'border-teal-800/30',
    angleColor: 'text-teal-400/15'
  }
};

const OffWhiteIcon = () => (
    <svg className="w-5 h-5 text-gray-300" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path fillRule="evenodd" clipRule="evenodd" d="M25.0002 11.135C22.6952 11.135 20.6152 11.835 18.7602 13.235C15.8952 15.335 14.3752 18.425 14.2002 22.515C14.0252 26.605 15.2152 30.135 17.7702 33.105C20.3252 36.075 24.1602 38.015 28.2702 38.925C32.3802 39.835 36.1952 39.465 39.7152 37.815L39.7152 32.395C37.0602 33.795 34.0452 34.335 30.6702 33.915C27.2952 33.495 24.5052 32.225 22.3002 30.105C20.0952 27.985 18.9102 25.175 18.7452 21.675C18.5802 18.175 19.4602 15.225 21.3852 12.825C22.2102 11.835 23.4952 11.135 25.0002 11.135V11.135Z" fill="currentColor"/>
        <path fillRule="evenodd" clipRule="evenodd" d="M28.6155 12.185C30.9205 12.185 33.0005 12.885 34.8555 14.285C37.7205 16.385 39.2405 19.475 39.4155 23.565C39.5905 27.655 38.4005 31.185 35.8455 34.155C33.2905 37.125 29.4555 39.065 25.3455 39.975C21.2355 40.885 17.4205 40.515 13.9005 38.865V33.445C16.5555 34.845 19.5705 35.385 22.9455 34.965C26.3205 34.545 29.1105 33.275 31.3155 31.155C33.5205 29.035 34.7055 26.225 34.8705 22.725C35.0355 19.225 34.1555 16.275 32.2305 13.875C31.4055 12.885 30.1205 12.185 28.6155 12.185V12.185Z" fill="currentColor"/>
    </svg>
);


export function PremiumCard({
  icon,
  title,
  subtitle,
  ctaTitle,
  ctaButtonText,
  features,
  variant = 'dark',
  className,
  onCtaClick
}: PremiumCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState({});

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const { left, top, width, height } = cardRef.current.getBoundingClientRect();
    const x = e.clientX - left - width / 2;
    const y = e.clientY - top - height / 2;

    const rotateY = (x / width) * 8;
    const rotateX = -(y / height) * 8;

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

  const styles = variantStyles[variant];

  return (
    <div
      ref={cardRef}
      style={style}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "relative w-full max-w-sm p-7 rounded-2xl backdrop-blur-md border overflow-hidden h-full flex flex-col",
        styles.bg,
        styles.border,
        "shadow-xl shadow-black/60 transition-all duration-300",
        className
      )}
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" className={cn("absolute top-0 left-0", styles.angleColor)}>
            <defs>
                <clipPath id="card-clip">
                    <rect x="0" y="0" width="100%" height="100%" rx="16"></rect>
                </clipPath>
            </defs>
            <g opacity="0.1" clipPath="url(#card-clip)">
                <path d="M 280 -20 C 280 -20, 200 40, 220 160" fill="none" stroke="currentColor" strokeWidth="25"/>
                <path d="M 320 20 C 320 20, 240 80, 260 200" fill="none" stroke="currentColor" strokeWidth="25"/>
                <path d="M 360 60 C 360 60, 280 120, 300 240" fill="none" stroke="currentColor" strokeWidth="25"/>
            </g>
        </svg>
      </div>

      <div className="relative z-10 flex flex-col flex-grow">
        <div className="mb-5">
          <div className="w-10 h-10 rounded-full bg-white/8 backdrop-blur-sm flex items-center justify-center border border-white/10">
            {icon || <OffWhiteIcon />}
          </div>
        </div>

        <div className="mb-4 flex-grow">
          <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
          <p className="text-gray-300 text-sm leading-relaxed">{subtitle}</p>
        </div>

        <div className="mt-auto">
          <h2 className="text-2xl font-bold text-white mb-4">{ctaTitle}</h2>
          <Button
            onClick={onCtaClick}
            className="w-full bg-gray-900/60 hover:bg-gray-800/70 border border-gray-700/40 text-gray-200 rounded-lg py-3 px-6 backdrop-blur-sm transition-all duration-300 hover:border-gray-600/50 text-sm"
          >
            <Mail className="w-4 h-4 mr-2" />
            {ctaButtonText}
          </Button>
        </div>
      </div>
    </div>
  );
}

export function PremiumCardShowcase() {
  const sampleFeatures: Feature[] = [
    { icon: Users, text: "Unlimited seats available" },
    { icon: HardDrive, text: "1TB+ of cloud storage" },
  ];

  return (
      <PremiumCard
        title="Base"
        subtitle="For individuals and small teams starting out."
        ctaTitle="$19 / mo"
        ctaButtonText="Get Started"
        features={sampleFeatures}
        variant="blue"
      />
  );
}
