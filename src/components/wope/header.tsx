
"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export function WopeHeader() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled ? 'py-2' : 'py-6'
      )}
    >
      <div className={cn(
        "container mx-auto px-4 md:px-8 lg:px-16 transition-all duration-300",
        isScrolled ? 'max-w-full' : 'max-w-7xl'
      )}>
        <motion.div 
          layout
          className={cn(
            "flex items-center justify-between text-white rounded-full transition-all duration-300",
            isScrolled ? 'bg-neutral-800/50 backdrop-blur-md p-2' : 'bg-transparent p-0'
          )}
        >
          <Link href="/wope" className="text-xl font-bold font-syne ml-4">
            wope
          </Link>
          <nav className="hidden md:flex items-center gap-1 bg-neutral-700/50 rounded-full border border-neutral-600/80 px-2 py-1">
            {['work', 'studio', 'contact'].map(item => (
              <Link key={item} href={`#${item}`} className="px-4 py-1.5 text-sm capitalize rounded-full hover:bg-neutral-600/80 transition-colors">
                {item}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <button className="hidden md:block px-5 py-2.5 text-sm bg-white text-black rounded-full font-medium hover:bg-neutral-200 transition-colors">
                Let's work together
            </button>
            <button className="px-5 py-2.5 text-sm bg-neutral-700/50 rounded-full border border-neutral-600/80 hover:bg-neutral-600/80 transition-colors">
                Menu
            </button>
          </div>
        </motion.div>
      </div>
    </motion.header>
  );
}
