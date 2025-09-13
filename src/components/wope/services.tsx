
"use client";

import { motion } from 'framer-motion';

const services = [
  { title: "Strategy", description: "We define your digital strategy to create a strong foundation for your online presence." },
  { title: "Product Design", description: "We design beautiful and functional digital products that are intuitive and easy to use." },
  { title: "Development", description: "We build high-performance websites and applications that are fast, secure, and scalable." },
  { title: "Marketing", description: "We help you reach your target audience and grow your business through various marketing channels." },
];

export function WopeServices() {
  return (
    <section className="py-24 md:py-32 bg-[hsl(var(--wope-background))]">
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        <h2 className="text-4xl md:text-5xl font-syne font-bold mb-16">What we're good at</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="border-t border-neutral-700 pt-6"
            >
              <h3 className="text-2xl font-syne font-medium mb-4">{service.title}</h3>
              <p className="text-neutral-400">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
