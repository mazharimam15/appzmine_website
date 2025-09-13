
"use client";

import { motion } from "framer-motion";
import { Lightbulb, ShieldCheck, User, BarChart, Handshake } from 'lucide-react';
import { AnimatedContent } from "../ui/animated-content";

const values = [
  { icon: Lightbulb, title: "Innovation", description: "We believe in innovation and creativity." },
  { icon: ShieldCheck, title: "Integrity", description: "We stand for integrity and transparency." },
  { icon: User, title: "Client-Centric", description: "We keep clients at the center of everything we do." },
  { icon: BarChart, title: "Scalability", description: "We build solutions that scale and last." },
  { icon: Handshake, title: "Partnership", description: "We focus on building long term partnerships, not just projects." },
];

export function ValuesSection() {

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1 },
  };

  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        <AnimatedContent>
            <h2 className="text-3xl md:text-4xl text-center mb-12">Our Values</h2>
        </AnimatedContent>
        <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
        >
          {values.map((value, index) => {
            const Icon = value.icon;
            return(
            <motion.div key={index} variants={itemVariants} className="p-6 rounded-lg bg-card border border-border flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-lg glass-icon bg-primary/10 flex items-center justify-center text-primary">
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold mb-1">{value.title}</h3>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </div>
            </motion.div>
          )})}
        </motion.div>
      </div>
    </section>
  );
}
