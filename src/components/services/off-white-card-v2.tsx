
"use client";

import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { cn } from '@/lib/utils';
import { Shield } from 'lucide-react';

const DefaultLogoIcon = () => {
    return (
        <div className={cn("w-12 h-12 flex items-center justify-center rounded-xl glass-icon bg-primary/10 border border-neutral-200 dark:border-white/10")}>
            <Shield className="w-6 h-6 text-primary" />
        </div>
    )
};

const BackgroundShape = () => (
    <svg className="absolute top-0 right-0 w-[200px] h-auto text-neutral-900/5 dark:text-white/5 pointer-events-none" viewBox="0 0 141 150" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g>
            <path d="M121 0L100.865 12.1667L121 24.3333V0Z" fill="currentColor"/>
            <path d="M141 26.3333L120.865 38.5L141 50.6667V26.3333Z" fill="currentColor"/>
            <path d="M101 22L80.8652 34.1667L101 46.3333V22Z" fill="currentColor"/>
        </g>
    </svg>
);

interface OffWhiteCardV2Props {
  icon?: React.ReactNode;
  title?: string;
  description?: string;
}

export const OffWhiteCardV2 = React.memo(function OffWhiteCardV2({ 
    icon, 
    title = "Off-white", 
    description = "Own your data. Censorship-resistant. Decentralized social media." 
}: OffWhiteCardV2Props) {
    const cardRef = useRef<HTMLDivElement>(null);
    const [isMounted, setIsMounted] = React.useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    useEffect(() => {
        if (!isMounted || !cardRef.current) return;
        const card = cardRef.current;
        
        const rotateTo = (e: MouseEvent) => {
            const { clientX, clientY } = e;
            const { width, height, left, top } = card.getBoundingClientRect();
            const x = clientX - (left + width / 2);
            const y = clientY - (top + height / 2);
            const rotateX = (y / (height / 2)) * -8;
            const rotateY = (x / (width / 2)) * 8;

            gsap.to(card, {
                duration: 0.7,
                rotationX: rotateX,
                rotationY: rotateY,
                transformPerspective: 1000,
                ease: "power1.out"
            });
        };

        const onMouseLeave = () => {
            gsap.to(card, {
                duration: 1.2,
                rotationX: 0,
                rotationY: 0,
                ease: "elastic.out(1, 0.5)"
            });
        };

        card.addEventListener('mousemove', rotateTo);
        card.addEventListener('mouseleave', onMouseLeave);

        return () => {
            card.removeEventListener('mousemove', rotateTo);
            card.removeEventListener('mouseleave', onMouseLeave);
        };
    }, [isMounted]);

    const LogoIcon = icon ? () => <div className='w-12 h-12 flex items-center justify-center rounded-xl glass-icon bg-primary/10 text-primary border border-neutral-200 dark:border-white/10'>{icon}</div> : DefaultLogoIcon;

    if (!isMounted) {
      return (
         <div className="group relative w-full max-w-[380px] h-[380px] rounded-3xl bg-white/80 dark:bg-neutral-900/40 border border-neutral-200 dark:border-white/10 shadow-2xl p-8 flex flex-col">
            <div className="mb-6"><div className="w-12 h-12 rounded-xl bg-gray-200 dark:bg-gray-800"></div></div>
            <div className="h-8 w-3/4 bg-gray-200 dark:bg-gray-800 rounded mb-3"></div>
            <div className="h-4 w-full bg-gray-200 dark:bg-gray-800 rounded mb-2"></div>
            <div className="h-4 w-5/6 bg-gray-200 dark:bg-gray-800 rounded"></div>
        </div>
      );
    }

    return (
        <div 
            ref={cardRef} 
            className="group relative w-full max-w-[380px] h-[380px] rounded-3xl bg-white/80 dark:bg-neutral-900/40 border border-neutral-200 dark:border-white/10 hover:border-primary/50 transition-colors duration-300 shadow-2xl backdrop-blur-xl flex flex-col" 
            style={{ 
                transformStyle: 'preserve-3d',
                WebkitBackdropFilter: 'blur(16px)'
            }}
        >
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-3xl pointer-events-none opacity-50 group-hover:opacity-100 transition-opacity"></div>
            
            <div className="relative p-8 h-full flex flex-col">
                <BackgroundShape />
                <div className="relative z-10" style={{ transformStyle: 'preserve-3d' }}>
                    <div className="mb-6" style={{ transform: "translateZ(40px)" }}>
                        <LogoIcon />
                    </div>

                    <div className="mb-8" style={{ transform: "translateZ(35px)" }}>
                        <h3 className="text-3xl font-medium text-neutral-900 dark:text-white mb-3 leading-snug">{title}</h3>
                        <p className="text-neutral-600 dark:text-neutral-400 text-base leading-snug">{description}</p>
                    </div>
                </div>
            </div>
        </div>
    );
});
