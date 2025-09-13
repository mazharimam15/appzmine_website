
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from 'next/image';
import Link from 'next/link';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { cn } from "@/lib/utils";
import type { ElementType } from "react";
import { CheckCircle } from "lucide-react";
import { HoverBorderGradient } from "../ui/hover-border-gradient";

interface ServicePageLayoutProps {
  title: string;
  icon: ElementType;
  description: string;
  details: { title: string; content: string }[];
  caseStudy: {
    client: string;
    challenge: string;
    solution: string;
    image: string;
    imageHint: string;
  };
  pricing: {
    plan: string;
    price: string;
    features: string[];
  }[];
  faqs: { q: string; a: string }[];
}

export function ServicePageLayout({ title, icon: Icon, description, details, caseStudy, pricing, faqs }: ServicePageLayoutProps) {
  return (
    <div className="bg-background font-body">
      {/* Hero Section */}
      <section className="bg-muted/30 py-20 lg:py-32">
        <div className="container mx-auto px-4 md:px-8 lg:px-16 text-center">
          <div className={cn("mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-golden-gradient text-primary-foreground")}>
            <Icon className="h-8 w-8" />
          </div>
          <h1 className="mb-4">{title}</h1>
          <p className="text-sm md:text-base text-muted-foreground max-w-3xl mx-auto">{description}</p>
        </div>
      </section>

      {/* Details Section */}
      <section className="py-20 lg:py-24">
        <div className="container mx-auto px-4 md:px-8 lg:px-16">
          <div className="grid md:grid-cols-3 gap-8">
            {details.map((detail, index) => (
              <div key={index}>
                <h3 className="mb-2">{detail.title}</h3>
                <p className="text-muted-foreground">{detail.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Case Study Section */}
      <section className="bg-muted/30 py-20 lg:py-24">
        <div className="container mx-auto px-4 md:px-8 lg:px-16">
          <div className="text-center mb-12">
            <h2>Success Story</h2>
            <p className="text-sm md:text-base text-muted-foreground mt-2">See our solutions in action.</p>
          </div>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
             <div className="relative aspect-video rounded-lg overflow-hidden group">
                 <Image src={caseStudy.image} alt={`Case study for ${caseStudy.client}`} fill className="rounded-lg object-cover transition-transform duration-300 group-hover:scale-105" data-ai-hint={caseStudy.imageHint} />
             </div>
            <div>
              <Badge className="mb-4">{caseStudy.client}</Badge>
              <h3 className="mb-4">The Challenge</h3>
              <p className="text-muted-foreground mb-6">{caseStudy.challenge}</p>
              <h3 className="mb-4">Our Solution</h3>
              <p className="text-muted-foreground">{caseStudy.solution}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Blank Section */}
      <section className="py-20 lg:py-24">
        <div className="container mx-auto px-4 md:px-8 lg:px-16">
          {/* This is the blank section */}
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 lg:py-24">
        <div className="container mx-auto px-4 md:px-8 lg:px-16">
          <div className="text-center mb-12">
            <h2>Flexible Pricing Plans</h2>
            <p className="text-sm md:text-base text-muted-foreground mt-2">Choose the plan that's right for you.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricing.map((plan, index) => (
              <Card key={index} className={plan.plan === 'Business' ? 'border-primary border-2 relative' : ''}>
                {plan.plan === 'Business' && <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">Most Popular</Badge>}
                <CardHeader>
                  <CardTitle className="text-xl md:text-2xl font-headline">{plan.plan}</CardTitle>
                  <p className="text-4xl font-bold">{plan.price}</p>
                </CardHeader>
                <CardContent className="flex flex-col h-full">
                  <ul className="space-y-3 mb-6 flex-grow">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <HoverBorderGradient
                    containerClassName="rounded-full w-full"
                    as="button"
                    className="dark:bg-black bg-white text-black dark:text-white flex items-center justify-center space-x-2 w-full"
                  >
                    <span>Get Started</span>
                  </HoverBorderGradient>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* FAQ Section */}
      <section className="bg-muted/30 py-20 lg:py-24">
        <div className="container mx-auto px-4 md:px-8 lg:px-16 max-w-3xl">
          <div className="text-center mb-12">
            <h2>Frequently Asked Questions</h2>
          </div>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem value={`item-${index}`} key={index}>
                <AccordionTrigger className="text-base md:text-lg font-semibold text-left">{faq.q}</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

    </div>
  );
}
