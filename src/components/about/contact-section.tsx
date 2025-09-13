
"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { AnimatedContent } from "../ui/animated-content";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { HoverBorderGradient } from "../ui/hover-border-gradient";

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

export function ContactSection() {
  return (
    <section id="contact" className="py-16 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        <AnimatedContent>
            <h2 className="text-3xl md:text-4xl text-center">Let’s Build the Future Together</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-center mt-4 mb-12">
            If you are looking for a trusted partner in web development, mobile applications, artificial intelligence, or blockchain, we are here to help. Share your ideas with us and we will work with you to bring them to reality.
            </p>
        </AnimatedContent>
        <div className="flex justify-center">
            <AnimatedContent delay={0.2} className="w-full max-w-2xl">
              <div className="card p-8 rounded-lg">
                <form className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="name" className="sr-only">Name</label>
                        <Input id="name" placeholder="Your Name" className="contact-form-input" />
                      </div>
                      <div>
                        <label htmlFor="email" className="sr-only">Email</label>
                        <Input id="email" type="email" placeholder="Your Email" className="contact-form-input" />
                      </div>
                  </div>
                  <div>
                      <label htmlFor="service" className="sr-only">Service</label>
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
                  <div>
                    <label htmlFor="subject" className="sr-only">Subject</label>
                    <Input id="subject" placeholder="Subject" className="contact-form-input" />
                  </div>
                  <div>
                    <label htmlFor="message" className="sr-only">Message</label>
                    <Textarea id="message" placeholder="Your Message" rows={6} className="contact-form-input" />
                  </div>
                  <HoverBorderGradient
                    containerClassName="rounded-full w-full"
                    as="button"
                    type="submit"
                    className="dark:bg-black bg-white text-black dark:text-white flex items-center justify-center space-x-2 w-full"
                  >
                    <span>Send Message</span>
                  </HoverBorderGradient>
                </form>
              </div>
            </AnimatedContent>
        </div>
      </div>
    </section>
  );
}
