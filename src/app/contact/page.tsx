"use client";

import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const services = [
  "MERN & MEAN Stack Development",
  "AI/ML Solutions & Computer Vision",
  "Blockchain Development & Smart Contracts",
  "React Native & Flutter Apps",
  "Advanced Agentic AI Systems",
  "Custom LLM Integration",
  "Scalable Database Architecture",
  "RESTful API & Microservices",
  "Cloud Deployment & DevOps",
  "Software Training",
  "IT Infrastructure & AMC",
  "ELV & Network Management",
];

const AnimatedShape = ({ className, delay }: { className: string, delay: number }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.5 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 1, delay: delay, ease: "anticipate" }}
    className={className}
  />
);

const ContactPage = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-hidden py-24">
      {/* Animated Background Shapes */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <AnimatedShape className="absolute top-[10%] left-[5%] w-48 h-48 bg-primary/5 rounded-full blur-3xl" delay={0.1} />
        <AnimatedShape className="absolute top-[20%] right-[10%] w-64 h-64 bg-secondary/5 rounded-full blur-3xl" delay={0.3} />
        <AnimatedShape className="absolute bottom-[15%] left-[20%] w-40 h-40 bg-primary/10 rounded-full blur-3xl" delay={0.5} />
        <AnimatedShape className="absolute bottom-[5%] right-[5%] w-56 h-56 bg-secondary/10 rounded-lg -rotate-45 blur-3xl" delay={0.7} />
      </div>

      <div className="container mx-auto px-4 md:px-8 lg:px-16 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center"
        >
          <motion.h1
            variants={itemVariants}
            className="mb-4"
          >
            Get in Touch
          </motion.h1>
          <motion.p
            variants={itemVariants}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            We’re here to help and answer any question you might have. We look forward to hearing from you.
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-20 grid lg:grid-cols-2 gap-16 items-start"
        >
          {/* Contact Information */}
          <motion.div variants={itemVariants} className="space-y-8">
            <h2 className="text-3xl">Contact Information</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="glass-icon p-3 rounded-full">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold">Our Offices</h4>
                  <p className="text-muted-foreground mt-1">Nagpur, India & Dubai, UAE</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="glass-icon p-3 rounded-full">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold">Email Us</h4>
                  <p className="text-muted-foreground mt-1">info@appzmine.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="glass-icon p-3 rounded-full">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font.semibold">Call Us</h4>
                  <p className="text-muted-foreground mt-1">+971 585 596269</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div variants={itemVariants}>
            <div className="card p-8 rounded-lg">
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium">Name</label>
                    <Input id="name" placeholder="Your Name" className="contact-form-input" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium">Email</label>
                    <Input id="email" type="email" placeholder="Your Email" className="contact-form-input" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="service" className="text-sm font-medium">Service</label>
                   <Select>
                    <SelectTrigger id="service" className="contact-form-input">
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                    <SelectContent>
                      {services.map((service) => (
                        <SelectItem key={service} value={service.toLowerCase().replace(/ /g, '-')}>{service}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                    <label htmlFor="subject" className="text-sm font-medium">Subject</label>
                    <Input id="subject" placeholder="Subject" className="contact-form-input" />
                </div>
                <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium">Message</label>
                    <Textarea id="message" placeholder="Your Message" rows={6} className="contact-form-input" />
                </div>
                <div className="text-right">
                    <HoverBorderGradient
                        containerClassName="rounded-full"
                        className="dark:bg-black bg-white text-black dark:text-white flex items-center space-x-2 px-6"
                    >
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                    </HoverBorderGradient>
                </div>
              </form>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default ContactPage;
