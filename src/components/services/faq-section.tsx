
"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";

interface Faq {
  question: string;
  answer: string;
}

interface FaqSectionProps {
  faqs?: Faq[];
}

const defaultFaqs: Faq[] = [
    {
      question: "What technologies do you specialize in?",
      answer: "We specialize in full-stack JavaScript development using MERN stack (MongoDB, Express.js, React, Node.js) and MEAN stack (MongoDB, Express.js, Angular, Node.js). Our expertise also includes AI/ML solutions with Python, TensorFlow, and OpenCV, blockchain development with Solidity and Web3, and cross-platform mobile apps using React Native and Flutter."
    },
    {
      question: "How long does it take to develop a web application?",
      answer: "Project timelines vary based on complexity and requirements. Simple web applications typically take 6-8 weeks, while complex full-stack applications with AI integration can take 12-20 weeks from concept to deployment. We provide detailed project timelines and milestones during the planning phase to ensure transparency."
    },
    {
      question: "Do you provide ongoing support after launch?", 
      answer: "Yes, we offer comprehensive post-launch support including 24/7 technical support, regular maintenance, security updates, performance optimization, bug fixes, and feature enhancements. Our support packages are designed to keep your applications running smoothly and securely."
    },
    {
      question: "Can you integrate AI features into existing applications?",
      answer: "Absolutely! We specialize in enhancing existing applications with AI capabilities including chatbots, recommendation systems, predictive analytics, computer vision features, natural language processing, and automated workflows. Our team can assess your current system and implement AI features seamlessly."
    },
    {
      question: "What makes your blockchain development different?",
      answer: "Our blockchain team focuses on practical business applications and real-world value rather than just technical implementation. We develop smart contracts, DeFi platforms, NFT marketplaces, and cryptocurrency solutions that provide measurable ROI. We ensure security, scalability, and compliance with industry standards."
    },
    {
      question: "What is your development process?",
      answer: "We follow an agile development methodology with 5 key phases: Discovery & Planning, Design & Architecture, Development & Testing, Deployment & Launch, and ongoing Support & Maintenance. We provide regular updates and involve clients in the process to ensure the final product meets their expectations."
    },
    {
      question: "Do you develop mobile apps for both iOS and Android?",
      answer: "Yes, we develop mobile applications for both iOS and Android platforms. We specialize in cross-platform development using React Native and Flutter, which allows us to create apps that work seamlessly on both platforms while reducing development time and costs."
    },
    {
      question: "What AI and machine learning services do you offer?",
      answer: "We offer comprehensive AI/ML services including custom machine learning model development, computer vision applications using OpenCV, natural language processing (NLP), predictive analytics, AI chatbots, recommendation systems, and large language model (LLM) integration for businesses."
    }
];

export function FaqSection({ faqs = defaultFaqs }: FaqSectionProps) {
    const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <motion.section 
      className="py-12 relative"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
    >
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        <motion.div className="text-center mb-12" variants={itemVariants}>
          <h2 className="text-3xl md:text-4xl font-bold font-headline">
            Frequently Asked Questions
          </h2>
        </motion.div>
        <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="w-full space-y-4">
              {faqs.map((faq, index) => (
                <motion.div key={index} variants={itemVariants}>
                  <AccordionItem
                    value={`item-${index}`}
                    className="border-b-0 rounded-xl border border-white/10 bg-white/5 dark:bg-white/5 backdrop-blur-md shadow-sm"
                  >
                    <AccordionTrigger className="px-5 md:px-6 py-4 font-medium text-foreground hover:no-underline text-left">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="px-5 md:px-6 pb-5 text-muted-foreground">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              ))}
            </Accordion>
          </div>
      </div>
    </motion.section>
  );
}
