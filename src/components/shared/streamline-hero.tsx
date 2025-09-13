
"use client";
import { CpuArchitecture } from "@/components/ui/cpu-architecture";
import { cn } from "@/lib/utils";
import { Play, Star, Users } from "lucide-react";
import { motion } from "framer-motion";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";

export function StreamlineHero() {
  return (
    <section
      className={cn(
        "min-h-screen bg-background text-foreground"
      )}
    >
      <div className="2xl:container mx-auto 2xl:px-10 sm:px-10 px-4">
        
        <div className="md:flex lg:py-40 md:py-24 py-16 h-full justify-start items-center relative overflow-hidden">
          <div className="flex items-center justify-start">
            <motion.div
              className="xl:max-w-xl md:max-w-lg w-full"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              <motion.h2
                className="lg:text-6xl xl:text-7xl sm:text-5xl text-3xl font-normal text-gray-900 dark:text-gray-100 sm:mb-6 mb-2 leading-tight"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                Build{" "}
                <span className="font-semibold animate-gradient bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-500 bg-[length:200%_auto] bg-clip-text text-transparent">
                  Amazing
                </span>{" "}
                Products Faster
              </motion.h2>
              <motion.p
                className="text-gray-600 dark:text-gray-300 sm:mb-8 mb-4 leading-relaxed xl:w-full lg:w-[80%] md:w-[60%] w-[90%]"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
              >
                Streamline your development process with our powerful tools and
                intuitive interface. Get from idea to launch in record time with
                AI-powered assistance.
              </motion.p>
              <motion.div
                className="flex gap-2 mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.9 }}
              >
                <HoverBorderGradient
                  containerClassName="rounded-full"
                  className="dark:bg-black bg-white text-black dark:text-white flex items-center space-x-2 px-6"
                  href="#"
                >
                  <span>Get Started</span>
                </HoverBorderGradient>
                <HoverBorderGradient
                  containerClassName="rounded-full"
                  className="dark:bg-black bg-white text-black dark:text-white flex items-center space-x-2 px-6"
                  href="#"
                >
                  <Play className="w-4 h-4" />
                  <span>Watch Demo</span>
                </HoverBorderGradient>
              </motion.div>
              <motion.div
                className="flex items-center gap-8 text-sm text-gray-600 dark:text-gray-300"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 1.1 }}
              >
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 text-yellow-500 fill-current"
                      />
                    ))}
                  </div>
                  <span>4.9/5 rating</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-blue-500" />
                  <span>50k+ users</span>
                </div>
              </motion.div>
            </motion.div>
          </div>
          <div className="md:absolute md:top-0 md:mt-0 mt-2 2xl:-right-52 xl:-right-72 sm:-right-80 overflow-hidden -skew-x-12 md:h-[44rem] md:[mask-image:radial-gradient(ellipse_80%_50%_at_100%_50%,#000_70%,transparent_110%)] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_110%)]">
            <CpuArchitecture
              text="Agentic AI"
              className="[mask-image:radial-gradient(ellipse_55%_50%_at_50%_50%,#000_70%,transparent_95%)]"
            />
            <div className="absolute bottom-0 left-0 right-0 -z-10 top-0 dark:bg-[repeating-linear-gradient(135deg,#131313_0px_1px,transparent_1px_16px)] bg-[repeating-linear-gradient(135deg,#d6d6d6_0px_1px,transparent_1px_16px)] [mask-image:radial-gradient(ellipse_35%_50%_at_50%_50%,#000_70%,transparent_95%)]"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
