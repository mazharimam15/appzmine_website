
"use client"

import * as React from "react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel"
import { cn } from "@/lib/utils";

const processSteps = [
    {
        step: "01",
        title: "Discovery and Strategy",
        description: "We begin by understanding your vision, goals, and requirements. Our team conducts thorough research to define the project scope, identify challenges, and create a strategic roadmap for a successful blockchain solution."
    },
    {
        step: "02",
        title: "Design and Architecture",
        description: "Creating detailed system blueprints, including data structures, smart contract logic, and network topology. Focuses on scalability, security, and interoperability. Defines user interfaces, APIs, and integration points with existing systems."
    },
    {
        step: "03",
        title: "Development",
        description: "Coding smart contracts, building decentralized applications (dApps), and implementing blockchain functionality. Involves iterative development, code reviews, and continuous integration. Emphasizes adherence to best practices and security standards."
    },
    {
        step: "04",
        title: "Testing and QA",
        description: "Rigorous testing of smart contracts, network performance, and user interfaces. Includes unit testing, integration testing, and security audits. Simulates various scenarios to ensure robustness and identifies potential vulnerabilities."
    },
    {
        step: "05",
        title: "Deployment",
        description: "Launching the blockchain solution across distributed networks. Managing the deployment process and integrating with existing systems or services. Involves careful orchestration of nodes, wallets, and other components."
    },
    {
        step: "06",
        title: "Maintenance and Support",
        description: "Providing ongoing maintenance, monitoring, and support to ensure the long-term success of your blockchain solution. We offer regular updates, security patches, and technical assistance to keep your application running smoothly."
    }
];

export function OurProcessCarousel() {
  const [api, setApi] = React.useState<CarouselApi>()
  const [current, setCurrent] = React.useState(0)
  
  React.useEffect(() => {
    if (!api) {
      return
    }
    setCurrent(api.selectedScrollSnap())
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap())
    })
  }, [api])

  return (
    <section className="py-16 lg:py-24 text-foreground">
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        <Carousel setApi={setApi} className="w-full" opts={{
            align: "start",
            loop: true,
        }}>
            <div className="flex flex-col md:flex-row justify-between md:items-center mb-12 gap-4">
                <div>
                    <h2 className="text-3xl md:text-4xl font-bold font-headline">Our Process</h2>
                </div>
                <div className="flex gap-4 items-center">
                    <CarouselPrevious className="static translate-y-0 w-12 h-12 bg-white/10 border-white/20 hover:bg-white/20 text-white" />
                    <CarouselNext className="static translate-y-0 w-12 h-12 bg-white/10 border-white/20 hover:bg-white/20 text-white" />
                </div>
            </div>

            <CarouselContent className="-ml-8">
                {processSteps.map((step, index) => (
                    <CarouselItem key={index} className="pl-8 md:basis-1/2 lg:basis-1/3">
                        <div className="flex gap-6">
                            <div className="flex flex-col items-center">
                                <div className="w-12 h-12 rounded-full bg-foreground/20 flex items-center justify-center">
                                    <div className="w-4 h-4 rounded-full bg-foreground"></div>
                                </div>
                                <div className="w-0.5 flex-grow bg-foreground/20"></div>
                            </div>
                            <div className="pb-12">
                                <p className="text-6xl font-bold text-foreground/20 mb-4">{step.step}</p>
                                <h3 className="text-xl md:text-2xl font-bold font-headline mb-3">{step.title}</h3>
                                <p className="text-muted-foreground">{step.description}</p>
                            </div>
                        </div>
                    </CarouselItem>
                ))}
            </CarouselContent>
        </Carousel>
      </div>
    </section>
  )
}
