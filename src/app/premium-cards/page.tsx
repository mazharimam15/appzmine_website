
"use client";

import { FieryCard } from "@/components/services/fiery-card";
import { OffWhiteCardV2 } from "@/components/services/off-white-card-v2";

export default function PremiumCardsPage() {
  return (
    <div className="min-h-screen py-20 bg-gray-900">
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold font-headline mb-4 text-white">Premium Card Designs</h1>
          <p className="text-sm md:text-base text-muted-foreground">
            A showcase of different high-fidelity card components with interactive effects.
          </p>
        </div>
        
        <div className="flex flex-wrap items-center justify-center gap-12">
          <OffWhiteCardV2 />
          <FieryCard />
        </div>
      </div>
    </div>
  );
}
