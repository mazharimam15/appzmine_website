
"use client";

import Link from "next/link";
import React from "react";
import { ChevronDown, Code, Smartphone, Globe, Shield, Cog, Zap, Package, Wrench, Blocks, BrainCircuit, Bot, GitBranch, LineChart, Server, Lightbulb, Building, TestTube2, Puzzle, Webhook, FileText, AppWindow, Coins, Link2, Wallet, Database, Milestone, Cloud } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const allServices = [
  {
    title: "AI Development",
    description: "Custom AI solutions to automate and innovate",
    href: "/services/ai-development",
    icon: BrainCircuit,
  },
  {
    title: "AI Consulting",
    description: "Strategic guidance for AI adoption",
    href: "/services/ai-consulting",
    icon: Lightbulb,
  },
  {
    title: "Blockchain Development",
    description: "dApps, smart contracts, and NFT marketplaces",
    href: "/services/blockchain-development",
    icon: Blocks,
  },
  {
    title: "Web Application Development",
    description: "Responsive and dynamic web applications",
    href: "/services/web-application-development",
    icon: Globe,
  },
  {
    title: "Custom Software Development",
    description: "Bespoke software for your unique needs",
    href: "/services/custom-software-development",
    icon: Code,
  },
  {
    title: "Enterprise Software",
    description: "Robust solutions for large organizations",
    href: "/services/enterprise-software-development",
    icon: Building,
  },
  {
    title: "Software Testing & QA",
    description: "Ensuring your software is bug-free and reliable",
    href: "/services/software-testing-and-qa",
    icon: TestTube2,
  },
  {
    title: "Software Integration",
    description: "Connecting systems for a cohesive IT ecosystem",
    href: "/services/software-integration",
    icon: Puzzle,
  },
  {
    title: "API Development & Integration",
    description: "Building reliable APIs for seamless integration",
    href: "/services/api-development-and-integration",
    icon: Webhook,
  },
  {
    title: "Software Product Development",
    description: "From concept to market-ready product",
    href: "/services/software-product-development",
    icon: Package,
  },
  {
    title: "Maintenance & Support",
    description: "Keeping your software up-to-date and smooth",
    href: "/services/software-maintenance-and-support",
    icon: Wrench,
  },
];

const homePageServices = [
  {
    title: "MERN & MEAN Stack",
    description: "Full-stack JavaScript applications",
    href: "/services/mern-mean-stack-development",
    icon: Code,
  },
  {
    title: "AI/ML & Computer Vision",
    description: "Intelligent models and vision systems",
    href: "/services/ai-ml-solutions",
    icon: BrainCircuit,
  },
  {
    title: "Blockchain & Smart Contracts",
    description: "Decentralized applications and contracts",
    href: "/services/blockchain-smart-contracts",
    icon: Blocks,
  },
  {
    title: "React Native & Flutter",
    description: "Cross-platform mobile apps",
    href: "/services/react-native-flutter-apps",
    icon: Smartphone,
  },
  {
    title: "Agentic AI Systems",
    description: "Autonomous AI agents for complex tasks",
    href: "/services/agentic-ai-systems",
    icon: Bot,
  },
  {
    title: "Custom LLM Integration",
    description: "Fine-tuning and integrating large language models",
    href: "/services/custom-llm-integration",
    icon: Milestone,
  },
  {
    title: "Database Architecture",
    description: "Scalable SQL & NoSQL database solutions",
    href: "/services/database-architecture",
    icon: Database,
  },
  {
    title: "APIs & Microservices",
    description: "Reliable APIs and microservice architecture",
    href: "/services/api-microservices",
    icon: Webhook,
  },
  {
    title: "Cloud & DevOps",
    description: "CI/CD pipelines and cloud infrastructure",
    href: "/services/cloud-devops",
    icon: Cloud,
  },
]


const MenuItem = ({ href, icon: Icon, title, description, className }: { href: string; icon: React.ElementType; title: string; description: string; className?: string }) => (
    <DropdownMenuItem asChild className="p-0 focus:bg-transparent cursor-pointer">
        <Link href={href} className={cn("group flex items-start gap-3 p-2 rounded-lg hover:bg-accent/50 transition-all duration-200 focus:bg-accent/50 outline-none w-full", className)}>
            <div className="p-2 rounded-lg bg-primary/10 transition-colors duration-200 mt-1">
                <Icon className="h-5 w-5 text-primary" />
            </div>
            <div>
                <p className="font-semibold text-sm text-foreground">{title}</p>
                <p className="text-xs text-muted-foreground">{description}</p>
            </div>
        </Link>
    </DropdownMenuItem>
);


export function ServicesMegamenu() {
  const [open, setOpen] = React.useState(false);
  
  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="group flex items-center gap-1 transition-all duration-200 data-[state=open]:bg-accent/50 focus-visible:ring-0 focus-visible:ring-offset-0" onMouseEnter={() => setOpen(true)}>
          Services
          <ChevronDown className={cn("h-4 w-4 transition-transform duration-200", open && "rotate-180")} />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent 
        className="w-[800px] p-4 bg-background/95 backdrop-blur-sm border shadow-2xl" 
        align="center"
        onMouseLeave={() => setOpen(false)}
        sideOffset={10}
      >
        <div className="grid grid-cols-3 gap-x-4">
            <div className="col-span-2">
                <p className="px-2 pb-2 text-xs font-semibold text-muted-foreground tracking-wider uppercase">Our Core Expertise</p>
                <div className="grid grid-cols-2 gap-x-2">
                    {homePageServices.map((service) => (
                        <MenuItem key={service.href} {...service} />
                    ))}
                </div>
            </div>
            <div className="col-span-1 border-l pl-4">
                 <p className="px-2 pb-2 text-xs font-semibold text-muted-foreground tracking-wider uppercase">All Solutions</p>
                 {allServices.slice(0,5).map((service) => (
                    <MenuItem key={service.href} {...service} />
                 ))}
                 <MenuItem 
                    href="/services" 
                    title="View All Services"
                    description="Explore our full range of offerings"
                    icon={Zap}
                 />
            </div>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
