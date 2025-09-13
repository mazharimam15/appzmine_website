"use client";

import React from "react";
import { Marquee } from "@/components/magicui/marquee";
import { OffWhiteCardV2 } from "@/components/services/off-white-card-v2";
import { cn } from "@/lib/utils";

export type VerticalCarouselItem = {
  title: string;
  description: string;
  icon: React.ReactNode;
};

interface VerticalServicesCarouselProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  subtitle?: string;
  items: VerticalCarouselItem[];
  /**
   * Animation duration for one full loop (CSS var --duration)
   */
  duration?: string;
}

export function VerticalServicesCarousel({
  className,
  title = "",
  subtitle = "",
  items,
  duration = "22s",
  ...props
}: VerticalServicesCarouselProps) {
  if (!items || items.length === 0) return null;

  return (
    <section className={cn("py-10", className)} {...props}>
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        {(title || subtitle) && (
          <div className="text-center mb-8">
            {title && <h2 className="mb-2">{title}</h2>}
            {subtitle && <p className="text-muted-foreground max-w-3xl mx-auto">{subtitle}</p>}
          </div>
        )}
        <div className="relative">
          <Marquee vertical pauseOnHover style={{ ['--duration' as any]: duration }} className="[--gap:1.25rem]">
            {items.map((item, idx) => (
              <div key={idx} className="py-2">
                <OffWhiteCardV2 icon={item.icon} title={item.title} description={item.description} />
              </div>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}

export default VerticalServicesCarousel;
