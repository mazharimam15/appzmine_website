
"use client";
import React from "react";
import { SpiderNet } from "@/components/demo/spider-net";

interface SpiderNetSectionProps {
  title?: string;
  description?: string;
  icons?: { id: string | number; component: React.ReactNode; color?: string }[];
}

export function SpiderNetSection({
  title = "Our Technology Ecosystem",
  description =
    "Our expertise spans across a wide range of modern technologies, allowing us to build robust and scalable solutions. Hover over the icons to see how our skills interconnect to create powerful applications.",
  icons,
}: SpiderNetSectionProps) {
  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="text-left">
            <h2 className="mb-4">{title}</h2>
            <p className="text-muted-foreground mt-4">{description}</p>
          </div>
          <div className="flex items-center justify-center">
            {icons ? <SpiderNet icons={icons} /> : <SpiderNet />}
          </div>
        </div>
      </div>
    </section>
  );
}
