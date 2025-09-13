
"use client";

import { cn } from "@/lib/utils";
import React from "react";

export const Ripple = ({
  mainCircleSize = 250,
  mainCircleOpacity = 0.24,
  numCircles = 8,
}) => {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-background [mask-image:linear-gradient(to_bottom,white,transparent)]">
      <div
        className={cn(
          "absolute h-full w-full",
          "animate-ripple-out [animation-delay:1s]",
        )}
      >
        {Array.from({ length: numCircles }, (_, i) => {
          const size = mainCircleSize + i * 70;
          const opacity = mainCircleOpacity - i * 0.03;
          const delay = i * 0.1;
          return (
            <div
              key={i}
              style={
                {
                  "--size": size,
                  "--opacity": opacity,
                  "--delay": `${delay}s`,
                } as React.CSSProperties
              }
              className={cn(
                "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/20",
                `animate-ripple h-[var(--size)px] w-[var(--size)px] opacity-[var(--opacity)] [animation-delay:var(--delay)]`,
              )}
            />
          );
        })}
      </div>
    </div>
  );
};
