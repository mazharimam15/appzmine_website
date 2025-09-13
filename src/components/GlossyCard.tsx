"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function GlossyCard() {
  const lightRef = useRef<SVGRectElement>(null);

  useEffect(() => {
    if (lightRef.current) {
      gsap.fromTo(
        lightRef.current,
        { x: "-150%" },
        {
          x: "150%",
          duration: 3,
          repeat: -1,
          ease: "power2.inOut",
        }
      );
    }
  }, []);

  return (
    <div className="relative w-[380px] h-[220px] rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-[#0d0d0d] to-[#1a1a1a] p-6 text-white">
      {/* Abstract SVG Background */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 380 220"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Gradient background */}
        <defs>
          <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1a1a1a" />
            <stop offset="100%" stopColor="#000000" />
          </linearGradient>
          <linearGradient id="shapeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1f3c88" />
            <stop offset="100%" stopColor="#6a11cb" />
          </linearGradient>
        </defs>

        <rect width="380" height="220" fill="url(#bgGradient)" />

        {/* Abstract swoosh shapes (recreated) */}
        <path
          d="M-50 100 Q150 -50 400 120 T500 250"
          fill="none"
          stroke="url(#shapeGradient)"
          strokeWidth="120"
          opacity="0.3"
        />
        <path
          d="M-80 160 Q180 20 420 200"
          fill="none"
          stroke="url(#shapeGradient)"
          strokeWidth="80"
          opacity="0.25"
        />

        {/* Moving gloss light */}
        <rect
          ref={lightRef}
          x="-150%"
          y="0"
          width="60%"
          height="100%"
          fill="white"
          opacity="0.12"
          transform="skewX(-20)"
        />
      </svg>

      {/* Card Content */}
      <div className="relative z-10">
        <h2 className="text-2xl font-semibold">Premium Plan</h2>
        <p className="text-sm text-gray-300">Unlimited access with priority</p>
      </div>
    </div>
  );
}
