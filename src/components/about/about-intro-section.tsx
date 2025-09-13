
"use client";

import Image from "next/image";
import { AnimatedContent } from "../ui/animated-content";

export function AboutIntroSection() {
  return (
    <section className="relative py-16 lg:py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 lg:px-16 relative">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Left Column: Text Content */}
          <AnimatedContent>
            <div className="relative">
              {/* Top dot pattern */}
              <div
                className="absolute -top-4 -left-4 w-16 h-10 bg-dot-pattern opacity-10 dark:opacity-20"
                aria-hidden="true"
              />
              <h2 className="text-4xl md:text-5xl font-bold mb-8">About Us</h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  We help businesses around the world grow using innovative
                  and modern technologies. From the very beginning,
                  innovation was the main engine for us and today we do not
                  stop and help businesses from different industries and
                  countries.
                </p>
                <p>
                  Our international team of experienced developers, designers,
                  and strategists combines years of business knowledge and
                  technical skill. Because of this combination, we are able to
                  develop outstanding web and mobile applications and provide
                  our clients with strategic insights that support their digital
                  growth.
                </p>
                <p>
                  At Appzmine Tech, we are proud of our ability to
                  quickly adapt to the changing world of technology while
                  maintaining constant attention to quality. Our experience and
                  knowledge allow us to turn ideas into working solutions,
                  whether it's a large company striving for digital
                  transformation or a startup ready to turn the market around.
                </p>
              </div>
              {/* Bottom dot pattern */}
              <div
                className="absolute -bottom-4 -right-4 w-16 h-10 bg-dot-pattern opacity-10 dark:opacity-20"
                aria-hidden="true"
              />
            </div>
          </AnimatedContent>

          {/* Right Column: Image with custom border */}
          <AnimatedContent delay={0.4}>
            <div className="relative w-full aspect-[4/3] p-1 rounded-2xl bg-gradient-to-br from-primary/20 via-primary/5 to-transparent">
              <div className="bg-background rounded-[15px] p-1 h-full w-full">
                <div className="relative w-full h-full rounded-xl overflow-hidden shadow-2xl">
                    <Image
                      src="https://picsum.photos/800/600"
                      alt="A modern developer workspace with a glowing keyboard"
                      fill
                      className="object-cover"
                      data-ai-hint="developer workspace keyboard"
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
