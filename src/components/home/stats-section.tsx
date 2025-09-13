
"use client";

import React, { useRef } from 'react';
import { useInView, motion, useScroll, useTransform, animate } from 'framer-motion';
import { Progress } from '../ui/progress';
import { Card } from '../ui/card';

const AnimatedCounter = ({ to }: { to: number }) => {
  const ref = useRef<HTMLSpanElement>(null);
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

  return <span ref={ref}>{count}</span>;
};

const ScrollProgress = () => {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start end', 'end start']
    });
    
    const progressValue = useTransform(scrollYProgress, [0, 1], [0, 100]);
    
    return (
        <div ref={ref} className="w-full">
            <Progress value={progressValue.get()} className="[&>div]:bg-primary" />
        </div>
    );
};

const stats = [
    { value: 200, label: 'Successful Projects Completed', suffix: '+' },
    { value: 50, label: 'Happy Clients Worldwide', suffix: '+' },
    { value: 98, label: 'Project Success Rate', suffix: '%' },
    { value: 24, label: 'Technical Support Available', prefix: '', hoursSuffix: '/7' },
];

export function StatsSection() {
    return (
        <div id="stats-section-container" className="bg-background" data-bgcolor="#1E40AF" data-textcolor="#FFFFFF">
            <section className="py-12">
                <div className="container mx-auto px-4 md:px-8 lg:px-16">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <Card key={index} className="text-center p-6 rounded-lg bg-card shadow-sm h-full">
                                <h3 className="text-4xl md:text-5xl font-bold font-headline text-primary">
                                    {stat.prefix && <span>{stat.prefix}</span>}
                                    <AnimatedCounter to={stat.value} />
                                    {stat.suffix}
                                    {stat.hoursSuffix && <span>{stat.hoursSuffix}</span>}
                                </h3>
                                <p className="text-muted-foreground mt-2">{stat.label}</p>
                                <div className="mt-4">
                                    <ScrollProgress />
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}
