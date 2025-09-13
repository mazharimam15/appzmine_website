
"use client";

import { motion } from "framer-motion";
import { AnimatedContent } from "../ui/animated-content";

const milestones = [
  { year: "2010", event: "Agency Founded" },
  { year: "2014", event: "First Enterprise Client" },
  { year: "2018", event: "Expanded to AI & Blockchain" },
  { year: "2022", event: "Crossed 100+ Team Members" },
];

export function TimelineSection() {

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section className="py-16 lg:py-24 bg-muted/30 relative">
        <div className="absolute inset-0 bg-line-pattern opacity-5 dark:opacity-10" />
        <div className="container mx-auto px-4 md:px-8 lg:px-16 relative">
            <AnimatedContent>
                <h2 className="text-3xl md:text-4xl text-center mb-16">Our History</h2>
            </AnimatedContent>

            <div className="relative">
                {/* Horizontal Line */}
                <div className="absolute top-1/2 left-0 w-full h-0.5 bg-border -translate-y-1/2"></div>
                
                <div className="relative grid grid-cols-2 md:grid-cols-4 gap-8">
                    {milestones.map((milestone, index) => (
                        <motion.div 
                            key={index}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.5 }}
                            variants={itemVariants}
                            className="flex flex-col items-center text-center"
                        >
                            {/* Dot on the timeline */}
                            <div className="w-4 h-4 rounded-full bg-primary border-4 border-background mb-4 z-10"></div>
                            <p className="font-bold text-lg">{milestone.year}</p>
                            <p className="text-muted-foreground text-sm">{milestone.event}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    </section>
  );
}
