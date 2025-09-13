
"use client";

import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { OffWhiteCardV2 } from './off-white-card-v2';

gsap.registerPlugin(ScrollTrigger);

interface Service {
    title: string;
    description: string;
    icon: React.ReactNode;
}

interface ServiceCarouselGsapProps {
    services: Service[];
    fadeOutOnSelector?: string;
}

export function ServiceCarouselGsap({ services, fadeOutOnSelector = '#services' }: ServiceCarouselGsapProps) {
    const sectionRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLDivElement>(null);
    const carouselRef = useRef<HTMLDivElement>(null);
    const spacerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const carousel = carouselRef.current;
        const spacer = spacerRef.current;
        if (!carousel || !triggerRef.current || !spacer) return;

        const setHeights = () => {
            const width = carousel.scrollWidth - window.innerWidth;
            spacer.style.height = `${Math.max(0, width)}px`;
        };
        setHeights();
        window.addEventListener('resize', setHeights);

        const pin = gsap.fromTo(
            carousel,
            { translateX: 0 },
            {
                translateX: () => `-${Math.max(0, carousel.scrollWidth - window.innerWidth)}px`,
                ease: 'none',
                scrollTrigger: {
                    trigger: triggerRef.current,
                    start: 'top top',
                    end: () => `+=${Math.max(0, carousel.scrollWidth - window.innerWidth)}`,
                    scrub: 0.5,
                    pin: true,
                    pinSpacing: false,
                    anticipatePin: 1,
                    invalidateOnRefresh: true,
                },
            }
        );

        return () => {
            window.removeEventListener('resize', setHeights);
            pin.kill();
            ScrollTrigger.getAll().forEach((t) => t.kill());
        };
    }, [fadeOutOnSelector]);

    return (
        <section ref={sectionRef} className="relative z-10 overflow-hidden">
            <div ref={triggerRef} className="relative">
                <div className="container mx-auto">
                    <div ref={carouselRef} className="flex w-max items-center gap-8 px-4 md:px-8 lg:px-16 py-24" style={{ minHeight: '100vh' }}>
                        {services.map((service, index) => (
                             <div key={index} style={{ width: '380px' }}>
                                 <OffWhiteCardV2
                                    title={service.title}
                                    description={service.description}
                                    icon={service.icon}
                                  />
                             </div>
                        ))}
                    </div>
                </div>
                <div ref={spacerRef} aria-hidden="true" className="pointer-events-none" />
            </div>
        </section>
    );
}
