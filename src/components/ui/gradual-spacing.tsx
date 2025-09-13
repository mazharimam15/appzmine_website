
"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GradualSpacingProps {
  text: string;
  className?: string;
  duration?: number;
  delay?: number;
  stagger?: number;
}

export function GradualSpacing({
  text,
  className,
  duration = 0.5,
  delay = 0,
  stagger = 0.05,
}: GradualSpacingProps) {
  const letters = text.split("");

  const variants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <div className="flex justify-center">
      <motion.h1
        initial="hidden"
        animate="visible"
        transition={{
          delayChildren: delay,
          staggerChildren: stagger,
        }}
        className={cn(
          "text-center text-4xl font-bold tracking-normal text-white md:text-7xl md:leading-[5rem]",
          className
        )}
      >
        {letters.map((char, i) => (
          <motion.span
            key={i}
            variants={variants}
            transition={{ duration }}
            className="inline-block"
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </motion.h1>
    </div>
  );
}
