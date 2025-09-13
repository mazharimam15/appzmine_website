
"use client";
import NeuralNoise from "@/components/ui/neural-noise";
import { TimelineContent } from "@/components/ui/timeline-animation";
import VerticalCutReveal from "@/components/ui/vertical-cut-reveal";
import { useMediaQuery } from "@/hooks/use-media-query";
import { Play, Sparkles } from "lucide-react";
import { useRef, useState, useEffect } from "react";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";

export function NeutralHero() {
  const isMobile = useMediaQuery("(max-width: 992px)");
  const [isOpen, setIsOpen] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const revealVariants = {
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        delay: i * 0.4,
        duration: 0.5,
      },
    }),
    hidden: {
      filter: "blur(10px)",
      y: -20,
      opacity: 0,
    },
  };

  return (
    <section
      className=" min-h-screen relative pb-10 bg-cover bg-center bg-no-repeat bg-rly-dark"
      ref={heroRef}
    >
      <TimelineContent
        as="figure"
        className="absolute top-0 left-0 w-full h-full z-0"
        animationNum={5}
        timelineRef={heroRef}
        customVariants={revealVariants}
      >
        {isClient && <NeuralNoise />}
      </TimelineContent>

      <div className="relative z-10">
        <article className="xl:px-0 px-4 text-white py-32 w-fit max-w-4xl mx-auto text-center space-y-4">
          <h1 className="2xl:text-6xl sm:text-5xl text-4xl font-semibold text-white mb-6 capitalize">
            <VerticalCutReveal
              splitBy="words"
              staggerDuration={0.15}
              staggerFrom="first"
              reverse={true}
              containerClassName="justify-center"
              transition={{
                type: "spring",
                stiffness: 250,
                damping: 40,
                delay: 0.4, // After header (animationNum 0)
              }}
            >
              Professional MERN & MEAN Stack Development Services
            </VerticalCutReveal>
          </h1>

          <TimelineContent
            as="p"
            animationNum={1}
            timelineRef={heroRef}
            customVariants={revealVariants}
            className="2xl:max-w-3xl max-w-2xl mx-auto sm:text-base text-sm 2xl:text-lg"
          >
            Transform your business ideas into powerful web applications with our expert full-stack JavaScript development team. We specialize in building scalable, secure, and high-performance solutions using modern technology stacks.
          </TimelineContent>

          <TimelineContent
            as="div"
            animationNum={2}
            timelineRef={heroRef}
            customVariants={revealVariants}
            className="flex gap-2 mt-5 mx-auto w-fit"
          >
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <HoverBorderGradient
                  containerClassName="rounded-full"
                  as="button"
                  className="dark:bg-black bg-white text-black dark:text-white flex items-center space-x-2"
              >
                <Sparkles size={20} />
                <span>Get started</span>
              </HoverBorderGradient>
              <HoverBorderGradient
                  containerClassName="rounded-full"
                  as="button"
                  className="dark:bg-black bg-white text-black dark:text-white flex items-center space-x-2"
              >
                <span>Watch demo</span>
                <Play size={20} />
              </HoverBorderGradient>
            </div>
          </TimelineContent>

          <TimelineContent
            as="p"
            animationNum={3}
            timelineRef={heroRef}
            customVariants={revealVariants}
          >
            {" "}
          </TimelineContent>
        </article>
      </div>
    </section>
  );
}
