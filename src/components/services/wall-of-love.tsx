
"use client"

import * as React from "react"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import { Star } from "lucide-react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"

const testimonials = [
    {
      quote: "Working with this team was a game-changer. Their expertise in blockchain technology helped us launch our dApp ahead of schedule and under budget. The communication was flawless, and they delivered beyond our expectations.",
      name: "Alex Johnson",
      title: "CEO, Innovatech",
      avatar: "https://images.pexels.com/photos/15023413/pexels-photo-15023413.jpeg",
      imageHint: "professional portrait",
      rating: 5,
    },
    {
      quote: "From concept to deployment, the process was seamless. They provided valuable insights that shaped our strategy and delivered a robust platform that has been a huge success with our users. A truly professional and skilled team.",
      name: "Michael Chen",
      title: "Founder, TokenizeIt",
      avatar: "https://images.pexels.com/photos/18351014/pexels-photo-18351014.jpeg",
      imageHint: "startup founder",
      rating: 5,
    },
    {
      quote: "We needed a complex integration, and they delivered a perfect solution. The efficiency gains have been remarkable. Their team is knowledgeable, responsive, and a pleasure to work with.",
      name: "Jessica Rodriguez",
      title: "Operations Director, Global Goods",
      avatar: "https://images.pexels.com/photos/8867475/pexels-photo-8867475.jpeg",
      imageHint: "logistics manager",
      rating: 5,
    },
    {
      quote: "The smart contracts they developed for us were impeccable—secure, efficient, and thoroughly tested. Their attention to detail and commitment to quality are second to none. Highly recommended for any serious project.",
      name: "Samantha Lee",
      title: "CTO, SecureChain",
      avatar: "https://images.pexels.com/photos/25651531/pexels-photo-25651531.jpeg",
      imageHint: "technology executive",
      rating: 5,
    },
    {
      quote: "The final product was not only functional but also beautifully designed. The user feedback has been overwhelmingly positive. I couldn't be happier with the result.",
      name: "Emily White",
      title: "Product Manager, Creative Solutions",
      avatar: "https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg",
      imageHint: "product manager",
      rating: 5,
    },
    {
      quote: "Their agile approach kept the project on track and allowed for quick iterations. The level of collaboration and transparency was impressive throughout the entire lifecycle. We're already planning our next project with them.",
      name: "David Brown",
      title: "Agile Lead, FastForward Inc.",
      avatar: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg",
      imageHint: "agile lead professional",
      rating: 5,
    },
]

export function WallOfLove() {
  const plugin = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: false, stopOnMouseEnter: true })
  )

  return (
    <section className="py-12">
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        <div className="text-center mb-12">
          <div className="text-sm font-bold text-primary uppercase tracking-widest mb-2">OUR CLIENTS</div>
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Success Stories to Inspire</h2>
        </div>
        
        <Carousel
          plugins={[plugin.current]}
          className="w-full"
          opts={{
            align: "start",
            loop: true,
          }}
        >
          <CarouselContent className="-ml-4">
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                <div className="h-full p-1">
                  <Card className="h-full flex flex-col transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-2xl">
                    <CardContent className="flex flex-col items-start gap-6 p-6 flex-grow">
                      <div className="flex">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                        ))}
                      </div>
                      <p className="text-muted-foreground flex-grow">"{testimonial.quote}"</p>
                      <div className="flex items-center gap-4 pt-4 border-t border-border w-full">
                        <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                          <Image
                            src={testimonial.avatar}
                            alt={testimonial.name}
                            fill
                            className="object-cover"
                            sizes="48px"
                            data-ai-hint={testimonial.imageHint}
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold truncate">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground truncate">{testimonial.title}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  )
}
