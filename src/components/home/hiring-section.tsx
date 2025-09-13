
"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { HoverBorderGradient } from "../ui/hover-border-gradient";
import ScrollReveal from "../ui/ScrollReveal";

const hiringOptions = [
  {
    title: "Project-Based Hiring",
    description: "Get a dedicated team for your project from start to finish. Ideal for well-defined scopes and timelines.",
    features: ["Fixed cost and timeline", "Dedicated project manager", "End-to-end development", "Ideal for MVPs"],
    cta: "Get a Quote",
  },
  {
    title: "Hourly Hiring",
    description: "Flexible hiring model for ongoing projects or when you need expertise on an hourly basis.",
    features: ["Pay-as-you-go", "Flexible scope", "Scale up or down easily", "Access to specialized skills"],
    cta: "Start Now",
  },
  {
    title: "Dedicated Team Hiring",
    description: "Extend your in-house team with our skilled developers. They work exclusively for you.",
    features: ["Full control over the team", "Seamless collaboration", "Long-term partnership", "Cost-effective"],
    cta: "Hire a Team",
  },
];

export function HiringSection() {
  return (
    <section className="py-12 bg-muted/30">
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <ScrollReveal>
            HIRE AS PER YOUR REQUIREMENT
          </ScrollReveal>
          <p className="text-sm md:text-base text-muted-foreground mt-4 max-w-3xl mx-auto">
            We offer flexible hiring models to suit your business needs, whether you need a dedicated team for a long-term project or an individual developer for a short-term task.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {hiringOptions.map((option, index) => (
            <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="w-full"
            >
              <Card className="h-full rounded-2xl p-6 bg-card/80 flex flex-col">
                <CardContent className="p-0 flex flex-col items-start text-left h-full">
                  <h3 className="text-xl font-bold font-headline mb-4">
                    {option.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-6 flex-grow">
                    {option.description}
                  </p>
                  <ul className="space-y-3 mb-6 w-full">
                    {option.features.map((feature) => (
                       <li key={feature} className="flex items-center text-sm text-muted-foreground">
                         <CheckCircle className="h-4 w-4 mr-2 text-green-500" />
                         <span>{feature}</span>
                       </li>
                    ))}
                  </ul>
                  <HoverBorderGradient
                    containerClassName="rounded-full w-full"
                    as={Link}
                    href="#"
                    className="dark:bg-black bg-white text-black dark:text-white flex items-center justify-center space-x-2 w-full"
                  >
                    <span>{option.cta}</span>
                  </HoverBorderGradient>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
