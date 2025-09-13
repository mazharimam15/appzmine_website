
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ServicesMegamenu } from "./services-megamenu";
import { AnimatedThemeToggler } from "@/components/magicui/animated-theme-toggler";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import React, { useState, useEffect } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HoverBorderGradient } from "../ui/hover-border-gradient";
import { ScrollArea } from "../ui/scroll-area";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";


const services = [
    { title: "AI Development", href: "/services/ai-development" },
    { title: "AI Consulting", href: "/services/ai-consulting" },
    { title: "Blockchain Development", href: "/services/blockchain-development" },
    { title: "Custom Software Development", href: "/services/custom-software-development" },
    { title: "Enterprise Software", href: "/services/enterprise-software-development" },
    { title: "Web Application Development", href: "/services/web-application-development" },
    { title: "Software Testing & QA", href: "/services/software-testing-and-qa" },
    { title: "Software Integration", href: "/services/software-integration" },
    { title: "API Development & Integration", href: "/services/api-development-and-integration" },
    { title: "Software Product Development", href: "/services/software-product-development" },
    { title: "Software Maintenance & Support", href: "/services/software-maintenance-and-support" },
    // Home page services
    { title: "MERN & MEAN Stack", href: "/services/mern-mean-stack-development"},
    { title: "AI/ML & Computer Vision", href: "/services/ai-ml-solutions"},
    { title: "Blockchain & Smart Contracts", href: "/services/blockchain-smart-contracts"},
    { title: "React Native & Flutter", href: "/services/react-native-flutter-apps"},
    { title: "Agentic AI Systems", href: "/services/agentic-ai-systems"},
    { title: "Custom LLM Integration", href: "/services/custom-llm-integration"},
    { title: "Database Architecture", href: "/services/database-architecture"},
    { title: "APIs & Microservices", href: "/services/api-microservices"},
    { title: "Cloud & DevOps", href: "/services/cloud-devops"},
  ];

export function Header() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [hasMounted, setHasMounted] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    setHasMounted(true);
    
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); 

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!hasMounted) {
    return (
      <header className="fixed top-0 left-0 right-0 z-50 py-4">
          <div className="container mx-auto px-4 md:px-8 lg:px-16">
            <div className="flex items-center justify-between p-0">
               {/* Skeleton or initial static layout */}
            </div>
          </div>
      </header>
    );
  }

  return (
    <motion.header 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled ? 'py-2' : 'py-4'
      )}
    >
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        <motion.div
          layout
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className={cn(
            "flex items-center justify-between rounded-full transition-all duration-300",
            isScrolled ? 'bg-background/80 dark:bg-neutral-900/60 backdrop-blur-md border shadow-lg dark:shadow-black/20 p-2' : 'bg-transparent p-0'
          )}
        >
          <div className="flex items-center flex-1 md:flex-none">
            <Link href="/" className="flex items-center gap-2 pl-2">
              <img src="https://cdn.builder.io/api/v1/image/assets%2Fdc128ae87ac540329101178fcb686138%2Fef1f46c00cf34c83ad1842ecf0a048a8?format=webp&width=96" alt="Appzmine logo" width={40} height={40} />
              <motion.span layout="position" className="font-headline text-lg font-bold">Appzmine</motion.span>
            </Link>
          </div>
          
          <motion.nav 
            layout 
            className="hidden items-center gap-1 bg-muted/50 rounded-full border border-border/80 px-2 py-1 md:flex"
          >
            <ServicesMegamenu />
            <Button asChild variant="ghost" size="sm" className="rounded-full">
              <Link href="/about">About Us</Link>
            </Button>
            <Button asChild variant="ghost" size="sm" className="rounded-full">
              <Link href="/blog/new">Blog</Link>
            </Button>
            <Button asChild variant="ghost" size="sm" className="rounded-full">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </motion.nav>

          <div className="flex items-center gap-2 flex-1 md:flex-none justify-end">
            <div className="hidden md:flex">
              <HoverBorderGradient
                containerClassName="rounded-full"
                as={Link}
                href="/contact"
                className="dark:bg-black bg-white text-black dark:text-white flex items-center space-x-2 px-4 py-1.5 text-sm"
              >
                <span>Get a Quote</span>
              </HoverBorderGradient>
            </div>
            <AnimatedThemeToggler />
            <div className="md:hidden">
              <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger asChild>
                    <Button variant="outline" size="icon" className="rounded-full">
                        <Menu className="h-5 w-5" />
                        <span className="sr-only">Open menu</span>
                    </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-full max-w-sm bg-background p-0 flex flex-col">
                    <div className="p-4 border-b">
                        <Link href="/" className="flex items-center gap-2" onClick={() => setIsOpen(false)}>
                            <img src="https://cdn.builder.io/api/v1/image/assets%2Fdc128ae87ac540329101178fcb686138%2Fef1f46c00cf34c83ad1842ecf0a048a8?format=webp&width=96" alt="Appzmine logo" width={40} height={40} />
                            <span className="font-headline text-lg font-bold">Appzmine</span>
                        </Link>
                    </div>
                    <ScrollArea className="flex-grow">
                        <div className="p-4 pt-0">
                            <Link href="/about" className="block py-3 text-base font-medium" onClick={() => setIsOpen(false)}>
                                About Us
                            </Link>
                            <Accordion type="single" collapsible className="w-full">
                                <AccordionItem value="services" className="border-b-0">
                                    <AccordionTrigger className="text-base font-medium py-3">Services</AccordionTrigger>
                                    <AccordionContent>
                                        <div className="flex flex-col gap-1 pl-4">
                                            {services.sort((a,b) => a.title.localeCompare(b.title)).map(service => (
                                                <Link key={service.href} href={service.href} className="block py-2 text-muted-foreground hover:text-foreground rounded-md px-2 -mx-2" onClick={() => setIsOpen(false)}>
                                                    {service.title}
                                                </Link>
                                            ))}
                                        </div>
                                    </AccordionContent>
                                </AccordionItem>
                            </Accordion>
                            <Link href="/blog/new" className="block py-3 text-base font-medium" onClick={() => setIsOpen(false)}>
                                Blog
                            </Link>
                            <Link href="/contact" className="block py-3 text-base font-medium" onClick={() => setIsOpen(false)}>
                                Contact Us
                            </Link>
                        </div>
                    </ScrollArea>
                    <div className="p-4 mt-auto border-t">
                        <HoverBorderGradient
                            containerClassName="rounded-full w-full"
                            as={Link}
                            href="/contact"
                            className="dark:bg-black bg-white text-black dark:text-white flex items-center justify-center space-x-2 w-full"
                            onClick={() => setIsOpen(false)}
                          >
                            <span>Get a Quote</span>
                          </HoverBorderGradient>
                    </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.header>
  );
}
