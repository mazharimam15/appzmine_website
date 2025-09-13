
"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle, Clock } from 'lucide-react';

const icons = [
  { id: 'icon1', component: () => <path d="M12 2v2m0 16v-2m8.4-14.4l-1.4 1.4M5 19l-1.4 1.4M22 12h-2M4 12H2m18-8.4l-1.4-1.4M5 5L3.6 3.6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" /> },
  { id: 'icon2', component: () => <path d="M12 5v14m-7-7h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/> },
  { id: 'icon3', component: () => <path d="M12 19V5m5 12h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" /> },
  { id: 'icon4', component: () => <path d="M12 2l2.3 7.1H22l-6 4.3 2.3 7.1L12 16.3 5.7 20.5l2.3-7.1-6-4.3h7.7L12 2z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/> },
  { id: 'icon5', component: () => <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" /> },
  { id: 'icon6', component: () => <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm-1.5 5.5a1.5 1.5 0 113 0v.1a1.5 1.5 0 01-3 0v-.1zm0 7a1.5 1.5 0 113 0v.1a1.5 1.5 0 01-3 0v-.1z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" /> },
  { id: 'icon7', component: () => <path d="M12 19V5m-7 7h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/> },
];

const centralIcon = {
  id: 'central',
  component: () => <path d="M7 14l5-5 5 5M7 9l5-5 5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
};

export const SeamlessConnectivity = () => {
  const containerRadius = 150;
  const iconSize = 56;
  const containerSize = 340;

  return (
    <div className="w-full h-screen max-w-6xl mx-auto p-8 lg:p-12 bg-[#1C1C1C] text-white rounded-2xl shadow-2xl flex items-center">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full">
        {/* Left Content */}
        <div className="text-left">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="text-4xl md:text-5xl font-bold mb-4 leading-tight"
          >
            Seamless Connectivity
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
            className="text-lg text-neutral-400 mb-8"
          >
            Explore a world of possibilities with our extensive range of integrations.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
            className="space-y-4 mb-8"
          >
            <div className="flex items-center gap-3">
              <CheckCircle className="w-6 h-6 text-primary" />
              <span>Expand your capabilities with diverse integrations</span>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="w-6 h-6 text-primary" />
              <span>Effortlessly integrate and enhance your workflow</span>
            </div>
          </motion.div>
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.6, ease: 'easeOut' }}
            className="bg-primary text-primary-foreground font-semibold py-3 px-6 rounded-full flex items-center gap-2 hover:bg-primary/90 transition-colors"
          >
            Get Started
            <ArrowUpRight className="w-5 h-5" />
          </motion.button>
        </div>

        {/* Right Content - Rotating Icons */}
        <div className="relative w-full h-[340px] flex items-center justify-center">
          <motion.div
            className="absolute"
            style={{ width: containerSize, height: containerSize }}
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
          >
            {/* Dashed circle path */}
            <svg className="w-full h-full" viewBox={`0 0 ${containerSize} ${containerSize}`}>
              <circle
                cx={containerSize / 2}
                cy={containerSize / 2}
                r={containerRadius}
                fill="none"
                stroke="#333"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
            </svg>

            {/* Rotating icons */}
            {icons.map((icon, index) => {
              const angle = (index / icons.length) * 2 * Math.PI - Math.PI / 2; // Start from top
              const x = containerSize / 2 + containerRadius * Math.cos(angle);
              const y = containerSize / 2 + containerRadius * Math.sin(angle);
              return (
                <motion.div
                  key={icon.id}
                  className="absolute"
                  style={{
                    left: x,
                    top: y,
                    width: iconSize,
                    height: iconSize,
                    x: '-50%',
                    y: '-50%',
                  }}
                  animate={{ rotate: -360 }}
                  transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
                >
                   <div className="relative w-full h-full">
                      <div className="absolute inset-0 bg-primary rounded-full blur-lg opacity-50"></div>
                      <div className="relative w-full h-full flex items-center justify-center glass-icon rounded-full">
                        <svg className="w-8 h-8 text-primary" viewBox="0 0 24 24">
                          {icon.component()}
                        </svg>
                      </div>
                   </div>
                </motion.div>
              );
            })}
          </motion.div>
          
          {/* Central Icon */}
          <div
            className="absolute"
            style={{
              width: iconSize * 1.5,
              height: iconSize * 1.5,
            }}
          >
            <div className="relative w-full h-full">
                <div className="absolute inset-0 bg-primary rounded-full blur-xl opacity-40"></div>
                <div className="relative w-full h-full flex items-center justify-center glass-icon rounded-full">
                    <svg className="w-10 h-10 text-primary" viewBox="0 0 24 24">
                      {centralIcon.component()}
                    </svg>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
