
"use client";

import React from 'react';
import { useInView, animate } from 'framer-motion';
import { Card } from '../ui/card';
import { AnimatedContent } from '../ui/animated-content';

const AnimatedCounter = ({ to, suffix = '' }: { to: number, suffix?: string }) => {
  const ref = React.useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    if (isInView) {
      const controls = animate(0, to, {
        duration: 2,
        onUpdate(value) {
          setCount(Math.floor(value));
        }
      });
      return () => controls.stop();
    }
  }, [isInView, to]);

  return <span ref={ref}>{count}{suffix}</span>;
};


const stats = [
    { value: 400, label: 'Projects Delivered', suffix: '+' },
    { value: 90, label: 'Clients Served', suffix: '+' },
    { value: 80, label: 'Team Experts', suffix: '+' },
    { value: 15, label: 'Years of Experience', suffix: '+' },
];

export function AchievementsSection() {
    return (
        <section className="py-16 lg:py-24 bg-muted/30">
             <div className="container mx-auto px-4 md:px-8 lg:px-16">
                 <AnimatedContent>
                    <h2 className="text-3xl md:text-4xl text-center mb-12">Our Impact</h2>
                </AnimatedContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <AnimatedContent key={index} delay={0.2 + index * 0.1}>
                            <Card className="text-center p-6 rounded-xl bg-card shadow-sm h-full">
                                <h3 className="text-5xl md:text-6xl font-bold font-headline text-primary">
                                    <AnimatedCounter to={stat.value} suffix={stat.suffix} />
                                </h3>
                                <p className="text-muted-foreground mt-2 text-sm">{stat.label}</p>
                            </Card>
                        </AnimatedContent>
                    ))}
                </div>
            </div>
        </section>
    )
}
