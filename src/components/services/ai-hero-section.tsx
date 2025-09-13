"use client";

import { Button } from '@/components/ui/button';
import Link from 'next/link';
// Removed LiquidBackground to use global background
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import React, { useRef } from 'react';

const AnimatedText = ({ text, el: Wrapper = 'p', className }: { text: string, el?: keyof JSX.IntrinsicElements, className?: string }) => {
    const letters = text.split("");
    return (
        <Wrapper className={className}>
            {letters.map((letter, i) => (
                <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        delay: i * 0.03,
                        duration: 0.5,
                        ease: "easeOut"
                    }}
                    className="inline-block"
                >
                    {letter === " " ? "\u00A0" : letter}
                </motion.span>
            ))}
        </Wrapper>
    )
}

const AnimatedWord = ({ text, className, el: Wrapper = 'p' }: { text: string, className?: string, el?: keyof JSX.IntrinsicElements }) => {
    const words = text.split(" ");
    const container = {
        hidden: { opacity: 0 },
        visible: (i = 1) => ({
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.04 * i },
        }),
    };
    const child = {
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring",
                damping: 12,
                stiffness: 100,
            },
        },
        hidden: {
            opacity: 0,
            y: 20,
            transition: {
                type: "spring",
                damping: 12,
                stiffness: 100,
            },
        },
    };

    return (
        <motion.div
            className={className}
            variants={container}
            initial="hidden"
            animate="visible"
            >
             <Wrapper className="flex flex-wrap justify-center">
                 {words.map((word, index) => (
                    <motion.span
                        variants={child}
                        className="mr-[0.25em]"
                        key={index}
                    >
                      {word}
                    </motion.span>
                ))}
             </Wrapper>
        </motion.div>
    );
};

export function AiHeroSection() {
    const buttonRef = useRef<HTMLButtonElement>(null);
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const { width = 0, height = 0, left = 0, top = 0 } = buttonRef.current?.getBoundingClientRect() || {};

    const mouseXSpring = useSpring(mouseX);
    const mouseYSpring = useSpring(mouseY);
    
    const glareX = useTransform(mouseXSpring, [-width / 2, width / 2], [-50, 150]);
    const glareY = useTransform(mouseYSpring, [-height / 2, height / 2], [-50, 150]);
    
    const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
        mouseX.set(e.clientX - left - width / 2);
        mouseY.set(e.clientY - top - height / 2);
    }
    
    const handleMouseLeave = () => {
        mouseX.set(0);
        mouseY.set(0);
    }
    
    return (
        <section className="relative text-white py-20 lg:py-32 text-center overflow-hidden min-h-[80vh] flex flex-col justify-center">
            <div className="absolute inset-0 z-0 bg-black/35 pointer-events-none" />
            
            <div className="container mx-auto px-4 md:px-8 lg:px-16 relative z-10 flex flex-col items-center flex-grow justify-center">
                <AnimatedWord 
                    text="Ignite Your Growth with Intelligent AI Solutions" 
                    el="h1"
                    className="text-4xl md:text-5xl lg:text-6xl font-bold font-headline mb-6 text-shadow-lg leading-tight max-w-4xl"
                />
                <AnimatedWord
                    text="Revolutionize your business with bespoke AI development services."
                    el="p"
                    className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed text-shadow"
                />
                
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.5, duration: 0.5 }}
                >
                    <Button 
                      asChild 
                      size="lg" 
                      className="font-semibold px-8 py-3 bg-accent text-accent-foreground hover:bg-accent/90 relative overflow-hidden"
                      ref={buttonRef}
                      onMouseMove={handleMouseMove}
                      onMouseLeave={handleMouseLeave}
                      style={{
                        transformStyle: 'preserve-3d',
                        transform: 'perspective(800px)'
                      }}
                    >
                        <Link href="#">
                            <motion.div 
                                className="absolute top-0 left-0 w-full h-full bg-white/20 blur-2xl"
                                style={{
                                    translateX: glareX,
                                    translateY: glareY,
                                    transition: 'transform 0.1s ease-out'
                                }}
                            />
                            Let's talk
                        </Link>
                    </Button>
                </motion.div>
            </div>
        </section>
    );
}
