"use client";
import { cn } from "@/lib/utils";
import React, { ReactNode } from "react";
import { cva } from "class-variance-authority";
export const glowVariants = cva(
  "absolute -inset-2 animate-pulse rounded-full",
  {
    variants: {
      glowIntensity: {
        none: "hidden",
        sm: "bg-blue-600/20 blur-sm",
        md: "bg-blue-600/30 blur-md",
        lg: "bg-blue-600/40 blur-lg",
        xl: "bg-blue-600/50 blur-xl",
      },
      glowPosition: {
        center: "",
        left: "animate-pulse-left",
        right: "animate-pulse-right",
        top: "animate-pulse-top",
        bottom: "animate-pulse-bottom",
      },
    },
    defaultVariants: {
      glowIntensity: "md",
      glowPosition: "center",
    },
  }
);
export const shadowVariants = cva("absolute inset-0 rounded-full", {
  variants: {
    shadowIntensity: {
      none: "hidden",
      sm: "shadow-sm",
      md: "shadow-md",
      lg: "shadow-lg",
      xl: "shadow-xl",
    },
  },
  defaultVariants: {
    shadowIntensity: "md",
  },
});
export const blurVariants = cva("absolute inset-0 z-0 ", {
  variants: {
    blurIntensity: {
      none: "hidden",
      sm: "backdrop-blur-sm",
      md: "backdrop-blur-md",
      lg: "backdrop-blur-lg",
      xl: "backdrop-blur-xl",
    },
  },
  defaultVariants: {
    blurIntensity: "md",
  },
});
export const borderRadiusVariants = cva("", {
  variants: {
    borderRadius: {
      "0px": "rounded-none",
      "2px": "rounded-sm",
      "4px": "rounded-md",
      "6px": "rounded-lg",
      "8px": "rounded-xl",
      "10px": "rounded-2xl",
      "12px": "rounded-3xl",
      "14px": "rounded-full",
    },
  },
  defaultVariants: {
    borderRadius: "14px",
  },
});
export interface LiquidGlassCardProps {
  children?: ReactNode;
  className?: string;
  glowIntensity?:
    | "none"
    | "sm"
    | "md"
    | "lg"
    | "xl"
    | null
    | undefined;
  glowPosition?:
    | "center"
    | "left"
    | "right"
    | "top"
    | "bottom"
    | null
    | undefined;
  shadowIntensity?: "none" | "sm" | "md" | "lg" | "xl" | null | undefined;
  blurIntensity?: "none" | "sm" | "md" | "lg" | "xl" | null | undefined;
  borderRadius?:
    | "0px"
    | "2px"
    | "4px"
    | "6px"
    | "8px"
    | "10px"
    | "12px"
    | "14px"
    | null
    | undefined;
}
export const LiquidGlassCard: React.FC<LiquidGlassCardProps> = ({
  children,
  className,
  glowIntensity,
  glowPosition,
  shadowIntensity,
  blurIntensity,
  borderRadius,
}) => {
  return (
    <div
      className={cn(
        "relative w-fit h-fit bg-white/10 ",
        borderRadiusVariants({ borderRadius }),
        className
      )}
    >
      <div className={cn(glowVariants({ glowIntensity, glowPosition }))}></div>
      <div
        className={cn(shadowVariants({ shadowIntensity }), borderRadiusVariants({ borderRadius }))}
      ></div>
      <div
        className={cn(blurVariants({ blurIntensity }), borderRadiusVariants({ borderRadius }))}
      ></div>
      <div className="relative z-10">{children}</div>
    </div>
  );
};
