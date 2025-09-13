
"use client";

import React, { useRef, useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { DollarSign, Shuffle, Building, Award, Wrench, MessageCircle, BarChart, BrainCircuit, Users, Rocket, Palette, TestTube2, Layers, Cpu, Shield, Zap, GitBranch } from 'lucide-react';

const defaultReasons = [
  {
    title: 'Cost-effective Development',
    description: 'Our streamlined processes and experienced team deliver high-quality blockchain solutions without breaking the bank. We optimize resources and timelines, ensuring maximum value for your investment.',
    icon: React.createElement(DollarSign)
  },
  {
    title: 'Agile Development Process',
    description: 'We employ iterative, flexible methodologies that adapt to changing requirements. Our agile approach ensures rapid prototyping, continuous feedback integration, and timely delivery of functional products.',
    icon: React.createElement(Shuffle)
  },
  {
    title: 'Cross Industry Experience',
    description: 'Our diverse portfolio spans multiple sectors, providing invaluable insights for your project. We leverage industry-specific knowledge to create blockchain solutions that address unique challenges across verticals.',
    icon: React.createElement(Building)
  },
  {
    title: 'Technical Excellence',
    description: 'Our team of certified blockchain experts stays at the forefront of technology advancements. We employ best practices, cutting-edge tools, and robust security measures to deliver superior, future-proof solutions.',
    icon: React.createElement(Award)
  },
  {
    title: 'Customized Solutions',
    description: 'We don’t believe in one-size-fits-all. Our solutions are tailored to your specific needs, ensuring perfect alignment with your business goals and seamless integration with existing systems.',
    icon: React.createElement(Wrench)
  },
  {
    title: 'Great Communication Skills',
    description: 'We prioritize clear, consistent communication throughout the development process. Our team excels at translating complex technical concepts into understandable terms, fostering productive collaboration and transparency.',
    icon: React.createElement(MessageCircle)
  },
];

const ReasonCard = ({ reason }: { reason: typeof defaultReasons[0] }) => {
    return (
        <Card
            className="w-full rounded-2xl overflow-hidden transition-all duration-300 p-6 h-full bg-card/80"
        >
          <div className="flex flex-col h-full">
              <CardHeader className="p-0 mb-4 flex-row justify-between items-start">
                  <CardTitle className="text-xl pr-4">{reason.title}</CardTitle>
                  <div className="text-primary flex-shrink-0 w-5 h-5">{reason.icon}</div>
              </CardHeader>
              <CardContent className="p-0">
                  <p className="text-muted-foreground">{reason.description}</p>
              </CardContent>
          </div>
        </Card>
    )
}

interface WhyChooseUsProps {
  title?: string;
  reasons?: { title: string; description: string; icon: React.ReactNode; }[];
}


export function WhyChooseUs({ title = "Why Us?", reasons = defaultReasons }: WhyChooseUsProps) {
  return (
    <section className="py-12">
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        <div className="mb-12 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl">{title}</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <ReasonCard key={index} reason={reason} />
          ))}
        </div>
      </div>
    </section>
  );
}
