
"use client";

import React from 'react';
import { Button } from "@/components/ui/button";
import Link from 'next/link';
import dynamic from 'next/dynamic';
// Lazy-load below-the-fold sections
const IndustriesCarousel = dynamic(() => import('@/components/services/industries-carousel').then(m => m.IndustriesCarousel));
const WhyChooseUs = dynamic(() => import('@/components/services/why-choose-us').then(m => m.WhyChooseUs));
const OurProcess = dynamic(() => import('@/components/services/our-process').then(m => m.OurProcess));
const FaqSection = dynamic(() => import('@/components/services/faq-section').then(m => m.FaqSection));
const WallOfLove = dynamic(() => import('@/components/services/wall-of-love').then(m => m.WallOfLove));
import { OffWhiteCardV2 } from "@/components/services/off-white-card-v2";
const ServiceCarouselGsap = dynamic(() => import('@/components/services/service-carousel-gsap').then(m => m.ServiceCarouselGsap), { ssr: false });
import Image from "next/image";
import type { ElementType, FC } from 'react';
// Import only the icons we actually use to reduce bundle size
import { Code, Lightbulb, Search, BrainCircuit, Users, BarChart, Award, GitBranch, Server, Shield, Database, Puzzle, Settings, BookOpen, Globe, Smartphone, Building, Cloud, Zap, TestTube2, Network, Wrench, Package, Rocket, Palette, Webhook, Bot, Cpu, Sparkles, LineChart, Milestone, Camera, ShieldCheck, Check, RadioTower, Hexagon, DatabaseZap, ArrowRightLeft, Workflow, Lock, Gauge, CircleSlash, ClipboardList, GanttChart, Notebook, Box } from 'lucide-react';
import { AiHeroSection } from "./ai-hero-section";
import { Card, CardContent } from "../ui/card";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPython, faAws, faDocker, faGitAlt, faJava, faOracle, faNodeJs, faGoogle } from '@fortawesome/free-brands-svg-icons';
import { HoverBorderGradient } from '../ui/hover-border-gradient';
import { ServiceCard } from '../shared/service-card';
import { SpiderNetSection } from '../about/spider-net-section';
import { VerticalServicesCarousel } from './vertical-services-carousel';


const iconMap: { [key: string]: ElementType | FC<any> } = {
  Code, Lightbulb, Search, BrainCircuit, Users, BarChart, Award, GitBranch, Server, Shield, Database, Puzzle, Settings, BookOpen, Globe, Smartphone, Building, Cloud, Zap, TestTube2, Network, Wrench, Package, Rocket, Palette, Webhook, Bot, Cpu, Sparkles, LineChart, Milestone, Camera, ShieldCheck, Check, RadioTower, Hexagon, DatabaseZap, ArrowRightLeft, Workflow, Lock, Gauge, CircleSlash, ClipboardList, GanttChart, Notebook, Box,
  faPython: (props) => <FontAwesomeIcon icon={faPython} {...props} />,
  faAws: (props) => <FontAwesomeIcon icon={faAws} {...props} />,
  faDocker: (props) => <FontAwesomeIcon icon={faDocker} {...props} />,
  faGitAlt: (props) => <FontAwesomeIcon icon={faGitAlt} {...props} />,
  faJava: (props) => <FontAwesomeIcon icon={faJava} {...props} />,
  faOracle: (props) => <FontAwesomeIcon icon={faOracle} {...props} />,
  faNodeJs: (props) => <FontAwesomeIcon icon={faNodeJs} {...props} />,
  faGoogle: (props) => <FontAwesomeIcon icon={faGoogle} {...props} />,
};

type Service = {
    title: string;
    description: string;
    icon: string;
    features?: string[];
}

type ServiceWithStringIcon = {
  title: string;
  description: string;
  icon: string;
};

type Achievement = {
    value: string;
    label: string;
}

type Faq = {
    question: string;
    answer: string;
}

type ProcessStep = {
    title: string;
    description: string;
    icon: string;
}

type WhyChooseUsReason = {
    title: string;
    description: string;
    icon: string;
}

type Industry = {
  title: string;
  description: string;
  image: string;
  imageHint: string;
}

type ConsultingServiceData = {
    id: string;
    name: string;
    icon: string;
    statusIcon: string;
    leftDescription: string;
    rightTitle: string;
    rightDescription: string;
};

