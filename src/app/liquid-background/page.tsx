
"use client";

import dynamic from 'next/dynamic';
import React from 'react';

// Dynamically import the LiquidBackground component with SSR turned off.
// This is the key to preventing hydration errors for client-side only components.
const LiquidBackground = dynamic(() => import('@/components/ui/liquid-background').then(mod => mod.LiquidBackground), {
  ssr: false,
  // The loading component should render a simple placeholder that can match on both server and client.
  loading: () => <div className="absolute inset-0 bg-background -z-10" />,
});

export default function LiquidBackgroundPage() {
  return (
    <div className="relative w-full h-screen overflow-hidden">
      <LiquidBackground />
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white p-4">
        <h1 className="mb-4 text-shadow-lg">
          Liquid Animation
        </h1>
        <p className="max-w-2xl text-shadow">
          This is a smooth, generative background created with Three.js and custom shaders.
        </p>
      </div>
    </div>
  );
}
