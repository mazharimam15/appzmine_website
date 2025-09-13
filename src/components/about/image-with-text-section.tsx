
"use client";

import Image from "next/image";
import { AnimatedContent } from "../ui/animated-content";
import { cn } from "@/lib/utils";

interface ImageWithTextSectionProps {
  title: string;
  text: string;
  imageSrc: string;
  imageAlt: string;
  imageHint: string;
  imagePosition?: 'left' | 'right';
  sectionBg?: string;
}

export function ImageWithTextSection({
  title,
  text,
  imageSrc,
  imageAlt,
  imageHint,
  imagePosition = 'right',
  sectionBg = 'bg-background'
}: ImageWithTextSectionProps) {
  const imageOrder = imagePosition === 'left' ? 'md:order-1' : 'md:order-2';
  const textOrder = imagePosition === 'left' ? 'md:order-2' : 'md:order-1';

  return (
    <section className={cn("py-16 lg:py-24 overflow-hidden", sectionBg)}>
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          
          {/* Column 1: Text Content */}
          <AnimatedContent className={textOrder}>
            <div className="relative">
              <div
                className={cn(
                  "absolute -top-4 w-16 h-10 bg-dot-pattern opacity-10 dark:opacity-20",
                  imagePosition === 'left' ? 'right-0' : '-left-4'
                )}
                aria-hidden="true"
              />
              <h2 className="text-4xl md:text-5xl font-bold mb-8">{title}</h2>
              <div 
                className="space-y-6 text-muted-foreground leading-relaxed"
                dangerouslySetInnerHTML={{ __html: text }}
              />
            </div>
          </AnimatedContent>

          {/* Column 2: Image */}
          <AnimatedContent className={imageOrder} delay={0.4}>
            <div className="relative w-full aspect-[4/3] p-1 rounded-2xl bg-gradient-to-br from-primary/20 via-primary/5 to-transparent">
              <div className="bg-background rounded-[15px] p-1 h-full w-full">
                <div className="relative w-full h-full rounded-xl overflow-hidden shadow-2xl">
                    <Image
                      src={imageSrc}
                      alt={imageAlt}
                      fill
                      className="object-cover"
                      data-ai-hint={imageHint}
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                </div>
              </div>
            </div>
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
}