export interface ServicePageProps {
  pageType?: string;
  hero: {
    title: string;
    subtitle: string;
    image: string;
    imageHint: string;
    backgroundComponent?: React.ReactNode;
  } | React.ReactNode,
  carouselServices: Service[],
  services: (ServiceWithStringIcon & { features?: string[] })[] | React.ReactNode,
  achievements: Achievement[],
  faqs: Faq[],
  belowHeroComponent?: React.ReactNode,
  whyChooseUs?: {
    title: string;
    reasons: WhyChooseUsReason[];
  },
  process?: {
    title: string;
    subtitle?: string;
    steps: ProcessStep[];
    image: string;
    imageHint: string;
    techBubbles: string[];
  },
  industries?: Industry[];
  consultingServicesData?: ConsultingServiceData[];
  techStackComponent?: React.ReactNode;
}

export function ServicePageClient({ pageType, hero, carouselServices, services, achievements, faqs, belowHeroComponent, whyChooseUs, process, consultingServicesData, techStackComponent }: ServicePageProps) {
  
  const isAiPage = pageType === 'ai-development' || pageType === 'ai-consulting';

  const HeroComponent = () => {
    if (React.isValidElement(hero)) {
        return hero;
    }
    
    if (typeof hero === 'object' && hero !== null && 'title' in hero) {
        if (isAiPage) {
          return <AiHeroSection />;
        }
        return (
          <section className="relative text-white py-20 lg:py-32 text-center overflow-hidden">
            <div className="absolute inset-0 bg-black/40 z-10" />
            <Image
                src={hero.image}
                alt={hero.imageHint}
                fill
                priority
                sizes="100vw"
                className="object-cover"
                data-ai-hint={hero.imageHint}
            />
            <div className="container mx-auto px-4 md:px-8 lg:px-16 relative z-20">
                <div className="max-w-5xl mx-auto">
                <h1 className="mb-6 text-shadow-lg">{hero.title}</h1>
                <p className="text-sm md:text-base text-white/90 max-w-4xl mx-auto mb-10 leading-relaxed text-shadow">{hero.subtitle}</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <HoverBorderGradient
                      containerClassName="rounded-full"
                      as={Link}
                      href="#services"
                      className="dark:bg-black bg-white text-black dark:text-white flex items-center space-x-2 px-6 py-3"
                    >
                      <span>Explore Services</span>
                    </HoverBorderGradient>
                    <HoverBorderGradient
                      containerClassName="rounded-full"
                      as={Link}
                      href="#contact"
                      className="dark:bg-black bg-white text-black dark:text-white flex items-center space-x-2 px-6 py-3"
                    >
                      <span>Get a Quote</span>
                    </HoverBorderGradient>
                </div>
                </div>
            </div>
          </section>
        );
    }
    return null;
  };
  
  const carouselServicesWithIcons = carouselServices.map(s => ({
    ...s,
    icon: React.createElement(iconMap[s.icon] || Code)
  }));

  const processWithIcons = process ? {
    ...process,
    steps: process.steps.map(s => ({...s, icon: React.createElement(iconMap[s.icon] || Code)}))
  } : undefined;

  const whyChooseUsWithIcons = whyChooseUs ? {
    ...whyChooseUs,
    reasons: whyChooseUs.reasons.map(r => ({...r, icon: React.createElement(iconMap[r.icon] || Code)}))
  } : undefined;

  const renderServicesSection = () => {
    if (React.isValidElement(services)) {
      return services;
    }
    if (Array.isArray(services)) {
       return (
        <section id="services" className="py-12">
            <div className="container mx-auto px-4 md:px-8 lg:px-16">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                {services.map((service, index) => {
                  return (
                      <div key={index} className="flex">
                           <ServiceCard
                                title={service.title}
                                description={service.description}
                                href={typeof hero === 'object' && hero !== null && 'title' in hero ? hero.title : '#'}
                                icon={service.icon}
                                features={service.features || []}
                            />
                      </div>
                  );
                })}
              </div>
            </div>
          </section>
       )
    }
    return null;
  }
  
  return (
    <div className="font-body relative">
      <div className="relative z-10">
        <HeroComponent />
        {belowHeroComponent}
        <ServiceCarouselGsap services={carouselServicesWithIcons} />

        {isAiPage && consultingServicesData && <AiServicesSection services={consultingServicesData.map(s => ({...s, statusIcon: React.createElement(iconMap[s.statusIcon] || Code)}))} initialServiceId={consultingServicesData?.[0].id} />}

        {renderServicesSection()}

        {/* Tech Stack Section */}
        {techStackComponent}
        
        <div className="space-y-12">
          {whyChooseUsWithIcons && <WhyChooseUs title={whyChooseUsWithIcons.title} reasons={whyChooseUsWithIcons.reasons} />}

          {processWithIcons && <OurProcess {...processWithIcons} />}
          
          <WallOfLove />

          <FaqSection faqs={faqs} />
        </div>
      </div>
    </div>
  );
}
