
"use client";

import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  Layers,
  Bot,
  Blocks,
  Smartphone,
  Server,
  Wrench,
  CheckCircle,
} from "lucide-react";
import React from "react";

const reasons = [
  {
    title: "Full-Stack Expertise",
    description:
      "Our developers are proficient across the entire technology stack, ensuring seamless integration between frontend, backend, and database layers for optimal performance.",
    icon: <Layers />,
  },
  {
    title: "Cutting-Edge AI Integration",
    description:
      "We don't just build traditional applications - we integrate advanced AI capabilities that give your business intelligent automation and competitive advantages.",
    icon: <Bot />,
  },
  {
    title: "Blockchain Innovation",
    description:
      "Stay ahead of the curve with our blockchain development expertise. We build secure, decentralized solutions that ensure transparency and trust.",
    icon: <Blocks />,
  },
  {
    title: "Mobile-First Approach",
    description:
      "Every solution we develop is optimized for mobile devices, ensuring your users have exceptional experiences regardless of their platform.",
    icon: <Smartphone />,
  },
  {
    title: "Scalable Architecture",
    description:
      "Our applications are built to grow with your business. We design scalable systems that handle increased traffic and feature expansions effortlessly.",
    icon: <Server />,
  },
  {
    title: "24/7 Support",
    description:
      "Our commitment doesn't end at deployment. We provide ongoing support and maintenance to ensure your applications perform optimally around the clock.",
    icon: <Wrench />,
  },
];

const WhyChooseUsCard = ({
  reason,
  index,
}: {
  reason: (typeof reasons)[0];
  index: number;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="w-full"
    >
      <Card className="h-full rounded-2xl p-6 bg-card/80">
        <CardContent className="p-0 flex flex-col items-start text-left h-full">
          <div className="mb-4 w-12 h-12 flex items-center justify-center rounded-lg text-primary glass-icon bg-primary/10">
            {reason.icon}
          </div>
          <h3 className="text-xl font-bold font-headline mb-2">
            {reason.title}
          </h3>
          <p className="text-muted-foreground text-sm flex-grow">
            {reason.description}
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export function WhyChooseUsSection() {
  return (
    <section className="py-12">
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl">
            What Makes Us Different
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto mt-4">
            Our unique blend of comprehensive expertise, from full-stack development to pioneering AI and blockchain solutions, sets us apart. We are committed to delivering scalable, mobile-first applications with unwavering support.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reasons.map((reason, index) => (
              <WhyChooseUsCard key={index} reason={reason} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
