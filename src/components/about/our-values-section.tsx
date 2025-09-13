
"use client";

import Image from "next/image";
import { AnimatedContent } from "../ui/animated-content";
import { cn } from "@/lib/utils";

export function OurValuesSection() {

  const text = `
    <p>Our steadfast principles, which direct each choice and communication, are the cornerstone of 22 Software Development's success. We place a high value on innovation, always looking for fresh approaches to issues and ways to advance our trade. Integrity is crucial, and we value open communication and moral behavior in all of our interactions. We cultivate an atmosphere where different viewpoints are respected and cross-border teamwork flourishes because collaboration is ingrained in our DNA. We are dedicated to producing code of the highest caliber possible; excellence is not merely an objective but a standard. We remain flexible in the face of quickly changing market demands and technological advancements. Understanding and appreciating the diversity of our international clientele and staff, we place a high importance on cultural sensitivity.</p>
  `;

  return (
    <section className={cn("py-16 lg:py-24 overflow-hidden", "bg-background")}>
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          
          <AnimatedContent className={'md:order-1'}>
            <div className="relative">
              <div
                className={cn(
                  "absolute -top-4 w-16 h-10 bg-dot-pattern opacity-10 dark:opacity-20",
                  '-left-4'
                )}
                aria-hidden="true"
              />
              <h2 className="text-4xl md:text-5xl font-bold mb-8">Our Values</h2>
              <div 
                className="space-y-6 text-muted-foreground leading-relaxed"
                dangerouslySetInnerHTML={{ __html: text }}
              />
            </div>
          </AnimatedContent>

          <AnimatedContent className={'md:order-2'} delay={0.4}>
            <div className="relative w-full aspect-[4/3] p-1 rounded-2xl bg-gradient-to-br from-primary/20 via-primary/5 to-transparent">
              <div className="bg-background rounded-[15px] p-1 h-full w-full">
                <div className="relative w-full h-full rounded-xl overflow-hidden shadow-2xl">
                    <Image
                      src="https://picsum.photos/800/600?random=2"
                      alt="Robotic hand representing values"
                      fill
                      className="object-cover"
                      data-ai-hint="robotic hand"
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
