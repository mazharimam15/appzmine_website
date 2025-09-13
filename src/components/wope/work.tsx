
"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { useInView } from 'react-intersection-observer';

const projects = [
  {
    title: 'Acme Inc.',
    description: 'A complete rebranding and new website for a leading tech company.',
    tags: ['Branding', 'UI/UX', 'Development'],
    image: 'https://picsum.photos/seed/acme/1200/800',
    imageHint: 'corporate branding tech'
  },
  {
    title: 'Innovate Co.',
    description: 'A mobile app for a startup revolutionizing the fintech industry.',
    tags: ['Mobile App', 'Fintech'],
    image: 'https://picsum.photos/seed/innovate/1200/800',
    imageHint: 'fintech mobile app'
  },
  {
    title: 'Quantum Leap',
    description: 'An e-commerce platform for a high-end fashion brand.',
    tags: ['E-commerce', 'Fashion', 'Luxury'],
    image: 'https://picsum.photos/seed/quantum/1200/800',
    imageHint: 'luxury fashion ecommerce'
  },
   {
    title: 'Future Vision',
    description: 'A marketing website for a futuristic tech conference.',
    tags: ['Marketing', 'Events', 'Technology'],
    image: 'https://picsum.photos/seed/future/1200/800',
    imageHint: 'futuristic tech event'
  },
];

const AnimatedTitle = ({ title, onInView }: { title: string, onInView: () => void }) => {
    const { ref, inView } = useInView({ threshold: 0.5, triggerOnce: true });

    React.useEffect(() => {
        if(inView) {
            onInView();
        }
    }, [inView, onInView]);

    return (
        <div ref={ref} className="relative py-8 md:py-16">
            <h2 className="text-6xl md:text-8xl lg:text-9xl font-syne font-bold text-center text-neutral-800">
                {title}
            </h2>
        </div>
    );
};

export function WopeWork() {
  const [visibleProject, setVisibleProject] = useState(0);

  return (
    <section className="py-24 md:py-32 bg-[hsl(var(--wope-background))]">
      <div className="container mx-auto px-4 md:px-8 lg:px-16 relative">
        <h2 className="text-4xl md:text-5xl font-syne font-bold mb-16">Featured Work</h2>
        
        <div className="relative">
            <div className="sticky top-0 h-screen w-full flex items-center justify-center pointer-events-none">
                <AnimatePresence>
                    <motion.div
                        key={visibleProject}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.5, ease: 'easeInOut' }}
                        className="absolute w-full max-w-3xl h-[50vh] rounded-2xl overflow-hidden"
                    >
                        <Image 
                            src={projects[visibleProject].image}
                            alt={projects[visibleProject].title}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 768px"
                            data-ai-hint={projects[visibleProject].imageHint}
                        />
                    </motion.div>
                </AnimatePresence>
            </div>

            <div className="relative z-10">
                {projects.map((project, index) => (
                    <AnimatedTitle 
                        key={index}
                        title={project.title}
                        onInView={() => setVisibleProject(index)}
                    />
                ))}
            </div>
        </div>
      </div>
    </section>
  );
}
