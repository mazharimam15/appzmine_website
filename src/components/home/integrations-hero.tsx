"use client";

import React from 'react';
import { motion } from 'framer-motion';

export const IntegrationsHero = () => {
  return (
    <section className="relative w-full h-screen flex items-center justify-center bg-[#111] text-white overflow-hidden">
      <div className="relative z-10 text-center px-4">
        <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-5xl md:text-7xl font-bold mb-4"
        >
          Integrations that Scale
        </motion.h1>
        <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="text-lg md:text-xl text-neutral-400 max-w-2xl mx-auto"
        >
          Empower your business with flexible and growth-oriented integration solutions & technologies
        </motion.p>
      </div>
    </section>
  );
};
