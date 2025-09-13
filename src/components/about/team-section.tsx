
"use client";

import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { Linkedin } from "lucide-react";
import Link from "next/link";
import { AnimatedContent } from "../ui/animated-content";
import { motion } from "framer-motion";

const teamMembers = [
  { name: 'John Doe', role: 'Founder & CEO', image: 'https://picsum.photos/400/400?random=1', hint: 'male professional portrait' },
  { name: 'Jane Smith', role: 'Lead Developer', image: 'https://picsum.photos/400/400?random=2', hint: 'female developer portrait' },
  { name: 'Peter Jones', role: 'Project Manager', image: 'https://picsum.photos/400/400?random=3', hint: 'male project manager' },
  { name: 'Mary Johnson', role: 'UI/UX Designer', image: 'https://picsum.photos/400/400?random=4', hint: 'female designer portrait' },
  { name: 'David Williams', role: 'AI Specialist', image: 'https://picsum.photos/400/400?random=5', hint: 'male data scientist' },
  { name: 'Sarah Miller', role: 'Blockchain Expert', image: 'https://picsum.photos/400/400?random=6', hint: 'female blockchain professional' },
];

const TeamMemberCard = ({ member, index }: { member: typeof teamMembers[0], index: number }) => {
  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { duration: 0.5, delay: index * 0.1 }
    },
  };

  return (
    <motion.div
      variants={cardVariants}
      className="w-full"
    >
      <Card className="group overflow-hidden rounded-xl bg-card border-border/50 text-center transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
        <CardContent className="p-0">
          <div className="relative h-64 w-full overflow-hidden">
            <Image
              src={member.image}
              alt={member.name}
              fill
              className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
              data-ai-hint={member.hint}
              sizes="(max-width: 768px) 50vw, 33vw"
            />
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          </div>
          <div className="p-6 relative">
             <div className="absolute -top-8 left-1/2 -translate-x-1/2">
                <Link href="#" className="h-12 w-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:bg-primary/90">
                    <Linkedin className="w-5 h-5" />
                </Link>
             </div>
             <div className="pt-6">
                <h3 className="font-bold text-lg">{member.name}</h3>
                <p className="text-sm text-primary">{member.role}</p>
             </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}


export function TeamSection() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        <AnimatedContent>
            <h2 className="text-3xl md:text-4xl text-center mb-4">Meet the Minds Behind the Code</h2>
            <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12">
            Our team is made up of developers, designers, and innovators who care about creating meaningful digital experiences. We work as partners with our clients and believe that strong collaboration is the key to every successful project.
            </p>
        </AnimatedContent>
        
        <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
        >
            {teamMembers.map((member, index) => (
              <TeamMemberCard key={index} member={member} index={index} />
            ))}
        </motion.div>
      </div>
    </section>
  );
}
