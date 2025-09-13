"use client";

import React, { useRef, useState } from 'react';
import { Button } from "@/components/ui/button";
import { cn } from '@/lib/utils';
import { PremiumCard } from '@/components/shared/premium-card';
import { FileText, AppWindow, Coins, Link2, Wallet, Blocks } from 'lucide-react';

const iconMap: { [key: string]: React.ElementType } = {
  FileText: FileText,
  AppWindow: AppWindow,
  Coins: Coins,
  Link2: Link2,
  Wallet: Wallet,
  Blocks: Blocks,
};

interface BlockchainServiceCardProps {
  title: string;
  description: string;
  icon: string;
}

export function BlockchainServiceCard({ title, description, icon }: BlockchainServiceCardProps) {
    const IconComponent = iconMap[icon] || FileText;

    const features = description.split('. ').filter(s => s).map(sentence => ({
        icon: () => <div className="w-4 h-0.5 bg-primary/50"></div>,
        text: sentence,
    }));

    // We can't actually use the features prop as it's not structured for this card.
    // Instead we will put the description in the subtitle.
    // And create some dummy features for the visual effect.
    const dummyFeatures = [
        { icon: () => <div className="w-4 h-0.5 bg-primary/50" />, text: "Secure & reliable" },
        { icon: () => <div className="w-4 h-0.5 bg-primary/50" />, text: "Bug-free performance" },
    ];


  return (
    <PremiumCard
        icon={<IconComponent className="w-5 h-5 text-gray-300" />}
        title={title}
        subtitle={description}
        ctaTitle="Learn More"
        ctaButtonText="Explore Service"
        features={[]}
        variant="blue"
        className="w-full max-w-full"
    />
  );
}
