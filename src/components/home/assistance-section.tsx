
"use client";

import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HoverBorderGradient } from "../ui/hover-border-gradient";
import ScrollReveal from "../ui/ScrollReveal";

gsap.registerPlugin(ScrollTrigger);

export function AssistanceSection() {
    const component = useRef<HTMLDivElement>(null);
    const headingRef = useRef<HTMLHeadingElement>(null);
    const paraRef = useRef<HTMLParagraphElement>(null);
    const buttonRef = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        let ctx = gsap.context(() => {
            const elements = [headingRef.current, paraRef.current, buttonRef.current];
            
            gsap.set(elements, { opacity: 0, y: 50 });

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: component.current,
                    start: "top 80%",
                    end: "bottom 20%",
                    toggleActions: "play reverse play reverse", 
                }
            });

            tl.to(elements, {
                opacity: 1,
                y: 0,
                stagger: 0.2,
                duration: 0.8,
                ease: "power3.out",
            });

        }, component);
        return () => ctx.revert();
    }, []);


    return (
        <section ref={component} className="py-20 overflow-hidden">
            <div className="container mx-auto px-4 md:px-8 lg:px-16">
                <div className="text-center">
                    <div ref={headingRef}>
                        <ScrollReveal>
                            Ready to Build Your Next Digital Solution?
                        </ScrollReveal>
                    </div>
                    <p ref={paraRef} className="text-sm md:text-base text-muted-foreground mt-4 max-w-3xl mx-auto mb-8">
                        Let's discuss how our full-stack development expertise and AI capabilities can transform your business. Our team is ready to turn your ideas into powerful, scalable applications.
                    </p>
                    <div ref={buttonRef} className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <HoverBorderGradient
                            containerClassName="rounded-full"
                            as={Link}
                            href="#"
                            className="dark:bg-black bg-white text-black dark:text-white flex items-center space-x-2 px-4 py-2 text-sm md:px-6 md:py-3 md:text-base w-full sm:w-auto justify-center"
                        >
                            <span>Get Free Project Consultation</span>
                        </HoverBorderGradient>
                         <HoverBorderGradient
                            containerClassName="rounded-full"
                            as={Link}
                            href="#"
                            className="dark:bg-black bg-white text-black dark:text-white flex items-center space-x-2 px-4 py-2 text-sm md:px-6 md:py-3 md:text-base w-full sm:w-auto justify-center"
                        >
                            <span>View Our Case Studies</span>
                        </HoverBorderGradient>
                    </div>
                </div>
            </div>
        </section>
    );
}
