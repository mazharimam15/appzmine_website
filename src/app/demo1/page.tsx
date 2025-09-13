
"use client";

import { motion } from "framer-motion";
import { FiBatteryCharging, FiWifi } from "react-icons/fi";
import NexusOrb from "@/components/demo/nexus-orb";
import { SpiderNet } from "@/components/demo/spider-net";
import OrbitingSkills from "@/components/demo/orbiting-skills";
import TextReveal from "@/components/demo/text-reveal";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const FloatingPhone = () => {
  return (
    <div
      style={{
        transformStyle: "preserve-3d",
        transform: "rotateY(-30deg) rotateX(15deg)",
      }}
      className="rounded-[24px] bg-violet-500"
    >
      <motion.div
        initial={{
          transform: "translateZ(8px) translateY(-2px)",
        }}
        animate={{
          transform: "translateZ(32px) translateY(-8px)",
        }}
        transition={{
          repeat: Infinity,
          repeatType: "mirror",
          duration: 2,
          ease: "easeInOut",
        }}
        className="relative h-96 w-56 rounded-[24px] border-2 border-b-4 border-r-4 border-white border-l-neutral-200 border-t-neutral-200 bg-neutral-900 p-1 pl-[3px] pt-[3px]"
      >
        <HeaderBar />
        <Screen />
      </motion.div>
    </div>
  );
};

const HeaderBar = () => {
  return (
    <>
      <div className="absolute left-[50%] top-2.5 z-10 h-2 w-16 -translate-x-[50%] rounded-md bg-neutral-900"></div>
      <div className="absolute right-3 top-2 z-10 flex gap-2">
        <FiWifi className="text-neutral-600" />
        <FiBatteryCharging className="text-neutral-600" />
      </div>
    </>
  );
};

const Screen = () => {
  return (
    <div className="relative z-0 grid h-full w-full place-content-center overflow-hidden rounded-[20px] bg-white">
      <svg
        width="50"
        height="39"
        viewBox="0 0 50 39"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="fill-violet-500"
      >
        <path
          d="M16.4992 2H37.5808L22.0816 24.9729H1L16.4992 2Z"
          stopColor="#000000"
        ></path>
        <path
          d="M17.4224 27.102L11.4192 36H33.5008L49 13.0271H32.7024L23.2064 27.102H17.4224Z"
          stopColor="#000000"
        ></path>
      </svg>
      <button className="absolute bottom-4 left-4 right-4 z-10 rounded-lg border-[1px] bg-white py-2 text-sm font-medium text-violet-500 backdrop-blur">
        Get Started
      </button>
      <div className="absolute -bottom-72 left-[50%] h-96 w-96 -translate-x-[50%] rounded-full bg-violet-500" />
    </div>
  );
};


export default function Demo1Page() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center py-20 gap-20">
        <section className="flex items-center justify-center">
            <FloatingPhone />
        </section>
        
        <section className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-16 items-center">
                <div className="text-left">
                    <ScrollReveal>Spider Net Component</ScrollReveal>
                    <p className="text-muted-foreground">
                       This component showcases a network of interconnected nodes that respond to user interaction. Hover over the icons to see the connections light up, creating a dynamic and engaging "spider net" effect.
                    </p>
                </div>
                <div className="flex items-center justify-center">
                    <SpiderNet />
                </div>
            </div>
        </section>

        <section className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-16 items-center">
                 <div className="flex items-center justify-center">
                    <OrbitingSkills />
                </div>
                <div className="text-left">
                    <ScrollReveal>Orbiting Skills Animation</ScrollReveal>
                    <p className="text-muted-foreground">
                        This component features a dynamic, interactive animation of technology icons orbiting a central point. It's built with React and Framer Motion, showcasing complex animations, hover effects, and a responsive layout.
                    </p>
                </div>
            </div>
        </section>

        <section className="container mx-auto px-4">
            <TextReveal />
        </section>

        <section className="container mx-auto px-4">
           <ScrollReveal
              baseOpacity={0}
              enableBlur={true}
              baseRotation={5}
              blurStrength={10}
            >
              When does a man die? When he is hit by a bullet? No! When he suffers a disease?
              No! When he ate a soup made out of a poisonous mushroom?
              No! A man dies when he is forgotten!
            </ScrollReveal>
        </section>
    </div>
  );
}
